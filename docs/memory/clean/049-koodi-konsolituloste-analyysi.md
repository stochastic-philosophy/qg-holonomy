# 049-koodi-konsolituloste-analyysi — Analyysi (D): Perustaso ei stationaarinen; Λ=0 pakenee degeneraatteihin

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_007_(D)_Regge-equations_and_stationarity.ipynb

## Content
Lauri Arvilommi:
[049-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
# Konsolitulosteen analyysi — Regge-stationaarisuuden tulos

Tulokset ovat hyvin informatiivisia. Käyn läpi kolme keskeistä löydöstä ja ehdotan seuraavia askelia.

## 1. Perustaso ei ole stationaarinen

```
||grad_phi S||   = 635.4597
||grad_(a,b) S|| =  16.9603
```

Perustaso (φ = {0, π/2, π, 4π/3, 5π/3}, a=b=(1,8,27,64,125)) **ei ole stationaarinen**. Gradientti on valtava ja dominoidaan selvästi φ-koordinaateista:

- `dS/dφ₅ = +518.8` (suurin)
- `dS/dφ₄ = −334.9`
- `dS/dφ₃ = −146.9`

Tämä on linjassa top-10-kontribuutioiden kanssa: **(A,P1,P5), (B,P1,P5), (A,P4,P5), (B,P4,P5)** — kaikki P5:een liittyvät kolmiot — dominoivat S_Reggeä arvoilla ~440–560 kukin. P5 on "pääsyyllinen".

**(a, b)-gradientti on paljon pienempi** (16.96). Tämä kertoo, että (a, b)-avaruudessa perustaso on lähellä stationaarisuutta; suurin "työntö" on φ-suunnassa.

## 2. **5D-optimoinnin löydös: φ_j → π + arccos(1/4)**

Tämä on tärkein tulos. 5D-optimoinnin φ_opt-vektori:

```
phi_opt = [4.4586, 4.4653, 4.4587, 4.4590, 4.4595]
```

Kaikki viisi φ_j:tä konvergoivat **samaan arvoon**, jonka keskiarvo on ≈ **4.4602**. Verrataan:

- **π + arccos(1/4) = 3.141593 + 1.318116 = 4.459709**

Ero on **0.0005 rad** — Powell-optimoijan toleranssin sisällä. Tämä on **sama kulma**, joka esiintyi aiemmin `026`–`028`-vaiheissa "säännöllisen 4-simplikaation dihedral-kulmana, joka ei anna tasaista avaruutta".

**Geometrinen tulkinta:** kun kaikki φ_j = π + arccos(1/4), niin:

- cos(φ_j) = −1/4
- sin(φ_j) = −√15/4

Siis **kaikki P_j = (a_j, b_j, −1/4, −√15/4)** — kaikki 5 P_j:tä ovat samassa 2D-tasossa {x₃=−1/4, x₄=−√15/4}. Tämä taso on yhdensuuntainen O, A, B:n tason {x₃=0, x₄=0} kanssa, ja niiden välinen etäisyys on tasan **1** (koska √(1/16 + 15/16) = 1).

**Seuraus:** kompleksi on **3D-prisma** 4D:ssä — kaikki 4-simplikaatiot ovat 4-tilavuudeltaan nollia. Tämä on **degeneraatti**, joka selittää miksi S pienenee 33%: dihedral-kulmat pienenevät, kun "korkeus" romahtaa 4D:ssä 3D:hen.

**Mutta:** perustaso ei ole lähelläkään tätä — `||phi_opt − phi_base|| = 5.54`. Optimoija kulki kauas löytääkseen tämän symmetrisen mutta degeneraatin konfiguraation.

## 3. 15D-optimoinnin löydös: **P4 ja P5 sulautuvat yhteen**

15D-optimoinnin tulos:

```
a_opt = [2.5338, 9.0734, 23.5373, 77.3861, 77.3860]
b_opt = [2.4542, 8.7807, 22.7733, 74.8671, 74.8670]
phi_opt = [7.7174, 7.7239, 7.7470, 7.8382, 7.8382]
```

Huomaa:

- **a₄ ≈ a₅ = 77.386** (identtiset 6 numerolla)
- **b₄ ≈ b₅ = 74.867** (identtiset)
- **φ₄ = φ₅ = 7.8382** (identtiset)

Siis **P4 = P5 täsmälleen** optimoinnissa — kaksi kärkeä sulautuivat yhdeksi. Tämä on **degeneraatti, joka ei ole sallittu** alkuperäisessä kompleksissa (P4 ja P5 ovat erillisiä kärkiä, ja monet simplikaatiot sisältävät molemmat).

Optimoija käytti tätä degeneraattia hyväkseen: kun P4 = P5, monet 4-simplikaatiot muuttuvat ohuiksi ja niiden dihedral-kulmat yksinkertaistuvat. S = 1298 (60% pudotus) on artefakti, ei fysikaalinen minimi.

**Johtopäätös:** 15D-tulos tulee **hylätä** degeneraattisena.

## 4. Fysikaalinen tulkinta — miksi optimointi epäonnistuu

Tämä on **tunnettu ongelma Regge-laskennassa**: ilman kosmologista vakiota (Λ = 0) S_Regge = Σ δ·A on **alhaalta rajoittamaton**, ja optimointi löytää degeneraatteja:

1. **Kollapsi 3D:hen** (5D-tulos): kaikki P_j samaan 2D-tasoon → 4-tilavuudet nollia
2. **Kärkien sulautuminen** (15D-tulos): P4 = P5 → 4-simplikaatiot ohuiksi

Syy: S⁴:llä **ei ole Ricci-flat-metriikkaa** (ainoa Ricci-flat, yksinkertaisesti yhtenäinen 4-monisto on R⁴). Siksi Λ = 0 -Regge-toiminnolla ei ole fysikaalisesti mielekästä minimiä S⁴-topologialla — optimointi "pakenee" degeneraatteihin.

**Tämä on tärkeä negatiivinen tulos:** se kertoo, että perustasomme (8 flat-kolmiota) **ei ole mikään erityinen piste** S_Reggen maisemassa. Flatness ja S_Reggen minimi ovat eri asioita tällä kompleksilla.

Lisähuomio: 5D-optimumissa on **6 flat-kolmiota** (vähemmän kuin perustason 8), mutta S on 33% pienempi. Tämä vahvistaa, että **flatness ja S_Reggen minimi eivät korreloi** — flat-kolmiot ovat "sattumanvaraisia" nollakohtia, eivät optimaalisia rakenteita.

## 5. Suositukset — mitä seuraavaksi

### Ensisijainen: **lisää kosmologinen vakio ja optimoi uudelleen**

Tämä on standardi korjaus. Uusi toiminto:

$$S_\Lambda = \sum_T \delta_T A_T - 2\Lambda \sum_{\sigma^4} V_4(\sigma^4)$$

Kun Λ > 0, "pyöreä S⁴" (säännöllinen 4-simplikaatiokompleksi) on stationaaripiste. Testaamme:

- Onko perustasomme lähellä jotain Λ:n arvoa, jolla gradientti häviää?
- Löytyykö Λ:lle arvo, jolla S_Λ:n minimi on **ei-degeneraatti** (4-tilavuus > 0)?

Tarvitsemme koodin, joka laskee 4-tilavuudet kaikille 14 simplikaatiolle (5×5 Gram-determinantti) ja lisää termin S_Λ:an.

### Toissijainen: **tarkista π + arccos(1/4) -kulma korkealla tarkkuudella**

Aja 5D-optimointi uudelleen `scipy.optimize.minimize` -menetelmällä `Nelder-Mead` tai `BFGS` (Powellin sijaan), toleranssilla 1e-12, ja katso, konvergoivatko kaikki φ_j **täsmälleen** π + arccos(1/4):ään (ts. onko ero < 1e-8). Jos kyllä, kyse on geometrisesta identiteetistä — ja se ansaitsee analyyttisen selityksen.

### Kolmas: **Hessian-analyysi 5D-optimumissa**

Onko φ_opt = (π + arccos(1/4))·(1,1,1,1,1) **paikallinen minimi vai satula** 5D φ-avaruudessa? Numeerinen Hessian (15×15 tai 5×5) kertoo tämän. Jos satula, kyse ei ole edes paikallisesta minimistä — vain "laaksosta", joka jatkuu degeneraatioon.

### Neljäs (pitkällä aikavälillä): **monialoitus (multi-start)**

Aja 5D-optimointi 50–100 satunnaisesta φ-alkupisteestä ja kartota **kaikki** paikalliset minima. Tämä paljastaisi, onko π + arccos(1/4) -konfiguraatio **ainoa** symmetrinen piste vai yksi monesta.

## Yhteenveto

Olemme nyt tilanteessa, jossa:

1. **Perustaso ei ole stationaarinen** — φ-gradientti 635.5
2. **5D-optimointi löytää symmetrisen mutta degeneraatin konfiguraation**, jossa φ_j = π + arccos(1/4) (kaikki samat) → 3D-prisma 4D:ssä
3. **15D-optimointi romahtaa** P4 = P5 -degeneraatioon — hylättävä
4. **Flatness ja S_Reggen minimi eivät korreloi** — perustason 8 flat-kolmiota eivät ole optimaalisia
5. **Λ = 0 -Regge-toiminto ei anna fysikaalista minimiä S⁴:llä** — tunnettu ongelma, vaatii kosmologisen vakion

Kirjoitanko **Λ-koodin** seuraavaksi? Se lisää kosmologisen vakion ja 4-tilavuudet, ja tekee uuden 5D + 15D optimoinnin. Se on suora jatko tälle ja antaa fysikaalisesti mielekkäämmän kuvan.

---

Deepseek-ajattelu:
The user has run the (D) Regge stationarity code. Let me analyze the results carefully.

Key observations:

Baseline S_Regge = 3214.826798 — matches previous 3214.83 ✓

Baseline is NOT stationary: ||grad|| = 635.7 — dominated by φ gradients, especially φ₅ = +518.8, φ₄ = −334.9

5D φ-optimization: S drops 33.3% (3214 → 2144), φ_opt ≈ [4.4586, 4.4653, 4.4587, 4.459, 4.4595] — all five φ converge to nearly identical value ~4.459 rad! Note that 4.4596 = 1.4195π or ~1.42π. Interesting: they ALL become equal — this is significant.

Wait — all φ_opt values are around 4.46. That's about 1.42π. But more importantly, they all become equal to each other. If φ₁ = φ₂ = φ₃ = φ₄ = φ₅, what happens geometrically?

P_j = (a_j, b_j, cos φ, sin φ). If all P_j have the same φ, then all P_j lie on... let's see: they differ only in (a_j, b_j). So the 5 vertices P₁..P₅ lie in the 2D affine plane spanned by (a,b) coordinates at fixed (cos φ, sin φ). That means P₁..P₅ are coplanar in the 2D subspace {(a, b, c, s) : fixed c=cos φ, s=sin φ}.

That's a degenerate configuration — all P_j in a 2D plane! This is exactly the kind of collapse that would reduce S but also change topology or flatten things out.

Actually wait — the 5 P_j are still distinct points in 2D (a_j, b_j) plane, but they all sit at the same (cos φ, sin φ). So the "vertical" component is zero — all 5 P_j are in the same 2D plane. This means all simplices containing only P_j's (and one more point) become degenerate or special.

Hmm — let me check: does 4.459 have significance? Let me think. 4.459 rad = 255.5°. Hmm, 255.5° isn't a standard angle. Actually 4.459 ≈ 3π/2 - 0.253 ≈ 4.712 - 0.253. Or maybe it's π + 1.318 = 3.1416 + 1.318 = 4.4596. And 1.318 = arccos(1/4) from entry 026-028! So φ_opt ≈ π + arccos(1/4).

That's very interesting! The angle θ = arccos(1/4) ≈ 1.3181 rad was found in earlier work as the "regular 4-simplex" dihedral angle that doesn't give flat space. Now φ_opt ≈ π + θ ≈ 4.4596 rad. Let me verify: π + arccos(1/4) = 3.14159 + 1.31812 = 4.45971. And the optimizer returned 4.4586-4.4595. YES, matches!

So the optimizer discovered that the configuration where all φ_j = π + arccos(1/4) is a local minimum. This is significant! The "regular 4-simplex dihedral angle" reappears here as a special value.

15D optimization: S drops further to 1298, but now φ_opt = [7.7174, ...] ≈ 2π + 1.43, and a_opt, b_opt shrink to ~0.78 of baseline. The φ values are all still nearly equal, but they've drifted up by 2π (periodicity in φ — cos/sin are 2π-periodic). Let me check: 7.7174 - 2π = 7.7174 - 6.2832 = 1.4342. And 1.4342 vs 4.4596: difference is 3.025. Hmm, so it's not just a 2π shift.

Actually 7.7174 = 4.4596 + 3.2578? No. Let me compute: 4.4596 + 3.258 = 7.718. So the shift is ~+3.26 rad. That's suspicious.

Wait — the optimizer with 15D may have moved into a different basin. Let me check the a, b ratios: 0.78 and 0.76. So a, b shrank by 22-24%, which reduces triangle areas (proportional to a,b). This would reduce S but might also distort geometry.

Actually let me compute more carefully. The fact that φ_opt for the 5D case is ~4.459 for ALL 5 φ values suggests a symmetric configuration, which in terms of P_j means all P_j lie on a common 2D plane (a, b, c, s) with c = cos(4.459) = -0.258 (wait, cos(4.459) = cos(π + 1.318) = -cos(1.318) = -0.25. And sin(4.459) = sin(π + 1.318) = -sin(1.318) = -0.968.

So cos(φ) = -1/4 (from cos(π + arccos(1/4)) = -cos(arccos(1/4)) = -1/4). And sin(φ) = -√(1 - 1/16) = -√15/4 ≈ -0.968.

So all P_j are at position (a_j, b_j, -1/4, -√15/4). That is, they all lie in the 2D hyperplane {x₃ = -1/4, x₄ = -√15/4}. This is a coplanar 4D configuration — all 5 P_j in a 2D plane in 4D. That's a degenerate configuration for the complex, but the optimizer found it reduces S.

Why is this significant?

Key insight: The optimizer discovered that all φ_j collapsing to a common value π + arccos(1/4) is a local minimum. This angle is exactly the regular 4-simplex dihedral angle that was found in earlier analysis (entries 026-028) to NOT give flat space. So there's a "regular 4-simplex" configuration emerging again here.

But wait — the 5D result has 6 flat triangles at the optimum (vs 8 baseline). So it's NOT a flat-space configuration — S is still 2144, far from 0.

Interpretation:

The baseline (φ = {0, π/2, π, 4π/3, 5π/3}) is a "generic" configuration with random-looking angles.

The optimizer finds that a symmetric configuration (all φ_j = π + θ where θ = arccos(1/4)) reduces S by 33%.

This is a saddle or local minimum, not the global minimum of the topology.

The 15D optimization reduces S further but produces (a, b) shrinkage — likely heading toward degenerate collapse.

Important caveat: With Powell method (derivative-free), we should be careful. The 15D result of 1298 with a,b at 0.78 might be a real local min or a degenerate collapse. If a, b keep shrinking, we'd approach zero area → S → 0, but then the geometry is completely degenerate (all P_j collapse to origin).

The 15D result has 12 flat triangles at the optimum. That's MORE flat triangles than baseline. Interesting — but S is lower.

Actually wait — how can we have MORE flat triangles (12 vs 8) and LOWER S? Because flatness just means δ=0, but S = Σ δ·A. If areas are smaller (because a, b shrank), and the remaining non-flat δ·A contributions are also smaller, S can drop. So smaller a, b just scales down the geometry.

The key question: Is the 15D optimization finding a real physical minimum or is it just shrinking everything to zero? The ratios ||a_opt||/||a_base|| = 0.78 suggests it's not collapsing to zero yet, but it's heading there.

What should we do next?

Options:

Fix a, b and explore φ more carefully — the 5D result is meaningful, but is it a global min in φ-space or just a local basin? Multi-start optimization with random restarts.

Regularize the S_Regge — add a term that prevents collapse (e.g., fix total 4-volume, or add a Lagrange multiplier)

Check the 15D more carefully — if a, b collapse to 0, it's a degenerate minimum

Add cosmological constant — S → S − 2Λ·V to make round S⁴ the stationary point

Check the "regular 4-simplex" interpretation — the angle π + arccos(1/4) appearing in 5D result connects to entries 026-028. Is this significant?

The most important finding:

φ_opt = π + arccos(1/4) for all 5 φ_j. Let me verify this carefully.

π = 3.14159265
arccos(1/4) = 1.31811607
Sum: 4.45970872
Reported: [4.4586, 4.4653, 4.4587, 4.459, 4.4595]
Mean: 4.4600
Diff: |4.4600 - 4.4597| = 0.0003 — within numerical precision of Powell.

YES, this is π + arccos(1/4). This is a major finding.

The interpretation: all P_j lie in the 2D plane {x₃ = cos(π+θ) = -1/4, x₄ = sin(π+θ) = -√15/4}. In this plane, the dihedral angle of a regular 4-simplex (in 2D projection) is arccos(1/4). So the geometry of the complex becomes a "2D regular 4-simplex" (K4-like structure). Wait, 4-simplex has 5 vertices, and dihedral angle of regular 4-simplex is arccos(1/4). So the 5 P_j lie on a regular 4-simplex? But they are in a 2D plane, so we can't have a 4-simplex in 2D...

Hmm. Let me think again. In 2D, the "dihedral angle" doesn't exist in the same way. But arccos(1/4) is the interior dihedral angle of a regular 4-simplex in 4D. So it's a specific geometric constant.

The optimizer found that setting all φ_j = π + arccos(1/4) reduces S. This means that the configuration has some special symmetry. But actually there's another way to see this:

If all φ_j are equal, then all P_j lie in the same 2D (a, b)-plane (which is one of the coordinates of the full 4D space). So the configuration is "thin" — the 5 P_j span only 2 of the 4 dimensions.

For the (a, b) values j³ = (1, 8, 27, 64, 125), these span a 2D plane with a lot of variation. So the 5 P_j are NOT degenerate — they still span 2D. But the "vertical" dimension is completely absent.

In this configuration, all simplices containing P_j's (which are 2D in the geometry) become "flat" in the 4D sense (embedded in 2D subspace). And the dihedral angles simplify.

Actually the more important point: the optimizer found a "symmetric" configuration where all P_j are coplanar in 2D. This reduces S by 33%. The angle 4.459 = π + arccos(1/4) emerges because that's the projection angle that minimizes something.

Hmm let me think differently. The gradient at baseline is dominated by φ₅ = +518.8 (positive gradient → decrease φ₅ to decrease S) and φ₄ = −334.9 (negative gradient → increase φ₄ to decrease S). The φ's want to move in opposite directions. But the optimizer found they all converge to the SAME value 4.459.

Wait — the fact that gradient says "decrease φ₅, increase φ₄" but the optimizer ends up at all-equal is interesting. It means the optimization went through a non-trivial trajectory. The final configuration is all-equal, which is a symmetric saddle or minimum.

So the finding is:

Baseline is NOT stationary (||grad|| = 635.7)

Optimization finds a symmetric configuration with φ₁ = φ₂ = φ₃ = φ₄ = φ₅ = π + arccos(1/4) that has S = 2144 (33% lower)

This configuration is highly degenerate geometrically — all P_j coplanar in 2D

Now what? The result is not physically meaningful as "flat space" but it's a mathematical finding about the Regge action.

Important caveat about the 15D result: 15D optimization found S = 1298 with a, b shrunk to ~0.78. This is likely a continuation of the collapse — if you keep optimizing, a, b go to 0 and S → 0. But 1298 << 2144 means the a,b degrees of freedom provide a separate basin to lower S.

Actually wait — 15D might find a different symmetry than 5D. In 5D, we fixed a, b. In 15D, we let them vary, and φ went to 7.7174 (which is 7.7174 - 2π = 1.4342, so at φ = 1.4342 with a, b at 0.78). Not obviously symmetric in the same way as 5D. Let me check if 7.7174 ≈ π + arccos(1/4) + 2π = 4.4597 + 6.2832 = 10.7429. No, that's 10.74. But 7.7174 - 2π = 1.4342, and 1.4342 is close to π/2 = 1.5708. Hmm not exact.

Or: 7.7174 - 2π/2 = 7.7174 - π = 4.5758. Not 4.459.

So the 15D result is in a different basin. It might be a completely different configuration.

Let me think about what happens with 15D. The optimizer let a, b vary. They shrank to 0.78 of baseline. But the "ratios" of the 5 values are similar to baseline: a_opt = [2.53, 9.07, 23.5, 77.4, 77.4]. Baseline a = [1, 8, 27, 64, 125]. Ratios:

a1_opt/a1_base = 2.53/1 = 2.53 (grew!)

a2_opt/a2_base = 9.07/8 = 1.13

a3_opt/a3_base = 23.5/27 = 0.87

a4_opt/a4_base = 77.4/64 = 1.21

a5_opt/a5_base = 77.4/125 = 0.62

So individual a values changed independently. But a4_opt ≈ a5_opt = 77.4 — two P_j values collided! And b4_opt ≈ b5_opt = 74.9. So P4 and P5 have collapsed to nearly the same point (both a and b).

Wait — P4 = (77.4, 74.9, ...) and P5 = (77.4, 74.9, ...) — they're identical! So P4 and P5 have merged in the 15D optimization.

That's a degeneracy — the optimizer merged two vertices. That's not a physical minimum; it's an artifact of the optimizer exploiting degeneracy to reduce S.

Similarly φ values for 4 and 5: 7.8382 and 7.8382 — identical. So P4 and P5 are the exact same vertex in the 15D solution. This is a degenerate minimum.

Conclusion for 15D: The optimum is degenerate (P4 = P5), and it's not a meaningful physical configuration. The 15D result should be discarded or treated with care.

Conclusion for 5D: The optimum is symmetric (all φ_j = π + arccos(1/4)) but this is a specific angle. Is this configuration degenerate? Let's see: P_j = (a_j, b_j, -1/4, -√15/4) — the (a_j, b_j) are all different (1,8,27,64,125 for a; same for b), so P_j are still distinct points. They lie in a 2D hyperplane but are distinct. So it's a symmetric but non-degenerate configuration.

Wait, but if all P_j lie in a 2D plane, then the "4-volume" of the complex is zero! The complex is embedded in a 2D subspace of 4D. This is degenerate for a 4-monifold — the 4-simplices have zero 4-volume.

Hmm, that's a problem. If all P_j are in 2D, then any 4-simplex containing P_j's and O, A, B (which span a 2D plane themselves) would have... let me check. O, A, B span 2D: {x₃=0, x₄=0}, wait no — O = (0,0,0,0), A = (1,0,0,0), B = (0,1,0,0). So O, A, B span the 2D plane {x₃=0, x₄=0}.

And P_j = (a_j, b_j, -1/4, -√15/4) lie in plane {x₃=-1/4, x₄=-√15/4}.

So the 4-simplexes like (O, A, B, P1, P2) span: O,A,B in one 2D plane, P1,P2 in another parallel 2D plane. But together they span... 3 dimensions! Because we can take O, A, P1: these have coordinates (0,0,0,0), (1,0,0,0), (a₁,b₁,-1/4,-√15/4). The vectors from O are (1,0,0,0), (0,1,0,0), (a₁,b₁,-1/4,-√15/4). The first two span {x₃=0, x₄=0}. The third introduces (0, 0, -1/4, -√15/4) direction. So 3D total. A 4-simplex needs 4D span, so it's degenerate (zero 4-volume).

So the 5D optimum is a degenerate configuration where all 4-simplices have zero 4-volume! This is a collapse of the "vertical" direction.

Why did the optimizer find this? Because with zero 4-volume, the geometry collapses and the action can be reduced. This is a well-known problem in Regge calculus — without a 4-volume constraint or cosmological constant, the action has degenerate minima.

Actually, let me be careful. S_Regge = Σ δ·A, where A is triangle area (2D, not 4D). So 4-volume doesn't appear directly. The issue is that when the geometry becomes thin, dihedral angles and areas can change in ways that reduce S without being physically meaningful.

So the 5D result is a degenerate minimum where the geometry collapses to 3D (embedded in 4D). Not physically meaningful as a 4D space.

What does this mean for our project?

The Regge action minimization without cosmological constant has degenerate minima. This is expected — it's a known issue. To find physically meaningful (Einstein-like) solutions, we need either:

Fix a, b and constrain 4-volume

Add cosmological constant: S → S − 2Λ·Σ_σ V_σ, which makes round S⁴ a stationary point

Constraint on volume: Lagrange multiplier

The important finding from (D): The 15-parameter space of (φ, a, b) has no physically meaningful minimum with the current action. Both the 5D and 15D optimizations lead to degenerate configurations.

But this is actually a valuable negative result — it tells us:

Without cosmological constant, Regge action on S⁴ complex has no stable minimum

The "flat" configurations (8 flat triangles) are not minima of S_Regge

The optimizer exploits degeneracy

Next steps:

Add cosmological constant and re-optimize — this should give round S⁴ as stationary point, and we can compare

Check if flatness (δ = 0) corresponds to a stationary point with Λ ≠ 0

Investigate the "π + arccos(1/4)" coincidence — is this really the regular 4-simplex dihedral angle? That would be a beautiful connection to entries 026-028

Look for non-degenerate local minima: multi-start with constraints

Let me think about what to recommend:

Priority 1: Add cosmological constant. This is the standard fix. With Λ, round S⁴ (regular 4-simplex complex) is stationary. Our baseline might be close to that or not. Test: is baseline close to round S⁴?

Priority 2: Constrained optimization with 4-volume fixed. Fix the sum of 4-volumes of all 14 simplices to a positive constant. Then optimize S.

Priority 3: Multi-start local optimization with random φ, a, b, filter by 4-volume.

Also — verify the 5D angle π + arccos(1/4) numerically. Confirm the φ_opt values are all within 1e-3 of this special angle.

Let me structure the response:

Summary of findings (baseline not stationary, optimizer finds degenerate symmetric config)

Analysis of the 5D result (π + arccos(1/4) appearing — connect to entries 026-028)

Analysis of the 15D result (P4 = P5 collapse)

Physical interpretation (degenerate minima without Λ)

Recommendations for next steps

Let me write this up.

For the angle 4.4597 check:

4.4586, 4.4653, 4.4587, 4.459, 4.4595 — mean = 4.46022

π + arccos(1/4) = 3.14159 + 1.31812 = 4.45971

Difference: 4.46022 - 4.45971 = 0.00051 — within tolerance

Actually, one φ is 4.4653, which is 0.0056 above π + arccos(1/4). The others are within 0.001. So the consensus is indeed π + arccos(1/4), with small deviations due to Powell's not fully converged.

Also interesting: the optimizer found that the (a, b) gradient (16.96) is much smaller than the φ gradient (635.46). So the baseline is closer to stationarity in (a, b) than in φ. This makes sense — changing a, b is more "rigid" than changing φ (which is just rotation of P_j in the (x₃, x₄) plane).

Let me also note the physical meaning of the π + arccos(1/4) angle more carefully.

If all φ_j = π + arccos(1/4) = π + θ where θ = arccos(1/4), then:

cos(φ_j) = -cos(θ) = -1/4

sin(φ_j) = -sin(θ) = -√(1 - 1/16) = -√15/4

So P_j = (a_j, b_j, -1/4, -√15/4) — all in the same 2D plane {x₃=-1/4, x₄=-√15/4}.

The "vertical" coordinate (x₃, x₄) is the same for all P_j, so the 5 P_j differ only in (a_j, b_j) coordinates.

Meanwhile O, A, B are in the plane {x₃=0, x₄=0}.

So the full complex spans 3D: the (a, b) plane at x₃=x₄=0 (for O, A, B) PLUS the (a, b) plane at x₃=-1/4, x₄=-√15/4 (for P_j). The difference in (x₃, x₄) is the third dimension.

So we have a "prism-like" 3D structure. In this configuration:

Any 4-simplex has zero 4-volume (spans at most 3D)

4D geometry collapses to 3D

This is exactly the degenerate minimum I mentioned.

Why is π + arccos(1/4) special? Because it's the angle at which the 3D structure becomes "optimal" in some sense.

Actually let me think about this differently. Consider the 2D "prism" structure:

Plane 0: x₃=0, x₄=0 — contains O, A, B

Plane 1: x₃=-1/4, x₄=-√15/4 — contains P₁..P₅

For the 5 vertices in plane 1, the (a, b) coordinates are (1, 8, 27, 64, 125) and (1, 8, 27, 64, 125). These form a specific pattern in 2D.

The angle between planes is determined by the (x₃, x₄) coordinates. The angle is arccos(1/4) — the angle between the two planes... no, the planes are parallel (both 2D in the same 4D space with different offsets). Hmm, actually they're not "angled" — they're parallel (same orientation, different offset). So the "distance" between the planes is √((1/4)² + (√15/4)²) = √(1/16 + 15/16) = √(16/16) = 1.

Wait, the distance between planes {x₃=0, x₄=0} and {x₃=-1/4, x₄=-√15/4} is √(1/16 + 15/16) = 1. So the "height" of the prism is 1.

So the configuration is: O, A, B in a 2D plane, and P₁..P₅ in a parallel 2D plane at "height" 1 (along the (x₃, x₄) direction of magnitude 1).

The (a, b) coordinates of P_j are large numbers (up to 125). So the "base" is 125 wide, "height" is 1.

Hmm, this is a very "flat prism" — very wide base, tiny height. But the optimizer found this as a local minimum in φ-space.

Actually wait — I need to double check the distance. Distance between planes: the normal direction to both planes is (x₃, x₄). The planes are {x₃=0, x₄=0} and {x₃=-1/4, x₄=-√15/4}. Distance = ||(0,0,1/4,√15/4)|| = √(1/16 + 15/16) = 1. Yes, distance is 1.

So the "height" of the complex is 1, and the "width" is 125. Ratio: 1/125 = 0.008. This is extremely thin.

But wait — this is the φ-degree of freedom alone. In the 15D optimization, a, b also changed (0.78 ratio), which would reduce the width, but still the height is 1 (from φ).

OK so the physical interpretation: the optimizer found a degenerate minimum where the complex is "very flat" in one direction (height 1 vs width 125). This reduces the dihedral angles and hence S.

Actually — thinking about it more — this doesn't quite make sense as a minimum. Let me think again.

The 4-volume of a 4-simplex (O, A, P1, P2, P3) would be: computed from these 5 points. In the 3D-embedded configuration, 4-volume is zero. So the "4D geometry" has collapsed.

The S_Regge involves only 2D areas and dihedral angles, not 4-volumes. So it's not automatically zero when 4-volume is zero. But the configuration with zero 4-volume is degenerate.

I think the conclusion is:

5D optimum is degenerate — all P_j in 2D plane

15D optimum is degenerate — P4 = P5

Both are artifacts of unconstrained optimization without cosmological constant.

Let me also note: there's a known issue in Regge calculus that without Λ, S_Regge has no meaningful minima for closed manifolds. With Λ ≠ 0, round S⁴ becomes a minimum.

Recommendation: Add cosmological constant and redo optimization. Also verify the π + arccos(1/4) angle numerically.

Actually, I want to reconsider one thing. The 5D result of S = 2144 — is this a minimum or saddle in 5D φ-space? The Powell optimizer might have converged to a local min, but it might not be the global min. Let me suggest multi-start optimization.

Also, the baseline gradient ||grad_φ|| = 635.46 means the baseline is VERY far from stationary in φ. That's a strong statement. The top-10 contributions show that (A,P1,P5), (B,P1,P5), (A,P4,P5), (B,P4,P5) — all P5-related triangles — dominate S with large positive δ·A ≈ 560, 440 each. So the P5 vertex is the "main culprit" for large S.

Actually looking at gradient: dS/dφ₅ = +518.8. So decreasing φ₅ by, say, 1 rad would reduce S by ~519. That matches the top contribution pattern.

But the optimizer didn't just decrease φ₅ — it moved ALL φ_j to a common value 4.459. That's a cooperative rearrangement.

The 5D optimization is interesting:

All φ_j converge to π + arccos(1/4) ≈ 4.4597

This is a symmetric configuration

The (a, b) are still at baseline (1, 8, 27, 64, 125)

This suggests the "natural" configuration for the complex (with a, b at baseline) is a "symmetric prism" with all P_j in one 2D plane at distance 1 from the O, A, B plane.

Is this a local minimum or saddle in 5D? I should recommend checking the Hessian. But Powell usually converges to local min. To confirm, we'd need explicit Hessian or multi-start.

Also — 6 flat triangles at the 5D optimum vs 8 baseline. Fewer flat triangles! So the optimization found a LOWER S configuration with FEWER flat triangles. That means flatness is NOT directly correlated with minimizing S. This is important.

Hmm wait, that's interesting. Flat triangles have δ=0, so they don't contribute to S. So removing flat triangles (making them non-flat with small δ) and having smaller areas could reduce total S. Let me check the breakdown at 5D optimum to confirm.

Actually the S went from 3214 (8 flat, 32 non-flat) to 2144 (6 flat, 34 non-flat). So 2 fewer flat, but S dropped 33%. That means the remaining contributions are much smaller. So the optimizer reduced the "spread" of δ values but reduced the flat count.

OK, this is a meaningful finding.

Let me now think about what to recommend as the next step.

Options:

Add cosmological constant and redo (D) — this is the standard and most physically meaningful

Multi-start local optimization in φ-space to find all local minima — confirms if 4.459 is unique

Hessian analysis at 5D optimum — local stability

Examine the 5D optimum structure in detail — is it exactly at π + arccos(1/4)? Verify numerically

Constrained optimization: fix 4-volume

Investigate π + arccos(1/4) analytically — is there a theorem that this is the φ-min?

I recommend: (1) + (4) first. Add Λ and check whether 5D φ-optimum changes. Also verify the π + arccos(1/4) angle precisely.

Actually, let me think about the cosmological constant approach. In Regge calculus with Λ:
S_Λ = Σ δ·A − 2Λ·Σ V_4

For a regular 4-simplex, there's a specific V_4 and Λ that makes it stationary. The "round S⁴" complex is a specific regular triangulation.

But our complex is NOT regular — it has a, b = (1, 8, 27, 64, 125) and asymmetric φ. So it won't naturally be at the "round S⁴" point. But with Λ, we can still search for a local minimum.

Hmm — actually, let me think. Is our complex a "round S⁴" triangulation? No, it's a custom complex with specific vertex placements. The minimum of S + Λ·V would be a specific configuration.

Actually maybe what's more useful is:

First, verify π + arccos(1/4) at high precision

Then, check Hessian at 5D optimum (is it min or saddle?)

Then, add Λ and compare

Or — simpler — just check that the 5D optimum is degenerate (zero 4-volume) by computing the 4-volume of one simplex at that configuration.

Let me look at what's most useful for the user's project:

The key question at this point: Does the Regge action have physically meaningful minimum on this complex?

Current findings:

Baseline (8 flat triangles) is NOT stationary

Unconstrained optimization leads to degenerate configurations

Need to add constraints (Λ or volume fixing)

So the recommendation: add cosmological constant and re-optimize. Or, constrained optimization with 4-volume fixed.

Also, the π + arccos(1/4) is worth checking. Could be a "cosmic" coincidence or a real structural feature.

Let me now write the response. I'll structure it as:

Summary of key findings

Detailed analysis of 5D result (π + arccos(1/4) discovery)

Detailed analysis of 15D result (degenerate collapse)

Physical interpretation (Regge with Λ = 0 has no meaningful min)

Recommended next steps with priority

I should be careful not to over-claim the π + arccos(1/4) finding. Let me note:

Mean of φ_opt = 4.46022

π + arccos(1/4) = 4.45971

Diff = 0.00051 — within Powell's convergence tolerance

This is suggestive but should be verified with tighter optimization

Also worth noting: the φ_opt values in the 15D result are ~7.7174 = 2π + 1.4342. Not obviously special. But they're all nearly equal (~7.72 to 7.84), so still a near-symmetric configuration.

Let me also note that the 15D P4 = P5 collapse means the optimizer exploited a degeneracy. Actually a4_opt = 77.3861, a5_opt = 77.3860 — essentially identical. Same for b. So P4 = P5. This means the optimizer merged two vertices, which is not allowed in the original complex topology (though the "complex" is just a list of simplices, and if P4 = P5 as points, then simplices like (O,A,B,P4,P5) become "thin" — 4-volume zero, and some dihedral angles become undefined).

So the 15D result should be flagged as degenerate and not a valid minimum.

Let me write this up now.

Also — the "6 flat vs 8 flat" observation at 5D optimum. That means flatness is not conserved in optimization. Flat configurations are "sparse" special points, not extrema. This is important for the project's thesis.

Wait, actually let me double-check: at baseline, S = 3214 with 8 flat. At 5D optimum, S = 2144 with 6 flat. So S decreased by 33% while flat count decreased by 25%. If flat triangles contribute 0 to S, then fewer flat triangles means more non-flat triangles, but if the non-flat ones have smaller δ or A, S can be smaller.

The 5D optimum has 6/40 flat, which is LOWER than baseline. But S is much lower. So the remaining 34 triangles must have significantly smaller contributions than the baseline's 32. This confirms flatness is not the mechanism for reducing S — it's the "spread" of δ values.

OK, let me write the analysis.

Actually one more thought — the π + arccos(1/4) angle. Let me think about its geometric meaning more.

arccos(1/4) ≈ 1.3181 rad ≈ 75.52°
π + arccos(1/4) ≈ 4.4597 rad ≈ 255.52°

The "regular 4-simplex dihedral angle" is indeed arccos(1/4) ≈ 75.52° (internal). The exterior angle is π - arccos(1/4) ≈ 104.48°.

If we set φ_j = π + arccos(1/4), then cos(φ_j) = -1/4 and sin(φ_j) = -√15/4.

Hmm — the dihedral angle of a regular 4-simplex is arccos(1/4), and if we think of the 2D "slope" of P_j in the (x₃, x₄) plane as arccos(1/4), then this might be a geometric condition.

Actually, I wonder if this is related to the earlier finding in entries 026-028. Let me recall:

Entry 026 (Q7b16): 4D continuity limit — dihedral angle doesn't scale. θ = arccos(1/4) ≈ 1.318 doesn't give flat space.

Entry 027 (Q7b20): Correct 4-simplex and local δ_t = 0. With 4 right-angled 4-simplices, flat triangle (4,0)-book.

So arccos(1/4) was the "regular 4-simplex dihedral angle" that doesn't give flat space. Now it appears as the φ-optimum angle in our optimization. This is suspicious/interesting.

Possible interpretation: the optimizer found a configuration that maximizes the "regularity" of the 4-simplices, which happens to be the regular 4-simplex angle, but in a "degenerate prism" configuration. Not a physical minimum.

OK, let me not over-speculate. Let me present the findings and recommend next steps.

Let me finalize the response structure:

Key findings — bullet points

5D result analysis — the π + arccos(1/4) discovery

15D result analysis — degenerate collapse

Physical interpretation — why unconstrained optimization fails

Recommendations — prioritized next steps

For recommendations, I'll suggest:

Verify π + arccos(1/4) at high precision — quick check

Add cosmological constant — S_Λ = S − 2Λ V₄ — this is standard

Constrained optimization with fixed 4-volume

Hessian analysis at 5D optimum — min or saddle

Let me also note that the 5D optimum has all 5 φ equal, meaning the configuration is symmetric in a way that wasn't assumed. This is a real finding, even if degenerate.

OK let me write this now.
