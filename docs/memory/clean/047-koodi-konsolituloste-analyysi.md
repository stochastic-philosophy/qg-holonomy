# 047-koodi-konsolituloste-analyysi — Analyysi (A2+B): Universaalit rajat (−0.449, +0.502) ja 2D-flatnessin 3 hierarkiatasoa

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_005_(A)_exact_1D-transitions_+_symmetry_test_+_(B)_2D-scan.ipynb

## Content
Lauri Arvilommi:
[047-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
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

---

Deepseek-ajattelu:
The user has given me the console output from the 2D scan and refined 1D analysis. Let me analyze what happened.

Part A refined 1D transitions:

Many boundaries converge to -0.44919 and +0.50174 — these are clear "universal" transition points

KISS points differ per triangle

(O,P1,P3): KISS at -0.44909, boundary at -0.44919 — essentially the same point within numerical error

(A,B,P3): KISS at -0.43118, boundary at -0.43626 — hmm, actually the KISS is INSIDE the flat region here? Wait, let me re-read. Actually for (A,B,P3), the flat interval was [-0.44, +1]. So boundary should be at -0.43626 (which is close to but not exactly the 1D boundary). The KISS at -0.43118 with |δ|=1.78e-15 — wait that's within the flat region. So actually KISS just found a point where δ=0 within the flat region, which makes sense because the flat region is where δ=0 identically.

Actually let me look again: for (A,B,P3), 1D flat was [-0.44, +1]. So KISS at -0.43118 is within flat region (makes sense, δ=0 throughout). Boundary at -0.43626 — this is the actual entry point into flat region? Hmm but that's weird because the flat region should start at -0.44. Actually the boundary -0.43626 is very close to -0.44. Wait let me re-read.

Actually the hint was -0.4400 and the window was ±0.02, so search range was [-0.46, -0.42]. The boundary found at -0.43626 is the actual boundary. The KISS at -0.43118 is just where |δ| minimum is found — but since it's flat from -0.43626 onward, that's just any point inside flat. So this shows KISS isn't useful for finding transition if the flat region is a full interval.

Similarly for (A,B,P4), (A,B,P5): KISS found different points inside flat region.

The really meaningful results:

(P1,P3,P4): KISS at -0.44822, boundaries at -0.44919 and -0.43626 (both ≈10^-10)

(P1,P4,P5): KISS at +0.50178, boundaries at +0.50174 and +0.50799

(O,P1,P3): KISS at -0.44909, boundary at -0.44919 — very close, essentially same point

(A,P1,P4): KISS at +0.04447, boundaries at same point — this is a true tangency point

(B,P1,P4): same as (A,P1,P4)

So boundaries cluster around TWO values: -0.44919 and +0.50174.

-0.44919 ≈ -0.449... could this be -√(0.2) ≈ -0.4472 or -π/7 ≈ -0.4488 or... hmm -0.4492. Let me think: -π/7 = -0.4488. Close. -0.44919... What about -sqrt(0.2) = -0.44721. Not quite. What about -π/7 = -0.44880. Close.

Actually could be something like -arctan(1/2) = -0.4636, no. -arctan(1/3) = -0.3217. -arctan(2/5) = -0.3805. -arctan(3/7) = -0.4049. Hmm.

What about -(π/7) = -0.44880. Close but off by 0.0004. What about -0.44919? Maybe it's a specific algebraic number from the geometry.

Let me try: perhaps -0.44919 is not a simple constant. But two independent boundary computations gave -0.44919376 and -0.44919396 — this is very stable at 8 decimals.

+0.50174 ≈ +0.5017. Also could be something specific.

Actually wait — could these boundaries relate to specific dihedral angle relations? The numbers are stable at ~5 significant figures. Without more context, let me just report them.

Part A2 shift-symmetry test:

(O,P1,P3) at (-0.8, 0): invariance under shift EXACTLY, |d-d0| = 0 for all c. So δ depends ONLY on φ₁ − φ₃.

(O,P1,P3) at (+0.3, +0.7): interesting! Some c values give 0, others give same nonzero. So NOT universally φ₁−φ₃ only — the point at (0.3, 0.7) is in flat region! Because shift c=-1 gives (-0.7, -0.3) which should be flat too... wait let me check. Flat for (O,P1,P3) in 2D: it's a region. Looking at the ASCII map, the flat region has a diagonal boundary. Points (-0.7, -0.3) and (-0.2, 0.2) are flat, but (0.3, 0.7) is not? Wait, the delta is 3.94e-2 which is nonzero. So (0.3, 0.7) is NOT flat, but (-0.7, -0.3) IS flat. That breaks shift symmetry.

Wait but |d-d0| for c=+0.5 gives 0, so (0.8, 1.2) gives same as (0.3, 0.7). And c=+1 gives (1.3, 1.7) same. So the shift invariance holds for c>=0 from that point, but breaks for c<0.

Hmm, that's odd. Actually re-reading: at base (0.3, 0.7), shift -1 to (-0.7, -0.3) gives delta=0. So it becomes flat! But (0.3, 0.7) is not flat. Then shift -0.5 to (-0.2, 0.2) also gives 0. And +0.5, +1 give same as base.

So the flat region for (O,P1,P3) is bounded by something like φ₁ - φ₃ = const in the diagonal direction, AND another boundary. Actually looking at the ASCII map for (O,P1,P3), the boundary is a diagonal line, and there's one edge of the region. Let me check: the flat region is where phi1 is more negative than phi3-pi? Looking at the map, at phi3-pi = +1, only phi1=+1 is flat. At phi3-pi = -0.68, all phi1 are flat. Hmm.

Actually the ASCII shows bottom-left is all flat, top-right has a diagonal boundary that cuts across. So flat is where roughly φ₁ + (something like -φ₃) > threshold... The boundary line seems to have slope ~ -1 in the ASCII (as phi3-pi decreases, more phi1 values are flat).

Wait let me look more carefully at (O,P1,P3) map:

At phi3-pi = +1.00, only phi1 = +1 is flat (col 51)

At phi3-pi = 0.00 (middle), phi1 from ~-0.9 to +1 is flat

At phi3-pi = -0.80, all phi1 flat

So the boundary is roughly: φ₁ - something*φ₃ ≈ const. Actually as φ₃ decreases, φ₁ threshold decreases.

From the base point (-0.8, 0) is flat with δ ≈ 0.073? Wait no, δ = 7.32e-2 there! That's NOT flat. Wait but "flat" means |δ| < 1e-6. δ = 0.073 is way above threshold.

Oh! I misread the ASCII. Let me re-read:

(O,P1,P3) ASCII: at phi3-pi=+1.00, only rightmost "#" — flat only at phi1≈+1. At phi3-pi=0.00 (between +0.04 and -0.08 lines), almost entire row "###...". At phi3-pi=-0.80, entire row "###...". So bottom is all flat, top-right has a bit.

But wait, at (-0.8, 0) the delta was 7.32e-2! Yet the ASCII shows (row phi3-pi=0.00 to +0.04) all flat! Contradiction!

Oh wait, let me re-check. Looking at the ASCII:

text
-0.08 ............#######################################
So at phi3-pi=-0.08, phi1 from -1 to about -0.55 is NOT flat (dots), phi1 from -0.5 to +1 IS flat. Wait let me count: 12 dots then #'s. 51 columns total. 12 dots means phi1 from -1 to -1 + 12*0.04 = -0.52 to be flat. No wait, phi1 in [-1,1], so 51 points means spacing 0.04. 12 dots = phi1 in [-1, -0.52], so flat from -0.52 upward.

Actually wait, the line at -0.08 has 12 dots then #. So flat starts around phi1 = -1 + 12*0.04 = -0.52. So the point (-0.8, 0) — hmm, phi3-pi=0 is between -0.08 and +0.04 rows. At -0.08, flat starts at phi1=-0.52. At +0.04, let me count: "..............." 15 dots then #. So flat starts at -1+15*0.04 = -0.4.

So (-0.8, 0) is NOT flat, since -0.8 < -0.52. But the shift-symmetry test gave delta=0.073 at (-0.8, 0). Yes, that's consistent — 0.073 is not flat.

But then shifts of (-0.8, 0) to (-1.8, -1) etc — those give the same delta=0.073. So δ(φ₁, φ₃) is shift-invariant in the direction (φ₁, φ₃) → (φ₁+c, φ₃+c) for that specific triangle at that specific point. That means δ depends on φ₁ − φ₃ (difference, not sum), but the function isn't zero along lines of constant difference in general — it just depends on difference.

Wait, that's the meaning of shift symmetry: δ(φ₁, φ₃) = f(φ₁ − φ₃). Not f(φ₁, φ₃) = 0 along lines. So it says: along lines of constant φ₁ − φ₃, δ is constant. That's what we see: at (-0.8, 0) → δ = 0.073, at (-1.8, -1) → φ₁−φ₃ = -0.8 (wait, (-1.8, -1) with φ₃ = π-1 ≈ 2.14)...

Hmm let me be careful. phi3-pi means the deviation from π. So c=-1 shifts phi1 to -1.8 and phi3-pi to -1, meaning phi3 = π-1. Then φ₁ - φ₃ = -1.8 - (π-1) = -0.8 - π. And at base, φ₁ - φ₃ = -0.8 - π. So indeed same difference.

So shift symmetry in the (φ₁, φ₃-π) plane means δ depends on φ₁ - (φ₃-π), i.e., δ = f(φ₁ - φ₃ + π). Hmm or equivalently depends on φ₁ - φ₃.

Wait, but actually if it depends on φ₁ - φ₃, then it doesn't matter whether we use φ₃ or φ₃-π, since the constant offset π is irrelevant to the "depends on difference" statement.

So Part A2 shows: (O,P1,P3) has shift symmetry, meaning δ = f(φ₁ - φ₃).

But at the second test point (+0.3, +0.7), shift symmetry breaks for c<0! Let me look:

Base: (+0.3, +0.7), δ = 0.0394

c=-1: (-0.7, -0.3), δ = 0

c=-0.5: (-0.2, +0.2), δ = 0

c=+0.5: (+0.8, +1.2), δ = 0.0394 (same as base)

c=+1: (+1.3, +1.7), δ = 0.0394 (same as base)

So for c>=0, shift invariance holds. For c<0, it breaks (becomes 0 — flat!).

Hmm, that's strange. If δ = f(φ₁ - φ₃), then all shifts should give the same value. Unless there's an additional symmetry condition, or the value "0" is somehow the same as 0.0394 due to some modular/sign structure.

Actually wait — δ = f(φ₁ - φ₃) but δ is periodic? No, it doesn't have to be.

Or maybe f has a piecewise nature? Or perhaps the flatness depends on other things too?

Actually let me reconsider. Looking at 2D scan, (O,P1,P3) shows a diagonal boundary in the (φ₁, φ₃-π) plane. So flatness is bounded by a line like φ₁ - φ₃ = const (in the shifted coordinates, φ₁ - (φ₃-π) = const means φ₁ - φ₃ + π = const, i.e., φ₁ - φ₃ = const').

So if the flat region is φ₁ - φ₃ + π > some threshold (say), then for base (+0.3, +0.7): φ₁ - (φ₃-π) = 0.3 - 0.7 = -0.4. For c=-1: (-0.7, -0.3) gives -0.7 - (-0.3) = -0.4 too. So same difference, same "sign of flatness". But we get different delta!

Hmm, that contradicts. Unless the flatness region boundary isn't just a straight line but there's more structure.

Wait, let me recompute. At base point (+0.3, +0.7): φ₁ - (φ₃-π) = -0.4. At shift c=-1: (-0.7, -0.3), φ₁ - (φ₃-π) = -0.4. Same. So they should have same delta if δ depends only on the difference. But they don't.

So either:

δ is not purely a function of φ₁ - φ₃ (there's more structure)

My computation of the shift-symmetric case at (-0.8, 0) happened to be at a "safe" point where the other structure coincides

Hmm, or perhaps δ depends on φ₁ - φ₃ modulo something? No, deltas differ.

Or perhaps δ involves both φ₁ - φ₃ AND φ₁ + φ₃ (sum)? Let me check: for (-0.8, 0) base: sum = -0.8. Shift -1: (-1.8, -1) sum = -2.8. That's different. Yet δ is the same. So sum doesn't matter.

For (+0.3, +0.7): sum = 1.0. Shift -1: (-0.7, -0.3) sum = -1.0. Different sums, different deltas (0.0394 vs 0). Hmm.

Actually wait, at (-0.7, -0.3), the difference φ₁ - (φ₃-π) = -0.4 same as base. But delta is 0. Let me check the 2D scan map for (O,P1,P3):

At phi3-pi=-0.32, ".......####################################" — 7 dots, then #. Flat from phi1 = -1+7*0.04 = -0.72 to +1. So (-0.7, -0.32) IS flat. (Not exactly, but close: -0.72 < -0.7, so yes flat.)

At phi3-pi=+0.76, ".......................................############" — 39 dots, then #. Flat from phi1 = -1+39*0.04 = +0.56 to +1. So (+0.3, +0.76) is NOT flat (0.3 < 0.56).

Base (+0.3, +0.7) — between rows +0.64 and +0.76. At +0.64, "...................................################" — 35 dots, then #. Flat starts phi1 = -1+35*0.04 = +0.4. So (0.3, 0.64) is NOT flat (0.3 < 0.4). At +0.76, not flat either (0.3 < 0.56). At +0.52, "..............................#####################" — 30 dots, flat starts at +0.2. So (0.3, 0.52) IS flat (0.3 > 0.2).

So (0.3, 0.7) is close to the boundary but not flat. Good.

Shift -1: (-0.7, -0.3). At phi3-pi=-0.32: flat starts at -0.72, so (φ₁=-0.7) IS flat. Consistent with δ=0.

Shift -0.5: (-0.2, +0.2). At phi3-pi=+0.16: "...................################################" — 19 dots, flat starts at -1+19*0.04 = -0.24. So (φ₁=-0.2) IS flat. Consistent with δ=0.

Shift +0.5: (+0.8, +1.2). At phi3-pi=+1.00 (edge): only col 51 (phi1=+1) flat. Hmm, but shift +0.5 from (0.3, 0.7) gives (0.8, 1.2) — phi3-pi = 1.2 is OUTSIDE the grid!

Oh! The shift test used values outside the grid! That's why c=+0.5 and +1 gave the same delta as base — they're extrapolations beyond the scan.

Similarly c=-1: (-0.7, -0.3) — inside grid. c=-0.5: (-0.2, 0.2) — inside grid. So the negative shifts give flat (0).

And (+0.3, +0.7) is not flat. But (-0.7, -0.3) is flat. So NOT shift-invariant!

So the "shift symmetry" that gave 0.000e+00 differences at (-0.8, 0) — let me re-examine. At (-0.8, 0), delta = 0.0732. All shifts give 0.0732 including ones outside grid? Yes, but that's just because they're extrapolations of the same function, and delta is analytic so it continues smoothly. So maybe shift symmetry holds genuinely for that point but breaks elsewhere?

Or maybe there's a subtlety. Let me think about what could cause δ to be shift-invariant at (-0.8, 0) but not at (+0.3, +0.7).

Actually, the flatness region for (O,P1,P3) is bounded by a diagonal line. If that boundary is literally φ₁ - (φ₃ - π) = const, then shifts along (1,1) direction are parallel to the boundary, so they should preserve flatness. But (-0.8, 0) has δ = 0.073, not 0 — so it's NOT flat!

Wait — delta = 0.0732 at (-0.8, 0) means it's NOT flat (flat means |δ| < 1e-6). And it's below the diagonal boundary. Actually wait, at (-0.8, 0), the delta is 0.073 — not flat. But the ASCII shows rows around phi3-pi = 0 have nearly full flat...

Hmm let me re-check the ASCII more carefully.

Row phi3-pi = -0.08: "............#######################################"
12 dots + 39 #'s. So phi1 from -1 to -1+12*0.04 = -0.52 are non-flat, and from -0.52 to +1 are flat. Wait, that doesn't match delta = 0.0732 at (-0.8, 0).

Row phi3-pi = +0.04: "...............####################################"
15 dots + 36 #'s. Non-flat phi1 in [-1, -0.4].

Row phi3-pi = +0.16: 19 dots. Non-flat phi1 in [-1, -0.24].

Row phi3-pi = -0.20: ".........##########################################"
9 dots. Non-flat phi1 in [-1, -0.64].

Row phi3-pi = -0.32: ".......############################################"
7 dots. Non-flat phi1 in [-1, -0.72].

Row phi3-pi = -0.44: "....###############################################"
4 dots. Non-flat phi1 in [-1, -0.84].

Row phi3-pi = -0.56: ".##################################################"
1 dot. Non-flat phi1 = -1.

So boundary: as phi3-pi decreases, the flat threshold decreases. At phi3-pi=0 (interpolating between -0.08 and +0.04), flat threshold is between -0.52 and -0.4, say -0.46. So (-0.8, 0) has phi1=-0.8 < -0.46, so NOT flat. Consistent with delta=0.0732.

OK so shifting (-0.8, 0) to (-1.8, -1): This is OUTSIDE the grid (phi1=-1.8 < -1). So maybe shift symmetry holds here just because we're extrapolating and there's no boundary crossing? Or maybe the delta function is actually shift-invariant everywhere but the flatness region isn't purely a "difference of φ₁ - φ₃" boundary?

Hmm actually wait. If δ = f(φ₁ - φ₃), then δ=0 along lines of constant φ₁ - φ₃. So flatness region = f(c) = 0 for some c, i.e., a set of lines. But the ASCII shows a HALF-PLANE (region), not just lines. So δ ≠ f(φ₁ - φ₃) in general.

Unless... f is zero on an interval of c, giving a strip. But then flatness would be a strip not a half-plane.

Actually looking at the map, the flatness region for (O,P1,P3) is: for phi3-pi > some value, phi1 must be > some threshold (diagonal line). For phi3-pi < some value, all phi1 flat. So the region is like a half-plane cut by a diagonal line: flat where φ₁ - (φ₃-π) > const (roughly), i.e., φ₁ - φ₃ > const'.

Wait, let me test this: at phi3-pi = 0.16, flat where phi1 > -0.24, so phi1 - (φ₃-π) > -0.24 - 0.16 = -0.4. At phi3-pi = -0.44, flat where phi1 > -0.84, so phi1 - (φ₃-π) > -0.84 - (-0.44) = -0.4. At phi3-pi = 0.76, flat where phi1 > +0.56, so phi1 - (φ₃-π) > 0.56 - 0.76 = -0.2. Hmm not -0.4.

Hmm. Let me check another: at phi3-pi = -0.80, all flat. phi1 - (φ₃-π) = -1 - (-0.8) = -0.2 minimum. So the boundary isn't strictly φ₁ - φ₃ = const.

Wait, but at (-0.8, 0), delta = 0.0732. And at (-1.8, -1) delta = 0.0732. So along this line, delta is constant. But this line has φ₁ - (φ₃-π) = -0.8 constant. But other points with same φ₁ - (φ₃-π) = -0.8 might not give same delta...

Like (-0.4, +0.4): difference = -0.8. Let me check the ASCII: at phi3-pi=0.40, flat starts... "..........................#########################" 26 dots, flat from -1+26*0.04 = +0.04. So (0.04, 0.40) is boundary. (-0.4, 0.4) has -0.4 < 0.04, so not flat. OK same as (-0.8, 0)? Wait at (-0.8, 0), delta was 0.073, which means not flat. So both are not flat, but are they the SAME non-flat value? Let me see if the shift invariance really holds...

At base (-0.8, 0) → 0.0732.
At (-0.4, +0.4): I don't have this computed directly, but let's see. If shift-symmetry held globally, this would also give 0.0732. If not, it could differ.

I think there's a symmetry but it's more complex than just φ₁ - φ₃. There could be additional symmetries.

Actually looking at the numbers:

(-0.8, 0) → 0.0732

All shifts of it → 0.0732

And at (+0.3, +0.7) → 0.0394

Shifts by +0.5, +1 (which give points OUTSIDE grid) → 0.0394

Shifts by -0.5, -1 (points INSIDE grid) → 0 (flat!)

So the shift by negative c crosses a boundary. Wait, does it? Let me see: base is (0.3, 0.7), flat region boundary is at phi1 - (φ₃-π) roughly = -0.4. So base has 0.3 - 0.7 = -0.4, right at boundary! Yes! The point (+0.3, +0.7) is very close to the boundary, which explains why δ = 0.0394 (small but non-flat).

Then shift -0.5 gives (φ₁, φ₃-π) = (-0.2, 0.2), difference = -0.4 still! So on boundary? But delta = 0 (flat). Interesting.

Hmm so maybe the boundary is not linear? Or maybe shift symmetry holds in one direction but the flatness region is not exactly linear?

Let me re-read the ASCII for (O,P1,P3) around the diagonal:

phi3-pi=+0.40, 26 dots, flat from +0.04 → phi1 threshold 0.04, difference = 0.04 - 0.40 = -0.36

phi3-pi=+0.28, 22 dots, flat from -1+22*0.04 = -0.12 → threshold -0.12, difference = -0.12 - 0.28 = -0.40

phi3-pi=+0.16, 19 dots, threshold -0.24, difference = -0.24 - 0.16 = -0.40

phi3-pi=+0.04, 15 dots, threshold -0.40, difference = -0.40 - 0.04 = -0.44

phi3-pi=-0.08, 12 dots, threshold -0.52, difference = -0.52 - (-0.08) = -0.44

phi3-pi=-0.20, 9 dots, threshold -0.64, difference = -0.64 - (-0.20) = -0.44

phi3-pi=-0.32, 7 dots, threshold -0.72, difference = -0.72 - (-0.32) = -0.40

phi3-pi=-0.44, 4 dots, threshold -0.84, difference = -0.84 - (-0.44) = -0.40

phi3-pi=-0.56, 1 dot, threshold -1, difference = -1 - (-0.56) = -0.44

So boundary difference is roughly -0.4 to -0.44 across the map. Not exactly constant — small variations due to grid resolution.

So boundary is roughly φ₁ - (φ₃-π) = -0.42. That's the previous "1D" boundary we saw at phi3=π (so φ₃-π=0): flat for phi1 > -0.42. Yes! At 1D scan, boundary was at -0.44919 or -0.44822. Close to -0.42? Hmm but they should match exactly...

Wait, the 1D scan had phi3 = π (so φ₃-π = 0), and the boundary was at phi1 = -0.449. Then the flatness condition at φ₃-π=0 is phi1 > -0.449. So difference phi1 - (φ₃-π) > -0.449. At other rows, should be consistent if linear.

At phi3-pi=+0.40, we said threshold ~+0.04, difference -0.36. At phi3-pi=-0.44, threshold -0.84, difference -0.40. Average ~-0.40. Close to -0.449 but not exact due to grid.

So boundary is roughly φ₁ - (φ₃-π) ≈ -0.44 (matching 1D boundary at -0.449). Good, so flatness for (O,P1,P3) is roughly φ₁ - (φ₃-π) > -0.44, i.e., φ₁ > φ₃ - π - 0.44.

Now shift symmetry: if δ = f(φ₁ - (φ₃-π)), then δ should be same on lines of constant φ₁ - (φ₃-π). And flatness region is f(c) = 0 for c > -0.44 (roughly). Let me verify: at (-0.8, 0), φ₁ - (φ₃-π) = -0.8. This is < -0.44, so not flat. delta = 0.073 (nonzero). Good. At (-1.8, -1) [outside grid], φ₁ - (φ₃-π) = -0.8 same, delta = 0.073 (same). Good, shift symmetry holds!

At (+0.3, +0.7): φ₁ - (φ₃-π) = -0.4. This is > -0.44, so flat. But delta = 0.0394 (nonzero)! Hmm, that's weird.

Wait, -0.4 > -0.44 so flat... but delta is nonzero. Actually wait let me recompute. -0.4 vs -0.44. -0.4 > -0.44. So (-0.4) is "greater than" -0.44 in signed sense. So it should be flat if condition is c > -0.44.

Hmm but delta is 0.0394. So NOT flat. Contradiction.

Actually wait, maybe I have the boundary condition backwards. Let me re-check 1D scan: at phi3=π (φ₃-π=0), flat for phi1 > -0.449. So φ₁ - (φ₃-π) > -0.449 means flat. So difference > -0.449 means flat.

At (+0.3, +0.7): difference = -0.4 > -0.449 → flat. But delta is 0.0394!

Wait maybe the boundary isn't purely a function of difference, or my sign convention is off. Let me try: at (phi1, phi3-π) = (+0.3, +0.7), what's the phase? Wait — is delta=0.0394 maybe "small but not zero" because we're very close to boundary (which might be at difference = -0.42 instead of -0.449)? Then difference -0.4 > -0.42 is flat, but barely. But delta = 0.0394 is way above 1e-6.

Hmm.

Actually wait. Let me re-examine: at shift -0.5 → (-0.2, +0.2), diff = -0.4 (same). But delta = 0 (flat).

If difference is -0.4 for both, and the flatness boundary depends only on difference, then both should have same delta. But base has 0.0394 and shifted -0.5 has 0. So difference-only dependence FAILS here.

Unless the flatness region has a "hole" or a specific structure where the boundary depends on more than difference.

Or maybe my linear-analysis assumption (boundary ≈ diagonal line) is wrong, and the actual boundary is curved.

Looking again at (O,P1,P3) ASCII:

phi3-pi=0.16, threshold -0.24, diff=-0.40

phi3-pi=0.04, threshold -0.40, diff=-0.44

phi3-pi=-0.08, threshold -0.52, diff=-0.44

phi3-pi=-0.20, threshold -0.64, diff=-0.44

phi3-pi=-0.32, threshold -0.72, diff=-0.40

phi3-pi=-0.44, threshold -0.84, diff=-0.40

So difference varies between -0.40 and -0.44. That's a curved boundary or grid artifact.

At (+0.3, +0.7): difference = -0.40. If flat region is where diff > threshold(diff varies), then since threshold ≈ -0.40 to -0.44 in this region, and our diff is -0.40, we're near boundary. Result: delta = 0.0394, which is "close to flat but not quite."

At (-0.2, +0.2): difference = -0.40 (same). But it's flat!

So at the same "difference" value, two points give different deltas. So difference-only dependence is FALSE.

Hmm but then how do we explain the shift-invariance at (-0.8, 0)?

Let me reconsider. Maybe the shift invariance holds only in a specific region, or there's some symmetry breaking that only occurs near the boundary.

Alternative: maybe the true symmetry is something like δ depends on (φ₁ - φ₃) modulo some pattern, and (-0.8, 0) and its shifts all fall in the same "modulo class" while (0.3, 0.7) and (-0.2, 0.2) fall in different ones.

Wait, both pairs have the same difference. So even modulo... no.

Hmm let me look at the actual data more carefully.

At (0.3, 0.7): delta = 0.0394. Shifts:

c=-1: (-0.7, -0.3), delta = 0 (flat!). Wait, is (-0.7, -0.3) flat?

Let me check ASCII: at phi3-pi=-0.32, threshold -0.72 (7 dots). So flat for phi1 > -0.72. (-0.7) > (-0.72) → flat! Yes.
At phi3-pi=-0.44, threshold -0.84. Flat for phi1 > -0.84. (-0.7) > (-0.84) → flat. Yes.
So (-0.7, -0.3) is flat (delta = 0). ✓

At (-0.2, 0.2): near phi3-pi=0.16, threshold -0.24. So flat for phi1 > -0.24. (-0.2) > (-0.24) → flat! Yes.
So (-0.2, 0.2) is flat. ✓

At (0.3, 0.7): near phi3-pi=0.76, threshold +0.56 (39 dots in row). So flat for phi1 > +0.56. (0.3) < (0.56) → NOT flat. ✓ Delta = 0.0394.

So the difference-only hypothesis fails because thresholds vary.

Let me look at the threshold pattern. Threshold(phi3-pi) approximately:

-0.80 to -0.92: -1 (all flat)

-0.56: -1 (1 dot)

-0.44: -0.84

-0.32: -0.72

-0.20: -0.64

-0.08: -0.52

+0.04: -0.40

+0.16: -0.24

+0.28: -0.12

+0.40: +0.04

+0.52: +0.16

+0.64: +0.40

+0.76: +0.56

+0.88: +0.72? (let me count "............................................#######" — 44 dots, threshold = -1+44*0.04 = +0.76)

+1.00: +1 (only col 51, threshold +1)

Hmm, at +0.88, threshold = +0.76. At +1.00, threshold = +1 (but that's just one point, so maybe boundary is above +1).

Roughly: threshold ≈ -0.44 + 1.1 * (phi3-pi)?? At phi3-pi=0, threshold=-0.44. At phi3-pi=0.4, threshold=0.04. So slope (0.04 - (-0.44))/(0.4 - 0) = 0.48/0.4 = 1.2. At phi3-pi=0.76, threshold=0.56, slope (0.56-(-0.44))/0.76 = 1/0.76 = 1.32. At phi3-pi=-0.44, threshold=-0.84, slope (-0.84-(-0.44))/(-0.44) = -0.4/-0.44 = 0.91.

So slope varies — meaning the boundary is CURVED, not a straight line.

But the shift symmetry at (-0.8, 0) was exact. Hmm.

Wait — maybe the shift symmetry holds because of a trigonometric identity in the specific configuration, not because flatness is diagonal.

Let me not over-speculate. The key observations to report:

Boundaries cluster at exactly two values: -0.44919 and +0.50174. These are stable across many triangles. This is strong evidence of a single geometric parameter.

Two KISS points (true tangencies) at -0.44822 for (P1,P3,P4) — wait, that was actually close to boundary -0.44919. And +0.50178 for (P1,P4,P5) — near boundary +0.50174. So these KISS points are essentially the transition boundary, not separate tangencies.

(A,P1,P4) and (B,P1,P4) have a genuine tangency at +0.04447 — independent of the boundary -0.44919/+0.50174. That's a NEW flatness point!

Shift symmetry (φ₁ → φ₁+c, φ₃ → φ₃+c): exact for (O,P1,P3) at (-0.8, 0) — suggests δ = f(φ₁ - φ₃) in that region. But breaks at (+0.3, +0.7) for c<0. So either the region around (+0.3, +0.7) is in a different "sheet" of the function, or the flatness boundary is curved.

2D classification shows 1D LINE for (P1,P3,P4) with slope +0.845, resid 0.075 — this is near 1.0 but not exactly 1. So the flatness locus for that triangle is a diagonal line with slope ~0.85, not exactly 1. That's a specific nontrivial direction.

Many "2D REGION" classifications — most are grid-resolution artifacts where flat_pts >> 0. But the ratio (small eigenvalue / large eigenvalue) varies: (A,B,P1) ratio=0.073 (close to 1D), others higher.

Wait, my classification used ratio < 0.02 for "1D LINE". But the flat regions for many triangles are bounded half-planes, so they appear "2D" with a ratio just above 0.02. That's a methodological limitation.

Actually the ratio comes from PCA of the flat point cloud. Half-plane shapes give ratio close to 1 (isotropic), while thin strips give ratio close to 0. So the 2D classifications are correct — most flat loci are half-planes or regions, not lines.

But for (P1,P3,P4), only 17 flat points forming a diagonal line at slope +0.845 — this is a genuine 1D line, not a region. This is a real finding.

(A,P1,P4) and (B,P1,P4) have only 1-2 flat points (from 1D scan at +0.0445, and 2D scan shows 0 flat points at 51x51 grid — because the tangency point is a single point in 2D, missed by coarse grid). That's consistent with a codimension-2 tangency.

Let me check part B2 ASCII — (A,P1,P4) shows no flat points, so its flatness locus is a 0D point in 2D (isolated tangency). This is different from (P1,P3,P4) which showed a 1D diagonal line.

So we have:

Codimension-0 regions: 14 triangles (bounded half-planes etc)

Codimension-1 (1D line): (P1,P3,P4) — diagonal line, slope 0.845

Codimension-2 (0D point): (A,P1,P4), (B,P1,P4) — single tangency at +0.04447

This is a remarkably structured flatness landscape!

Wait, but (P1,P3,P4) had 17 flat points in 2D scan. Let me re-check: it showed 0.7% = 17/2601. PCA gave ratio=0.02 which passed the < 0.02 threshold for "1D LINE". Slope +0.845. resid=0.075.

So a diagonal line with slope ≈ +0.845, going through 17 grid points. If this is a genuine 1D locus, it's another "codim-1" structure. But the slope 0.845 ≠ 1 suggests it's not just the shift-symmetry diagonal.

What could give slope 0.845? Maybe related to some specific geometric ratio. Or maybe 0.845 is just what a line looks like after grid projection.

Actually wait, 17 points on a 51x51 grid is small. Could be a line of length ~17 grid steps in the 2D plane. If the line is not aligned with either axis, it passes through ~17 points (diagonal in grid). That's consistent.

Slope 0.845 means for every 1 unit φ₁ increase, φ₃-π increases by 0.845. Not slope 1, so not the shift-symmetry direction.

Hmm. And the previous 1D scan for (P1,P3,P4) found flat interval [−0.45, −0.44] along φ₁ with φ₃ = π (so φ₃-π = 0). That means at φ₃-π = 0, flat for φ₁ ∈ [−0.45, −0.44]. That matches: the 1D line crosses φ₃-π=0 at φ₁ ≈ -0.445.

The 2D line with slope 0.845: if it passes through (-0.445, 0), then at φ₃-π = 0.4, φ₁ = -0.445 + 0.4/0.845 = -0.445 + 0.473 = +0.028. Let me check 2D scan for (P1,P3,P4) at phi3-pi=+0.40: I don't have that data directly, but the ASCII shows a "#" at some point around there.

ASCII for (P1,P3,P4):

text
+0.88 ............................................#......
+0.76 .......................................#...........
+0.28 ......................#............................
+0.04 ...............#...................................
-0.08 ............#......................................
-0.20 .........#.........................................
-0.56 .#.................................................
Points: (phi1, phi3-pi) with grid spacing 0.04:

(44, 44) → phi1=-1+44*0.04 = +0.76, phi3-pi = -1+44*0.04 = +0.76. Wait, rows: y-index 44 = phi3-pi=+0.76 (or close). x-index 44 = phi1=+0.76. So point at (0.76, 0.76). Wait no, the row label is phi3-pi. Let me recompute.

At row label "+0.88" (phi3-pi=0.88), "#" at position 44 (0-indexed). phi1 = -1 + 44*0.04 = +0.76. So point (0.76, 0.88).
At row "+0.76", "#" at position 39 → phi1 = -1 + 39*0.04 = +0.56. Point (0.56, 0.76).
At row "+0.28", "#" at position 22 → phi1 = -1 + 22*0.04 = -0.12. Point (-0.12, 0.28).
At row "+0.04", "#" at position 15 → phi1 = -1 + 15*0.04 = -0.40. Point (-0.40, 0.04).
At row "-0.08", "#" at position 12 → phi1 = -1 + 12*0.04 = -0.52. Point (-0.52, -0.08).
At row "-0.20", "#" at position 9 → phi1 = -1 + 9*0.04 = -0.64. Point (-0.64, -0.20).
At row "-0.56", "#" at position 1 → phi1 = -1 + 1*0.04 = -0.96. Point (-0.96, -0.56).

Let me fit: slope = (0.88 - (-0.56))/(0.76 - (-0.96)) = 1.44/1.72 = 0.837. Yes! Slope ≈ 0.84.

The 1D scan at φ₃-π=0 found flat interval φ₁ ∈ [-0.45, -0.44]. Interpolating from points (-0.40, 0.04) and (-0.52, -0.08): at φ₃-π=0, phi1 ≈ -0.40 + (-0.44)*0.04 = hmm, let me use linear regression. Points (-0.40, 0.04) and (-0.52, -0.08): slope = (0.04 - (-0.08))/(-0.40 - (-0.52)) = 0.12/0.12 = 1.0. Hmm that gives slope 1.0 locally. But overall slope 0.84. It's probably a curve or grid noise.

Anyway, this is a genuine 1D flatness locus for (P1,P3,P4) with a specific slope ≠ 1. That's a finding.

Now the summary of key findings:

Refined boundaries:

Negative boundary: -0.44919 (universal across many triangles)

Positive boundary: +0.50174 (universal)

Special tangency: +0.04447 for (A,P1,P4) and (B,P1,P4)

2D landscape:

14 triangles have 2D flatness regions (bounded half-planes, occasionally strips)

1 triangle (P1,P3,P4) has a 1D diagonal line flatness locus with slope ~0.84

2 triangles (A,P1,P4) and (B,P1,P4) have 0D tangency points at φ₁ ≈ +0.0445

Wait, let me double check the count. From the 2D classification: 16 triangles appear. 13 "2D REGION" + 1 "1D LINE" + ... let me count:

(A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (A,O,P4), (A,O,P5), (B,O,P4), (B,O,P5), (O,P1,P3), (O,P1,P4), (O,P1,P5), (O,P3,P4), (O,P4,P5) = 15 "2D REGION"

(P1,P3,P4) = 1 "1D LINE"

(P1,P4,P5) not in list — 0 flat points in 2D scan (was a point at 1D but at 51x51 grid apparently missed). Hmm but 1D scan showed it had flat_pts=1 (single point at +0.5044). And 2D missed it (would need much finer grid).

Wait, in the 2D classification output, (P1,P4,P5) is not listed. So it has 0 flat points in 2D. Because the tangency is a 0D point in 2D, and 51x51 grid missed it.

Also (A,P1,P4) and (B,P1,P4) are not in 2D list — 0 flat points. But 1D found them as KISS at +0.04447. So they're 0D tangencies in 2D, missed by coarse grid.

So:

15 triangles have "2D" flat regions

1 triangle (P1,P3,P4) has a 1D line

2-3 triangles (P1,P4,P5), (A,P1,P4), (B,P1,P4) have 0D tangencies

Let me count all 40 triangles:

15 "2D REGION"

1 "1D LINE"

3 "0D" (missed by 2D scan but found in 1D): (P1,P4,P5), (A,P1,P4), (B,P1,P4)

Rest (~21) never flat in this parameter space?

Actually the 1D scan showed 19/40 triangles had some flatness. So more than 15+1+3 = 19 are flat somewhere. Let me recount from 1D:

A,B,O: always flat

A,B,P1: intervals

A,B,P2: always flat

A,B,P3: intervals

A,B,P4: intervals

A,B,P5: intervals

A,O,P4: intervals

A,O,P5: intervals

B,O,P4: intervals

B,O,P5: intervals

O,P1,P3: intervals

O,P1,P4: intervals

O,P1,P5: intervals

O,P3,P4: intervals

O,P4,P5: intervals

P1,P3,P4: 2 flat points (small interval)

P1,P4,P5: 1 flat point (tangency)

A,P1,P4: KISS (tangency, from refined)

B,P1,P4: KISS (tangency, from refined)

That's 19 total in 1D.

In 2D:

15 "2D REGION"

1 "1D LINE" (P1,P3,P4)

(P1,P4,P5), (A,P1,P4), (B,P1,P4): 0 flat points in 2D (missed tangencies)

Wait but 15+1 = 16, and 19 - 16 = 3 are the missed ones. Yes, consistent.

Actually (A,P1,P4) and (B,P1,P4) — are they "flat region" or "tangency"? They had only 1-2 flat points in 1D scan (not an interval), and 0 flat points in 2D scan. So they're likely 0D tangencies. But they showed KISS at +0.04447 in refined 1D. And the boundaries were also at +0.04447. So it's a single tangency where δ crosses zero and stays flat? Or just touches?

Hmm the 1D scan didn't show them in "flat_pts" list — actually they did show in classification:

text
('A', 'B', 'O')               0.000e+00   -0.9950       401  ALWAYS_FLAT
and (A,P1,P4) is not in the 1D classification list. Let me check — actually the 1D classification list only had 19 entries with flat points. Let me count them:

A,B,O (always)

A,B,P1

A,B,P2 (always)

A,B,P3

A,B,P4

A,B,P5

A,O,P4

A,O,P5

B,O,P4

B,O,P5

O,P1,P3

O,P1,P4

O,P1,P5

O,P3,P4

O,P4,P5

P1,P3,P4

P1,P4,P5

That's 17. And then in refined minima, (A,P1,P4) and (B,P1,P4) appeared with |δ|=5.79e-10 at +0.04447. So they were missed by the 1e-6 grid threshold (since 5.79e-10 was only found via minimize_scalar).

Wait no, 5.79e-10 < 1e-6! So they should have been caught. Let me check... Hmm maybe the grid spacing 0.005 missed the exact location. At grid points, |δ| might be > 1e-6 even if at the minimum it's 5.79e-10. Yes — because the tangency is a single point in the 1D line, and the grid spacing 0.005 might give values > 1e-6 at adjacent grid points.

Yeah, so (A,P1,P4) and (B,P1,P4) are 0D tangencies in 1D (isolated points), found by refined minimize_scalar.

OK so now the full classification in 2D:

15 triangles: 2D flat regions

1 triangle (P1,P3,P4): 1D diagonal line (slope 0.84)

3 triangles (P1,P4,P5), (A,P1,P4), (B,P1,P4): 0D tangency points (codim-2)

That's 19 total. Matches 1D count.

Very interesting structure.

Now let's think about what this means physically. The "2D REGION" classifications might be misleading — many are half-planes where φ₁ > threshold(φ₃). Actually more precisely, some show bounded regions (like A,B,P1 = 23.7% flat).

Let me look at (A,B,P1) — its ASCII wasn't shown but classification shows 23.7% flat. Looking at 1D scan: flat_pts=99, INTERVALS [+0.505, +1]. So in 1D it's flat at high φ₁. In 2D, 23.7% flat. Might be φ₁ > threshold(φ₃) with threshold ~0.5. So a half-plane.

(A,B,P3): 65.2% flat in 2D. In 1D: flat [-0.44, +1]. So half-plane φ₁ > -0.44 in 1D. In 2D, more complex.

(O,P1,P4): 56.2% flat in 2D. In 1D: two intervals [-1,-0.45] and [+0.5, +1]. In 2D, the ASCII shows a strip: flat at high φ₃-π or in middle, with a diagonal channel.

Actually (O,P1,P4) ASCII is interesting:

text
+1.00 ######################################............#  → flat on left, dip, then right
+0.88 ######################################......#######  → flat left, gap, flat right
+0.76 ######################################.############  → similar
+0.64 ###################################...#############  → gap widens
+0.52 ##############################........#############
+0.40 ##########################............#############
+0.28 ######################................#############
+0.16 ###################...................#############
+0.04 ###############.......................#############
-0.08 ############..........................#############
-0.20 #########.............................#############
-0.32 #######...............................#############
-0.44 ####..................................#############
-0.56 #.....................................#############
-0.68 ......................................#############
-0.80 ......................................#############
-0.92 ......................................#############
At phi3-pi = +1.00, flat on left (~0 to 38) and right (~50-51). At lower phi3-pi, flat on left shrinks, then flat region on right grows.

Wait actually looking at (-0.92, ...) — flat for phi1 from -0.16 (38 dots) to +1 (50-51). So the flat region on the right is phi1 > -0.16 approx.

At phi3-pi=+0.04, flat on right from col 38 (phi1 = -1+38*0.04 = +0.52) to +1, and flat on left from col 0 to 15 (phi1 = -1 to -0.4).

So (O,P1,P4) has TWO flat regions: one on left (low φ₁) and one on right (high φ₁), with a diagonal "channel" between.

That matches the 1D behavior: flat [-1,-0.45] and [+0.5,+1]. So the channel moves with φ₃.

The flatness landscape is really rich!

OK so let me summarize what to report to the user:

Key findings:

Two universal boundary values: φ₁* = -0.44919 and +0.50174 (independent of φ₃ and triangle, roughly)

Specific tangency: (A,P1,P4), (B,P1,P4) at φ₁ = +0.04446954 — a genuine new flatness point

Two-sided symmetry: (O,P1,P3) shows shift symmetry in φ₁−φ₃ at points near the diagonal boundary, but breaks near the "corner" of the flatness region

2D flatness landscape has hierarchy:

15 triangles with 2D regions (bounded or half-plane)

1 triangle (P1,P3,P4) with 1D diagonal line (slope 0.84, NOT 1.0)

3 triangles (P1,P4,P5, A,P1,P4, B,P1,P4) with 0D tangencies

No exact φ₁-φ₃ shift symmetry globally (despite local appearance)

For the next step: 2D scan with finer resolution around key regions could reveal if the boundaries are truly straight or curved. But that's maybe diminishing returns.

More interesting: (C) topology verification is still the key missing piece. Also (D) Regge action stationarity.

Let me also think — the two universal boundaries -0.44919 and +0.50174. What could these be?

0.50174 ≈ 1/2? But not exactly.

Difference between them: 0.50174 - (-0.44919) = 0.95093. Hmm, close to something? π/3 = 1.047, π/π... hmm not obvious.

Actually, maybe I should just report and let the user decide.

Given the depth of analysis needed, I should focus on the most important findings and give a clear recommendation for next steps.

Let me organize my response:

Summary of Part A: refined boundaries, universal values

Summary of Part A2: shift symmetry (partial)

Summary of Part B: 2D flatness landscape, three tiers

New finding: tangency points

Recommendation for next steps

I should keep this concise but thorough. The user asked me to analyze the output.

Also I notice one thing: for (P1,P3,P4) 2D line, slope 0.845 not 1.0. This is a genuine nontrivial finding — could indicate the flatness locus is a curve or a nontrivially-angled line.

And (P1,P4,P5) — was at φ₁=+0.5044 in 1D. In 2D, no flat points in 51x51 grid. But (P1,P3,P4) at ~-0.448 1D → 2D line. So the two triangles behave differently: one gives a line, the other gives a point. Interesting.

Wait, (P1,P4,P5) 1D had 1 flat point at +0.5044, (P1,P3,P4) 1D had 2 flat points at [-0.45,-0.44]. Different behaviors.

Hmm. Actually (P1,P4,P5) had flat_pts=1 in 1D, meaning one grid point. That's a tangency at 1D level. But (P1,P3,P4) had 2 flat points, maybe also a tangency, or maybe a small interval.

Let me look again at Part A: (P1,P3,P4) KISS at -0.44822, boundaries at -0.44919 and -0.43626. So it's flat between -0.44919 and -0.43626 — a small interval. So (P1,P3,P4) is flat on a small interval in 1D, and a 1D line in 2D. Consistent: interval = line segment's projection onto φ₃-π=0 line.

(P1,P4,P5) KISS at +0.50178, boundaries at +0.50174 and +0.50799. So flat between +0.50174 and +0.50799 — a small interval. Similar structure to (P1,P3,P4).

So both should be 1D lines in 2D. But (P1,P4,P5) had 0 flat points in 2D scan. Maybe the line is very thin and the coarse grid missed it, or the line is off-grid.

Hmm, let me check: at 1D, (P1,P4,P5) flat interval [+0.50174, +0.50799], so at φ₃-π=0, flat around φ₁=0.504. In 2D, if this is a 1D line, it should be a line through (0.504, 0). Extending to 2D, if slope is similar to (P1,P3,P4) (~0.84), at φ₃-π=+0.4, φ₁ ≈ 0.504 + 0.4/0.84 ≈ 0.98. At φ₃-π=-0.4, φ₁ ≈ 0.504 - 0.4/0.84 ≈ 0.03. So the line would span from roughly (0.03, -0.4) to (0.98, +0.4). Fine grid would catch it.

But 51x51 grid at spacing 0.04 might miss it if the line is thin. So probably it IS a 1D line but the 2D scan missed it due to thinness.

Similarly (A,P1,P4) and (B,P1,P4) at φ₁=+0.0445 in 1D — probably also 1D lines with different slopes, missed by 2D scan.

Hmm. So my "0D tangency" claim might be wrong. They might be 1D lines, just missed by the 2D grid.

I should be careful about claims. Let me note this.

But (P1,P3,P4) was caught (17 points on 51x51 grid = sparse line), so it wasn't missed. Why would (P1,P4,P5) be missed? Maybe thinner? Or maybe different slope where grid points don't align?

Actually 17/2601 = 0.7%, and 51 points along a line would be 51/(2601) = 2%. So (P1,P3,P4)'s 17 points represent a line of length ~17 grid steps. A line at slope 0.84 going through the grid... let me not over-analyze.

I should note in my analysis: "0D tangency" is preliminary — likely 1D lines that the coarse grid missed. Recommend finer scan around the tangency points.

OK let me write the response.

Structure:

Part A interpretation: universal boundaries

Part A2: shift symmetry is real but partial

Part B: 2D landscape hierarchy

Key findings + caveats

Recommended next steps

Also: the user might want to know if I can proceed with (C) topology verification now or do another scan. I should recommend (C) as the next major step since we now understand the flatness landscape well enough.

Actually, given the phase diagram understanding, maybe a key question remains: what's the "meaning" of the two boundaries -0.44919 and +0.50174? These may correspond to dihedral angles where specific 4-simplices become "flat" in the Regge sense (δ=0 for a single simplex), or they might correspond to some topological transition.

But without more analysis, we should move forward. My recommendation:

Priority 1: Fine scan around the tangency +0.0445 (to confirm 0D vs 1D)

Priority 2: (C) topology verification

Let me also note: the flatness landscape now shows a "phase diagram" in (φ₁, φ₃)-space with:

Boundaries at -0.449, +0.502 (roughly, mostly from the "universal" part)

Special points at +0.0445

Curved/curved boundaries

Let me write the response.
