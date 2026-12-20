# 046-koodi-konsolituloste-analyysi — Analyysi (A+B): Sama 4 uutta flatia (φ₁−φ₃) ja 3-vaiheinen φ₁-faasikaavio

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_004_(A)_two_perturbations_+_(B)_phi_1-scan.ipynb

## Content
Lauri Arvilommi:
[046-koodi-konsolituloste.md]
Liiteenä tulokset.

---

Deepseek:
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

---

Deepseek-ajattelu:
The user ran the code and got results. Let me analyze carefully.

Baseline confirmed 8 flats. Good.

(A) Both perturbations give 10 flats, 4 new, 2 lost. Interesting - both perturbations (phi1-0.5 and phi3+0.5) give the SAME 4 new flats: (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4). And the SAME 2 lost: (A,B,P3) and (O,P1,P3).

Wait but δ values differ:

phi1-0.5: (A,B,P3) δ = -0.125, (O,P1,P3) δ = +0.0486

phi3+0.5: (A,B,P3) δ = -0.332, (O,P1,P3) δ = +0.0486

Interesting - (O,P1,P3) has the same δ in both perturbations! That's suspicious. Let me look at the scan.

Scan results are very revealing! Let me look at intervals:

Baseline φ₁ = 0. Looking at intervals:

(A,B,P3): flat on [-0.44, +1.0] → at φ₁=0 this is flat ✓. Perturbs to -0.5 which is OUTSIDE interval → lost

(O,P1,P3): flat on [-0.45, +1.0] → at φ₁=0 flat ✓. Perturbs to -0.5 which is outside → lost

Both lost because -0.5 is below the interval start. Good.

New flats at φ₁ = -0.5:

(A,O,P4): flat on [-1.0, -0.45] ✓

(B,O,P4): flat on [-1.0, -0.45] ✓

(O,P1,P4): flat on [-1.0, -0.45] and [+0.5, +1.0] → -0.5 in first interval ✓

(O,P3,P4): flat on [-1.0, -0.45] ✓

So all 4 new flats exist because φ₁ = -0.5 falls in their flat intervals. Great!

For φ₃+0.5 perturbation (φ₃ = π + 0.5, φ₁ unchanged at 0): the total flat count is 10 with same new flats! But wait - if φ₁ = 0 unchanged, why did (A,O,P4) appear? Let me think...

Hmm, wait. The (A) section computes NEW flats relative to baseline 8. In φ₃+0.5 case, φ₁ stays at 0. So (A,O,P4) should NOT be flat since (A,O,P4) requires φ₁ ∈ [-1, -0.45]. Unless changing φ₃ affects the flatness of (A,O,P4).

Actually, this makes sense! The flatness condition for (A,O,P4) might depend on φ₁ AND φ₃ together. If the constraint is something like φ₁ + φ₃ = const or similar, changing either can give flatness.

Actually let me look at the interval boundaries more carefully:

(A,B,P3) flat on [-0.44, +1.0] in φ₁ scan

(O,P1,P3) flat on [-0.45, +1.0] in φ₁ scan

The transition points: -0.44 and -0.45. These are interesting - both around -0.45.

For (A,O,P4), (B,O,P4), (O,P3,P4): flat on [-1.0, -0.45]. Transition at -0.45.
For (O,P1,P4): flat on [-1.0, -0.45] and [+0.5, +1.0]. Two intervals!

This looks like the flatness condition involves something like φ₁ + φ₃ = const (mod something). Let me think...

Actually the flat triangles in baseline:

(A,B,P2): ALWAYS flat (φ₁ independent)

(A,B,O): ALWAYS flat

(A,B,P3): flat when φ₁ ≥ -0.44

(A,O,P5): flat when φ₁ ≤ +0.5

(B,O,P5): flat when φ₁ ≤ +0.5

(O,P1,P3): flat when φ₁ ≥ -0.45

(O,P1,P5): flat when φ₁ ≤ +0.5

(O,P4,P5): flat when φ₁ ≤ +0.5

Hmm, but this is a 1D scan in φ₁ only. The dependence on φ₃ and other angles is implicit.

New flat triangles found in scan:

(A,B,P1): flat on [+0.505, +1.0]

(A,B,P4): flat on [+0.505, +1.0]

(A,B,P5): flat on [+0.505, +1.0]

(A,O,P4): flat on [-1.0, -0.45]

(B,O,P4): flat on [-1.0, -0.45]

(O,P1,P4): flat on [-1.0, -0.45] and [+0.5, +1.0]

(O,P3,P4): flat on [-1.0, -0.45]

(P1,P3,P4): flat on [-0.45, -0.44] (2 pts, tiny interval!)

(P1,P4,P5): flat on [+0.5, +0.505] (1 pt, tiny interval!)

The two triangles (P1,P3,P4) and (P1,P4,P5) are flat only at isolated points (within tolerance). These are likely "touch" events - either real isolated flat points or numerically near-flat.

Wait, refined minima shows:

(P1,P3,P4) at φ₁ = -0.445035, |δ| = 0.0000e+00 - truly flat!

(P1,P4,P5) at φ₁ = +0.504388, |δ| = 1.7764e-15 - truly flat!

These are isolated flat points (touching events).

Interesting new observation: (A,P1,P4) and (B,P1,P4) have refined minima:

at φ₁ = +0.044470, |δ| = 5.7892e-10

But they didn't show up as INTERVALS or as "becoming flat" - they showed up in the "refined minima" list because |δ|_grid < 1e-2 at some point. And indeed, |δ| goes down to 5.79e-10 at φ₁ = +0.0445, but this is not zero - so they are "kissing zero" but not exactly flat. Very close though! 5.79e-10 is way below tolerance 1e-6. Hmm, wait, the tolerance FLAT_THR = 1e-6 and 5.79e-10 < 1e-6, so if the grid had a point at 0.0445 they would be classified as flat. But the grid was 401 pts spanning -1 to +1 with spacing 0.005, so 0.0445 is between grid points.

Wait, the classification showed flat_pts = 0 for (A,P1,P4)? No, it's not in the list at all! Let me re-check. The list of "triangles that become flat somewhere" includes... hmm, (A,P1,P4) and (B,P1,P4) are NOT in that list. But they ARE in the refined minima list. That means at the grid points, |δ| is never < 1e-6 (which is why they're not in the classification list as flat), but the refined minimum goes down to 5.79e-10.

So these are triangles that get very close to flat but don't quite reach it on the grid, and the true minimum is 5.79e-10 which is < 1e-6!

Hmm, but 5.79e-10 is not exactly zero like the other cases (which are 0.000e+00 or ~1e-15). This might be:

A genuine near-flat configuration (could be exact flatness with a slight numerical issue)

A real minimum that doesn't quite reach zero

The value 5.79e-10 is suspicious - too close to zero to be a "real" non-zero minimum in floating point. But it's not as clean as the other cases. It's worth investigating.

Actually wait - looking at the min|δ| column in the classification list:

(A,P1,P4) and (B,P1,P4) don't appear in classification list because flat_pts = 0 (never < 1e-6 on grid).

But refined minima shows 5.79e-10 < 1e-6, so if refined, they'd be flat! This is an interesting near-flat case.

Wait, actually let me re-check the refined minima list. The condition for the loop is if av[j] >= 1e-2: continue. So any triangle with min|δ|_grid < 1e-2 (but not necessarily < 1e-6) enters the refined loop. So (A,P1,P4) and (B,P1,P4) had grid min < 1e-2 but not < 1e-6, and the refined scan shows they actually touch ~5.79e-10.

That's a NEW finding! Two more triangles "touch" flatness at isolated points around φ₁ = +0.0445.

Wait, let me re-read: refined minima condition is if av[j] >= 1e-2: continue. So if grid min is between 1e-6 and 1e-2, they enter refined loop but were classified with flat_pts=0.

OK so (A,P1,P4) and (B,P1,P4): grid min between 1e-6 and 1e-2, refined min = 5.79e-10. Very interesting near-flat case!

Hmm, 5.79e-10 is quite precisely zero-ish. But why 5.79e-10 instead of exactly 0 like the others? Because minimize_scalar has xatol=1e-9, so the returned x might not be the exact root. The function is |δ|, and near a minimum it's V-shaped (if δ crosses zero), so bounded minimization can have error ~xatol.

Actually 5.79e-10 is very small - could well be exact flatness with slight numerical error. Worth flagging as possible flat.

Let me also note: for (A,P1,P4), is it possible that there's a genuine flat condition that wasn't captured because the grid resolution wasn't fine enough? The minimum is 5.79e-10 which is < 1e-6 (FLAT_THR). So at the exact point, it IS flat by our criterion. But it's a single isolated point (a "touch" event).

So the total picture for φ₁ scan:

ALWAYS flat (all 401 pts): 3 triangles - (A,B,O), (A,B,P2), and... wait, only 2!
Looking again: (A,B,O) ALWAYS_FLAT, (A,B,P2) ALWAYS_FLAT. What about... let me count.

Actually wait, I need to recount. Baseline has 8 flats:
(A,B,O), (A,B,P2), (A,B,P3), (A,O,P5), (B,O,P5), (O,P1,P3), (O,P1,P5), (O,P4,P5)

In scan:

(A,B,O): ALWAYS_FLAT ✓

(A,B,P2): ALWAYS_FLAT ✓

(A,B,P3): INTERVALS [-0.44, +1.0] - 288/401 pts

(A,O,P5): INTERVALS [-1.0, +0.5] - 301/401 pts

(B,O,P5): INTERVALS [-1.0, +0.5] - 301/401 pts

(O,P1,P3): INTERVALS [-0.45, +1.0] - 290/401 pts

(O,P1,P5): INTERVALS [-1.0, +0.5] - 301/401 pts

(O,P4,P5): INTERVALS [-1.0, +0.5] - 301/401 pts

Great, all 8 explained.

New triangles in scan:

(A,B,P1): INTERVALS [+0.505, +1.0]

(A,B,P4): INTERVALS [+0.505, +1.0]

(A,B,P5): INTERVALS [+0.505, +1.0]

(A,O,P4): INTERVALS [-1.0, -0.45]

(B,O,P4): INTERVALS [-1.0, -0.45]

(O,P1,P4): INTERVALS [-1.0, -0.45] and [+0.5, +1.0]

