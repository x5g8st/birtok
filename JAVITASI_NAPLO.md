# SZÁSZ CSALÁDI BIRTOK – JAVÍTÁSI ÉS KIADÁSI NAPLÓ
Dátum: 2026-11-23
Állapot: FORRÁSFÁJLOK JAVÍTVA; NEM ÉLESÍTVE; JOGI/TÉNYBELI HIÁNYOK NYITVA

## Ellenőrzött tények
- Csatolt ZIP: index.html, concept/koncepcio/konzept HTML és képi/videó erőforrások.
- Élő oldal: https://szaszbirtok.hu – Parád, Ilona-völgy; 8 szoba, 16+2 fő; egész birtok kizárólagosan; legalább két éjszaka.
- Üzemeltetővel való kapcsolatfelvétel: hello@szaszbirtok.hu, +36 20 280 54 53.
- Nem áll rendelkezésre igazolt jogi cégnév, adószám, NTAK, pontos bejegyzett cím vagy engedély; ezért „Hamarosan”.

## Javítva a ZIP forrásában
- Domináns rossz canonical/OG/schema domain cserélve szaszbirtok.hu-ra.
- 3 nyelvű ÁSZF, adatkezelés, cookie, impresszum, házirend, kamera- és zajszint-tájékoztató az oldalon.
- Foglalási folyamat: egy érdeklődés nem blokkol helyben és nem minősül automatikus foglalásnak.
- Minimum 2 éj, érkezés 16:00, távozás 11:00; zajos tevékenységek kizárása.
- Tájékoztató naptár: csak nem hitelesített vizuális naptár, nem live availability.
- Sitemap, robots, llms.txt hozzáadva; kisebb mobil tipográfiai javítás.

## Kritikus nyitott ellenőrzések
1. Szálláshely-üzemeltető teljes jogi adatai, nyilvántartási adatai és NTAK-szám; valódi szolgáltatás megkezdhetősége.
2. Fizetési/lemondási feltételek, helyi adók, szerződéskötés és fogyasztói panaszkezelés.
3. Kamera gyártó és típusa, fedett területek, rögzítés/törlés, hozzáférők, érdekmérlegelési teszt; zajmérő audio-data működése.
4. FormSubmit adatfeldolgozói feltételek, EU/EGT adattovábbítás és sikeres végpontteszt; átállás ellenőrzött szolgáltatóra javasolt.
5. NTAK/VIZA/PMS és Billingo tényleges összekötés bizonyítékai.
6. Fotók szerzői/jogosultságai és a koncepciótervek vs. ténylegesen elérhető szolgáltatások szétválasztása.
7. Élesítési hozzáférés hiányában éles production, mobil képi QA, Lighthouse és valós email delivery nem igazolható.
8. A nyelvváltás query paraméteres, ugyanazon HTML oldalon történik; hreflang statikus metadata nem jelent három külön indexelhető lokalizált oldalt. Külön URL-es architektúra fejlesztendő.
9. Az ÁSZF és tájékoztatók jogi szakértői véglegesítése a tényleges rendszeradatokkal.

## Jogszabályi támpontok
- 239/2009. (X.20.) Korm. rendelet (szálláshely)
- 45/2014. (II.26.) Korm. rendelet (távollévők között kötött szerződések)
- GDPR EU 2016/679, 13. cikk; EDPB 3/2019 videómegfigyelés; NAIH kamerás adatkezelések
- NTAK: https://info.ntak.hu/szallas

FIGYELEM: a „Hamarosan” nem helyettesíti a jogszabály által a szerződés előtt vagy a tényleges működés megkezdésekor kötelezően megadandó adatokat.

## 2026-11-23 – Google Apps Script előkészítés
- A FormSubmit űrlap forrása kivezetve; helyette aktiválásig letiltott, beágyazható Google Apps Script form (Code.gs, Booking.html) előkészítve.
- Automatikus vendég-átvételi igazolás HU/EN/DE, üzemeltetői e-mail, foglaltsági ellenőrzés.
- Google Calendar megjelenítés beépítve; személyes eseményadat nyilvános közzététele tilos.
- Nyitott: üzemeltető Google fiókjának Calendar jogosultsága, Apps Script telepítés, valódi /exec URL, küldési teszt, GDPR véglegesítés, éles visszaellenőrzés.

