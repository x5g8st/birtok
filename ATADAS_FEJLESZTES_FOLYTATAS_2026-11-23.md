# Szász Birtok – fejlesztés folytatása (2026-11-23)

## Forrásban elvégzett javítások

- Kötelező, privát Google Sheets érdeklődési napló: `setupBookingSystem()` egyszeri adminisztrátori futtatása létrehozza és Script Properties-ben (`SZASZ_SHEET_ID`) regisztrálja. Üres naplóazonosító mellett a beküldés **nem állít sikert** és nem küld emailt.
- Naplózott státuszok: naplózás, üzemeltetői értesítés, vendég automatikus levél átadása, külön hibaágak. A Google MailApp sikeres hívása **nem garantálja a tényleges kézbesítést**.
- Túl hosszú mezők megtagadása az automatikus csonkítás helyett.
- Metaadatokban a fejlesztés alatt álló wellness-szolgáltatások nem szerepelnek biztosan elérhető szolgáltatásként, a tervezett épületrajz helyett meglévő logó OG-képpel.
- Adatkezelési szövegek korábbi, téves „nincs analitika” állítása frissítve a hozzájárulásos GTM-architektúrához.

## Telepítési sorrend – kritikus

1. A Google Apps Script projektben cseréld a `Code.gs` tartalmát.
2. Projektidőzóna Europe/Budapest, Calendar-hozzáférés, MailApp-jogosultság ellenőrzése.
3. Egyszeri MANUÁLIS `setupBookingSystem()` futtatás a fejlesztői fiókból. A létrejött Sheet privát, az ügyfélnek csak külön, indokolt hozzáférést adj.
4. `Manage deployments → Edit → New version → Deploy`; ugyanaz az `/exec` URL megmaradhat.
5. Teljes HU/EN/DE teszt: 2 éjszaka, dátumütközés, >16 fő pótágy nélkül és azzal, üzemeltetői email, vendég visszaigazolás, Sheet-sorok és naplóstátuszok.
6. Az új `index.html` telepítése; ellenőrzés Safari és mobil nézetben; GTM hálózati teszt elutasítás/elfogadás/visszavonás állapotban.

## Nyitott

- Nincs hozzáférés az Apps Script /exec projekt szerkesztéséhez, így a változtatások **nem élesek**.
- A fejlesztői és ügyfélfiók szétválasztásának végleges adatkezelői döntése, közös naptár jogosultságai.
- Éles szálláshely-engedély, NTAK, kötelező jogi adatok és elérhető szolgáltatások igazolása.
- HU/EN/DE külön, szerveroldalon renderelt indexelhető oldalak (nem készült el); nem szabad mesterséges hreflang-címkékkel helyettesíteni.
- Email quota, botvédelem, log-megőrzés (365 napos törlőfüggvény csak kézi, nincs trigger; leveleket nem törli), GDPR-jóváhagyás.
- Valós PageSpeed/Lighthouse, hálózati hozzájárulási teszt és vizuális regresszió.