(O,P3,P4): INTERVALS [-1.0, -0.45]

(P1,P3,P4): INTERVALS [-0.45, -0.44] (2 pts)

(P1,P4,P5): INTERVALS [+0.5, +0.505] (1 pt)

Plus refined:

(A,P1,P4): touch at φ₁ ≈ +0.0445, |δ| = 5.79e-10

(B,P1,P4): touch at φ₁ ≈ +0.0445, |δ| = 5.79e-10

So total flat-relevant triangles in scan: 8 baseline + 9 new + 2 touches = 19 triangles out of 40.

Interesting structure! Let me look at boundaries:

-0.45 (boundary for (O,P1,P3), (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4))

-0.44 (boundary for (A,B,P3), (P1,P3,P4) upper)

+0.5 (boundary for (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5), (O,P1,P4))

+0.505 (boundary for (A,B,P1), (A,B,P4), (A,B,P5), (P1,P4,P5))

These boundaries cluster around -0.45/-0.44 and +0.50/+0.505. Very close!

The pair (-0.45, -0.44) - difference 0.01. And (+0.5, +0.505) - difference 0.005. These are within grid resolution (0.005).

So it looks like there's a critical value around -0.445 and +0.5025.

What are these values? Let me think about the geometry. The flatness condition likely involves φ₁ + φ₃ = const or similar. Baseline φ₃ = π. If φ₁ = -π/... hmm, -0.445 ≈ -π/7. Hmm. Or -φ₃/... Let me think.

Actually maybe the flatness condition is something like φ₁ + φ_j = 2π/n. Or maybe the flat triangles have some specific "sum" constraint.

Wait, the phases are: φ₁ = 0, φ₂ = π/2, φ₃ = π, φ₄ = 4π/3, φ₅ = 5π/3.

Hmm, differences: φ₃ - φ₂ = π/2. φ₃ - φ₄ = π - 4π/3 = -π/3. φ₃ - φ₅ = π - 5π/3 = -2π/3.

Actually, let me consider the flatness condition for e.g. (A,B,P3). The triangle has vertices A, B, P3. The vertex positions:

A = (1,0,0,0)

B = (0,1,0,0)

P3 = (27, 27, cos(π), sin(π)) = (27, 27, -1, 0)

Hmm, so P3 has w=0 when φ₃ = π. The triangle (A,B,P3) is flat in baseline. When does it stop being flat?

If we vary φ₁ (which is P1's angle), P3 stays at (27, 27, -1, 0). But wait, P1's angle changes, and the flatness of (A,B,P3) depends on P1? That can't be - P1 is not in the triangle (A,B,P3).

Wait, but the flatness δ_t for a triangle t = 2π - sum of dihedral angles of 4-simplices containing t. The 4-simplices containing (A,B,P3) are:

(O,A,B,P2,P3): contains (A,B,P3)

(O,A,B,P3,P4): contains (A,B,P3)

(O,A,P1,P2,P3): contains (A,B,P3) - wait no, contains (A,P1,P2,P3) which contains (A,B,P3)? No, it doesn't contain B.

Let me re-check. Triangle (A,B,P3) is contained in 4-simplices that have both A, B, and P3:

(O,A,B,P2,P3): yes

(O,A,B,P3,P4): yes

(A,B,P1,P2,P3): yes

(A,B,P1,P3,P4): yes

(A,B,P1,P4,P5): no (doesn't have P3)

So 4 simplices contain (A,B,P3). Each contributes a dihedral angle at the "opposite edge" to (A,B,P3).

For (O,A,B,P2,P3): opposite vertices are O and P2. The dihedral angle is at edge OP2... no wait, dihedral angle of a 4-simplex at a triangle: In 4D, a triangle's dihedral angle is between the two tetrahedra sharing the triangle inside the 4-simplex. The 4-simplex has two tetrahedra containing (A,B,P3): (A,B,P3,O) and (A,B,P3,P2). The dihedral angle is between these two tetrahedra.

OK anyway, the important thing is that the flatness DOES depend on φ₁ through the simplices containing P1 as an "extra" vertex. When φ₁ = 0 (baseline), (A,B,P3) is flat. When φ₁ < -0.44, it's not flat. When φ₁ > -0.44, it's flat again.

Interesting - so the flatness depends on φ₁ smoothly, and at φ₁ ≈ -0.44 there's a transition. This suggests the dihedral sum varies smoothly with φ₁ and crosses 2π at -0.44.

So: flatness locus in φ₁-space is genuinely a manifold. For (A,B,P3), it's the half-line φ₁ ∈ [-0.44, ∞) (at least within [-1, 1]). At the boundary, δ goes through zero smoothly.

But wait, on the "not flat" side (φ₁ < -0.44), δ ≠ 0. So (A,B,P3) is "flat only for φ₁ ≥ -0.44". What happens at φ₁ → -∞? δ might stay small but not zero, or grow.

Actually for a single triangle, the flatness locus is a 1D submanifold (in the full φ-space), which intersects the φ₁-axis at specific points/intervals.

For (A,B,P3), the flat locus is φ₁ ∈ [-0.44, ∞). That's a HALF-LINE. That's interesting - why is it not a closed interval?

Actually, at the boundary -0.44, δ crosses zero. If δ goes negative on one side and positive on the other, or if it's tangent... looking at the output:

text
around -0.4400: δ = -1.719e-02 → +7.017e-14
So at φ₁ = -0.44 grid point, δ = 7.017e-14 ≈ 0 (flat). One grid step below (φ₁ = -0.445), δ = -1.719e-02. So δ goes from -0.017 to 0 in one step. So δ crosses through zero at exactly -0.44 (or very close). Actually it seems δ is exactly zero AT -0.44 and negative just below. So the flatness is "closed" at -0.44 on the low side.

For (O,P1,P3): similar. At -0.45: δ = 0, at -0.455: δ = +0.0445. So crossing at -0.45.

These two boundaries (-0.44 and -0.45) differ by 0.01 which is 2 grid steps. Interesting - so they might actually be the SAME root but with different numerical precision, OR they might be distinct roots.

Hmm. Actually since these are two different triangles, they likely have distinct flatness loci. But the fact that they're close (-0.44 vs -0.45) suggests the flatness conditions are related.

Let me look at the "new" triangles near these boundaries:

(A,O,P4): flat on [-1.0, -0.45] (boundary at -0.45)

(B,O,P4): flat on [-1.0, -0.45]

(O,P1,P4): flat on [-1.0, -0.45] and [+0.5, +1.0]

(O,P3,P4): flat on [-1.0, -0.45]

So at φ₁ = -0.45, (O,P1,P3) transitions from flat to not-flat (going down), and (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) transition from not-flat to flat.

Interesting! So the boundary at -0.45 seems SHARED between (O,P1,P3) [going out of flat] and 4 other triangles [going into flat].

Similarly at -0.44, (A,B,P3) goes out of flat (moving down) and (P1,P3,P4) touches flat (only at 2 pts).

And at +0.5, (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5) go out of flat (moving up), and (O,P1,P4) goes into flat (starts its second interval).

At +0.505, (A,B,P1), (A,B,P4), (A,B,P5) go into flat, and (P1,P4,P5) touches flat.

So there's a nice pairing: at each boundary, some triangles lose flatness and others gain flatness simultaneously. This is VERY suggestive of the "monodromy"/"singularity crossing" picture - the total number of flat triangles stays roughly conserved, or at least the flatness condition is shared.

Total flat triangles at various φ₁ values:

φ₁ = 0 (baseline): 8

φ₁ = -0.7: let me count. Let's see which are flat:

(A,B,O): always

(A,B,P2): always

(A,B,P3): flat if φ₁ ≥ -0.44, so no

(A,B,P4): flat if φ₁ ≥ 0.505, so no

(A,B,P5): flat if φ₁ ≥ 0.505, so no

(A,O,P4): flat if φ₁ ≤ -0.45, so yes

(A,O,P5): flat if φ₁ ≤ 0.5, so yes

(B,O,P4): flat if φ₁ ≤ -0.45, yes

(B,O,P5): flat if φ₁ ≤ 0.5, yes

(O,P1,P3): flat if φ₁ ≥ -0.45, no

(O,P1,P4): flat if φ₁ ≤ -0.45 or φ₁ ≥ 0.5, yes (first interval)

(O,P1,P5): flat if φ₁ ≤ 0.5, yes

(O,P3,P4): flat if φ₁ ≤ -0.45, yes

(O,P4,P5): flat if φ₁ ≤ 0.5, yes

Count: (A,B,O), (A,B,P2), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5) = 10 flats!

φ₁ = +0.7:

(A,B,O): always ✓

(A,B,P1): φ₁ ≥ 0.505 ✓

(A,B,P2): always ✓

(A,B,P3): φ₁ ≥ -0.44 ✓

(A,B,P4): φ₁ ≥ 0.505 ✓

(A,B,P5): φ₁ ≥ 0.505 ✓

(A,O,P4): φ₁ ≤ -0.45, no

(A,O,P5): φ₁ ≤ 0.5, no

(B,O,P4): φ₁ ≤ -0.45, no

(B,O,P5): φ₁ ≤ 0.5, no

(O,P1,P3): φ₁ ≥ -0.45 ✓

(O,P1,P4): φ₁ ≤ -0.45 or ≥ 0.5, yes (second interval) ✓

(O,P1,P5): φ₁ ≤ 0.5, no

(O,P3,P4): φ₁ ≤ -0.45, no

(O,P4,P5): φ₁ ≤ 0.5, no

Count: (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4) = 8 flats!

Interesting - so at φ₁ = +0.7, there are 8 flats again, but different ones!

At φ₁ = 0 (baseline): 8 flats
At φ₁ = -0.7: 10 flats
At φ₁ = +0.7: 8 flats

Hmm, actually let me recount at -0.7:
Flat conditions:

(A,B,O): always ✓

(A,B,P1): ≥ 0.505, no

(A,B,P2): always ✓

(A,B,P3): ≥ -0.44, no

(A,B,P4): ≥ 0.505, no

(A,B,P5): ≥ 0.505, no

(A,O,P4): ≤ -0.45, yes ✓

(A,O,P5): ≤ 0.5, yes ✓

(B,O,P4): ≤ -0.45, yes ✓

(B,O,P5): ≤ 0.5, yes ✓

(O,P1,P3): ≥ -0.45, no

(O,P1,P4): ≤ -0.45 or ≥ 0.5, yes ✓

(O,P1,P5): ≤ 0.5, yes ✓

(O,P3,P4): ≤ -0.45, yes ✓

(O,P4,P5): ≤ 0.5, yes ✓

Count: (A,B,O), (A,B,P2), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5) = 10 flats

