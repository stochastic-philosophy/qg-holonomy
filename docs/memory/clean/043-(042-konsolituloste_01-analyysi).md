# 043-(042-konsolituloste_01-analyysi) — Analyysi 3: Topologinen flatness ja 2 uutta flat-kolmiota

Attachments: 041-konsolituloste_01.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_003_phi_angle_perturbations.ipynb

## Prompt
[041-konsolituloste_01.md]
Liitteenä koodin konsolituloste.

## Content
Tulos on paljon vahvempi kuin odotin, ja se paljastaa rakenteen: **flatness on pääosin topologinen ominaisuus, ei numeerinen sattuma.** Kaikki 8 flat-kolmiota säilyvät 100 % kaikissa 72 perturbaatiossa, ja kaksi uutta flat-kolmiota ilmestyy suurissa perturbaatioissa (φ₁−0.5 ja φ₃+0.5).

---

## 1. Miksi flatness on niin robusti: (A,B,O)=t

Tämä on suoraan topologinen. Kirjan 5 sivua antavat dihedral-kulmat, jotka ovat **täsmälleen** \(P_j\):den ja \(P_{j+1}\):n väliset \(\varphi\)-erot:

\[
\theta_i = \varphi_{i+1} - \varphi_i.
\]

Summa suljetun kierroksen ympäri on aina

\[
\sum_{i=1}^5 \theta_i = 2\pi
\]

riippumatta siitä, missä \(\varphi_j\):t ovat. Siis **t on aina flat**, kaikilla \(\varphi\)-arvoilla. Tämä ei ole approksimaatio.

Siksi \((A,B,O)\) säilyi 72/72 — se ei ole "löydetty" flat, vaan **identtisesti flat**.

## 2. Miksi muut 7 ovat robusteja — ja miksi 2 niistä kuitenkin pettävät suuressa perturbaatiossa

Otetaan esimerkki \((A,B,P_2)\):n kolmesta kulmasta \(\theta(O,P_1)\), \(\theta(O,P_3)\), \(\theta(P_1,P_3)\). Normaali 2-tasossa nämä ovat kolmen projektioidun vektorin (O, P₁, P₃) välisiä kulmia. Perusgeometrinen fakta:

> Kolmen 2D-vektorin pareittaiset kulmat summautuvat \(2\pi\):hen **jos ja vain jos** vektorit "ympäröivät origon" (eivät mahdu samaan puolitasoon).

Kun \(\varphi_1\) muuttuu, P₁_proj kiertyy, mutta **niin kauan kuin se pysyy sektorissa, jossa O_proj ja P₃_proj yhdessä sen kanssa ympäröivät origon**, summa pysyy \(2\pi\):ssä. Tämä on topologinen ehto (kiertojärjestys), ei numeerinen.

Konkreettinen lasku: \(\varphi_1 = -0.5\) rad:
- \(\theta(O,P_1)\) kasvaa 90° → 117.9°
- \(\theta(P_1,P_3)\) pienenee 102.1° → 74.2°
- \(\theta(O,P_3)\) pysyy 167.9°:ssä
- Summa: 117.9 + 167.9 + 74.2 = 360° ✓

Muutokset **kumoavat toisensa**, koska \(\theta(O,P_3)\) on kiinteä ja \(\theta(O,P_1) + \theta(P_1,P_3) = 2\pi - \theta(O,P_3) =\) vakio topologisessa alueessa.

## 3. Miksi \((A,B,P_3)\) ja \((O,P_1,P_3)\) pettävät φ₁ − 0.5:ssä

Näissä **vain yksi** kolmesta kulmasta muuttuu φ₁:n mukana:

- \((A,B,P_3)\): kulmat \(\theta(O,P_2)\), \(\theta(O,P_4)\), \(\theta(P_1,P_4)\). Vain \(\theta(P_1,P_4)\) riippuu φ₁:stä.
- \((O,P_1,P_3)\): vastaava rakenne.

Kun vain yksi kulma muuttuu, ei ole topologista syytä summalle pysyä \(2\pi\):ssä. Flatness perustuu **täsmälliseen numeeriseen identiteettiin** perus-φ:llä — identiteetti, joka ei ole topologinen vaan geometrinen sattuma.

Tämä on tärkeä ero: **jotkin flatit ovat topologisesti suojattuja, toiset numeerisia.**

## 4. Kaksi uutta flat-kolmiota φ₁ − 0.5:ssä ja φ₃ + 0.5:ssä

Koodi ei tulostanut, mitkä 2 uutta flat-kolmiota ilmestyivät. Tämä on kiinnostavaa, koska se viittaa siihen, että **flatness-lokus φ-avaruudessa ei ole eristetty piste vaan monisto**, jolla on useita leikkauspisteitä perus-φ:n kanssa.

Mahdollisia selityksiä:
- Symmetria \(P_1 \leftrightarrow P_3\) tai vastaava tuottaa "peilikuvia" flat-konfiguraatioista.
- Flatness-ehdot ovat epälineaarisia, ja niillä on useita juuria.

## 5. Yhteenveto: mitä tulos kertoo

**(a) Flatness on pääosin topologinen.** (A,B,O) on aina flat, ja muiden flat-kolmioiden "ytimessä" on topologinen ehto (kolme projektioitua vektoria ympäröivät origon normaali-2-tasossa). Tämä selittää 100 %:n säilymisen pienissä perturbaatioissa.

**(b) Osa flateista on numeerisia sattumia.** (A,B,P₃) ja (O,P₁,P₃) pettävät suurissa perturbaatioissa, koska niissä vain yksi kulma muuttuu — ei ole topologista syytä summan säilymiselle.

**(c) Flatness-lokus φ-avaruudessa on monisto, ei piste.** Uusien flat-kolmioiden ilmestyminen viittaa siihen, että flatness-ehdot ovat epälineaarisia ja niillä on useita ratkaisuja.

**(d) Tämä on Brewin–Gentlen hengessä:** paikallinen flatness on mahdollista mutta vaatii sekä kombinatorista (topologista) että geometrista (numeerista) rakennetta. Kumpikaan yksin ei riitä.

## 6. Seuraava askel

Suosittelen kahta konkreettista askelta:

**(A) Tunnista 2 uutta flat-kolmiota φ₁ − 0.5:ssä.** Muokkaa koodia tulostamaan `flats.keys()` ja vertaa `ORIG_FLATS`-listaan. Tämä kertoisi, mitkä kolmiot "korvaavat" pettäneet \((A,B,P_3)\) ja \((O,P_1,P_3)\).

**(B) Etsi flatness-lokuksen raja φ₁-avaruudessa.** Skannaa \(\varphi_1\) välillä \([-1, +1]\) ja kirjaa jokaiselle arvolle, kuinka monta flat-kolmiota on ja mitkä ne ovat. Tämä kertoisi, onko flatness-lokus jatkuva käyrä vai erillisiä pisteitä — ja missä kohdassa \((A,B,P_3)\) pettää.

Kumpi — (A) uusien flat-kolmioiden tunnistus vai (B) φ₁-skannaus?
