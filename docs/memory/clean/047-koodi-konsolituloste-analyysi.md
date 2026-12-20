# 047-koodi-konsolituloste-analyysi — Analyysi (A2+B): Universaalit rajat (−0.449, +0.502) ja 2D-flatnessin 3 hierarkiatasoa

Attachments: 047-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_005_(A)_exact_1D-transitions_+_symmetry_test_+_(B)_2D-scan.ipynb

## Prompt
[047-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — 2D-flatness-maisema paljastuu

Tulokset ovat erittäin informatiivisia. Käyn läpi osioittain ja nostan esiin uudet löydökset.

## 1. Part A — kaksi universaalia rajaa ja yksi uusi tangenssi

**Universaalit raja-arvot**, jotka toistuvat useiden eri kolmioiden kohdalla 5+ merkitsevällä numerolla:

| Raja | Arvo | Toistuu |
|---|---|---|
| Negatiivinen | **−0.44919** | (O,P1,P3), (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) |
| Positiivinen | **+0.50174** | (O,P1,P4), (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5) |

Nämä eivät ole sattumaa — ne ovat **geometrisia vakioita**, jotka määräävät koko kompleksin "vaihesiirtymät". Se, että (A,B,P4) antaa +0.50799 ja (A,B,P1) antaa +0.50805, kun taas muut antavat +0.50174, kertoo että **AB-särmän perhe käyttäytyy eri tavalla** kuin muu kompleksi (sillä on oma raja ~+0.508).

**Uusi löydös — aidon tangenssin piste:**

- **(A,P1,P4)** ja **(B,P1,P4)**: `|δ| = 9.04e-10` pisteessä **φ₁ = +0.04446954**
- Nämä eivät ole AB-särmän kolmioita, ja niiden raja on täysin eri kuin +0.508

Tämä on **uusi flatness-piste**, jota ei ollut 1D-skannauksessa (koska hila 0.005 ei osunut siihen). Se ei liity kumpaankaan universaaliin rajaan.

**Huomio (P1,P3,P4):** raja −0.44919 on identtinen (O,P1,P3):n ja (A,O,P4):n rajan kanssa — mutta KISS −0.44822 on hieman eri. Tämä viittaa siihen, että (P1,P3,P4):n flatness-intervalli on kapea **[−0.44919, −0.43626]**, ei yksittäinen piste.

## 2. Part A2 — siirtosymmetria on *osittaista*, ei globaalia

Tämä on tärkein varoitusmerkki:

- **(O,P1,P3) pisteessä (−0.8, 0)**: `|d−d0| = 0` kaikilla siirroilla → **täysi φ₁−φ₃-siirtosymmetria pätee tässä pisteessä**
- **(O,P1,P3) pisteessä (+0.3, +0.7)**: siirrot `c<0` antavat δ=0 (flat!), siirrot `c>0` antavat δ=0.0394 → **symmetria rikkoutuu**

Selitys löytyy 2D-kartasta: pisteen (+0.3, +0.7) lähistöllä flatness-raja on vinossa, ja siirto c=−0.5 vie pisteen (−0.2, +0.2) **flat-alueen sisään**, kun taas alkupiste on sen ulkopuolella. Symmetria ei siis ole "δ = f(φ₁−φ₃)" vaan **"flatness-alue on vino"** — kahden eri asian sekoittuminen.

Kontrollit vahvistavat: **(A,B,P3)** ei ole lainkaan siirtosymmetrinen (|d−d0| ~ 0.2–0.8), joten symmetria ei ole universaali vaan kolmiokohtainen.

## 3. Part B — flatness-maisemassa on **kolme hierarkiatasoa**

2D-skannaus paljastaa rakenteen, joka menee selvästi yhden tason yli:

### Taso 0 — aina flat (2 kolmiota)
- (A,B,O), (A,B,P2): 100 % flat koko (φ₁, φ₃)-avaruudessa. Nämä ovat **topologisesti suojattuja** (kuten 1D-analyysi jo ennusti).

### Taso 1 — 2D-flatness-alueet (15 kolmiota)
Nämä ovat alueita, joiden muoto vaihtelee:
- **Rajoittamattomat puolitasot** (esim. A,B,P3: 65.2 % flat) — yksi raja, muuten vapaa
- **Rajoitetut alueet** (esim. A,B,P1: 23.7 % flat) — kaksi rajaa
- **"Kanava"-rakenteet** (esim. O,P1,P4: 56.2 %, kaksi erillistä aluetta vinon kanavan erottamana)

### Taso 2 — 1D-viiva (1 kolmio)
- **(P1,P3,P4)**: 17/2601 pistettä, PCA-analyysi antaa **suoran slope = +0.845, resid = 0.075**
- Kaltevuus **ei ole 1.0** → ei ole φ₁−φ₃-siirtosymmetrian suuntainen
- Tämä on **aidosti 1-ulotteinen flatness-lokus**, joka leikkaa φ₃−π = 0 -viivan kohdassa φ₁ ≈ −0.445 (mikä täsmää 1D-skannauksen kanssa)

### Taso 3 — 0D-tangenssi (3 kolmiota, alustava)
- **(P1,P4,P5)**, **(A,P1,P4)**, **(B,P1,P4)**: 0 flat-pistettä 51×51-hilalla, mutta 1D-tarkennus löysi ne (φ₁ ≈ +0.504, +0.0445, +0.0445)
- **Varoitus:** nämä saattavat olla ohuita 1D-viivoja, jotka karkea hila vain missasi (kuten (P1,P3,P4):n 17 pistettä — jos viiva on kapea tai kulkee hilapisteiden välissä). **Tämä vaatii tarkennuksen.**

## 4. Kriittinen huomio: 2D-luokittelu "2D REGION" on osin harhaanjohtavaa

PCA-ratio (pienin/iso Eigenvalue) ei erota puolitasoa ja viivaa hyvin, jos viiva on ohut ja puolitaso on leveä. Esim. (A,B,P1):n 23.7 % flat näyttää "2D REGION":lta, mutta 1D-skannauksessa se oli puolisuora φ₁ ≥ +0.505. 2D:ssä se todennäköisesti on puolitaso, jonka raja riippuu φ₃:sta — ei aidosti 2-ulotteinen.

Siksi tason 1 jaottelu tarkempiin tyyppeihin vaatisi **rajakäyrän analyysin** (esim. jokaisen rivin threshold-arvon estimointi). Tämä on kuitenkin toissijaista nyt.

## 5. Suositukset seuraavaksi

### Ensisijainen: **(C) topologiaverifiointi**

Flatness-maisema on nyt kartoitettu riittävän hyvin. Seuraava kriittinen askel on varmistaa, että kompleksi on aidosti S⁴. Tämä vaaditaan ennen kuin Regge-toiminnon stationaarisuutta (D) voidaan tulkita oikein.

Konkreettinen koodi:
- Laske jokaisen 8 kärjen linkin homologia (onko S³?)
- Laske kompleksin Betti-luvut b₁, b₂, b₃
- Tarkista χ = 2 (vahvistettu) **ja** b₁ = b₂ = b₃ = 0

### Toissijainen: **tarkenna tangenssipisteet**

Aja tiheä 2D-skannaus (esim. 201×201) vain alueella `(φ₁, φ₃−π) ∈ [+0.03, +0.06] × [−0.5, +0.5]` ja vastaavasti `(P1,P4,P5)`:n ympärillä. Tavoite: ratkaista, ovatko nämä 0D-tangensseja vai ohuita 1D-viivoja. Tämä on nopea ajo ja ratkaisee tason 3 luokittelun.

### Kolmas: **tunnista universaalien rajojen geometrinen merkitys**

Arvot **−0.44919** ja **+0.50174** ovat geometrisia vakioita. Yritä löytää niille analyyttinen muoto vertaamalla dihedral-kulmiin: esim. onko −0.44919 = −arctan(x) jollekin yksinkertaiselle x:lle? Tai liittyykö se kulmaan θ = arccos(1/4) ≈ 1.318 (joka esiintyi aiemmin `026`-`028`-vaiheissa)? Jos löydät kaavan, se avaa tien analyyttiseen hallintaan.

## Yhteenveto

Olemme nyt tilanteessa, jossa:

1. **Flatness-maisema on kartoitettu**: kaksi universaalia rajaa, yksi uusi tangenssi, kolme hierarkiatasoa
2. **Siirtosymmetria ei ole globaali** — sekoittuu vinon flatness-rajan kanssa
3. **(P1,P3,P4):n 1D-viiva kaltevuudella 0.845** on uusi, ei-triviaali rakenne
4. **Topologiaverifiointi (C) on nyt akuutein puuttuva palanen**

Kirjoitanko **(C) topologiaverifiointi -koodin** seuraavaksi? Se on itsenäinen, nopea ajaa, ja antaa vastauksen siihen, onko kompleksi aidosti S⁴ — mikä on metodologinen edellytys kaikelle jatkolle.