## 2026-11-23: Apps Script URL beallitasa
- A felhasznalo altal megadott /exec URL az index.html SZASZ_GAS_WEBAPP_URL valtozojaba beallitva.
- E2E emailkuldes, naptarhozzaferes es eles telepites meg nincs igazolva.

## 2026-11-23 – Ügyféloldali átadási csomag
- BANHALMI fejlesztői és későbbi ügyfél Google-fiók jogosultságai szétválasztva a README-ben.
- Apps Script végpont és Google Naptár azonosító megőrizve a weboldalban.
- Külön ügyféladat-bekérő Word dokumentum készítve; csak még meg nem erősített adatok kerültek bele.
- Élesítési és automatikus e-mail kézbesítési teszt továbbra is nyitott.

## 2026-11-23 – Lábléc nyelvi javítás / kontaktlogó
- HU, EN, DE lábléc: minden jogi link, kapcsolati felirat, üzemeltetői felirat és akadálymentes navigációs címke az aktív nyelven.
- Kapcsolat blokk és lábléc azonos háttér-tokenre (`--forest`) igazítva; a logó átlátszó hátterét megtartva.
- Éles üzem és vizuális böngészős regresszió ellenőrzendő; forráskód javítva.


## 2026-11-23 – Safari képernyőképek: footer és hibás foglalási iframe
- A legalsó jogi navigáció egyetlen, vízszintesen görgethető sor, link-aláhúzás nélkül HU/EN/DE. A szűk nézet nem töri több sorba a linkeket.
- A foglalási beágyazásnál alternatív külön lapon nyitható hivatkozás (mindhárom nyelven).
- `Booking.html`: honeypot rejtés natív `hidden` attribútummal; pótágyopciók külön HU/EN/DE; a korábban egy sorba írt háromnyelvű opciónevek megszűntek.
- **Nyitott:** a Google Apps Script már publikált telepítését külön, a Google-fiókban frissíteni kell. A `szaszbirtok.hu` éles változata nem frissült e csomag létrehozásával. Képi regressziót és e-mailküldési E2E-t a közzétett rendszeren még ellenőrizni kell.


## 2026-11-23 — First-principles javítási kör
- FIXED: nem igazolt 2026.11.01 indulási állítások törölve a HU/EN/DE foglalási szövegekből; kizárólag személyes jóváhagyás ígéret marad.
- FIXED: angol szövegben a naptár helyben foglaltnak jelölésére utaló állítás törölve.
- FIXED: félrevezető, valós önálló nyelvi céloldal nélküli hreflang hivatkozások eltávolítva.
- FIXED: Apps Script űrlap nem tölt be automatikusan; a látogató saját nyelvén dönthet a Google-űrlap megnyitásáról.
- FIXED: szerveroldalon plusz férőhely kódok szigorú ellenőrzése és egyszerű óránkénti emailcím-alapú beküldési limit.
- OPEN: tényleges HU/EN/DE szerveroldali route-architektúra; kizárólag client-side váltás maradt.
- OPEN: privát Google Sheet napló és jogosultságok beállítása; SHEET_ID nincs megadva.
- OPEN: Apps Script új verzió deploy; email és Calendar hozzáférés E2E teszt.
- OPEN: jogilag kötelező üzemeltetői adatok, szolgáltatások tényleges státusza, kamera/zajszintmérés műszaki adatai.
- OPEN: valós Safari/Android, Lighthouse és GTM-hálózati ellenőrzés.

## 2026-11-23 – Fejlesztés folytatása
- Google Sheets kötelező privát napló, egyszeri admin setup, fail-closed logolás, mail állapotnaplózás; részletek: ATADAS_FEJLESZTES_FOLYTATAS_2026-11-23.md.
- Metaadatok nem igazolt wellness-állításai visszafogva, OG kép logóra cserélve.
- Privacy szövegek GTM-re frissítve.
- Élesítés, Google-fiók konfiguráció és E2E ellenőrzés továbbra is nyitott.


## 2026-11-24 — Aristocratic typography refinement
- Main body formerly 1.3rem / 18px base (~23px) reduced to 15–16px with 16px root; mobile 16px.
- H1/H2 restrained; Cormorant Garamond light for headings; native system sans light for descriptions and buttons.
- Three concept pages and GAS Booking form harmonised. Source-only, live visual QA outstanding.