Yes 10 flats at φ₁ = -0.7. Interesting.

So the flatness count is 10 → 8 → 8 as φ₁ goes from -0.7 to 0 to +0.7 (with the transitions at -0.45 and +0.5 roughly).

Wait, in the transition from -0.7 to 0 (baseline):

Lost: (A,O,P4), (B,O,P4), (O,P3,P4) at -0.45 (3 flats lost)

Gained: (A,B,P3), (O,P1,P3) at -0.44/-0.45 (2 flats gained)

Net: -1, from 10 to 9? But baseline is 8.

Hmm, let me recheck. Between -0.5 and 0:

φ₁ passes -0.45: (O,P1,P3) becomes flat (moving up), (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) become non-flat... wait (O,P1,P4) is flat on [-1.0, -0.45] AND [+0.5, +1.0], so between -0.45 and +0.5 it's NOT flat. So at -0.45 (moving up), (O,P1,P4) goes from flat to non-flat.

Losses at -0.45: (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) = 4 losses
Gains at -0.45: (O,P1,P3) = 1 gain

Wait, (O,P1,P3) flat on [-0.45, +1.0]. So moving up past -0.45, it becomes flat. Gain of 1.

Net change at -0.45: -4 + 1 = -3.

At φ₁ = -0.5 (before -0.45): 10 flats (as counted)
At φ₁ = -0.4 (after -0.45): 10 - 3 = 7 flats? Let me verify.

φ₁ = -0.4:

(A,B,O): ✓

(A,B,P1): no

(A,B,P2): ✓

(A,B,P3): ≥ -0.44, yes ✓ (since -0.4 > -0.44)

(A,B,P4): no

(A,B,P5): no

(A,O,P4): ≤ -0.45, no

(A,O,P5): ≤ 0.5, yes ✓

(B,O,P4): ≤ -0.45, no

(B,O,P5): ≤ 0.5, yes ✓

(O,P1,P3): ≥ -0.45, yes ✓

(O,P1,P4): ≤ -0.45 or ≥ 0.5, no

(O,P1,P5): ≤ 0.5, yes ✓

(O,P3,P4): ≤ -0.45, no

(O,P4,P5): ≤ 0.5, yes ✓

Count: (A,B,O), (A,B,P2), (A,B,P3), (A,O,P5), (B,O,P5), (O,P1,P3), (O,P1,P5), (O,P4,P5) = 8 flats

So at φ₁ = -0.4, we have 8 flats. Wait, at -0.5 we had 10, at -0.4 we have 8, so net -2. But I computed -3 + 1 = -2 above. Yes, matches (-4 losses, +1... wait I said +1 for (O,P1,P3), that's 4-1=3 losses... let me recheck.

At -0.5: (O,P1,P3) is flat? φ₁ = -0.5 < -0.45, so NO, not flat.
At -0.4: (O,P1,P3) is flat? -0.4 > -0.45, YES flat.
So (O,P1,P3) is GAINED going from -0.5 to -0.4. +1.

At -0.5: (A,O,P4) is flat? φ₁ = -0.5 ≤ -0.45, YES.
At -0.4: (A,O,P4) is flat? -0.4 > -0.45, NO.
So (A,O,P4) is LOST. -1.

Similar for (B,O,P4), (O,P1,P4), (O,P3,P4): each lost. -4 total.

Net: -4 + 1 = -3. From 10 to 7?

But I counted 8 at -0.4. Contradiction!

Let me recount at -0.5:

(A,B,O): ✓

(A,B,P1): ≥ 0.505, no

(A,B,P2): ✓

(A,B,P3): ≥ -0.44, NO (-0.5 < -0.44)

(A,B,P4): no

(A,B,P5): no

(A,O,P4): ≤ -0.45, yes ✓ (since -0.5 < -0.45)

(A,O,P5): ≤ 0.5, yes ✓

(B,O,P4): ≤ -0.45, yes ✓

(B,O,P5): ≤ 0.5, yes ✓

(O,P1,P3): ≥ -0.45, NO

(O,P1,P4): ≤ -0.45 or ≥ 0.5, yes ✓ (first interval)

(O,P1,P5): ≤ 0.5, yes ✓

(O,P3,P4): ≤ -0.45, yes ✓

(O,P4,P5): ≤ 0.5, yes ✓

Count: (A,B,O), (A,B,P2), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5) = 10 flats. OK.

At -0.4, count: 8 flats as above.

Difference: 10 - 8 = 2, so 2 losses net. But I said 4 losses + 1 gain = 3 losses.

Let me re-examine (O,P1,P4). At -0.5: yes flat. At -0.4: no flat? Wait, "flat on [-1.0, -0.45] and [+0.5, +1.0]". At -0.4, it's neither ≤ -0.45 nor ≥ 0.5, so not flat. Correct.

(O,P3,P4): ≤ -0.45. At -0.5 yes, at -0.4 no. Lost.

(A,O,P4): ≤ -0.45. At -0.5 yes, at -0.4 no. Lost.
(B,O,P4): same. Lost.

That's 4 losses.

(O,P1,P3): ≥ -0.45. At -0.5 no, at -0.4 yes. Gain.

(A,B,P3): ≥ -0.44. At -0.5 no, at -0.4 yes (-0.4 > -0.44). Gain!

I missed (A,B,P3). So 2 gains.

Net: -4 + 2 = -2. From 10 to 8. Matches!

OK so at φ₁ = -0.4, we have 8 flats, same count as baseline φ₁ = 0.

And at φ₁ = -0.5 we have 10 flats.
At φ₁ = -0.44/-0.45 we have transitions.

Wait, but between -0.5 and -0.4 we pass through -0.45 and -0.44. Let's see:

At -0.45 exactly: (O,P1,P3) becomes flat (its boundary). (A,O,P4), (B,O,P4), (O,P3,P4) cease to be flat (their boundary is ≤ -0.45, so at -0.45 they're flat, but just above they're not).

Hmm, interval definitions: "flat on [-1.0, -0.45]" means closed interval? Or is -0.45 the last flat point?

For (A,O,P4): flat on [-1.0, -0.45]. So at φ₁ = -0.45, flat. At -0.45+ε, not flat.
For (O,P1,P3): flat on [-0.45, +1.0]. So at φ₁ = -0.45, flat. At -0.45-ε, not flat.

So at exactly φ₁ = -0.45, both (A,O,P4) and (O,P1,P3) are flat, giving an "extra" flat triangle.

But close to -0.45 (just above), we lose (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) and gain (O,P1,P3). Net -3.

Just below -0.45, we have (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) flat, but not (O,P1,P3).

So going through -0.45: lose 4, gain 1, net -3.

Then near -0.44, we pass another boundary where (A,B,P3) becomes flat and (P1,P3,P4) touches flat briefly. At -0.44, we gain (A,B,P3).

Hmm, going through -0.44: gain (A,B,P3), maybe transient (P1,P3,P4). Net +1 (ignoring transient).

So from -0.5 to -0.4: net -3 (at -0.45) + 1 (at -0.44) = -2. From 10 to 8.

At 0 (baseline): 8 flats. ✓

Now going from 0 to +0.5: no transitions until 0.5. So still 8 flats.

At +0.5: (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5) go out of flat (boundary ≤ 0.5). (O,P1,P4) enters flat (its second interval [+0.5, +1.0]). Net: -4 + 1 = -3.

Wait but (O,P1,P4) enters flat, that's +1 gain.

So at +0.5+: 8 - 4 + 1 = 5 flats? Let me count at φ₁ = +0.6:

(A,B,O): ✓

(A,B,P1): ≥ 0.505, yes ✓

(A,B,P2): ✓

(A,B,P3): ≥ -0.44, yes ✓

(A,B,P4): ≥ 0.505, yes ✓

(A,B,P5): ≥ 0.505, yes ✓

(A,O,P4): ≤ -0.45, no

(A,O,P5): ≤ 0.5, no

(B,O,P4): ≤ -0.45, no

(B,O,P5): ≤ 0.5, no

(O,P1,P3): ≥ -0.45, yes ✓

(O,P1,P4): ≤ -0.45 or ≥ 0.5, yes ✓ (second interval)

(O,P1,P5): ≤ 0.5, no

(O,P3,P4): ≤ -0.45, no

(O,P4,P5): ≤ 0.5, no

Count: (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4) = 8 flats.

Hmm, but at 0.6 I said 8, and going from +0.5+ (starting point) I need to check the transition at +0.505.

At +0.5+: (A,B,P1), (A,B,P4), (A,B,P5) are NOT flat yet (they need ≥ 0.505). (P1,P4,P5) not flat yet. So we need to see what's flat just above 0.5.

Let me check at φ₁ = +0.501:

(A,B,O): ✓

(A,B,P1): ≥ 0.505, NO

(A,B,P2): ✓

(A,B,P3): ≥ -0.44, yes ✓

(A,B,P4): ≥ 0.505, NO

(A,B,P5): ≥ 0.505, NO

(A,O,P4): ≤ -0.45, no

(A,O,P5): ≤ 0.5, NO (0.501 > 0.5)

(B,O,P4): no

(B,O,P5): ≤ 0.5, NO

(O,P1,P3): ≥ -0.45, yes ✓

(O,P1,P4): ≤ -0.45 or ≥ 0.5, yes ✓ (0.501 ≥ 0.5)

(O,P1,P5): ≤ 0.5, NO

(O,P3,P4): ≤ -0.45, no

(O,P4,P5): ≤ 0.5, NO

Count: (A,B,O), (A,B,P2), (A,B,P3), (O,P1,P3), (O,P1,P4) = 5 flats

So at φ₁ = +0.501 we have 5 flats!

But wait, at φ₁ = +0.5 exactly: (A,O,P5) is flat (≤ 0.5), but (O,P1,P4) is also flat (≥ 0.5). And (A,B,P1) is NOT flat (needs ≥ 0.505).

