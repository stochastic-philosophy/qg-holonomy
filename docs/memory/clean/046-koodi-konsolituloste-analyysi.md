# 046-koodi-konsolituloste-analyysi — Analyysi (A+B): Sama 4 uutta flatia (φ₁−φ₃) ja 3-vaiheinen φ₁-faasikaavio

Attachments: 046-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_004_(A)_two_perturbations_+_(B)_phi_1-scan.ipynb

## Prompt
[046-koodi-konsolituloste.md]
Liiteenä tulokset.

## Content
# Konsolitulosteen analyysi — (A) ja (B) valmiit

Tulokset ovat erinomaisia ja paljastavat rakenteen, joka menee selvästi pidemmälle kuin `CURRENT_STATE`:n karkea kuva. Käyn läpi osioittain ja ehdotan konkreettisia jatkoaskelia.

## 1. Baseline vahvistettu

8/8 flat-kolmiota, täsmälleen `CURRENT_STATE`:n lista, kaikki δ ≈ 0 (suurin poikkeama 1.87e-14). Tämä vahvistaa, että geometria ja koodi on rekonstruoitu oikein.

## 2. (A) Perturbaatiot — molemmat antavat *saman* 4 uutta ja 2 kadonnutta

Tämä on tärkein uusi löydös:

| | `φ₁ − 0.5` | `φ₃ + 0.5` |
|---|---|---|
| Uudet flatit | (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) | **samat 4** |
| Kadonneet | (A,B,P3), (O,P1,P3) | **samat 2** |
| δ(O,P1,P3) | **+0.0486** | **+0.0486** (identtinen!) |
| δ(A,B,P3) | −0.125 | −0.332 (eri) |

**Tulkinta:** Kahden eri perturbaation (eri kulma, eri suunta) päätyminen *samaan* flat-kolmiojoukkoon ei ole sattumaa. Se viittaa siihen, että flatness riippuu jostakin **kombinaatiosta** `φ₁ − φ₃` (tai sen kaltaisesta), ei yksittäisistä kulmista.

Tämä näkyy suoraan δ(O,P1,P3):n identtisyydestä:
- Perturbaatio 1: `φ₁ − φ₃ = −0.5 − π`
- Perturbaatio 2: `φ₁ − φ₃ = 0 − (π + 0.5) = −π − 0.5`

**Sama arvo → sama δ.** Lineaarinen approksimaatio: ∂δ/∂φ₁ = −∂δ/∂φ₃, joten δ riippuu φ₁ − φ₃:stä.

δ(A,B,P3):lle sen sijaan ∂δ/∂φ₁ = +0.25 ja ∂δ/∂φ₃ = −0.664 — eri suuruusluokkaa, joten (A,B,P3):n flatness riippuu eri kombinaatiosta (todennäköisesti sekä φ₁ että φ₃ vaikuttavat erikseen 4-simplikaatioiden kautta).

## 3. (B) φ₁-skannaus — flatness-lokus on **joukko puolisuoria**, ei pisteitä

Skannaus paljastaa selkeän "vaihekaavion". 19/40 kolmiota on flat jossakin φ₁ ∈ [−1, +1]:ssä. Luokittelu:

**Aina flat (2 kpl):** (A,B,O), (A,B,P2) — riippumattomia φ₁:stä.

**Puolisuora φ₁ ≥ c (5 kpl):**
- (A,B,P3): φ₁ ≥ −0.44
- (O,P1,P3): φ₁ ≥ −0.45
- (A,B,P1), (A,B,P4), (A,B,P5): φ₁ ≥ +0.505

**Puolisuora φ₁ ≤ c (7 kpl):**
- (A,O,P4), (B,O,P4), (O,P3,P4): φ₁ ≤ −0.45
- (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5): φ₁ ≤ +0.50

**Kaksi puolisuoraa (1 kpl):**
- (O,P1,P4): φ₁ ≤ −0.45 **tai** φ₁ ≥ +0.50

**Eristetyt kosketukset (2 kpl skannauksessa):**
- (P1,P3,P4): φ₁ ∈ [−0.45, −0.44] (2 hilapistettä), tarkennettu min |δ| = 0 pisteessä φ₁ ≈ **−0.4450**
- (P1,P4,P5): φ₁ ∈ [+0.50, +0.505], tarkennettu min |δ| = 1.78e-15 pisteessä φ₁ ≈ **+0.5044**

**"Kissing"-tapaukset (2 kpl, eivät ylitä 1e-6 kynnyksen hilalla mutta tarkennettu min paljastaa):**
- (A,P1,P4), (B,P1,P4): tarkennettu min |δ| = **5.79e-10** pisteessä φ₁ ≈ **+0.0445**

Tämä 5.79e-10 on hyvin lähellä nollaa, mutta ei aivan (muut flat-pisteet antavat 0 tai ~1e-15). Se on **todennäköisesti aito kosketus** — mutta ansaitsee vahvistuksen tiheämmällä hilalla.

## 4. Kriittiset raja-arvot — ne **pariutuvat**

Katso rajoja:

