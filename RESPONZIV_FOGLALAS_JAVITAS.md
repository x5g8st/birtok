# Reszponzív foglalási javítás – 2026-11-23

- A befogadó oldal iframe-je teljes szélességű, kezdetben 960 px magas, belső scroll nélkül.
- A Booking.html ResizeObserver segítségével üzenetben közli a tényleges magasságát az oldal tetejével.
- A befogadó oldal a Google Apps Script eredetű magasságüzeneteket 320–3200 px között fogadja.
- A nyelvváltás csak a nyelv tényleges változásakor tölti újra az iframe-et.
- A Booking.html tartalma és mezői HU/EN/DE esetén reszponzívan egymás alá rendeződnek mobilon.
- Az Apps Script jelenlegi közzétett verziója ettől NEM frissül automatikusan. A Booking.html cseréje után **Deploy > Manage deployments > Edit > New version > Deploy** szükséges.
- A screenshoton látható nyers szöveg nem méretezési hiba: az éles szerveroldali HTML-t is ellenőrizni kell.
- Az iframe-ben történő megjelenést Safari böngészőben, tényleges éles Apps Script deploy után kell visszamérni.