At 0.5: 8 flats (same as baseline). At 0.501: 5 flats. At 0.505: (A,B,P1), (A,B,P4), (A,B,P5) come back? Wait no, they need ≥ 0.505. So at 0.505 they'd be flat? Actually the interval was "≥ 0.505" meaning starting at grid point 0.505. But the exact root might be at 0.5044 or similar (from refined minima).

From refined minima: (A,B,P5) at φ₁ = 0.5224, |δ| = 1.78e-15. Hmm, that's the minimum, but the grid showed flat_pts starting at 0.505. So there might be TWO crossings - the boundary of the interval is not necessarily the exact root.

Hmm actually wait, the "INTERVALS: [+0.505, +1.0]" for (A,B,P1) means the grid points from 0.505 to 1.0 inclusive are flat. The exact root might be slightly below 0.505.

So at 0.505: (A,B,P1), (A,B,P4), (A,B,P5) are flat (+3), and 5+3 = 8 flats.

But wait, at 0.501 we had 5 flats and (A,B,P1) etc were not flat. From 0.501 to 0.505 there's a gap. Let me check at 0.502:

At 0.502, (A,B,P1) requires ≥ 0.505, so NOT flat. And 0.502 ≥ 0.5 so (O,P1,P4) is flat. Still 5 flats.

Between 0.5 and 0.505: (A,B,P1), (A,B,P4), (A,B,P5) are not flat. (O,P1,P4) is flat. So 5 flats in this range.

At 0.505 (or slightly below): gain 3 flats (A,B,P1, P4, P5). From 5 to 8.

But wait, these 3 flats: (A,B,P1), (A,B,P4), (A,B,P5) all have the same boundary condition ≥ 0.505? That's a coincidence but possible.

Hmm, refined minima shows different values:

(A,B,P1): 0.6976

(A,B,P4): 0.6693

(A,B,P5): 0.5224

These are grid minimum points, not roots. The actual flatness condition depends on the whole interval.

Actually wait - if the interval is [+0.505, +1.0], that means ALL points from 0.505 to 1.0 are flat. That's a half-line-like interval. Why would δ stay exactly zero across an interval?

Because the flatness condition is a topological/geometric constraint that's satisfied identically in that region! Like (A,B,O) is ALWAYS flat regardless of φ₁.

So (A,B,P1) is flat whenever φ₁ ≥ 0.505 (up to 1.0, our scan range). Similarly (A,B,P3) is flat whenever φ₁ ≥ -0.44.

This is a highly structured result! The flatness condition for each triangle is a STEP FUNCTION (or half-line) in φ₁.

So the "flatness manifold" is 0-dimensional in this restricted sense - or more precisely, the flatness locus in φ₁-space is a collection of intervals.

OK so summary for analysis:

Baseline confirmed: 8 flats, matches CURRENT_STATE exactly.

(A) Both perturbations (φ₁-0.5 and φ₃+0.5) give the SAME 4 new and 2 lost triangles:

New: (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4)

Lost: (A,B,P3), (O,P1,P3)

BUT δ values differ between the two perturbations for (A,B,P3) (-0.125 vs -0.332)

This suggests the two perturbations reach the same flatness configuration by different paths, but the "off-flat" δ values are different.

Wait, why does φ₃+0.5 give the same 4 new flats? If φ₁ = 0 is unchanged, why does (A,O,P4) become flat? That's puzzling unless the flatness depends on φ₁ + φ₃ combination.

Hmm, but δ for (O,P1,P3) is IDENTICAL in both perturbations: 4.862878e-02. That's a strong coincidence!

Actually this makes sense if the flatness of (O,P1,P3) depends only on φ₁ + φ₃ (sum), and both perturbations change this sum by +0.5 or -0.5... no wait, φ₁-0.5 and φ₃+0.5 both change (φ₁ + φ₃) by ±0.5 but in opposite directions.

Hmm, but δ is the SAME. Maybe depends on φ₁ + something - φ₃? Or something symmetric?

Actually let me look at the baseline: (O,P1,P3) flat at φ₁ = 0, φ₃ = π. Perturbed to φ₁ = -0.5: δ = +0.0486. Perturbed to φ₃ = π+0.5: δ = +0.0486. Same value!

So the flatness depends on |φ₁ - φ₃ + const| or something. But that can't be exactly right either.

Actually, maybe (O,P1,P3) flatness depends on the sum φ₁ + φ₃ - c = 0, and both perturbations shift this sum by the same amount... wait no. φ₁ = 0, φ₃ = π. φ₁ + φ₃ = π ≈ 3.14159.

Perturbation 1: φ₁ = -0.5, φ₃ = π. Sum = π - 0.5 ≈ 2.64.
Perturbation 2: φ₁ = 0, φ₃ = π + 0.5. Sum = π + 0.5 ≈ 3.64.

These are different sums. If flatness depends only on sum, δ should differ. But δ is identical!

So flatness depends on |φ₁ + φ₃ - π| or |φ₁ - φ₃ + π| or something symmetric in φ₁, φ₃?

Hmm actually: |φ₁ - φ₃ + π| = |0 - π + π| = 0 at baseline.
Perturbation 1: |-0.5 - π + π| = 0.5
Perturbation 2: |0 - (π+0.5) + π| = 0.5

Same! So flatness depends on |φ₁ - φ₃ + π|!

That's a symmetric dependence. Let me verify:

Baseline: φ₁ = 0, φ₃ = π. |φ₁ - φ₃ + π| = |0 - π + π| = 0. Flat ✓

φ₁ = -0.5: |-0.5 - π + π| = 0.5. Not flat (δ = 0.0486)

φ₃ = π + 0.5: |0 - (π+0.5) + π| = 0.5. Not flat (δ = 0.0486) ✓

Same value 0.5 in both cases → same δ value! That's the symmetry.

So flatness of (O,P1,P3) depends on |φ₁ - φ₃ + π|. At baseline, this is 0 (flat). When we perturb either φ₁ or φ₃ by ±0.5, this |·| becomes 0.5 (same for both perturbations).

Wait, but the scan showed flat on [-0.45, +1.0] for (O,P1,P3). If flatness depends on |φ₁ - φ₃ + π|, then flat when |φ₁ - π + π| = |φ₁| ≈ 0. So flat when |φ₁| = 0, i.e. φ₁ = 0 only?!

But the scan says flat on [-0.45, +1.0]. Contradiction.

Hmm, so my hypothesis is wrong. Let me look at the scan again.

The scan varies φ₁ only (φ₃ = π fixed). (O,P1,P3) flat on [-0.45, +1.0]. So when φ₁ ∈ [-0.45, +1.0] (with φ₃ = π), the triangle is flat.

When φ₁ = -0.5: not flat, δ = 0.0486. When φ₃ = π + 0.5 (φ₁ = 0): not flat, δ = 0.0486.

These give the same δ despite different configurations. Coincidence? Maybe.

Actually let me think again. (O,P1,P3) flat on [φ₁ ≥ -0.45] (with φ₃ = π). That means flat when φ₁ ≥ -0.45. At φ₁ = -0.5, we're 0.05 below the flat region.

Now if we change φ₃ to π + 0.5, maybe the flat region shifts. If flat region is φ₁ ≥ -0.45 + (φ₃ - π) * f, then:

At φ₃ = π: flat when φ₁ ≥ -0.45

At φ₃ = π + 0.5: flat when φ₁ ≥ -0.45 + 0.5*f

For (O,P1,P3) to be not flat at (φ₁ = 0, φ₃ = π + 0.5), we need 0 < -0.45 + 0.5*f, so f > 0.9.

If f = 1: flat when φ₁ ≥ -0.45 + (φ₃ - π) = φ₁ - φ₃ + π ≥ -0.45, i.e., φ₁ - φ₃ ≥ -0.45 - π.

At baseline: 0 - π = -π ≈ -3.14, which is ≤ -0.45 - π ≈ -3.59? No, -3.14 > -3.59. So flat ✓.
At φ₁ = -0.5, φ₃ = π: -0.5 - π = -3.64, which is < -3.59, so NOT flat ✓ (δ = 0.0486).
At φ₁ = 0, φ₃ = π + 0.5: 0 - (π + 0.5) = -3.64, which is < -3.59, so NOT flat ✓ (δ = 0.0486).

Both give the same sum φ₁ - φ₃ = -3.64! And thus same δ! That matches!

So the flatness depends on φ₁ - φ₃ (up to an offset), and both perturbations shift this quantity by the same amount (-0.5).

Let me double-check: φ₁ - φ₃ at baseline: 0 - π = -π. After φ₁-0.5: -0.5 - π = -π - 0.5. After φ₃+0.5: 0 - (π+0.5) = -π - 0.5. Same!

YES! So (O,P1,P3) flatness depends on φ₁ - φ₃, and both perturbations shift it by -0.5.

This makes sense geometrically: the triangle (O,P1,P3) involves vertices P1 and P3 with angles φ₁ and φ₃. The flatness likely depends on the angle between them.

And the other new/lost triangles:

(A,B,P3): lost, δ = -0.125 (pert 1) vs -0.332 (pert 2). NOT symmetric!

(A,O,P4): gained in both. Let me check.

(A,O,P4): involves P4 not P1 or P3 directly. Hmm.

Actually (A,O,P4) has vertices A, O, P4. But its flatness changes when we perturb φ₁ or φ₃? That's strange unless the flatness depends on the simplex structure.

Wait, (A,O,P4) is contained in simplices: which simplices contain A, O, P4?

(O,A,B,P2,P3): doesn't have P4

(O,A,B,P3,P4): yes ✓

(O,A,B,P4,P5): yes ✓

(O,A,P1,P2,P3): no P4

(O,A,P1,P3,P4): yes ✓

(O,A,P1,P4,P5): yes ✓

Hmm, so (A,O,P4) is contained in 4 simplices, some of which have P1 (φ₁) and P3 (φ₃). So changing φ₁ or φ₃ can affect these dihedral angles even for triangle (A,O,P4).

OK, so the dependence is more complex than just "flatness depends on angles in the triangle". The dihedral angles in 4-simplices depend on ALL vertex positions.

Anyway, the key finding is:

Both perturbations give the same 4 new and 2 lost triangles. This might indicate a "monodromy" structure.
The δ of (O,P1,P3) is identical in both perturbations (0.0486), suggesting it depends on φ₁ - φ₃.
The (O,P1,P3) lost despite its δ being small (0.0486 > 1e-6), and its flatness is at [-0.45, +1.0] in the φ₁ scan.
(B) Scan reveals manifold structure:

8 baseline + 9 new + 2 touches = 19 triangles are flat somewhere in [-1, +1]

Flatness loci are intervals (not isolated points) - EXCEPT for (P1,P3,P4) and (P1,P4,P5) which are isolated touches

The transitions pair up: at each boundary, some triangles lose flatness and others gain

Sharp boundaries around -0.45/-0.44 and +0.50/+0.505

The total flat count is NOT conserved through transitions

Let me look at the "touch" triangles more carefully:

(P1,P3,P4): flat on [-0.45, -0.44] (2 grid points). Refined minimum at -0.445, |δ| = 0. This is an isolated touch.

(P1,P4,P5): flat on [+0.50, +0.505] (1 grid point). Refined minimum at 0.5044, |δ| = 1.78e-15. Isolated touch.

Both touch events occur at the same boundaries where other triangles transition (-0.45 and +0.50).

This suggests these "touch" triangles might be exact at the boundary points, but their flatness locus is 0-dimensional in φ₁ (a single point) rather than 1-dimensional (interval).

For (P1,P3,P4) at φ₁ ≈ -0.445: touching flat. For φ₁ slightly above or below, not flat.

For (P1,P4,P5) at φ₁ ≈ 0.504: touching flat.

These are interesting because they're "special" configurations where additional flatness appears only momentarily.

And also: (A,P1,P4) and (B,P1,P4) at φ₁ ≈ +0.0445, |δ| = 5.79e-10. These are almost flat but not quite. Very close to flat, could be exact flat at some finely-tuned point.

Hmm actually 5.79e-10 < FLAT_THR = 1e-6, so by our criterion, at the exact minimum point, these ARE flat. But the grid didn't have a point close enough to capture them.

Wait but the classification showed 0 flat_pts for (A,P1,P4) and (B,P1,P4). Because the grid min |δ| was > 1e-6.

Let me think: grid spacing is 0.005. If the exact minimum is at 0.0445 with |δ| = 5.79e-10, and the nearest grid points are 0.045 and 0.040, then at those points |δ| might be > 1e-6.

Actually, since the refined minimum has |δ| = 5.79e-10, and this is real (not just noise), we might have "kissing" behavior: |δ| touches 0 tangentially at φ₁ = 0.0445.

Or: |δ| is V-shaped and crosses zero at 0.0445. In that case, small deviations from 0.0445 give small |δ|. E.g., |δ(0.040)| might be ~ 0.0045 * slope. If slope ~ 1, then |δ(0.040)| ≈ 0.0045 >> 1e-6. So the grid wouldn't capture it.

Hmm, but 5.79e-10 at the minimum suggests it's very close to zero. If it's a V-shape crossing, the minimum should be exactly 0 (or close to machine precision). 5.79e-10 is small but not machine precision.

Possible interpretations:
(a) Tangential touch: |δ| reaches minimum 5.79e-10 but doesn't cross zero. This would be unusual - such a small non-zero minimum usually indicates a crossing with slight numeric error.
(b) V-crossing with slight numeric error: the true root is at φ₁ ≈ 0.0445 but the minimizer had error ~1e-5 which gives |δ| ~ 5.79e-10 * slope. Hmm, if slope is ~1, then 5.79e-10 * slope = |δ| at minimizer, and this is 5.79e-10, so slope ~ 1. And the true root is at φ₁_true = 0.0445 ± 5.79e-10.

So (b) is plausible: exact flat at φ₁ ≈ 0.0445, but minimizer didn't converge perfectly.

But wait, if slope were 1 and the minimizer had xatol=1e-9, then |δ| at minimizer would be ~ 1e-9. We got 5.79e-10, which is consistent.

Hmm but the other flat "touches" had |δ| = 0 exactly or 1e-15. So (A,P1,P4) is different - only 5.79e-10.

Actually, the minimize_scalar with xatol=1e-9 and bounded might have slightly different convergence. And if |δ| has a sharper V-shape (larger slope), the minimizer error is more visible.

Let me flag this as "possibly flat" and recommend a finer scan.

Actually, I should look at the |δ| values more carefully. The other flat points give 0 or ~1e-15 (machine precision). 5.79e-10 is "almost machine precision" but not quite.

Wait, could there be a genuine near-zero but non-zero minimum? Like |δ| = 5.79e-10 * something? That would be unusual.

I'll flag this as needing verification with a very fine grid around φ₁ = 0.0445.

Now, let me also consider: what are the actual root values? Looking at the transitions:

-0.45 (grid boundary for (O,P1,P3), (A,O,P4), etc.)

-0.44 (grid boundary for (A,B,P3))

+0.50 (grid boundary for (A,O,P5), etc.)

+0.505 (grid boundary for (A,B,P1), etc.)

These are grid points, but the actual roots could be at finer values. Let me see:

(-0.45) and (-0.44): both might be at -0.445 (roughly)

(+0.50) and (+0.505): both might be at +0.5025 (roughly)

Actually looking at the refined minima:

(O,P1,P3): refined min at -0.435

(A,B,P3): refined min at -0.397 (but this is the minimum |δ| on the interval, not the boundary)

Hmm, the refined minima list is for the minimum |δ| on the whole interval, which for interval-flat triangles gives the "center" or some point in the flat interval.

For (O,P1,P3): flat on [-0.45, +1.0]. The refined min is at -0.435 with |δ| = 0. That's inside the flat interval, so trivially 0. The actual root (boundary) is at -0.45 (grid).

For (A,B,P3): flat on [-0.44, +1.0]. Refined min at -0.397. Again inside the flat interval.

So the refined minima for interval-flat triangles are just the "most central" flat point, not the boundary. The actual roots need a different analysis.

To find the actual roots, I should look for the boundary where |δ| transitions from 0 to non-zero. This is what the "around X" outputs show:

(A,B,P3) around -0.44: δ = -1.719e-2 → +7.017e-14. So at grid point -0.445, δ = -0.0172; at -0.44, δ = 7.02e-14 ≈ 0.

So the root is very close to -0.44 (the grid point where δ ≈ 0). More precisely, the root is at the first grid point where |δ| < 1e-6, which is -0.44. The true root might be slightly different but very close.

Similarly for (O,P1,P3) around -0.45: δ = +4.454e-2 → 0. Root close to -0.45.

Actually wait, both (A,B,P3) and (O,P1,P3) have roots around -0.44/-0.45. Are these the SAME root?

If root_A,B,P3 = root_O,P1,P3 ≈ -0.445, then both become flat at the same φ₁. But the scan shows (A,B,P3) flat at ≥ -0.44 and (O,P1,P3) flat at ≥ -0.45. So slightly different roots (-0.44 vs -0.45). But could be same to 2 decimal places.

Hmm, interesting. Let me think about what -0.445 might correspond to geometrically. φ₁ = -0.445 ≈ -0.1416 π. Or maybe -π/7 ≈ -0.449.

Similarly +0.5/+0.505 ≈ +0.159 π ≈ π/6 - 0.024? Or +0.5025 ≈ +0.16 π.

Hmm, actually let me consider: if the root is exactly -π/7? No, that's -0.449. -0.44 is more like -0.140 π.

Let me consider: maybe the root is where φ₁ = φ₄ - π or something. φ₄ = 4π/3 ≈ 4.189. φ₄ - π ≈ 1.047. Not -0.44.

Or φ₁ = φ₃ - π + c. φ₃ = π. φ₃ - π = 0. Not -0.44.

Or φ₁ = φ₃ - 4π/3. φ₃ - 4π/3 = π - 4π/3 = -π/3 ≈ -1.047. Not -0.44.

Hmm. Or φ₁ = some function of the geometric angles.

Actually, this level of analysis might not be immediately needed. The key finding is:

Flatness loci are intervals (or half-lines) in φ₁-space, with sharp boundaries. Multiple triangles transition at the same boundaries, suggesting shared geometric structure.

Let me also verify: at φ₁ = -0.45, we pass the boundary where (A,O,P4) etc transition. Are these truly the same root?

(A,O,P4): flat on [-1.0, -0.45]. So at -0.45 flat, at -0.45+ε not flat.
(O,P1,P3): flat on [-0.45, +1.0]. So at -0.45 flat, at -0.45-ε not flat.

So at exactly -0.45, BOTH are flat (one just before transitioning out, the other just after transitioning in). This creates a "crossing" where both are simultaneously flat.

But the exact root values might not coincide exactly. Let me look at finer detail.

At φ₁ = -0.44 (grid point): (A,O,P4) is not flat (since -0.44 > -0.45). (O,P1,P3) is flat (since -0.44 > -0.45). (A,B,P3) is flat (since -0.44 ≥ -0.44).

At φ₁ = -0.45 (grid point): (A,O,P4) is flat (≤ -0.45). (O,P1,P3) is flat (≥ -0.45). (A,B,P3) is flat (≥ -0.44). (B,O,P4), (O,P1,P4), (O,P3,P4) all flat. (P1,P3,P4) flat on [-0.45, -0.44].

So at φ₁ = -0.45 (exactly): 10+ flats!
At φ₁ = -0.44: (A,B,P3) is flat, (O,P1,P3) flat, others not. Maybe 7-8 flats?
At φ₁ = -0.40: 8 flats.

Hmm, actually the "boundary values" are numerical artifacts. The true structure is that each triangle's flatness locus is a half-line (or union of half-lines), and multiple half-lines might share endpoints.

OK enough analysis. Let me also address the fact that in perturbation (A) we got 4 new flats but the scan showed 9 new + 2 touches. The perturbations were at φ₁ = -0.5 and φ₃ = π + 0.5 (not φ₁-varying). So the scan (φ₁-only) doesn't capture the φ₃+0.5 case.

Interesting note: φ₃+0.5 gives the same 4 new flats as φ₁-0.5. This suggests some kind of symmetry or monodromy.

Actually, we should think about whether this makes sense geometrically. Both perturbations change a DIFFERENT angle by 0.5 (one decreases φ₁, one increases φ₃). Despite this, the same 4 triangles become flat and same 2 lose flatness.

