# Szász Birtok – forrásalapú SEO/GEO/AEO/E-E-A-T/LLM audit

## Igazolt a forrásban
- Domain: szaszbirtok.hu; canonical root; hreflang HU/EN/DE URL-ek szerepelnek.
- WebSite, WebPage, LodgingBusiness és BreadcrumbList JSON-LD jelen van.
- HU/EN/DE tartalom és jogi felület, egyetlen index.html dinamikus nyelvváltással.
- robots.txt, sitemap.xml, llms.txt; a sitemap jelenleg csak a gyökér URL-t tartalmazza.
- Foglalási érdeklődés és Google Apps Script endpoint; nem egyenértékű automatikus foglalással.

## Javítva ebben a kiadásban
- A Schema.org checkinTime hibás 14:00 értéke 16:00-ra változott.
- Nem igazolt 0–24 nyitvatartás és €€€ árkategória kikerült a strukturált adatokból.
- GTM-PJ3NCTBN alap (basic) consent-gate: nem tölt be Google Tag Managert előzetes hozzájárulás nélkül.
- HU/EN/DE tájékoztatás és visszavonható analitikai választás; cookie-szövegek frissítve.

## Nyitott – forrásból nem igazolható
1. HU/EN/DE önálló szerveroldali indexelhető URL-ek: a query-alapú JS nyelvváltás nem tesz külön angol/német HTML-t és kezdeti metadata-réteget elérhetővé. Ez a legnagyobb keresési nyelvi adósság. A canonical/hreflang csak valódi indexelhető nyelvi oldalakkal tekinthető lezártnak.
2. Schema típus/értékek: a 8 szoba, 16+2 kapacitás, minden szolgáltatás, pontos helyszín és szálláshely-kategória üzemeltetői hitelesítést igényel; nem állítunk csillagminősítést, árat vagy véleményszámot.
3. Fotók OG-képe tervezett látvány: az eredeti / tervezett állapotot felhasználóknak is egyértelművé kell tenni. E-E-A-T: jogi üzemeltető, NTAK, szálláshely-minősítés, üzleti adatok.
4. Google rich result: VacationRental használatához a speciális alkalmassági szabályok és a kötelező mezők igazolása kell, ezért nem került be automatikusan.
5. AEO: javasolt valós, rövid kérdés–válasz blokk a foglalási feltételekről és az elérhető szolgáltatásokról mindhárom nyelven, csak alátámasztott tényekkel. FAQPage markup nem jár automatikus rich result megjelenéssel.
6. LLM: llms.txt elérhető fájl, de az AI ajánlásait vagy Google rangsorolását nem garantálja. Szervezeti identitás és hiteles források fontosabbak.
7. GTM-konténer belső GA4 tag, G- mérési azonosító, publikált verzió és Tag Assistant live események nem ellenőrizhetők ebből a ZIP-ből. A weboldal GTM alapbeállítása önmagában nem bizonyít aktív GA4 mérést.
8. GDPR: Google Maps és Google Calendar iframe jelenleg a felhasználó engedélyétől függetlenül betöltődhet. Külön előzetes aktiválási kapu vagy megalapozott jogalap szükséges, technikai ellenőrzéssel.
9. Consent visszavonás: aktív oldalon a szkriptek utólagos 'unload'-ja nem garantálható; ezért visszavonáskor az oldal újratölt. Korábban elküldött adatot ez nem töröl.
10. Valós GSC, CWV, Lighthouse és éles SEO eredmények, GSC beküldés: nincs itt ellenőrizve.

## GTM működési modell
- Adatvédelmi szempontból konzervatív alapmód: GTM script csak analytics='granted' esetén kérődik le.
- Ads consent (ad_storage, ad_user_data, ad_personalization) mindig denied; csak analitika kérhető.
- Visszavonás a lábléc gombján keresztül; aktív GTM esetén újratöltés.
- A GTM adminfelületen a címkék consent/triggerek és GA4 konfig ellenőrzendő. Az egyéb 3rd-party iframe-ekre ez a gate nem terjed ki.
