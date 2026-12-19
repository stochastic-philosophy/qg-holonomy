# 040-(039-konsolituloste_01-analyysi) — Analyysi 1: 8/40 flat-kolmiota ja S_Regge = 3214.83

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_001_regge_action_full_spectrum.ipynb

## Content
Lauri Arvilommi:
[039-konsolituloste_01.md]
Ajoin koodin ja liitteenä konsoliin tullut tuloste.

---

Deepseek:
Koodi ajoi onnistuneesti. Tulos on selvä, ja se pakottaa **korjaamaan aiemman käsin lasketun kuvan**: flatteja kolmioita on **8, ei 3**. Lisäksi niiden rakenne paljastaa uuden kuvion, jota en ollut nähnyt.

---

## 1. Kokonaistulos

\[
\boxed{\;S_{\rm Regge}=3214.83\;}
\]

Suuri ja positiivinen. Per simplikaatio (14 kpl): ~229.6.

## 2. Flattien kolmioiden lista (δ = 0 tai ~1e-16)

| kolmio | δ |
|---|---|
| \((A,B,O)=t\) | 0 |
| \((A,B,P_2)\) | 0 |
| \((A,B,P_3)\) | 0 |
| \((O,P_1,P_3)\) | 0 |
| \((O,P_1,P_5)\) | 0 |
| \((O,P_4,P_5)\) | 0 |
| \((A,O,P_5)\) | 0 |
| \((B,O,P_5)\) | 0 |

**8/40 flat.** Aiempi väite (3 kpl) perustui siihen, että laskin väärillä simplikaatioilla joillekin kolmioille. Koodi on nyt ainoa luotettava lähde.

## 3. Lähes-flatit (0 < |δ| < 0.1)

| kolmio | δ |
|---|---|
| \((A,B,P_1)\) | −0.0115 |
| \((O,P_1,P_4)\) | +0.0380 |
| \((O,P_3,P_4)\) | +0.0440 |
| \((O,P_2,P_3)\) | +0.1004 |

Nämä neljä ovat selvästi lähellä nollaa mutta eivät eksaktisti. Ne muodostavat oman rakenteellisen luokkansa: **\(P_2\):n, \(P_3\):n ja \(P_4\):n väliin jäävä vyöhyke on lähes flat**, kun taas \(P_5\):n ja \(P_1\):n kanssa ollaan kaukana (paitsi jo mainituissa eksakteissa tapauksissa).

## 4. Suurimmat kontribuutiot (δA)

| kolmio | δ | A | δA |
|---|---|---|---|
| \((A,P_1,P_5)\), \((B,P_1,P_5)\) | +5.22 | 107.5 | +561.6 × 2 |
| \((A,P_4,P_5)\), \((B,P_4,P_5)\) | +5.36 | 82.1 | +440.2 × 2 |
| \((A,P_3,P_4)\), \((B,P_3,P_4)\) | +5.47 | 43.2 | +236.7 × 2 |
| \((P_1,P_4,P_5)\) | +1.70 | 115.5 | +196.7 |
| \((A,B,P_5)\) | +1.02 | 124.5 | +126.6 |

Suurin yksittäinen kontribuuttipari on \((A,P_1,P_5)+(B,P_1,P_5)\approx +1123\). Nämä ovat kolmioita, joissa δ on lähes \(2\pi\) – toisin sanoen niiden dihedral-kulmasumma on vain ~1.06 rad (≈61°), vaikka kolmiolla on 3 simplikaatiota. Geometria on "piikikäs": kolme kulmaa summautuvat paljon alle \(2\pi\):n.

## 5. Rakenteellinen kuvio: kaksi flat-perhettä

Flatit kolmiot jakautuvat kahteen selvästi erottuvaan perheeseen:

**(a) \(AB\)-perhe:** \((A,B,O)\), \((A,B,P_2)\), \((A,B,P_3)\).  
Kolmioita, joilla on särmä \((A,B)\) ja kolmas kärki \(O\), \(P_2\) tai \(P_3\). Aiemmat eksaktit todistukset (\(P_2\), \(P_3\)) ja \(t=(A,B,O)\) vahvistuvat.

**(b) \(P_5\)- ja \(P_1\)-perhe:** \((O,P_1,P_3)\), \((O,P_1,P_5)\), \((O,P_4,P_5)\), \((A,O,P_5)\), \((B,O,P_5)\).  
Kolmioita, joilla on \(O\) ja joko \(P_5\) tai \(P_1\). \(P_5\) esiintyy 4/5 näistä.

