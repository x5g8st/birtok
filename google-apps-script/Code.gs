/** Szász Birtok – booking INQUIRIES, not confirmed reservations. */
const CONFIG = Object.freeze({
  CALENDAR_ID: 'c_c405e43a248d03e2a5295f66cc93f9be98069bc2d15bd616a0cefa0e6059ee@group.calendar.google.com',
  OPERATOR_EMAIL: 'hello@szaszbirtok.hu',
  SHEET_ID: '', // Override with Script Property SZASZ_SHEET_ID after one-time setup
  TIMEZONE: 'Europe/Budapest',
  SITE: 'https://szaszbirtok.hu',
  MAX_MESSAGE: 2000
});
function doGet(e) {
  const t = HtmlService.createTemplateFromFile('Booking');
  const lang = String((e && e.parameter && e.parameter.lang) || 'hu').toLowerCase();
  t.lang = ['hu','en','de'].includes(lang) ? lang : 'hu';
  // Embedding requires ALLOWALL; never expose this as an authenticated admin interface.
  return t.evaluate().setTitle('Szász Birtok – érdeklődés')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function text_(x, max) { return String(x == null ? '' : x).trim().slice(0,max); }
function day_(value) {
  const s=text_(value,10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error('INVALID_DATE');
  const [y,m,d]=s.split('-').map(Number);
  const dt=new Date(y,m-1,d); // Script timezone must be Europe/Budapest
  if(Utilities.formatDate(dt,'Europe/Budapest','yyyy-MM-dd')!==s) throw new Error('INVALID_DATE');
  return dt;
}
function dayOrdinal_(s){const q=s.split('-').map(Number);return Date.UTC(q[0],q[1]-1,q[2])/86400000;}
function plusDays_(date, delta) {return new Date(date.getTime()+delta*86400000);}
function mail_(to, subject, body, opts) {
  MailApp.sendEmail(Object.assign({to,subject,body,name:'Szász Családi Birtok',replyTo:CONFIG.OPERATOR_EMAIL},opts||{}));
}
// One-time administrator setup. Run manually as deployment owner; never expose publicly.
function setupBookingSystem() {
  const props=PropertiesService.getScriptProperties();
  let id=props.getProperty('SZASZ_SHEET_ID');
  if(!id) {
    const ss=SpreadsheetApp.create('Szász Birtok – PRIVÁT érdeklődési napló');
    id=ss.getId();
    props.setProperty('SZASZ_SHEET_ID',id);
  }
  const sheet=getLogSheet_();
  console.log('Private inquiry log ready: '+sheet.getParent().getUrl());
  return 'READY';
}
function getLogSheet_() {
  const id=PropertiesService.getScriptProperties().getProperty('SZASZ_SHEET_ID') || CONFIG.SHEET_ID;
  if(!id) throw new Error('LOG_NOT_CONFIGURED');
  const ss=SpreadsheetApp.openById(id);
  const sh=ss.getSheetByName('Erdeklodesek') || ss.insertSheet('Erdeklodesek');
  if(sh.getLastRow()===0) sh.appendRow(['Időpont','Azonosító','Név','Email','Telefon','Érkezés','Távozás','Fő','Pótágy','Üzenet','Nyelv','Állapot']);
  return sh;
}
function save_(row) {
  const sheet=getLogSheet_(); // Fail closed if persistent logging is unavailable.
  const safe=x => typeof x==='string' && /^[=+\-@]/.test(x) ? "'"+x : x;
  sheet.appendRow(row.map(safe));
  SpreadsheetApp.flush();
  return {sheet:sheet,row:sheet.getLastRow()};
}
function status_(record, value) {
  if(record) {record.sheet.getRange(record.row,12).setValue(value); SpreadsheetApp.flush();}
}
// Optional data retention operation: run only after the controller approves the period.
// Review before enabling a daily trigger; this does not delete email copies.
function purgeClosedInquiries_365days() {
  const sh=getLogSheet_(), now=Date.now(), cutoff=365*86400000;
  for(let row=sh.getLastRow();row>=2;row--){
    const [date,,,,,,,,,,,state]=sh.getRange(row,1,1,12).getValues()[0];
    if(date instanceof Date && now-date.getTime()>cutoff && /^(Lezárt|Elutasított|Closed|Rejected)$/.test(String(state))) sh.deleteRow(row);
  }
}
function busy_(a,b) {
  const cal=CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
  if(!cal) throw new Error('CALENDAR_NOT_ACCESSIBLE');
  // Entire estate. Any event, including all-day blocks, means unavailable.
  // Do not return event titles or guest personal information to the public.
  return cal.getEvents(a,b).length>0;
}
function submitInquiry(p) {
  try {
    p=p||{};
    if(text_(p.website,200)) return {ok:false,code:'INVALID'}; // bot honeypot
    const name=text_(p.name,120), email=text_(p.email,200), phone=text_(p.phone,70);
    if(String(p.name||'').length>120 || String(p.email||'').length>200 || String(p.message||'').length>CONFIG.MAX_MESSAGE) return {ok:false,code:'INVALID'};
    const message=text_(p.message,CONFIG.MAX_MESSAGE), extra=text_(p.extra,70);
    const guests=Number(p.guests), lang=['hu','en','de'].includes(p.lang)?p.lang:'hu';
    if(name.length<2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !(guests>=1&&guests<=18&&Number.isInteger(guests))) return {ok:false,code:'INVALID'};
    const extraPlaces={'0':0,'1_potagy':1,'2_potagy':2,'1_gyerekagy':1,'2_gyerekagy':2,'1_potagy_1_gyerekagy':2};
    if(!Object.prototype.hasOwnProperty.call(extraPlaces,extra) || guests>16+extraPlaces[extra]) return {ok:false,code:'CAPACITY'};
    if(p.readNotice!==true) return {ok:false,code:'NOTICE'};
    const arrival=day_(p.arrival), departure=day_(p.departure);
    const nights=(dayOrdinal_(p.departure)-dayOrdinal_(p.arrival));
    const today=Utilities.formatDate(new Date(),CONFIG.TIMEZONE,'yyyy-MM-dd');
    if(p.arrival<today || nights<2 || nights>90) return {ok:false,code:'DATES'};
    const lock=LockService.getScriptLock();
    if(!lock.tryLock(10000)) return {ok:false,code:'BUSY'};
    try {
      if(busy_(arrival,departure)) return {ok:false,code:'UNAVAILABLE'};
      const cache=CacheService.getScriptCache();
      const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,email.toLowerCase()+'|'+p.arrival+'|'+p.departure).map(x=>('0'+(x&255).toString(16)).slice(-2)).join('');
      if(cache.get(digest)) return {ok:false,code:'DUPLICATE'};
      const senderDigest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,email.toLowerCase()).map(x=>('0'+(x&255).toString(16)).slice(-2)).join('');
      const senderKey='sender_'+senderDigest;
      const senderCount=Number(cache.get(senderKey)||0);
      if(senderCount>=3) return {ok:false,code:'BUSY'};
      const id=Utilities.getUuid().split('-')[0].toUpperCase();
      const lines=[`Azonosító: ${id}`,`Név: ${name}`,`Email: ${email}`,`Telefon: ${phone||'-'}`,`Időpont: ${p.arrival} – ${p.departure}`,`Vendégek: ${guests}`,`Plusz férőhely: ${extra||'-'}`,`Nyelv: ${lang}`,`Üzenet:\n${message||'-'}`];
      const record=save_([new Date(),id,name,email,phone,p.arrival,p.departure,guests,extra,message,lang,'NAPLÓZVA – értesítés folyamatban']);
      try {
        mail_(CONFIG.OPERATOR_EMAIL,'Új foglalási érdeklődés – '+id+' – '+p.arrival,lines.join('\n\n'),{replyTo:email});
        status_(record,'ÜZEMELTETŐ ÉRTESÍTVE – vendég válasz folyamatban');
      } catch(operatorError) {
        status_(record,'HIBA – üzemeltetői email nem küldhető');
        console.error('Operator notification failed',id,String(operatorError));
        return {ok:false,code:'SERVER'};
      }
      cache.put(digest,'1',300);
      cache.put(senderKey,String(senderCount+1),3600);
      const acknowledgments={
        hu:{subject:'Érdeklődése megérkezett – Szász Családi Birtok',body:`Kedves ${name}!\n\nFoglalási érdeklődését megkaptuk. Azonosítója: ${id}.\nTervezett időszak: ${p.arrival} – ${p.departure}.\n\nEz automatikus átvételi visszaigazolás, NEM foglalási visszaigazolás. Az üzemeltető személyesen felveszi Önnel a kapcsolatot. A dátumokat egyelőre nem tartjuk fenn.\n\nA birtok csendes pihenésre szolgál: zajos rendezvények és bulik nem megengedettek. Minimum 2 éjszaka, érkezés 16:00-tól, távozás 11:00-ig.\n\nSzász Családi Birtok\n${CONFIG.OPERATOR_EMAIL}`},
        en:{subject:'We received your inquiry – Szász Family Estate',body:`Dear ${name},\n\nWe have received your booking inquiry. Reference: ${id}.\nRequested dates: ${p.arrival} – ${p.departure}.\n\nThis confirms RECEIPT only, NOT a reservation. The operator will contact you personally. The dates are not held.\n\nThe estate is for peaceful stays; noisy events and parties are not permitted. Minimum 2 nights; check-in from 16:00, check-out by 11:00.\n\nSzász Family Estate\n${CONFIG.OPERATOR_EMAIL}`},
        de:{subject:'Ihre Anfrage ist eingegangen – Szász Familienanwesen',body:`Guten Tag ${name},\n\nWir haben Ihre Buchungsanfrage erhalten. Referenz: ${id}.\nGewünschter Zeitraum: ${p.arrival} – ${p.departure}.\n\nDies ist NUR eine Eingangsbestätigung und KEINE Buchungsbestätigung. Der Betreiber meldet sich persönlich. Die Termine sind noch nicht reserviert.\n\nDas Anwesen dient der Erholung; laute Veranstaltungen und Partys sind nicht gestattet. Mindestens 2 Nächte; Check-in ab 16:00 Uhr, Check-out bis 11:00 Uhr.\n\nSzász Familienanwesen\n${CONFIG.OPERATOR_EMAIL}`}
      };
      try {mail_(email,acknowledgments[lang].subject,acknowledgments[lang].body);}
      catch(mailError) {
        status_(record,'ÉRDEKLŐDÉS BEÉRKEZETT – automatikus vendégemail HIBÁS');
        console.error('Guest acknowledgement failed',id,String(mailError));
        return {ok:true,code:'RECEIVED_NO_AUTOREPLY',id};
      }
      status_(record,'ÉRDEKLŐDÉS BEÉRKEZETT – két levél elküldésre átadva');
      return {ok:true,code:'RECEIVED',id};
    } finally {lock.releaseLock();}
  } catch(e) {
    console.error('Inquiry processing failed',String(e));
    return {ok:false,code:'SERVER'};
  }
}
function getAvailability(start, end) {
  try {
    const a=day_(start), b=day_(end);
    if(b<=a || (b-a)/86400000>90) return {ok:false};
    const cal=CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
    if(!cal) return {ok:false};
    const busy={};
    cal.getEvents(a,b).forEach(event=>{
      // Mark each overlapping day, never disclose event details.
      let s=event.getStartTime(), e=event.getEndTime();
      for(let t=new Date(Math.max(s.getTime(),a.getTime()));t<e&&t<b;t=plusDays_(t,1)) busy[Utilities.formatDate(t,CONFIG.TIMEZONE,'yyyy-MM-dd')]=true;
    });
    return {ok:true,days:Object.keys(busy)};
  } catch(e) {console.error(String(e));return {ok:false};}
}
