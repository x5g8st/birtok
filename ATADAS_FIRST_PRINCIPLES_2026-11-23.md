# Szász Birtok — First Principles javítási átadás

## Elvégzett forrásmódosítások

1. A 2026.11.01-es, nem igazolt foglalásindulási állításokat HU/EN/DE szövegben semleges, személyes egyeztetésen alapuló megfogalmazásokra cseréltük.
2. Az angol elérhetőségi szöveg nem állítja többé, hogy az érdeklődés automatikusan foglaltnak jelöli az időszakot.
3. A félrevezető hreflang alternatívák eltávolítva: az `?lang=` kliensoldali nézet nem önálló, szerveroldali tartalmú indexelhető nyelvi céloldal.
4. A Google Apps Script foglalási iframe kezdetben nem töltődik; a felhasználó HU/EN/DE nyelvű tájékoztatás után külön gombbal nyitja meg.
5. A `Code.gs` az extra férőhelyek választható típusait és a 16+ férőhely-igényt ellenőrzi; emailcímenként alapvető óránkénti korlátot alkalmaz (nem helyettesíti a botvédelmet).

## Mit kell feltölteni?

- Weboldal: frissített `index.html` és az egész mappa szükséges eszközállománya. A weboldal forrásmódosítása önmagában nem élesítés.
- Google Apps Script: `google-apps-script/Code.gs` frissítése a projektben, majd **Manage deployments → Edit → New version → Deploy**.
- A korábban módosított `Booking.html` változatát is a projektben kell tartani.

## Nem elvégzett / bizonyítékhiányos feladatok

- Nincs igazolt éles Apps Script küldési, vendég-visszaigazolási vagy Calendar teszt.
- A privát Google Sheets-azonosító hiányzik (`CONFIG.SHEET_ID` üres), ezért a kérelem naplózása nem kötelezően garantált.
- Nincsenek külön szerveroldali HU / EN / DE URL-ek; a hreflang visszaállítása csak valódi indexelhető céloldalakkal indokolt.
- Üzemeltetői jogi adatok, nyitási engedély, NTAK, tényleges szolgáltatásstátusz, kamerák és zajfigyelés részletei még ellenőrizendők.
- Nincs végrehajtott valós GA4/GTM hálózati teszt, Lighthouse, Safari/iPhone regresszió és production-verifikáció.
- A Google Apps Script nyilvános backendjének éles, nagyforgalmú spamvédelme és üzemeltetői naplózása további munkát igényel.

A javítás forráskódban ellenőrzött, nem tekinthető éles megfelelőségi igazolásnak.