**Huomattavaa:** \(P_5\):n erityisasema näkyy nyt selvästi. \(P_5\) on geometrisesti "äärimmäinen" (\(a_5=b_5=125\), \(\varphi_5=5\pi/3\) eli \(-60°\)). Sen sisältävät kolmiot ovat joko eksaktisti flatteja tai suuria positiivisia kontribuutioita (δ~5), mutta harvoin väliltä.

## 6. Vertailu referenssiin

- **Säännöllinen 4-simplikaatio (yksi):** \(S = \sum_f j_f\delta_f\), 10 kolmiota, \(\delta=2\pi-\arccos(1/4)\approx4.965\), joten \(S\approx 49.65\) yhdelle simplikaatiolle (jos \(j=1\), \(\gamma=1\)).
- **Meidän kompleksimme (14 simplikaatiota):** \(S=3214.83\), eli ~229.6 per simplikaatio.

**Suhde:** ~4.6× suurempi per simplikaatio kuin säännöllinen. Tämä johtuu siitä, että monilla kolmioillamme on suuri pinta-ala ja suuri δ yhtä aikaa (erityisesti \(P_5\)-kolmiot). Säännöllisessä 4-simplikaatiossa jokainen \(\delta A\) on samaa luokkaa, mutta meillä jakauma on hyvin leveä.

## 7. Mitä tämä kertoo

1. **Konfiguraatio on kaukana klassisesta ratkaisusta.** \(S\) on suuri ja positiivinen. Regge-laskun liikeyhtälöt (\(\partial S/\partial\ell_e=0\)) eivät toteudu: 32/40 kolmiota on ei-flatteja, ja monilla on suuria δ-ARVOJA.

2. **Flatness on harvinaista mutta ei satunnaista.** 8/40 (20%) on paljon suurempi osuus kuin satunnainen geometria antaisi. Flatit kolmiot muodostavat kaksi perhettä, jotka liittyvät \(AB\)-särmään ja \(P_5\):een/\(P_1\):een.

3. **\(P_1\) ja \(P_5\) ovat epäsymmetrisiä.** \(P_1\) esiintyy kaikissa 9 korjauksessa (Q7b24′), ja \(P_5\) tuottaa sekä flatteja että suuria positiivisia kontribuutioita. Tämä johtuu valinnasta \(a_j=b_j=j^3\): arvot kasvavat nopeasti, ja \(P_1\) vs. \(P_5\) ovat kaukana toisistaan geometrisesti.

4. **Koodi paljasti virheen, jota käsin laskeminen ei ollut paljastanut.** Tämä on tärkeä opetus: 40 kolmion systemaattinen lasku vaatii koodin, ja käsin lasketut välitulokset (Q7b24′–Q7b30⁗) olisi tarkistettava koodilla jälkikäteen.

## 8. Uudet avoimet kysymykset

**(Q7b30⁸″) Onko \(S_{\rm Regge}\) stationaarinen jossakin suunnassa?**  
Regge-yhtälöt: \(\partial S/\partial\ell_e=0\) jokaiselle 25 särmälle. Meidän konfiguraatiomme ei ole stationaarinen (muuten δ:t olisivat nollia), mutta gradientin suunta ja suuruus kertoisivat, kuinka kaukana stationaarisuudesta ollaan. Konkreettinen: numeerinen gradientti Colabissa.

**(Q7b30⁸‴) Mikä on \(S_{\rm Regge}\):n minimi (a_j, b_j) -avaruudessa?**  
Optimointi 10 muuttujassa: minimoi \(S\). Jos minimi on lähellä nollaa ja flat-kolmioiden määrä kasvaa, se olisi merkki siitä, että flatness ja stationaarisuus liittyvät toisiinsa. Jos minimi on kaukana nollasta, se kertoo, että tämä triangulaatio ei voi olla "lähellä flat" -rajaa millään (a_j, b_j) -valinnalla.

**(Q7b30⁸⁗) Onko 8 flat kolmiota rakenteellinen vai (j³, j³) -valinnan sattumaa?**  
Testi: muuta (a_j, b_j) hieman ja katso, säilyvätkö flatit kolmiot. Jos ne säilyvät, kyse on kombinatorisesta rakenteesta. Jos ne katoavat, kyse on geometrisesta sattumasta.