This could mean:

There's a symmetry between φ₁ and φ₃

The flatness depends on some combination like φ₁ - φ₃

There's a "phase transition" where the set of flat triangles jumps discontinuously

Let me check the "flatness depends on φ₁ - φ₃" hypothesis again for the new flats:

(A,O,P4): gained in both. If it depends on φ₁ - φ₃, then in pert 1: (-0.5) - π = -π - 0.5. In pert 2: 0 - (π+0.5) = -π - 0.5. Same! And indeed the same triangle becomes flat. ✓

(B,O,P4): same argument ✓

(O,P1,P4): pert 1: -π - 0.5; pert 2: -π - 0.5 ✓

(O,P3,P4): pert 1: -π - 0.5; pert 2: -π - 0.5 ✓

And lost:

(A,B,P3): lost in both. But δ differs (-0.125 vs -0.332). If (A,B,P3) flatness depended only on φ₁ - φ₃, δ would be the same. So (A,B,P3) has a DIFFERENT dependence.

(O,P1,P3): lost in both with SAME δ (0.0486). So this one depends on φ₁ - φ₃. ✓

Interesting! So there are at least two different "types" of flatness dependence.

(A,B,P3) depends on some other combination. Let me think... (A,B,P3) involves vertex P3 with φ₃, and doesn't involve P1 directly. So changing φ₁ shouldn't affect its flatness directly (unless through simplices).

Actually (A,B,P3) is contained in 4-simplices: (O,A,B,P2,P3), (O,A,B,P3,P4), (A,B,P1,P2,P3), (A,B,P1,P3,P4). Two of these contain P1.

In (A,B,P1,P2,P3), the dihedral angle at (A,B,P3) depends on P1's position (i.e., φ₁). So changing φ₁ affects this angle. Similarly for (A,B,P1,P3,P4).

But changing φ₃ affects the position of P3, which affects the dihedral angles in all containing simplices.

So δ_{A,B,P3} depends on both φ₁ and φ₃ in complex ways. In pert 1 (φ₁ = -0.5, φ₃ = π) we get δ = -0.125. In pert 2 (φ₁ = 0, φ₃ = π + 0.5) we get δ = -0.332. Different δ, as expected.

Whereas (O,P1,P3) involves both P1 and P3, and its flatness depends on their "relative configuration" - likely on φ₁ - φ₃.

OK that's a nice insight. Let me also address whether there's a "critical φ₁ value" for (A,P1,P4) that might be a genuine flat point.

Actually, let me note: (A,P1,P4) and (B,P1,P4) both have refined min at +0.044470 with |δ| = 5.79e-10. These are the "kissing" triangles.

But wait, 5.79e-10 is BELOW FLAT_THR = 1e-6. So if we consider them "flat" at this point, they'd be 2 more flat triangles at φ₁ = 0.0445.

If these are genuinely flat, then the flat count at φ₁ = 0.0445 (near baseline) would be 8 + 2 = 10?

Wait, but at φ₁ = 0 (baseline), are (A,P1,P4) and (B,P1,P4) flat? Let me check. The scan says their min|δ| on grid is between 1e-6 and 1e-2 (since they're in refined list but not in classification flat list). At φ₁ = 0, they're probably not flat.

At φ₁ = 0.0445, |δ| = 5.79e-10 (very close to flat).
At φ₁ = 0, |δ| = ? (probably small but not zero).

So these triangles "touch" flatness at φ₁ ≈ 0.0445 but are not flat at baseline.

Wait, this is confusing. Let me re-examine the classification. (A,P1,P4) has flat_pts = 0 (not flat at any grid point). But refined min at 0.0445 gives |δ| = 5.79e-10 (flat by criterion).

So on a fine grid, it WOULD be flat at 0.0445. The grid was too coarse to catch it.

So (A,P1,P4) and (B,P1,P4) are "almost flat" triangles that briefly touch flatness at φ₁ = 0.0445.

This is another kind of "touch" event. So we have:

Isolated touches at φ₁ ≈ 0.0445: (A,P1,P4), (B,P1,P4) [maybe flat, |δ| = 5.79e-10]

Isolated touches at φ₁ ≈ -0.445: (P1,P3,P4) [|δ| = 0]

Isolated touches at φ₁ ≈ 0.504: (P1,P4,P5) [|δ| = 1.78e-15]

Hmm, 3 classes of "touch" events. The (P1,P3,P4) and (P1,P4,P5) touches are at the SAME boundaries where other triangles transition (-0.45, +0.50). The (A,P1,P4) touches are at 0.0445 - a different location.

Interesting. So the "monodromy" structure is more complex than just "transitions at shared boundaries".

OK, at this point I have a good understanding. Let me also make some predictions/next steps.

Analysis for the user:

Great results! Let me organize:

Baseline confirmed: 8 flats match exactly. ✓

(A) Both perturbations give the same 4 new + 2 lost triangles:

New: (A,O,P4), (B,O,P4), (O,P1,P4), (O,P3,P4) — all involve P4!

Lost: (A,B,P3), (O,P1,P3) — both involve P3 and P1

This is striking: the new flats all involve P4, the lost all involve P3 (or P1).

δ for (O,P1,P3) is IDENTICAL in both perturbations (0.0486). This strongly suggests flatness depends on φ₁ - φ₃.

But (A,B,P3) has different δ in the two perturbations (-0.125 vs -0.332), so its flatness depends on a different combination.

(B) Scan reveals rich manifold structure:

19/40 triangles are flat somewhere in [-1, +1]

Most flatness loci are INTERVALS (1D manifolds in φ₁), not isolated points

Only (P1,P3,P4) and (P1,P4,P5) are isolated touches (in the classification)

Additional "kissing" triangles at φ₁ ≈ 0.0445: (A,P1,P4), (B,P1,P4) with |δ| = 5.79e-10

Sharp transition boundaries cluster around: -0.45/-0.44 and +0.50/+0.505

At each boundary, multiple triangles transition — suggesting shared geometric structure

Key pairing: at -0.45, 4 flats are lost and 1 gained (net -3); at -0.44, 1 gained; at +0.50, 4 lost and 1 gained; at +0.505, 3 gained

Flatness count through scan:

φ₁ = -0.7: 10 flats

φ₁ = -0.4 to +0.5: 8 flats (baseline)

φ₁ = +0.6 to +1.0: 8 flats (different set)

Wait let me recount φ₁ = +0.6. Earlier I counted 8. And at +0.7, 8 flats. Let me double-check by listing:

At φ₁ = 0.6:

(A,B,O): ✓ always

(A,B,P1): ≥ 0.505, ✓

(A,B,P2): ✓ always

(A,B,P3): ≥ -0.44, ✓

(A,B,P4): ≥ 0.505, ✓

(A,B,P5): ≥ 0.505, ✓

(A,O,P4): ≤ -0.45, ✗

(A,O,P5): ≤ 0.5, ✗

(B,O,P4): ✗

(B,O,P5): ✗

(O,P1,P3): ≥ -0.45, ✓

(O,P1,P4): ≤ -0.45 or ≥ 0.5, ✓

(O,P1,P5): ≤ 0.5, ✗

(O,P3,P4): ≤ -0.45, ✗

(O,P4,P5): ≤ 0.5, ✗

Total: 8 flats. ✓

At φ₁ = 0.6, we have 8 flats: (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4). And note: these are quite different from baseline! Six involve only A, B, and P's; only 2 involve O.

Interesting comparison:

Baseline (φ₁ = 0): (A,B,O), (A,B,P2), (A,B,P3), (A,O,P5), (B,O,P5), (O,P1,P3), (O,P1,P5), (O,P4,P5)

At φ₁ = 0.6: (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4)

Both have 8 flats but different configurations.

OK, I have a comprehensive understanding now. Let me write the analysis.

Also worth noting: at φ₁ = 0.6, ALL 5 (A,B,Pj) triangles are flat! That's a "generically flat" configuration. Interesting.

At φ₁ = -0.5, the flats are: (A,B,O), (A,B,P2), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5) = 10. So 10 flats.

Wait let me recount at -0.5. From earlier:

(A,B,O): ✓

(A,B,P2): ✓

(A,O,P4): ≤ -0.45, ✓ (since -0.5 ≤ -0.45)

(A,O,P5): ≤ 0.5, ✓

(B,O,P4): ✓

(B,O,P5): ✓

(O,P1,P4): ≤ -0.45, ✓

(O,P1,P5): ≤ 0.5, ✓

(O,P3,P4): ≤ -0.45, ✓

(O,P4,P5): ≤ 0.5, ✓

Total: 10 flats. Yes.

So we have this interesting structure:

φ₁ = -0.5: 10 flats

φ₁ = -0.4: 8 flats

φ₁ = 0: 8 flats

φ₁ = +0.6: 8 flats

φ₁ = +1.0: 8 flats

The "10 flat" configuration is only at φ₁ < -0.45 (roughly). Because for φ₁ < -0.45, all the ≤ -0.45 conditions are satisfied.

Actually let me check at φ₁ = -0.9:

(A,B,O): ✓

(A,B,P2): ✓

(A,O,P4): ≤ -0.45, ✓

(A,O,P5): ≤ 0.5, ✓

(B,O,P4): ✓

(B,O,P5): ✓

(O,P1,P4): ≤ -0.45, ✓

(O,P1,P5): ≤ 0.5, ✓

(O,P3,P4): ≤ -0.45, ✓

(O,P4,P5): ≤ 0.5, ✓

Same 10 flats. And also (A,B,P3) is flat at ≥ -0.44, so at -0.9 no. (O,P1,P3) at ≥ -0.45, so no.

So for φ₁ ∈ [-1.0, -0.45), we have 10 flats: (A,B,O), (A,B,P2), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5).

For φ₁ ∈ (-0.44, +0.5), we have 8 flats: (A,B,O), (A,B,P2), (A,B,P3), (A,O,P5), (B,O,P5), (O,P1,P3), (O,P1,P5), (O,P4,P5). [baseline]

For φ₁ ∈ (+0.505, +1.0], we have 8 flats: (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4).

And there are transition zones:

φ₁ ∈ (-0.45, -0.44): transition from 10-flat to 8-flat

φ₁ ∈ (+0.5, +0.505): transition from 8-flat to another 8-flat

