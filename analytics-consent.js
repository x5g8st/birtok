window.dataLayer = window.dataLayer || [];
function gtag(){ window.dataLayer.push(arguments); }
gtag('consent','default',{
  analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'
});
window.SZASZ_GTM_ID = 'GTM-PJ3NCTBN';
window.szaszLoadAnalytics = function () {
  if (document.getElementById('szasz-gtm-script')) return;
  gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  var js=document.createElement('script');js.async=true;js.id='szasz-gtm-script';
  js.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(window.SZASZ_GTM_ID);
  document.head.appendChild(js);
};

(function(){
  var KEY='szasz_analytics_consent_v1';
  var panel=document.getElementById('szasz-analytics-consent');
  var message=document.getElementById('szasz-consent-message');
  var yes=document.getElementById('szasz-consent-accept');
  var no=document.getElementById('szasz-consent-reject');
  var settings=document.getElementById('szasz-cookie-settings');
  var translations={
    hu:['Az oldal látogatottságát kizárólag hozzájárulásával mérjük a Google Tag Manager segítségével. A foglalási érdeklődés mérés nélkül is működik.','Elutasítom','Elfogadom az analitikát','Süti beállítások','Analitikai sütik'],
    en:['We use Google Tag Manager analytics only with your consent. Booking enquiries work without analytics.','Reject','Allow analytics','Cookie settings','Analytics consent'],
    de:['Wir verwenden Analysen über Google Tag Manager nur mit Ihrer Einwilligung. Buchungsanfragen funktionieren auch ohne Analyse.','Ablehnen','Analyse erlauben','Cookie-Einstellungen','Analyse-Einwilligung']
  };
  function lang(){return translations[document.documentElement.lang] ? document.documentElement.lang : 'hu';}
  function render(){var t=translations[lang()];message.textContent=t[0];no.textContent=t[1];yes.textContent=t[2];settings.textContent=t[3];panel.setAttribute('aria-label',t[4]);}
  function getChoice(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function setChoice(v){try{localStorage.setItem(KEY,v);}catch(e){}panel.hidden=true;if(v==='granted')window.szaszLoadAnalytics();else{gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});if(document.getElementById('szasz-gtm-script'))window.location.reload();}}
  yes.addEventListener('click',function(){setChoice('granted');});
  no.addEventListener('click',function(){setChoice('denied');});
  settings.addEventListener('click',function(){render();panel.hidden=false;});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();var choice=getChoice();if(choice==='granted')window.szaszLoadAnalytics();else if(choice!=='denied')panel.hidden=false;
})();