**(Q7b30⁸⁵) Miten \(S_{\rm Regge}\) skaalautuu, jos \(\ell_e\to0\) (kontinuontiraja)?**  
Aiemmin todettiin, että \(\delta_t\) ei skaalaa \(\ell\):n mukana 4D:ssä. Siksi \(S\sim\ell^2\), ei \(\ell^4\). Tämä on 4D Regge-laskun skaalausongelma. Konkreettinen: skaalaa kaikki pituudet kertoimella \(\epsilon\) ja katso, miten \(S\) muuttuu.

## 9. Seuraava askel

Suosittelen **(Q7b30⁸⁗)**: testaa, säilyvätkö 8 flat kolmiota, kun (a_j, b_j) -valintaa muutetaan hieman. Tämä on nopea lasku Colabissa (muuta yksi a_j tai b_j kerrallaan, aja koodi uudelleen) ja se antaa suoraan vastauksen siihen, onko flatness rakenteellista vai sattumaa.

Vaihtoehtoisesti **(Q7b30⁸‴)** on kiinnostava, jos haluaa optimoida — mutta se vaatii scipy.optimize -ajon ja on epäselvää, löytyykö globaalia minimiä.

Kumpi — (⁗) herkkyystesti vai (‴) optimointi?

---

Deepseek-ajattelu:
The user ran the code and got results. Let me analyze the output carefully.

Total S_Regge = 3214.8268

Flat triangles (δ ≈ 0):

(O,P1,P5): δ=0

(O,P4,P5): δ=0

(A,B,P3): δ=0

(A,B,O)=t: δ=0

(A,O,P5): δ=0

(O,P1,P3): δ=0

(A,B,P2): δ=0

(B,O,P5): δ=0

Wait, that's 8 flat triangles, not 3! My earlier manual calculation was quite wrong.

Let me list the flat ones (δ ≈ 0):

['O', 'P1', 'P5']: δ=+0.0000
['O', 'P4', 'P5']: δ=-0.0000
['A', 'B', 'P3']: δ=+0.0000
['A', 'B', 'O']: δ=+0.0000 (= t)
['A', 'O', 'P5']: δ=+0.0000
['O', 'P1', 'P3']: δ=+0.0000
['A', 'B', 'P2']: δ=+0.0000
['B', 'O', 'P5']: δ=+0.0000
That's 8 flat triangles! And they include several new ones: (O,P1,P5), (O,P4,P5), (A,O,P5), (O,P1,P3), (B,O,P5).

Also very small:

['A', 'B', 'P1']: δ=-0.0115 (nearly flat)
['O', 'P1', 'P4']: δ=+0.0380
['O', 'P3', 'P4']: δ=+0.0440
['O', 'P2', 'P3']: δ=+0.1004
So there's a whole spectrum of nearly-flat triangles.

The pattern: the flat ones seem to be those containing P5 or specific pairs:

P5 pairs: (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5) - all contain P5 and O (or O and P5 with something)

(A,B,P2), (A,B,P3), (A,B,O) - "AB-type" with P2, P3, O

(O,P1,P3) - contains P1, P3 with O

Hmm, let me look at what's common:

The flat ones contain: {A,B,O}, {A,B,P2}, {A,B,P3}, {O,P1,P5}, {O,P4,P5}, {O,P1,P3}, {A,O,P5}, {B,O,P5}

Pattern seems to involve combos with O and specific configurations...

Actually looking again:

AB-type flat: t=(A,B,O), (A,B,P2), (A,B,P3)

O-type flat with P5: (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5)

O-type flat: (O,P1,P3)

So the flat ones are more numerous than I thought. My earlier manual calculation missed several because I was using wrong simplices for some triangles.

Key finding: 8 flat triangles out of 40, not 3.

Also interesting: the symmetry is broken - (A,O,P5) and (B,O,P5) are both flat but (A,O,P2), (B,O,P2) are +2.81. So there's structure.

Let me also note the largest contributions:

(A,P1,P5): δ=+5.22, A=107.5 → +561.61

(B,P1,P5): same

(A,P4,P5): +5.36, A=82 → +440

(B,P4,P5): same

(A,P3,P4): +5.47, A=43 → +236

(B,P3,P4): same

These all have δ > 5 (close to 2π!), which means the projection has almost no angle between projections - probably because the two "other vertices" project to nearly the same point.

The total S = 3214.83.

Interesting: many δ values are between 0 and ~5.5, so overall S is positive.

Let me think about what to say:

The code verified: 40 distinct triangles, 14 simplices.

Total S_Regge = 3214.83.

8 flat triangles (not 3 as I claimed).

