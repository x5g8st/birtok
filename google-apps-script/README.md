# Google Apps Script üzembe helyezés – Szász Családi Birtok

## 1. Naptár

Calendar ID: `c_c405e43a248d03e2a5295f66cc93f9be98069bc2d15bd616a0cefa0e6059ee@group.calendar.google.com`. A megadott Google Naptár **nem szerepel az aktuálisan összekötött fiók naptárlistáján**; a futtató Google-fióknak meg kell kapnia a naptárhoz a megfelelő hozzáférést.

**Ne tegyünk nyilvánossá vendégneveket, emailcímeket, telefonszámokat és eseményleírásokat.** A nyilvánosan megosztott foglaltsági naptárban kizárólag „Foglalt” című blokkosító eseményeket használjunk, vagy csak szabad/foglalt megjelenítési engedélyt. A *beágyazott Google Calendar* megnyitása harmadik fél (Google) felé adatátvitellel járhat; megfelelő tájékoztatás/megfelelőségi döntés szükséges.

## 2. Apps Script telepítés

1. A BANHALMI fejlesztői Google-fiókban nyisd meg a https://script.google.com oldalt, hozz létre új projektet.
2. Illeszd be a `Code.gs` tartalmát és hozz létre `Booking` nevű HTML fájlt a `Booking.html` tartalmával.
3. A projekt időzónája `Europe/Budapest`. A `CONFIG.OPERATOR_EMAIL` legyen ellenőrzött fogadó cím; a telepítő fióknak hozzá kell férnie a megadott Google Naptárhoz.
4. Ajánlott privát Google Sheet az érdeklődések naplózására, `CONFIG.SHEET_ID` kitöltéssel. Máskülönben a napló csak az emailes értesítéseken alapul.
5. Deploy > New deployment > Web app > Execute as: Me; Who has access: Anyone. Engedélyezd a MailApp, CalendarApp és (opcionálisan) Sheets szolgáltatásokat.
6. A megadott `/exec` URL már be van állítva az `index.html` fájlban. A Google Apps Script projekt telepítési verzióját és jogosultságait még ellenőrizni kell.
7. Telepítsd az új `index.html` fájlt és a projekt statikus erőforrásait az oldal saját tárhelyére.
8. Végezz valódi küldési próbát **HU / EN / DE** nyelven, ellenőrizd a két email érkezését és a küldő postafiók spam/DMARC/SPF/DKIM állapotát. Vizsgáld meg a naptár és az Apps Script jogosultságait.

## 3. Működés

- A vendég az oldalra ágyazott GAS űrlapot használja, nem FormSubmit-ot.
- Küldés előtt szerveroldali validáció: 2–90 éjszaka, 1–18 fő; 16 felett pótágy megadása.
- A Google Calendarból az időszak ütközését ellenőrzi, majd az üzemeltetőnek emailt küld és a vendégnek automatikus **átvételi** visszaigazolást. Ez **nem** foglalás.
- A script nem hoz létre Calendar eseményt az érdeklődésből; a jóváhagyott foglalást az üzemeltető manuálisan rögzíti „Foglalt” című időszak-blokk formájában.
- Ha a látogatónak nem sikerül automatikus emailt küldeni, az oldalon ezt jelzi, nem állítja az automatikus válasz sikerét.
- A Google Mail napi kvótái korlátozzák a rendszer kapacitását.

## 4. Fontos korlátok

- A nyilvános Google Calendar iframe **nem feltétlenül jelenik meg**, ha a naptár beágyazási hozzáférése tiltott.
- Apps Script `ALLOWALL` technikailag bármely külső oldalról beágyazható; készíts külön abuse monitoringot és erősebb botvédelmet nagy forgalomnál.
- A Gmail/Google Workspace fiók nem automatikusan jogosult a `hello@szaszbirtok.hu` nevében küldeni; a tényleges küldő és Reply-To cím ellenőrzendő.
- A jelenlegi rendszer **nem végez aktív naptári foglaláskezelést** és nem bizonyítja a kézbesítést, csak az emailküldési szolgáltatás válaszát.
- A GDPR tájékoztatót a tényleges Google Workspace konfiguráció, szerződéses feltételek és adattovábbítás alapján véglegesíteni kell.
- A jelentkezők ne kapjanak eseménycímeket vagy más vendégek személyes adatait.


## 5. Fejlesztői fiók és ügyfélfiók szétválasztása

- Jelenlegi Apps Script és naptár kezelője: BANHALMI fejlesztői Google-fiók (a felhasználó közlése szerint).
- Később az ügyfél saját Google-fiókot kap; az ügyfél emailcíme még nincs megadva.
- Az ügyfélfióknak csak a szükséges naptári jogosultságot add, a fejlesztői fiók adminisztrációs jogosultságát ne oszd meg automatikusan.
- A `CONFIG.OPERATOR_EMAIL` jelenleg `hello@szaszbirtok.hu`, ezt működő, ellenőrzött postafiókként igazolni kell.
- A Google Apps Script `Execute as me` beállításnál az emailt a telepítő/futtató fiók küldi; ez nem lesz automatikusan az ügyfél fiókja. Ha az ügyfél legyen a feladó, célszerű külön ügyféloldali deploymentet és ellenőrzött küldési fiókot kialakítani.
- Az ügyfél naptárát később csak szabad/foglalt nyilvános jogosultsággal szabad megjeleníteni. Az integrációt ügyfélfiók létrehozása után teljes E2E teszttel kell ellenőrizni.
- Ne módosítsd a nyilvános naptár megosztását úgy, hogy eseménycímek, vendégnevek vagy üzenetek nyilvánossá váljanak.

## 6. Átadás státusza

Forráscsomag elkészült, nem minősül élesítési igazolásnak. Az Apps Script végpont elérhetőségét, Google autorizációkat, a kézbesítést, a naptár foglaltságát és az éles domain frissítését külön tesztelni kell.


## 2026-11-23 – Hibásan renderelődő beágyazott űrlap javítása

Az élő Safari-képernyőkép szerint a Google Apps Script iframe-ben az opciók szövege (és a Website honeypot felirat) nyers formában jelent meg, a teljes űrlap helyett. A forrásban a `Booking.html` felületét javítottuk: a spamszűrő mező natív `hidden` attribútumot használ, a pótágyak feliratai nyelv szerint töltődnek be. A weboldalban külön lapos hivatkozás is elérhető, ha az iframe nem működik.

**KÖTELEZŐ GOOGLE OLDALI FRISSÍTÉS:** Nyisd meg a tulajdonos Apps Script-projektjét, cseréld a `Booking.html` fájlt az új verzióra, majd **Deploy > Manage deployments > Edit > New version > Deploy**. Ugyanaz a `/exec` URL megmaradhat, de a régi telepített verzió ettől függetlenül változatlan marad, amíg új verziót nem publikálsz. Ellenőrizd külön az `/exec?lang=hu`, `/exec?lang=en`, `/exec?lang=de` URL-eket új böngészőlapon, majd beágyazva is. Ha az ott látható tartalom nem egyezik a mellékelt `Booking.html` állományéval, a Google oldalon eltérő vagy régi kód van telepítve. Az emailküldést csak tesztadatokkal, az üzemeltető engedélyével teszteld.