This is a remarkable structure! The flatness pattern changes discretely as φ₁ varies, with specific "phase transitions" at critical values.

And at the transition points, we get "extra" flatness: at φ₁ = -0.445 (approximately), (P1,P3,P4) is flat transiently, adding to the count.

At φ₁ = +0.5025 (approximately), (P1,P4,P5) is flat transiently.

And at φ₁ ≈ +0.0445, (A,P1,P4) and (B,P1,P4) "kiss" flatness but don't quite achieve it (or achieve it at exactly one point).

Interesting. Let me think about what the geometry might be.

At φ₁ ≈ -0.445: this might be where φ₁ + φ₃ - something = 0. φ₁ + φ₃ = -0.445 + π ≈ 2.697. Or φ₁ - φ₃ = -0.445 - π ≈ -3.586.

Hmm, -3.586 ≈ -π + 0.444? Or -π - 0.44?

Or perhaps it's about P1 being coplanar with something: the "4-simplex degeneracy" where certain vertices become coplanar.

Actually, looking at the geometry: P1 = (a₁, b₁, cos φ₁, sin φ₁) = (1, 1, cos φ₁, sin φ₁). As φ₁ varies, P1 moves on a circle in the (3,4) plane.

When does P1 align with something? At φ₁ = 0, P1 = (1, 1, 1, 0). At φ₁ = π/2, P1 = (1, 1, 0, 1). At φ₁ = π, P1 = (1, 1, -1, 0). Etc.

Interesting: at φ₁ = π, P1 = (1, 1, -1, 0) which has w=0 (w = sin φ₁ = 0). Similar to P3 = (27, 27, -1, 0) which also has w=0.

Hmm, so P1 at φ₁ = π has same (3,4) as P3 at φ₃ = π. But their (1,2) coordinates differ (1 vs 27).

At φ₁ = -0.445, P1 ≈ (1, 1, cos(-0.445), sin(-0.445)) ≈ (1, 1, 0.902, -0.431). No obvious special position.

Hmm. Let me not speculate too much. The key findings:

Main takeaways:

The flatness count is NOT conserved at transitions. From 10→8 (φ₁ going -0.5 → -0.4) and 8→8 (φ₁ going +0.4 → +0.6, with different set).

The flatness loci are unions of intervals. Boundaries are sharp. The exact values need to be found with finer scan or root-finding.

There's a symmetry between φ₁-0.5 and φ₃+0.5 perturbations for the lost/added triangles. But δ values differ for some.

(A,P1,P4) and (B,P1,P4) "kiss" flatness at φ₁ ≈ 0.0445 - likely near-coplanar configuration. Need finer check.

The critical values -0.445 and +0.5025 need precise determination. Could be algebraic (like -π/7, etc.) or geometric (coplanarity).

Recommendations:

Refine boundary values with root-finding (brentq or similar) for each transition. This gives exact φ₁* values where flatness transitions.

Check (A,P1,P4) and (B,P1,P4) at φ₁ = 0.0445 with very fine scan to determine if it's a genuine flat point or just near-flat.

Scan φ₃ (similar to φ₁ scan) to test the φ₁ - φ₃ hypothesis and find critical φ₃ values.

Verification (C): topological check (Betti numbers, link topology) — essential for confirming S⁴.

Explore what happens at φ₁ = π (where P1 has same w=0 as P3). This might reveal special flatness conditions.

Let me structure the analysis for the user.

Also, one more observation: the transition at φ₁ ≈ -0.445 gives "extra" flatness (P1,P3,P4). Similarly at +0.5025, (P1,P4,P5) appears. These are "topological events" where a triangle briefly becomes flat.

This is reminiscent of a "phase diagram" where the flatness structure changes discontinuously. Interesting.

For the specific boundaries:

-0.445: Let me check if this is -π/7 ≈ -0.449 or -π/2 + 0.5 or something

+0.5025: Near π/6 ≈ 0.524 or π/6 - 0.02

Actually, -0.445 ≈ -0.1416π ≈ -π/7.07. Hmm.

Actually, if I think about it, the boundaries could be determined by the (1,2) coordinates a_j, b_j, not just angles. Because the flatness condition involves the full 4D geometry, not just the angles.

So the critical values are likely roots of some transcendental equation involving all parameters.

OK let me write the analysis.

One more thing: the fact that all 5 (A,B,Pj) triangles are flat at φ₁ = 0.6 (specifically, all 5 are flat when φ₁ ≥ 0.505, since they're all ≥ 0.505 or ≥ -0.44). This is interesting - "maximally flat" configuration.

But wait, (A,B,P2) is always flat, (A,B,O) is always flat, (A,B,P3) is flat at ≥ -0.44. So (A,B,P1), (A,B,P4), (A,B,P5) at ≥ 0.505. So at φ₁ = 0.6, all 5 (A,B,Pj) are flat. Plus (A,B,O) always flat. So 6 flats all involving the edge AB!

That's a special structure - all triangles containing edge AB are flat when φ₁ ≥ 0.505. Interesting.

At baseline (φ₁ = 0): AB-flats are (A,B,O), (A,B,P2), (A,B,P3). Only 3 of 6.

At φ₁ = 0.6: AB-flats are (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5). All 6!

So there's a "maximal flatness along AB" configuration. Similarly at the lower end (φ₁ ≤ -0.45), maybe there's a "maximal flatness along OP4 or something"?

At φ₁ = -0.5, flats are 10. Let me see which ones:
(A,B,O), (A,B,P2), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5)

Let me group by "main edge":

AB: (A,B,O), (A,B,P2) — 2

AO: (A,O,P4), (A,O,P5) — 2

BO: (B,O,P4), (B,O,P5) — 2

OP1: (O,P1,P4), (O,P1,P5) — 2

OP3: (O,P3,P4) — 1

OP4: (O,P4,P5) — 1

Hmm, looks like there's some pattern. (O,P4,P5) and (O,P3,P4) - all involving P4 or P5. And (A,O,P4), (B,O,P4) - same.

Actually, it looks like when φ₁ ≤ -0.45, MANY triangles involving P4 and P5 become flat. Meanwhile, P1/P3 triangles become non-flat (except (A,B,P2) which is always flat).

Interesting duality: low φ₁ → P4/P5 flats; high φ₁ → P1/P4/P5 AB-flats.

Hmm actually at high φ₁ (≥ 0.505), flats are: (A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4).

AB flats: all 6 (with O, P1-P5).
OP1 flats: (O,P1,P3), (O,P1,P4). Only 2.

So at high φ₁, all AB-containing triangles are flat. Plus 2 OP1 triangles.

At low φ₁ (≤ -0.45): AB flats only (A,B,O), (A,B,P2). Not P1, P3, P4, P5. But P4/P5 triangles with A, B, O, P1, P3 are flat.

So there's a "phase transition" in flatness pattern.

OK, I think I have enough for a comprehensive analysis. Let me write it up.

Actually one more thing to check: the "MAXIMAL" configurations:

At φ₁ = -0.5: 10 flats (max?)

At φ₁ = +0.6: 8 flats

At φ₁ = 0: 8 flats

So 10 seems to be the maximum in this scan. But maybe with other φ values (φ₃ ≠ π), we could get more.

Let me look at the perturbation (A) results again: both gave 10 total flats. So 10 might be a "natural" max.

Actually at φ₁ = -0.5 we have 10 flats; at φ₃ = π + 0.5, we ALSO have 10 flats (from perturbation A). These give the same 10 flats? Let me check.

Pert 1 (φ₁ = -0.5): 10 flats.
Pert 2 (φ₃ = π + 0.5): 10 flats.

Are they the same 10? From the (A) output, both have the SAME new flats and same lost relative to baseline. So both give the same 10 flats! That's remarkable - two different configurations give the same flatness set.

This suggests there's a "universal" set of 10 flats that appears in these two perturbations, arising from different phase paths.

Hmm, this could indicate that there's a "maximal flatness configuration" that's reached via different paths.

OK, I think I'll write the analysis. Let me be organized and highlight the key findings.

One more thing to check - the "kissing" behavior at φ₁ ≈ 0.0445. The refined minimum |δ| = 5.79e-10. This is curious.

Note that 5.79e-10 is way below the FLAT_THR = 1e-6. So if this point exists exactly, the triangle IS flat there (by our definition).

But the grid didn't capture it. So we need a finer scan around φ₁ = 0.0445 to see if it's a genuine crossing or a tangential touch.

If tangential: |δ| dips to 5.79e-10 at 0.0445 but doesn't reach 0. But 5.79e-10 is essentially 0 in floating point (machine precision is ~1e-16 for float64, but the calculation involves ~1e10 quantities like j³ = 125, so relative precision might be different).

Actually, a_j = j³ up to 125, so coordinates go up to ~125. |δ| being 5.79e-10 while coordinates are ~125 means relative precision is 5.79e-10/125 ~ 5e-12. That's 12 digits of precision. Very tight but not machine precision.

Hmm, could be a real crossing with slight numerical error, or a genuine small tangent.

I'll flag it for further analysis.

Alright, let me write up the analysis.

Also let me think about the (P1,P3,P4) touch at φ₁ ≈ -0.445. It's flat on [-0.45, -0.44] (2 pts). Refined min at -0.445035 with |δ| = 0. So genuine flat at φ₁ ≈ -0.445.

Similarly (P1,P4,P5) at 0.5044 with |δ| = 1.78e-15. Essentially machine precision.

These are genuine flat points but appear only in a narrow window.

So the picture:

Most triangles have half-line or interval flatness

A few have isolated "touch" points (0-dimensional flatness)

The touch points coincide (roughly) with boundary points of other triangles' flatness intervals

This suggests a "singular intersection" structure - at certain φ₁ values, extra triangles become flat momentarily, exactly where other triangles transition.

I think the analysis is complete. Let me structure it.