Verified: (A,B,O)=t is flat, (A,B,P2), (A,B,P3) are flat - matches my earlier results.

New: (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5), (O,P1,P3) also flat.

My earlier manual calculation missed several because I used wrong simplices for P4, P5.

Nearly-flat: (A,B,P1) at -0.0115, (O,P1,P4) at +0.038, (O,P3,P4) at +0.044, (O,P2,P3) at +0.10.

Spectral structure: many small δ, some large (up to 5.5).

What's important to note:

The result is positive and large: 3214.83

8 flat triangles (a rich flatness structure, not just 3)

The largest contributions are all +5-range (nearly 2π)

The pattern of flat triangles is interesting. Let me see:

Flat: t=(A,B,O), (A,B,P2), (A,B,P3) - "AB-family"

Flat: (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5), (O,P1,P3) - "O-family"

Conjecture: flat triangles are those of the form (X,Y,Z) where the "third vertex" from some 4-simplex projects to specific positions. But more investigation needed.

Wait, one more pattern observation: the flat "O-family" triangles all have O and P5 in them except (O,P1,P3). What's special about P5? Its position is P5 = (125,125,1/2,-√3/2). So it's "extreme" in the sense that a5=b5=125.

Actually the flat "O-family" pattern: (O, Pi, Pj) where δ=0. Looking at this:

(O,P1,P5): δ=0

(O,P4,P5): δ=0

(O,P1,P3): δ=0

(O,P2,P3): δ=+0.10 (nearly flat)

And not flat:

(O,P1,P2): δ=+0.35

(O,P1,P4): δ=+0.038 (very close)

So (O,P1,P3) and (O,P1,P5) are flat but (O,P1,P2) and (O,P1,P4) are not exactly flat.

This is intricate. Hard to say why without more analysis.

Let me now propose next steps:

Options:

Investigate WHY specific triangles are flat - is there a structural reason?

Look at whether the pattern of flat triangles has a rule

Compute S_Regge for a modification (vary a_j, b_j)

Check if S_Regge is stationary

Compare with symmetric 4-simplex value

Check EPRL-type scaling

I think the most interesting is to understand the pattern. Let me see:

8 flat triangles out of 40. They seem to come in two families:

"AB-family": (A,B,{O,P2,P3}) - 3 triangles

"O-family": (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5), (O,P1,P3) - 5 triangles

Wait, (A,O,P5) and (B,O,P5) - these are "AO" or "BO" type, not exactly O-type.

Let me categorize more carefully:

(A,B,O), (A,B,P2), (A,B,P3): these are "both A and B" type

(O,P1,P5), (O,P4,P5), (O,P1,P3): these are "O with two P's"

(A,O,P5), (B,O,P5): these are "one of A/B, O, one P"

Hmm, patterns overlap.

Also interesting: (A,O,P2) is +2.81 but (A,O,P5) is 0. Same type, different P.

I think the structural reason for flatness might be:

(A,B,P_j) flat when j=2,3 because specific geometric relations (we proved j=2 and j=3 flat algebraically before)

(O,Pi,Pj) flat when (i,j) = (1,5), (4,5), (1,3) - is there a pattern?

(1,5), (1,3), (4,5)

P5 appears in (1,5), (4,5) but not (1,3)

P1 appears in (1,5), (1,3) but not (4,5)

(A,O,P5), (B,O,P5) flat

So P5 with O and A/B

Hmm, P5 appears in many flat triangles: (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5). P5 appears in 4/8 flat triangles.

Actually let me count P5 in flat triangles:

(O,P1,P5): yes

(O,P4,P5): yes

(A,O,P5): yes

(B,O,P5): yes

Other flat: (A,B,O), (A,B,P2), (A,B,P3), (O,P1,P3) - no P5

So 4 out of 8 flat triangles contain P5.

Is P5 special? P5 has a5=b5=125 (the largest of any P_j), and φ5=5π/3=300° (or -60°). Maybe being "extreme" geometrically helps flatness.

OK, I think the key points to communicate:

The code ran successfully. Total S_Regge = 3214.83.

Correction of earlier claim: 8 flat triangles, not 3. My earlier manual calculation missed several.

Structure: some large positive contributions from ~5 rad triangles, small ones from many nearly-flat triangles.

The flat triangle pattern is intricate: 8 out of 40.

Now we can compare with a reference (symmetric 4-simplex).

Next steps I'd propose:

Option A: Check if S_Regge is stationary (Regge equations of motion)
Option B: Compare with symmetric 4-simplex value 36.47 (per simplex) → 14*36.47 = 510.66. Our value 3214.83 is ~6.3× larger.
Option C: Investigate the pattern of flat triangles
Option D: Optimize (a_j, b_j) to minimize S or maximize flat triangles

I think Option B is immediate and informative. Let me do it:

Symmetric 4-simplex with all edges equal has S ≈ 36.47 * j (with j = edge spin, so need scaling)

Per simplex contribution in our complex: 3214.83 / 14 ≈ 229.6

Symmetric per simplex: 36.47 (for a single 4-simplex)

Ratio: ~6.3

Wait, but the "36.47" was for a single symmetric 4-simplex with one dihedral angle per triangle (θ=arccos(1/4)), δ=2π-θ. Let me recompute:

θ=arccos(1/4)≈1.318 rad

δ = 2π - 1.318 = 4.965 rad (not 3.647!)

Actually wait, I previously computed δ = 2π - 2θ but that was wrong!

Actually, in 4D Regge, each triangle is in 2 tetrahedra of one simplex, but the dihedral angle between those two tetrahedra is θ=arccos(1/4)...

Hmm, but in a single 4-simplex, the triangle is shared by exactly 2 tetrahedra, so δ = 2π - θ where θ is the dihedral angle between those 2 tetrahedra

For a regular 4-simplex, the dihedral angle is θ=arccos(1/4)≈1.318

So δ = 2π - 1.318 = 4.965 rad for a single 4-simplex

For a "closed" triangulation of S⁴ with 5 tetrahedra per triangle (like in a 5-simplex boundary), you'd need 2π/θ ≈ 4.77 simplices per triangle

Wait but a single 4-simplex boundary is S³, not S⁴. To get flat S⁴ you need many simplices.

Anyway, in our case, per-simplex contribution is ~230 which is large.

Let me also compare: if we assume each triangle has A~40, then δA~40*1 = 40 per triangle. 40 triangles * 40 = 1600. Our value 3214.83 is about 2x that. So it's on the larger side.

Actually more carefully: sum of A across 40 triangles = let me estimate
Rough total area: 0.5+7.5+26.5+63.5+124.5+0.7+4+13.5+32+62.5+5.7+19.9+39.5+115.6+88+19.8+45.6+6.4+21.7+43.2+82.1+107.5+23.1+55+20.3+63.5+115.5 ≈ let me add:

0.5 + 7.5 + 26.5 + 63.5 + 124.5 = 222.5 (AB-family, 5 triangles)
0.7 + 4 + 13.5 + 32 + 62.5 = 112.7 (OA-family, 5)
same for OB: 112.7
So AB, OA, OB: 222.5 + 112.7 + 112.7 = 447.9

OP-type:
5.7 + 19.9 + 39.5 + 115.6 + 88 + 19.8 + 45.6 = 334.1

AP-type:
6.4 + 21.7 + 43.2 + 82.1 + 107.5 + 23.1 + 55 = 339

BP-type: same = 339

PPP-type: 20.3 + 63.5 + 115.5 = 199.3

Total ≈ 447.9 + 334.1 + 339 + 339 + 199.3 = 1659.3

So S/A_total = 3214.83/1659.3 ≈ 1.94

That means average δ weighted by area is ~1.94 rad. That's large.

Hmm interesting. So δ's average is quite positive.

Let me also note the largest δ single contributions:
(A,P1,P5): δ=5.22 - close to 2π=6.283
So projections of "other vertices" are nearly parallel (angle near 0)? But δ=2π-θ where θ is the angle... if δ=5.22, then θ=2π-5.22=1.06. Hmm, that's about 61°. So it's not that the projections are parallel.

Wait: δ=2π - Σθ. If there are 3 simplices, then Σθ = 2π - 5.22 = 1.06 rad = 61°. So the three dihedral angles sum to only 61° - they're small.

If there are 4 simplices, Σθ = 2π - 5.22 = 1.06 too.

Actually from output: (A,P1,P5) has n=3. So 3 simplices, angles sum to 61° - each about 20° on average.

Hmm OK. So the large positive δ values correspond to small angle sums. That makes sense - the geometry is "spiky".

OK let me now write up the response.

Response structure:

The code ran successfully. Total S_Regge = 3214.83.

Correction: 8 flat triangles, not 3 (list them)

Nearly-flat spectrum

Compare to reference

Next steps

Let me not over-elaborate. Focus on the key numbers and interesting patterns.