| Raja | Mitä tapahtuu |
|---|---|
| **φ₁ ≈ −0.45** | (O,P1,P3) tulee flatiksi; (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) lakkaavat olemasta flat |
| **φ₁ ≈ −0.44** | (A,B,P3) tulee flatiksi; (P1,P3,P4) koskettaa flatnessia |
| **φ₁ ≈ +0.50** | (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5) lakkaavat; (O,P1,P4) alkaa toisen puolisuoran |
| **φ₁ ≈ +0.505** | (A,B,P1), (A,B,P4), (A,B,P5) tulevat; (P1,P4,P5) koskettaa flatnessia |

**Tärkein havainto:** rajapisteillä **flat-kolmioiden määrä ei ole konservoitunut**. Esim. φ₁ = −0.5 → 10 flat, φ₁ = −0.4 → 8 flat. Siirtymä −0.45:n yli pudottaa 4 ja nostaa 1 (net −3); siirtymä −0.44:n yli nostaa 1.

Tämä on **vahva evidenssi sille, että flatness-lokus on aidosti 1-ulotteinen monisto φ-avaruudessa** — useat kolmiot jakavat samat kriittiset arvot geometrisen rakenteen kautta, eikä kyse ole eristetyistä pisteistä.

## 5. Konfiguraatioiden "vaihekaavio"

Laskemalla yhteen saadaan kolme selkeää vaihetta:

| φ₁-alue | Flat-kolmioiden määrä | Huomio |
|---|---|---|
| [−1.0, −0.45) | **10** | "P4/P5-rikas" tila |
| (−0.45, +0.50) | **8** | **baseline** (identtinen alkuperäisen kanssa) |
| (+0.505, +1.0] | **8** | "AB-rikas" tila — **kaikki 5 (A,B,Pⱼ) flat!** |

Korkealla φ₁:llä kaikki särmän AB sisältävät kolmiot ovat flat — selvästi erityinen geometrinen konfiguraatio. Matalalla φ₁:llä P4/P5-kolmiot dominoivat. Nämä kaksi "maksimaalista" tilaa ovat eri kolmiojoukoilla, mutta sama määrä (paitsi matalalla on 10).

## 6. Suositukset jatkosta

### Välitön (seuraava Colab-ajo): **kriittisten pisteiden tarkka root-finding**

Hilan resoluutio (0.005) ei riitä. Kirjoita funktio, joka `scipy.optimize.brentq`:llä löytää jokaisen transition tarkan φ₁*-arvon käyttämällä |δ(φ₁*)| = 0 -ehtoa. Tavoite: löytää, ovatko rajat −0.45 ja −0.44 **sama** luku (esim. −π/7 ≈ −0.449) vai aidosti eri, ja samoin +0.50/+0.505. Jos ne ovat sama luku, se paljastaa geometrisen symmetrian.

### Toinen prioriteetti: **2D-skannaus (φ₁, φ₃)**

Koska (A)-osiossa näkyi vahva viittaus φ₁ − φ₃ -symmetriaan, 2D-skannaus paljastaisi:
- Onko (O,P1,P3):n flatness-lokus aidosti suora `φ₁ − φ₃ = c` tasossa?
- Ovatko muut "puolisuorat" itse asiassa **vinot viivat** 2D-avaruudessa (jotka φ₃ = π -leikkauksella näyttävät vaakasuorilta)?

Tämä on **ratkaiseva testi monistohypoteesille**: jos 2D-skannaus näyttää suoria tai käyriä, flatness-lokus on aidosti monisto. Jos se näyttää hajanaisilta pisteiltä, monisto-hypoteesi kumoutuu.

### Kolmas prioriteetti: **(C) topologiaverifiointi**

`CURRENT_STATE`:n kohta (C) — Betti-luvut ja kärkien linkit — on edelleen tekemättä. Se on **metodologisesti välttämätön**, ennen kuin siirrytään (D):hen eli Regge-toiminnon stationaarisuuteen. Muuten stationaaripiste voi olla artefakti väärästä topologiasta.

### Neljäs: **vahvista "kissing"-tapaus φ₁ ≈ 0.0445**

Aja tiheä skannaus (esim. 10 001 pistettä) φ₁ ∈ [0.04, 0.05] ja katso, onko |δ(A,P1,P4)| aidosti nolla jossakin pisteessä vai saavuttaako se minimin 5.79e-10 (joka olisi "melkein-nolla" mutta ei aivan). Tämä ratkaisee, onko kyseessä aito kosketus vai numeerinen artefakti.

## Yhteenveto

Olemme nyt tilanteessa, jossa:

1. **Flatness ei ole satunnaista** — se on geometrisesti strukturoitua (puolisuorat, symmetriat, jaetut kriittiset pisteet)
2. **φ₁ − φ₃ -symmetria** on vahva kandidaatti yhdeksi mekanismiksi (O,P1,P3):lle, mutta ei kaikille kolmioille
3. **"Vaihekaavio"** on selkeä: 10 → 8 → 8 flat-kolmiota φ₁:n funktiona

Seuraavaksi ehdotan **kriittisten pisteiden tarkkaa root-finding -ajoa** (nopea, suoraan jatkoa tälle) ja sen jälkeen **2D-skannausta (φ₁, φ₃)** — se ratkaisee monisto-hypoteesin kertaheitolla. Kirjoitanko nämä kaksi Colab-koodia?