Format: Finnish (user's language). Use markdown. Substantial analysis.

Let me draft:

Konsolitulosteen analyysi
1. Baseline vahvistettu
8 flat-kolmiota, täsmää CURRENT_STATE:n listaan. ✓

2. (A) Perturbaatiot - molemmat antavat saman 4 uutta + 2 kadonnutta
...

3. (B) φ₁-skannaus paljastaa moniston rakenteen
...

4. Kriittiset raja-arvot
...

5. Suositukset
...

Let me write it out now.

Actually, I want to double-check the (A) result about δ of (O,P1,P3) being identical in both perturbations. 4.862878e-02 in both. Yes.

And (A,B,P3) differs: -0.125 vs -0.332. So different.

This is a strong signal about the structure.

Let me also think: what could cause the (O,P1,P3) to have the SAME δ?

If the triangle (O,P1,P3) has flatness condition f(φ₁, φ₃) = 0, and both perturbations give f = same value, then this function must be symmetric such that f(-0.5, π) = f(0, π+0.5).

If f(φ₁, φ₃) = g(φ₁ - φ₃), then g(-0.5 - π) = g(0 - π - 0.5) = g(-π - 0.5). Same! ✓

If f(φ₁, φ₃) = g(φ₁ + φ₃), then g(-0.5 + π) = g(π - 0.5) and g(0 + π + 0.5) = g(π + 0.5). Different unless g is even. So f might not depend on sum.

If f(φ₁, φ₃) = g(|φ₁ - φ₃ + c|), then g(|-0.5 - π + c|) vs g(|0 - (π+0.5) + c|) = g(|-π + c - 0.5|). Both = g(|c - π - 0.5|) and g(|c - π - 0.5|). Same! ✓

So f depends on |φ₁ - φ₃ + c| for some constant c.

At baseline φ₁ = 0, φ₃ = π: |0 - π + c| = |c - π|. If c = π, then |π - π| = 0 → flat ✓.

So c = π. f(φ₁, φ₃) = g(|φ₁ - φ₃ + π|).

Then perturbations:

φ₁ = -0.5: |−0.5 − π + π| = 0.5

φ₃ = π + 0.5: |0 − (π + 0.5) + π| = 0.5

Both give 0.5! Same δ! ✓

So (O,P1,P3) flatness depends on |φ₁ - φ₃ + π|.

Now the scan: φ₃ = π fixed. |φ₁ - π + π| = |φ₁|. So flat when |φ₁| is small? But scan shows flat on [-0.45, +1.0]!

|φ₁| < something would give small |·|. So flat when |φ₁| < ε. But scan shows flat on [-0.45, +1.0] - a 1.45-wide interval, not symmetric around 0!

Contradiction. So my hypothesis is wrong.

Hmm. Let me reconsider.

Maybe the flatness condition is more complex than just a function of φ₁ - φ₃. Perhaps it involves other angles too (φ₂, φ₄, φ₅).

Actually, wait. When we perturb φ₁ only (φ₃ = π fixed), we get flat on [-0.45, +1.0]. When we perturb φ₃ only (φ₁ = 0 fixed), we get some other flatness condition.

The perturbations give the same δ for (O,P1,P3), which is a coincidence of symmetry. But the scan shows asymmetric φ₁ dependence (flat on [-0.45, +1.0], not symmetric around 0).

Hmm, let me re-examine. If f(φ₁, φ₃) = g(φ₁ - φ₃ + π):

With φ₃ = π fixed: f = g(φ₁ - π + π) = g(φ₁).

Flat when g(φ₁) = 0. Scan shows flat when φ₁ ∈ [-0.45, +1.0].

So g(φ₁) = 0 for φ₁ ∈ [-0.45, +1.0].

Now perturbation φ₃ + 0.5: f = g(0 - (π+0.5) + π) = g(-0.5).

Since -0.5 is not in [-0.45, +1.0], g(-0.5) ≠ 0. So not flat ✓.

Perturbation φ₁ - 0.5: f = g(-0.5 - π + π) = g(-0.5). Same as above! Not flat ✓.

Both give g(-0.5) which is the same value. So δ is the same! ✓

OK so the hypothesis works. The flatness locus is NOT symmetric around 0; it's asymmetric. But the perturbations are symmetric because they both push φ₁ - φ₃ + π to the same value (-0.5).

Great, so (O,P1,P3) flatness depends on φ₁ - φ₃, and the scan is consistent with this.

Actually, let me verify: if flatness depends on φ₁ - φ₃, then the scan (varying φ₁ with φ₃ = π) should have a flatness interval that's independent of φ₃ (just shifted when φ₃ varies).

At baseline (φ₃ = π), flat on [-0.45, +1.0].
If we now perturb φ₃ to π + 0.5, the flatness condition shifts to φ₁ - (π + 0.5) ∈ [-0.45, +1.0], i.e., φ₁ ∈ [-0.45 + π + 0.5, +1.0 + π + 0.5] = [π + 0.05, π + 1.5] = [3.19, 4.64].

At φ₁ = 0 (fixed): 0 is not in [3.19, 4.64], so not flat ✓.

OK so the hypothesis is consistent.

Now, is this flatness condition the same for other triangles?

For (A,B,P3): different δ values in the two perturbations. So its flatness condition depends on φ₁ and φ₃ differently.

Let me check: (A,B,P3) flat on φ₁ ∈ [-0.44, +1.0] (with φ₃ = π). If it depended on φ₁ - φ₃, then with φ₃ = π + 0.5, it would be flat when φ₁ - (π + 0.5) ∈ [-0.44, +1.0], i.e., φ₁ ∈ [π + 0.06, π + 1.5].

At φ₁ = 0 (baseline with pert), 0 not in [3.20, 4.64], so not flat ✓.

But this doesn't predict the δ value. δ(-0.5, π) vs δ(0, π + 0.5): if flatness depends on φ₁ - φ₃, these give δ(-π - 0.5) vs δ(-π - 0.5) = same. But observed -0.125 vs -0.332, different.

So (A,B,P3) flatness depends on something else.

Maybe it depends on φ₁ + c*φ₃ for some c ≠ -1, or on some nonlinear combination.

Alternatively, maybe (A,B,P3) flatness depends on φ₁ alone (not φ₃), but the perturbation φ₃ = π + 0.5 changes the flatness through the full geometry in a way that's not just "translation".

Hmm actually let me think again. In the φ₁ scan, we vary φ₁ (φ₃ = π fixed). (A,B,P3) flat on [-0.44, +1.0].

Now if we perturb φ₃ to π + 0.5 (φ₁ = 0 fixed), we get δ = -0.332 (not flat).

If flatness depends only on φ₁, and (A,B,P3) flat on [-0.44, +1.0] in φ₁, then at φ₁ = 0 it should be flat (since 0 ∈ [-0.44, +1.0]). But we perturbed φ₃ and got not flat. Contradiction!

Unless φ₃ = π + 0.5 changes something else. But wait, in the scan with φ₃ = π, at φ₁ = 0, (A,B,P3) IS flat. In perturbation 2 with φ₁ = 0, φ₃ = π + 0.5, it's NOT flat. So changing φ₃ alone makes it go from flat to not-flat.

So (A,B,P3) flatness depends on φ₃ TOO, not just φ₁.

Hmm, but that contradicts my earlier analysis that (A,B,P3) depends on φ₁ via simplices... well no, it depends on both. And we know its flatness at (φ₁=0, φ₃=π) is flat.

So (A,B,P3) flatness depends on both φ₁ and φ₃ (and possibly other angles). The δ change when perturbing φ₃ is -0.332 - 0 = -0.332.

When perturbing φ₁: δ change is -0.125 - 0 = -0.125.

So the two perturbations affect δ differently: ∂δ/∂φ₁ ≈ -0.125/(-0.5) = 0.25 and ∂δ/∂φ₃ ≈ -0.332/(-0.5) = 0.664 (per unit φ).

Different sensitivities → dependence on both φ₁ and φ₃ with different coefficients.

For (O,P1,P3): both perturbations give the same δ = 0.0486. So ∂δ/∂φ₁ * (-0.5) = ∂δ/∂φ₃ * (+0.5) (since both give 0.0486 = δ_baseline + Δ, where Δ is the same).

Wait, δ_baseline = 0 for (O,P1,P3). Both perturbations give 0.0486. So Δ = 0.0486 in both cases.

Perturbation 1: Δφ₁ = -0.5, Δφ₃ = 0. So δ_change = (∂δ/∂φ₁) * (-0.5) = 0.0486. So ∂δ/∂φ₁ = -0.0972.
Perturbation 2: Δφ₁ = 0, Δφ₃ = +0.5. So δ_change = (∂δ/∂φ₃) * (0.5) = 0.0486. So ∂δ/∂φ₃ = 0.0972.

So ∂δ/∂φ₁ = -∂δ/∂φ₃ → depends on φ₁ - φ₃ ✓ (as hypothesized).

For (A,B,P3): δ_change = -0.125 (pert 1) and -0.332 (pert 2).
∂δ/∂φ₁ * (-0.5) = -0.125 → ∂δ/∂φ₁ = 0.25.
∂δ/∂φ₃ * (0.5) = -0.332 → ∂δ/∂φ₃ = -0.664.

So ∂δ/∂φ₁ + ∂δ/∂φ₃ = 0.25 - 0.664 = -0.414. Not zero. So depends on φ₁ + φ₃ + something, not just difference.

Or depends on φ₁, φ₃ differently.

OK let me stop this detailed analysis and just note:

(O,P1,P3) depends on φ₁ - φ₃ (symmetric, difference)

(A,B,P3) depends on both φ₁ and φ₃ differently (not just difference)

Now let me write the comprehensive analysis.

For the recommendations:

Refined root-finding: use brentq or bisection on |δ| for each triangle's transition to find exact boundaries

φ₃-scan: analogous to φ₁-scan, to map the φ₃-dependence

2D φ₁-φ₃ scan: to map out the full 2D flatness structure (which triangles are flat where)

Verification (C): topology check - Betti numbers, link topology

Check "kissing" at φ₁ = 0.0445 with very fine grid

Analyze the max-flatness configurations: 10 flats at φ₁ ≤ -0.45

The 2D scan would be very informative. It would reveal the "flatness surfaces" in (φ₁, φ₃) space. With 19 triangles, we'd get 19 surfaces/curves.

Alright, I think this is a good analysis. Let me write it up in Finnish.

Let me structure:

Yhteenveto tuloksista
1. Baseline: 8/8 vahvistettu
2. (A) Perturbaatiot: hämmästyttävä symmetria
3. (B) Skannaus: moniston rakenne paljastuu
4. Kriittiset pisteet ja symmetriat
5. Suositukset jatkosta
Let me write.
