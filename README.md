FeladatTár – Webalkalmazás

Készítette: dr. Vántus Tamás és Vati Péter

A FeladatTár projekt egy határidőnyilvántartó/feladatkezelő webalkalmazás. 
Az alkalmazás segítségével a felhasználók saját fiókot regisztrálhatnak, fiókot törölhetnek, bejelentkezhetnek az alkalmazásba, azon belül feladatokat hozhatnak létre, azokat módosíthatják, illetve törölhetik. A feladatok státusza és határideje az adatbázisban kerül tárolásra, az alkalmazás pedig dinamikusan megjeleníti a határidőből még hátralévő időt.
A projekt bemutatja a React és Redux használatát a frontend oldalon, Tailwind CSS-sel reszponzív UI-t készít, a backend Node.js és Express, adatbázis SQLite, a hitelesítés pedig JWT alapú.


I.) TELEPÍTÉSI ÚTMUTATÓ

1. Node.js telepítése.

2. Backend függőségek telepítése:
   - server mappában parancssor indítása (cmd paranccsal) majd
   - npm install

3. Frontend függőségek telepítése:
   - client mappában parancssor indítása (cmd paranccsal) majd
   - npm install

4. Backend indítása:
   - server mappában parancssor indítása (cmd paranccsal) majd
   - npm run dev
   - A szerver a http://localhost:5000 címen fut.
   - Adatbázis: taskflow.db

5. Frontend indítása:
   - client mappában parancssor indítása (cmd paranccsal) majd
   - npm run dev
   - Az alkalmazás elérhető bármilyen böngészőből a http://localhost:5173 címen

6. Tesztelés:
   - client mappában parancssor indítása (cmd paranccsal) majd
   - npm install cypress --save-dev
   - npx cypress open
   - Meg kell nyitni az app.cy.js fájlt és futtatthatóak a tesztek a Cypress ablakban.


II.) MŰKÖDÉS LEÍRÁSA

1. Indításkor
   - Az alkalmazás megnyitásakor a felhasználót a Login képernyő fogadja.
   - Itt lehet:
     - Bejelentkezni meglévő felhasználóval
     - Új felhasználót regisztrálni
     - A regisztráció törlését kezdeményezni

2. Dashboard
   - A bejelentkezett felhasználó a Dashboard képernyőre kerül.
   - Itt lehet:
     - Új feladatot létrehozni (cím, leírás, prioritás, státusz, határidő megadásával)
     - A meglévő feladatokat módosítani, törölni
     - A feladatokat szűrni és keresni: a felhasználó kereshet a feladatok között, illetve a státusz pipák segítségével szűrhet a “folyamatban lévő” vagy “elkészült” feladatokra, illetve a határidő lejárat szerint.
   - Minden feladat csak az adott felhasználóhoz tartozik.

3. Általános működés
   - A felhasználó adatai és tokenek a frontend-en Redux segítségével tárolódnak.
   - A felhasználói interakciók során a hibák a képernyőn jelennek meg.