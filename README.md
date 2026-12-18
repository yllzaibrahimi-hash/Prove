# Prova 3 | Grupi-1-A | Punëtoritë me vende të lira

Punë individuale në kompjuter. 40 minuta, 6 pikë.

Para matjes së kohës hap folderin me package.json në VS Code. Në terminal ekzekuto npm ci dhe pastaj npm run dev. Hap adresën e Vite. Përdor Node 20.19+ të degës 20 ose 22.12 e lart.

## Detyra

Puno në src/logic.js dhe src/App.jsx. CSS dhe lista në src/data.js janë gati. Mos ndrysho të dhënat.

1. Te matches(item, query), kërko në çdo pjesë të titullit. Hiq hapësirat në skaje dhe shpërfill dallimin mes shkronjave të mëdha e të vogla. Prano vetëm elementet që kanë të paktën 2 vende të lira. Nëse teksti është bosh, zbato vetëm kushtin numerik. Kthe true ose false.
2. Te calculate(item) kthe një numër që tregon vende pas rezervimit për dy persona për secilin element. Fusha item.vende tregon vlerën fillestare në vende të lira.
3. Te App ruaj kërkimin me useState, fillimisht bosh. Lidh value dhe onChange me input-in. Filtro items me filter dhe matches sa herë ndryshon teksti.
4. Te Card shfaq titullin, vlerën fillestare me njësinë dhe rezultatin e calculate me përshkrim. Krijo kartelat me map duke kaluar item dhe key={item.id}. Ruaj rendin fillestar.
5. Shfaq “Rezultate: N” edhe kur N është 0. Vetëm për zero shfaq edhe “Nuk ka rezultate”. Fshi tekstin për të rikthyer listën fillestare të lejuar.

## Vetëkontroll

Numri në kllapa është rezultati i calculate. Thonjëzat tregojnë kufijtë e tekstit dhe nuk shtypen.

| Kërkimi | Numri | Titujt dhe rezultati |
|---|---:|---|
| "" | 3 | Arti digjital (0), Foto arti (5), Teatër (2) |
| "   " | 3 | Arti digjital (0), Foto arti (5), Teatër (2) |
| " ART " | 2 | Arti digjital (0), Foto arti (5) |
| "Muzikë" | 0 | Nuk ka rezultate |
| "zzz" | 0 | Nuk ka rezultate |

## Referencë e shkurtër

Teksti “katalog” përmban “tal” me includes, fillon me “ka” me startsWith dhe përfundon me “log” me endsWith. trim() heq hapësirat anësore. toLowerCase() kthen shkronjat e vogla.

## Pikët

JavaScript (4 pikë). Jepet nga 0.5 për secilin kriter.

1. Hiqen hapësirat në skaje.
2. Krahasimi shpërfill madhësinë e shkronjave.
3. Përputhja respekton pozicionin e kërkuar në titull.
4. Kushti numerik trajton saktë edhe kufirin.
5. Të dy kushtet vlejnë njëkohësisht.
6. filter punon mbi listën origjinale në çdo kërkim, pa e ndryshuar atë.
7. calculate jep rezultatin e saktë për ID 1.
8. calculate punon edhe për vlera të tjera, pa rezultate të shkruara paraprakisht.

React (2 pikë). Secili kriter vlen 0.5 pikë.

1. useState dhe input-i i kontrolluar punojnë gjatë shkrimit.
2. Card merr item si prop dhe shfaq tri vlerat e kërkuara.
3. map krijon nga një Card për rezultat me key të bazuar në id.
4. Numëruesi dhe mesazhi i listës bosh janë të saktë.

## Dorëzimi

Bëj commit dhe push të projektit te Vleresime/Prova3/ pa node_modules dhe dist. Në Classroom dorëzo lidhjen e folderit dhe atë të commit-it përfundimtar.
