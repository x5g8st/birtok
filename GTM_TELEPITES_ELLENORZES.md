# GTM-PJ3NCTBN – telepítés és ellenőrzés
1. GTM-ben ellenőrizd a konténer publikált státuszát és GA4 Google-tag meglétét; G- mérési azonosítót ne találj ki.
2. Inkognitó böngészőben hozzájárulás előtt: Network keresés `gtm.js` és `collect` – egyik se fusson a honlap miatt.
3. Elutasítás: továbbra se induljon GTM vagy Analytics kérés.
4. Elfogadás: egyszer induljon a GTM-PJ3NCTBN; GA4 csak valóban konfigurált és publikált tag esetén ad adatot.
5. Lábléc > Süti beállítások > Elutasítás: a lap újratölt, GTM már nem töltődik be újra.
6. Mindhárom nyelven ellenőrizd a banner szövegét.
7. Tag Assistant debugban ellenőrizd a consent state-eket és hogy nincs előzetes adatküldés. Google iframe-eket külön vizsgálj.
8. Ha a GTM belsejében egyéb marketing vagy nem Google-tagek szerepelnek, azokat külön consent-korláthoz kell kötni, illetve távolítani.
9. Élesítés után külön GSC és GA4 mérésellenőrzés szükséges. A Google Tag Manager ID nem GA4 measurement ID.
