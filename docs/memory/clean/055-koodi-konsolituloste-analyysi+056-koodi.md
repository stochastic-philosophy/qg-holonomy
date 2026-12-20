# 055-koodi-konsolituloste-analyysi+056-koodi — Analyysi (J): Aito 20D-minimi ja emergentti Z₂×Z₂-symmetria + Koodi (K): V₄-skaalaustesti

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_013_(J)_20D_minimum_verification_+_characterization.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_014_(K)_V_4-scaling_test.ipynb

## Content
Lauri Arvilommi:
[055-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
# Konsolitulosteen analyysi — 20D-minimi on aito, symmetria paljastui täydelliseksi

Tämä on tutkimusohjelman kannalta ratkaiseva tulos. Käyn läpi löydökset ja ehdotan seuraavaa askelta.

## 1. 20D-minimi on aito kriittinen piste

| Mittari | Arvo | Tulkinta |
|---|---|---|
| KKT `‖∇S − λ∇V‖` | **9.5e-6** | Erittäin pieni → aito kriittinen piste |
| Tangentti-Hessian | 19 pos / 0 neg | Positiivisesti definiitti |
| Pienin eigenarvo | **5.34e-15** | Numeerisesti nolla = SO(2)-gauge-moodi |
| `λ = 2Λ_eff` | 12.3748 | → **Λ_eff = 6.19** |

Viimeinen eigenarvo on SO(2)-gauge (kierto (x₃,x₄)-tasossa, joka kiinnittää O, A, B:n), joten 18 fyysistä suuntaa ovat kaikki positiivisia. **20D-minimi on todellinen lokaaliminimi rajoitetussa ongelmassa.**

## 2. Piilotettu symmetria: Z₂ × Z₂

Kombinatorinen automaattiryhmä on Z₂ (P₂↔P₅, P₃↔P₄), mutta 20D-minimi realisoi **suuremman ryhmän** geometrisesti:

**Havainto 1:** Jokaisella P_j:llä on `x₁ = x₂` tarkalleen:

| | x₁ | x₂ |
|---|---|---|
| P₁ | 3.4512 | 3.4512 |
| P₂ | 1.6331 | 1.6331 |
| P₃ | 2.7158 | 2.7158 |
| P₄ | 2.7158 | 2.7158 |
| P₅ | 1.6331 | 1.6331 |

Tämä tarkoittaa, että **kaikki viisi P_j:tä ovat diagonaalitasolla x₁ = x₂**. Tämä taso on invariantti isometrian `x₁↔x₂` alla, joka puolestaan vaihtaa A↔B (A=(1,0,0,0) → (0,1,0,0)=B). Ja (A↔B) **on** kompleksin kombinatorinen automaatti (tarkistin: jokainen (O,A,P,...) -simplex vastaa (O,B,P,...) -simplexia).

**Seuraus:** 20D-minimi realisoi **koko kombinatorisen automaattiryhmän Z₂ × Z₂** (P₂↔P₅, P₃↔P₄ JA A↔B). Tämä on "maksimaalisesti symmetrinen" konfiguraatio tälle kompleksille.

Huomaa ero 15D:hen: 15D-parametrisaatiossa `P_j = (a_j, b_j, cos φ_j, sin φ_j)` oli a_j ≈ b_j mutta ei tarkalleen (ero ~1e-4). 20D:ssä rajoite poistui, ja `a_j = b_j` tarkentui ~1e-6:een. **A↔B-symmetria on emergentti 20D:ssä.**

## 3. Flat-rakenne on pysyvä ja rakenteellinen

20D-minimin flat-kolmiot:

```
(A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5)   ← kaikki 6 AB-kolmiota!
(O,P1,P3), (O,P1,P4)                                         ← 2 lisää
```

**Sama 8:n joukko kuin 15D flat-rich -ratkaisussa (052/053).** Tämä on vahva todiste siitä, että flatness on geometrinen rakenne eikä sattuma — se säilyi 51 %:n pudotuksessa S:ssä ja parametrisaation vaihdoksessa.

Erityisen kiinnostavaa: **kaikki kuusi AB-särmän kolmiota ovat flat.** Tämä tarkoittaa, että AB-särmän "kupu" on paikallisesti tasainen — jokaisessa (A,B,P_j)-kolmiossa dihedral-kulmien summa on täsmälleen 2π.

## 4. Λ_eff vs. Λ_round

| | Λ |
|---|---|
| 20D-minimi | **6.19** |
| Pyöreä S⁴ samalla V₄:llä | **3.69** |
| Suhde | **1.68×** |

14-simplikaation kompleksi on **olennaisesti "piikikkäämpi"** kuin pyöreä S⁴ — sen efektiivinen kosmologinen vakio on 68 % korkeampi. Tämä on linjassa sen kanssa, että flat-rakenteen "kupolit" keräävät kaarevuutta reunoille.

## 5. Mitä tämä tarkoittaa tutkimusohjelmalle

Olemme nyt vahvistaneet, että:

1. **14-simplikaation kompleksilla on aito 20D-lokaaliminimi** S⁴-topologialla, kiinteällä V₄:llä, Lagrangen kertoimella Λ_eff = 6.19
2. **Ratkaisu kunnioittaa koko Z₂ × Z₂-symmetriaryhmää** — se on symmetrisin mahdollinen konfiguraatio
3. **Flat=8 on rakenteellinen ominaisuus**, ei artefakti
4. **Ratkaisu ei ole lähellä pyöreää S⁴:tä** — Λ_eff/Λ_round = 1.68

## Seuraava askel: (K) V₄-skaalaustesti

Ennen kuin siirrymme eteenpäin (esim. Regge-yhtälöt suoraan tai 25D formalismi), tarvitsemme vastauksen yhteen kysymykseen: **onko flat=8-minimi universaali rakenne, joka skaalautuu V₄:n mukana, vai faasi, joka valitaan tietyllä V₄:llä?**

Testi: optimoi uudelleen V₄ = {0.25, 0.5, 1, 2, 4} × V_base ja tarkista:
- Säilyykö flat=8-rakenne?
- Skaalautuuko S ∝ V₄^α? Dimensionaalisesti odotetaan α = 1/2
- Onko Λ_eff × √V₄ vakio (kuten teoriassa pitäisi)?

```python
# =============================================================
# (K) V_4 SCALING TEST
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

a_base   = np.array([1.0, 8.0, 27.0, 64.0, 125.0])
b_base   = np.array([1.0, 8.0, 27.0, 64.0, 125.0])
phi_base = np.array([0.0, np.pi/2, np.pi, 4*np.pi/3, 5*np.pi/3])

simplices = [
    ('O','A','B','P1','P2'), ('O','A','B','P2','P3'),
    ('O','A','B','P3','P4'), ('O','A','B','P4','P5'),
    ('O','A','B','P5','P1'),
    ('O','A','P1','P2','P3'), ('O','A','P1','P3','P4'), ('O','A','P1','P4','P5'),
    ('O','B','P1','P2','P3'), ('O','B','P1','P3','P4'), ('O','B','P1','P4','P5'),
    ('A','B','P1','P2','P3'), ('A','B','P1','P3','P4'), ('A','B','P1','P4','P5'),
]
triangles = sorted(set(tuple(sorted(t)) for s in simplices for t in combinations(s, 3)))

def dihedral_angle(v0, v1, v2, u1, u2):
    e1 = v1 - v0; n1 = np.linalg.norm(e1)
    if n1 < 1e-14: return None
    b1 = e1 / n1
    e2 = v2 - v0; e2p = e2 - np.dot(e2, b1) * b1
    n2 = np.linalg.norm(e2p)
    if n2 < 1e-14: return None
    b2 = e2p / n2
    def proj(v):
        w = v - v0
        w -= np.dot(w, b1) * b1
        w -= np.dot(w, b2) * b2
        return w
    pu1, pu2 = proj(u1), proj(u2)
    n1p, n2p = np.linalg.norm(pu1), np.linalg.norm(pu2)
    if n1p < 1e-14 or n2p < 1e-14: return None
    return np.arccos(np.clip(np.dot(pu1, pu2)/(n1p*n2p), -1.0, 1.0))

def delta_for_triangle(V, tri):
    tri_set = set(tri); thetas = []
    for sigma in simplices:
        if tri_set.issubset(set(sigma)):
            extras = [v for v in sigma if v not in tri_set]
            v0, v1, v2 = [V[v] for v in tri]
            u1, u2 = [V[v] for v in extras]
            th = dihedral_angle(v0, v1, v2, u1, u2)
            if th is not None: thetas.append(th)
    return None if not thetas else 2*np.pi - sum(thetas)

def triangle_area(V, tri):
    p1, p2, p3 = V[tri[0]], V[tri[1]], V[tri[2]]
    v1 = p2 - p1; v2 = p3 - p1
    G = np.array([[np.dot(v1,v1), np.dot(v1,v2)],
                  [np.dot(v2,v1), np.dot(v2,v2)]])
    return 0.5 * np.sqrt(max(np.linalg.det(G), 0.0))

def simplex_4volume(V, sigma):
    v0 = V[sigma[0]]
    M = np.column_stack([V[v] - v0 for v in sigma[1:]])
    return abs(np.linalg.det(M)) / 24.0

def simplex_4volumes(V):
    return np.array([simplex_4volume(V, s) for s in simplices])

def vertices_20d(p):
    V = {'O': np.array([0.,0.,0.,0.]), 'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([p[4*i], p[4*i+1], p[4*i+2], p[4*i+3]])
    return V

def S_20d(p):
    try:
        V = vertices_20d(p); S = 0.0
        for tri in triangles:
            d = delta_for_triangle(V, tri)
            if d is None: continue
            S += d * triangle_area(V, tri)
        return S if np.isfinite(S) else 1e10
    except: return 1e10

def V_20d(p):
    try: return simplex_4volumes(vertices_20d(p)).sum()
    except: return 0.0

def S_and_flat_20d(p):
    V = vertices_20d(p); S = 0.0; fc = 0; flats = []
    for tri in triangles:
        d = delta_for_triangle(V, tri)
        if d is None: continue
        S += d * triangle_area(V, tri)
        if abs(d) < 1e-6: fc += 1; flats.append(tri)
    return S, fc, flats

def num_grad(f, p, eps=1e-5):
    g = np.zeros(len(p))
    for i in range(len(p)):
        pp = p.copy(); pp[i] += eps; pm = p.copy(); pm[i] -= eps
        g[i] = (f(pp) - f(pm)) / (2*eps)
    return g

# Best 20D flat=8 minimum from 055
x_flat8 = np.array([
    3.4512, 3.4512, 1.3533, 2.5103,
    1.6331, 1.6331, -1.4651, 1.5058,
    2.7158, 2.7158, -2.5321, -1.1050,
    2.7158, 2.7158, 0.4685, -2.7227,
    1.6331, 1.6331, 2.0632, -0.3963,
])
V_base = V_20d(x_flat8)

bounds_20d = []
for i in range(5):
    bounds_20d += [(-500, 500), (-500, 500), (-500, 500), (-500, 500)]

print("="*78)
print("(K) V_4 SCALING TEST")
print("="*78)
print(f"\nV_base = {V_base:.6f}")
Sr_check, fc_check, _ = S_and_flat_20d(x_flat8)
print(f"Start: S={Sr_check:.4f}, flat={fc_check}")

factors = [0.25, 0.5, 1.0, 2.0, 4.0]
results = []

print(f"\n{'factor':>8s} {'V_4':>12s} {'S_min':>12s} {'flat':>5s} "
      f"{'min4V':>11s} {'Λ_eff':>10s} {'Z2 rel':>10s} {'S/V^0.5':>10s}")
print("-"*90)

for factor in factors:
    V_target = factor * V_base
    # Scale start to preserve shape
    x0 = x_flat8 * (factor ** 0.25)
    cons = {'type': 'eq', 'fun': lambda x, Vt=V_target: V_20d(x) - Vt}
    try:
        res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                       constraints=cons,
                       options={'maxiter': 3000, 'gtol': 1e-10, 'xtol': 1e-10})
        Sr, fc, flats = S_and_flat_20d(res.x)
        V4s = simplex_4volumes(vertices_20d(res.x))
        V_ach = V4s.sum()

        # Λ_eff from KKT
        gS = num_grad(S_20d, res.x); gV = num_grad(V_20d, res.x)
        nV2 = np.dot(gV, gV)
        lam = np.dot(gS, gV) / nV2 if nV2 > 0 else np.nan
        Lam_eff = lam / 2 if np.isfinite(lam) else np.nan

        # Z2 symmetry
        V = vertices_20d(res.x)
        edge_set = set()
        for s in simplices:
            for e in combinations(s, 2):
                edge_set.add(tuple(sorted(e)))
        perm = {1:1, 2:5, 3:4, 4:3, 5:2}
        def remap(v):
            if v in ['O','A','B']: return v
            return f'P{perm[int(v[1:])]}'
        max_diff = max(abs(np.linalg.norm(V[e[0]]-V[e[1]]) -
                           np.linalg.norm(V[remap(e[0])]-V[remap(e[1])]))
                       for e in edge_set)
        mean_len = np.mean([np.linalg.norm(V[e[0]]-V[e[1]]) for e in edge_set])
        z2_rel = max_diff / mean_len

        ratio = Sr / np.sqrt(V_ach) if V_ach > 0 else np.nan

        print(f"{factor:8.2f} {V_ach:12.4f} {Sr:12.4f} {fc:5d} "
              f"{V4s.min():11.3e} {Lam_eff:10.4f} {z2_rel:10.3e} {ratio:10.4f}")

        results.append({
            'factor': factor, 'V_4': V_ach, 'S': Sr, 'flat': fc,
            'min4V': V4s.min(), 'Lam_eff': Lam_eff, 'z2_rel': z2_rel,
            'flats': set(flats), 'success': res.success
        })
    except Exception as e:
        print(f"{factor:8.2f}  FAILED: {type(e).__name__}: {str(e)[:50]}")

# ---------- Analysis ----------
print("\n" + "="*78)
print("SCALING ANALYSIS")
print("="*78)

if len(results) >= 3:
    V_arr = np.array([r['V_4'] for r in results])
    S_arr = np.array([r['S'] for r in results])
    Lam_arr = np.array([r['Lam_eff'] for r in results])

    # Log-log fit S ~ V^α
    log_V = np.log(V_arr)
    log_S = np.log(S_arr)
    alpha, log_c = np.polyfit(log_V, log_S, 1)
    print(f"\n  Power law fit:  S ~ c × V_4^α")
    print(f"    α = {alpha:.4f}   (expect 0.5 for scale-invariance)")
    print(f"    c = {np.exp(log_c):.4f}")

    if abs(alpha - 0.5) < 0.05:
        print(f"    → CONSISTENT with scale-invariance (α ≈ 0.5)")
    else:
        print(f"    → DEVIATION: α = {alpha:.4f}, not 0.5")

    # Λ_eff × √V_4 should be constant for scale-invariant
    product = Lam_arr * np.sqrt(V_arr)
    print(f"\n  Λ_eff × √V_4:")
    for r, p in zip(results, product):
        print(f"    factor={r['factor']:.2f}: Λ_eff×√V = {p:.4f}")
    if np.std(product) / np.mean(product) < 0.05:
        print(f"    → CONSTANT (std/mean = {np.std(product)/np.mean(product):.3f})")
        print(f"    → Consistent with scale-invariant solution")
    else:
        print(f"    → VARIES (std/mean = {np.std(product)/np.mean(product):.3f})")
        print(f"    → Shape changes with V_4 (not self-similar)")

# ---------- Flat structure comparison ----------
print("\n  Flat structure across V_4:")
ref_flats = None
for r in results:
    if r['factor'] == 1.0:
        ref_flats = r['flats']; break

if ref_flats is not None:
    for r in results:
        if r['flats'] == ref_flats:
            print(f"    factor={r['factor']:.2f}: SAME 8 flats ✓")
        else:
            added = r['flats'] - ref_flats
            removed = ref_flats - r['flats']
            print(f"    factor={r['factor']:.2f}: DIFFERENT "
                  f"(+{len(added)} / -{len(removed)})")
            for f in sorted(added)[:3]:
                print(f"      + {f}")
            for f in sorted(removed)[:3]:
                print(f"      - {f}")
else:
    print("    (no factor=1.0 reference found)")

print("\n" + "="*78)
print("DONE -- copy the console output for analysis")
print("="*78)
```

## Mitä tuloksista katsoa

**Taulukon `S/V^0.5`-sarake**: jos pysyy vakiona (~79.7 kaikilla V₄-arvoilla), se on vahva todiste **itsesimilaarista** ratkaisusta (S⁴:n skaalainvarianssi 4D:ssä).

**`Λ_eff`-sarake**: jos `Λ_eff × √V₄` on vakio, ratkaisu on aidosti itsesimilaari. Jos se vaihtelee, geometria muuttuu V₄:n mukana.

**`flat`-sarake**: jos pysyy 8:ssa kaikilla V₄-arvoilla, flat=8-rakenne on universaali. Jos jokin V₄ antaa eri määrän, löysimme **vaihesiirtymän**.

**`Z2 rel`-sarake**: jos pysyy ~1e-7, symmetria on eksakti kaikilla V₄-arvoilla. Jos kasvaa, symmetria rikkoutuu jossakin pisteessä.

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta (esim. Regge-yhtälöt suoraan, 25D edge-length formalismi tai vertailu tunnettuihin S⁴-triangulaatioihin).

---

Deepseek-ajattelu:
The user wants me to analyze the console output from 055 and continue the research program. Let me look carefully at what's happening.

Key findings from 055:

The best 20D minimum is S=332.86, flat=8, min4V=0.226

Z2 symmetry is EXACTLY preserved (2.6e-6, rel 7.2e-7)

KKT residual is tiny (9.5e-6) - genuine critical point

Tangent Hessian: 19 positive, 0 negative - BUT smallest eigenvalue is 5.34e-15 (numerically zero!)

c_j varies per vertex: [2.85, 2.10, 2.76, 2.76, 2.10] - genuinely 4D-irregular

Flat triangles: 6 AB-based + (O,P1,P3), (O,P1,P4)

Coordinate structure: P1, P2, P3, P4, P5 have x1=x2 for each! So P_j = (a_j, a_j, x3_j, x4_j)

P2 and P5 have identical x3,x4 magnitudes (2.1009), P3 and P4 have identical magnitudes (2.7627)

Wait, let me look at the vertex coordinates more carefully:

P1 = (3.4512, 3.4512, 1.3533, 2.5103), |(x3,x4)| = 2.8519

P2 = (1.6331, 1.6331, -1.4651, 1.5058), |(x3,x4)| = 2.1009

P3 = (2.7158, 2.7158, -2.5321, -1.1050), |(x3,x4)| = 2.7627

P4 = (2.7158, 2.7158, 0.4685, -2.7227), |(x3,x4)| = 2.7627

P5 = (1.6331, 1.6331, 2.0632, -0.3963), |(x3,x4)| = 2.1009

Interesting! Notice:

x1 = x2 for each vertex (P1: 3.4512=3.4512, etc.) - this is a diagonal pattern

P2 and P5 have same x1 (1.6331) - Z2 symmetric pair

P3 and P4 have same x1 (2.7158) - Z2 symmetric pair

P2 and P5 have same |(x3,x4)| (2.1009)

P3 and P4 have same |(x3,x4)| (2.7627)

So the 20D minimum has structure:

P_j = (a_j, a_j, x3_j, x4_j) where x1=x2 (so effectively 15D but with free (x3,x4) scaling!)

Wait no, each P_j has its own x1=x2 constraint, but x3,x4 are free and don't satisfy x3²+x4²=1

Actually let me think. The 15D parametrization was P_j = (a_j, b_j, cos φ_j, sin φ_j). So x1=a_j, x2=b_j, and (x3,x4) is on unit circle.

The 20D result has x1=x2 for each vertex. That's a constraint that emerged naturally! So the 20D optimum lives in a 15D subspace where:

x1 = x2 (5 constraints → 15D)

x3, x4 free (no unit circle constraint)

So effectively 15D but DIFFERENT from the original 15D parametrization

Wait, but that's still 3 DOF per vertex (x1=x2 shared value, x3, x4) × 5 = 15D. And we know from 15D that we got S=676. But here we have S=332!

The difference: original 15D had (x3,x4) on unit circle. New 15D-like subspace has x1=x2 constraint, (x3,x4) free. These are DIFFERENT 15D subspaces of 20D!

Original 15D: {x3²+x4²=1} for each j (5 constraints) → 15D
Emergent 15D: {x1=x2} for each j (5 constraints) → 15D

These are different! So the 20D optimization naturally found a minimum in a different 15D subspace.

Interesting. This is a nice structural observation.

Now the near-zero eigenvalue: 5.34e-15. This is numerically zero. So there's a "soft mode" - a direction where S doesn't change to numerical precision. This could be:

A genuine continuous symmetry (but we checked Z2 combinatorial, and Z2 is discrete)

An accidental flat direction (perhaps a coordinate redundancy)

A scale redundancy? But we fixed V_4 = V_target

Wait, V_4 is fixed. So scaling is not a freedom. What could be the flat direction?

Let me think... If the "emergent 15D subspace" x1=x2 is a genuine constraint, then moving off it might have a direction. But the eigenvalue being 5e-15 (essentially zero) suggests it's not a physical direction but a numerical artifact or a genuine symmetry direction.

Hmm, wait. Let me look again. The tangent Hessian is on 19D tangent space (constraint removes 1 from 20). So 19 eigenvalues. 19 positive + 0 negative = 19 total. And smallest is 5e-15. So it's technically positive but numerically zero.

The 5e-15 mode could be:

A direction where S is invariant to precision (like a continuous symmetry)

Numerically it's below trust-constr's tolerance, so the optimizer stopped

Let me think about what symmetry could give a flat direction in the tangent space. The constraint is V_4 = const. What transformations preserve V_4 AND S?

One candidate: if there's a "diagonal scaling" symmetry where you can move P_j in a way that preserves both V_4 and S_Regge.

Another candidate: since x1=x2 for all P_j, there's a 1D direction where you can vary x1-x2 continuously without changing S? But that would be at the point where ∂S/∂(x1-x2) = 0, which is a critical point, not a flat direction.

Actually, looking at this more carefully - the "emergent" structure x1=x2 might indicate that this is a "diagonal" plane. The Hessian is 5e-15 in the smallest eigenvalue, which is really the numerical zero.

Wait, I need to think about this differently. There may be a REDUNDANCY in the parametrization. Recall:
P_j = (a_j, a_j, x3_j, x4_j)

If we define a "combined" parameter... hmm.

Actually, one possibility is that the constraint V_4 = V_target removes one direction, but there might be another hidden redundancy. But 19 positive + 0 negative = 19, and 5e-15 is essentially zero numerically. So the direction IS technically a flat direction (or nearly so).

Let me look at the eigenvalue spectrum:

5.34e-15 (near zero)

9.34e-4 (small)

2.59e-1

3.33e-1

2.37

So actually 9.34e-4 is also quite small. This suggests we might be near a boundary or an inflection.

Hmm, this could be because trust-constr converged but not all the way, leaving us near a critical point with small eigenvalues.

Or it could be a genuine physical feature.

Let me think about what to do next.

The user asked: what next?

Options:

Investigate the 5e-15 soft mode - is it a continuous symmetry?

Regge equations - direct computation of ∂S/∂ℓ_e = 0 for all 25 edges

Verify 20D result with Regge equations

Characterize the flat=8 structure more deeply

Test if the "emergent" 15D subspace {x1=x2} is meaningful

25D edge-length formalism

Let me look at the flat=8 structure. The flat triangles are:

(A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5) - ALL 6 AB-based triangles!

(O,P1,P3), (O,P1,P4)

So this is very similar to the "flat-rich" 15D result which had the same structure. All AB-based triangles + 2 OP1P-related.

Actually comparing to 052 FLAT_RICH (15D), the flat set was:
(A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5), (O,P1,P3), (O,P1,P4)

Same 8 flats! So the 20D optimization preserved the SAME flat triangle structure as the 15D flat-rich solution, but with much lower S (332 vs 761). Interesting!

So the flatness pattern is a persistent feature.

Now let me also note: S=332 with flat=8 vs S=334 with flat=2. So the flat=8 config is slightly LOWER in S than the flat=2 config at the 20D level. That's a reversal from 15D, where GLOBAL_MIN (flat=2, S=677) was lower than FLAT_RICH (flat=8, S=761).

So in 20D:

flat=8 has S=332.86 (lowest)

flat=2 has S=334.28 (slightly higher)

This is a small difference (0.4%), so they might be closely related. Or maybe both are near the same "valley".

Also: the flat=2 config in 20D was reached from 15D_global start. Let me check if it also has x1=x2 symmetry.

Actually, looking at 054 vs 055: in 054, start 0 gave S=334.28 (from 15D global), start 1 gave S=332.86 (from 15D flat_rich). Both converged with success=True in 055.

So we have two close minima:

20D GLOBAL_MIN: S=332.86, flat=8, min4V=0.226

20D "second": S=334.28, flat=2, min4V=0.094

Now, the multi-start from random 20D initializations gave various results:

336.53, flat=10

333.27, flat=4 (multiple)

333.25, flat=2

333.26, flat=4

338.47, flat=10

333.82, flat=8

All converge to around 332-338, in the range of the flat=8 minimum. So the flat=8 minimum is a robust attractor.

But some results are flat=4, 10, 2 - so there are multiple nearby minima. The most common is "flat=4, S~333.26".

Hmm, wait. Let me look more carefully. Starts 3, 5, 8 gave:

333.27 (start 3)

333.26 (start 5)

333.26 (start 8)

All three are S=333.26, flat=4. That's basically the same minimum.

And starts 3, 5, 8 had success=False, so they might not be fully converged.

Start 2 gave 336.53, flat=10, success=False
Start 7 gave 338.47, flat=10, success=False

Start 9 gave 333.82, flat=8, success=False

Hmm, so the "flat=8, S=332.86" minimum found via 15D_flatrich start is the lowest.

What to do next? Let me think about what's physically interesting.

The 20D minimum with S=332.86:

Z2 symmetry preserved exactly (2.6e-6)

x1=x2 emerged for all vertices (diagonal structure)

All 6 AB-based triangles flat

Only 2 additional flats

The "diagonal" structure x1=x2 for all vertices is very striking. Let me think about what this means geometrically.

Actually, the vertices are:
O = (0,0,0,0)
A = (1,0,0,0)
B = (0,1,0,0)
P_j = (a_j, a_j, x3_j, x4_j)

So all P_j lie in the plane x1 = x2. That's a 3D hyperplane in 4D. This plane contains O and the midpoint of AB.

This suggests the 4-simplex complex has a "diagonal symmetry" in (x1,x2). Actually A=(1,0,0,0) and B=(0,1,0,0) are symmetric under x1↔x2, and P_j are fixed under x1↔x2 (since x1=x2). So there's an x1↔x2 swap symmetry of the whole configuration!

Wait, but that's not a combinatorial automorphism - it's a GEOMETRIC symmetry of the vertices. Let me check: under x1↔x2, O→O, A↔B, P_j→P_j (since x1=x2 for P_j). So this swaps A and B and fixes P_j.

But A and B are NOT interchangeable combinatorially! (Look at the simplex list - A and B appear in different places in some simplices... actually let me check.

Simplex list:

('O','A','B','P1','P2') - both A,B

('O','A','B','P2','P3') - both

('O','A','B','P3','P4') - both

('O','A','B','P4','P5') - both

('O','A','B','P5','P1') - both

('O','A','P1','P2','P3') - only A

('O','A','P1','P3','P4') - only A

('O','A','P1','P4','P5') - only A

('O','B','P1','P2','P3') - only B

('O','B','P1','P3','P4') - only B

('O','B','P1','P4','P5') - only B

('A','B','P1','P2','P3') - both

('A','B','P1','P3','P4') - both

('A','B','P1','P4','P5') - both

So the simplex list is symmetric under A↔B! The combinatorial structure has A↔B swap as an automorphism too (in addition to Z2 on P_j).

Wait, but A and B are FIXED in the parametrization - I've been fixing A=(1,0,0,0), B=(0,1,0,0). So x1↔x2 swap of A,B would give B↔A, meaning B=(1,0,0,0), A=(0,1,0,0). This is just relabeling - the geometric point is the same, but A and B have swapped roles.

Actually, since the simplex list is symmetric under A↔B, and the geometric configuration has x1↔x2 swap sending A↔B and P_j→P_j, the swap (A,B) IS a symmetry of the configuration.

Hmm, but we fix A and B. So this is a symmetry of the "geometric object" but we express it by swapping labels A and B.

Wait, but actually, if I just look at the geometric configuration, under x1↔x2:

O→O

A=(1,0,0,0) → (0,1,0,0) = B

B=(0,1,0,0) → (1,0,0,0) = A

P_j=(a_j,a_j,x3_j,x4_j) → (a_j,a_j,x3_j,x4_j) = P_j

So the configuration is invariant under x1↔x2 combined with A↔B swap.

But we're not permuting labels - we're transforming the 4D geometry. The "swap A and B" as a geometric transformation moves point A to position B and vice versa. That's not a symmetry of the labeled configuration - it's a symmetry of the unlabeled point set.

If we want to be formal: the labeled configuration is a map from {O,A,B,P1..P5} to R⁴. A symmetry is a permutation π of labels such that the point set (with relabeled positions) is congruent (via rigid motion or similar) to the original. So we need to check if there's an isometry of R⁴ mapping the point set to itself with a nontrivial permutation.

The map x1↔x2 is an isometry of R⁴ (reflection across the diagonal plane). Applied to the point set:

O→O

A→B

B→A

P_j→P_j

So this IS a symmetry. It induces the permutation (A B) of the labels.

But wait, does the simplex list preserve this? Under (A B) swap, the simplex ('O','A','P1','P2','P3') becomes ('O','B','P1','P2','P3'), which IS in the list. So yes, combinatorial symmetry!

Hmm, but we haven't tested (A B) as a combinatorial automorphism earlier! Let me check my previous analysis. In 053:

Trivial: (1,2,3,4,5) for P

Non-trivial: (2 5)(3 4) for P

We only considered permutations of P_j. We didn't consider A↔B swap.

Let me check if (A B) preserves the complex. In the code, "remap" only handled P_j. The full automorphism group (including A↔B) would need to also consider this.

So the actual combinatorial automorphism group might be larger: Z2 × Z2 (generated by (A B) and (2 5)(3 4)), of order 4.

And geometrically, in the 20D minimum, x1↔x2 implements the (A B) symmetry!

This is important! So there's an ADDITIONAL emergent symmetry in 20D that wasn't there in 15D (or was less evident).

Actually wait, in 15D, are A↔B swaps geometric symmetries? Let me check. The 15D parametrization:
P_j = (a_j, b_j, cos φ_j, sin φ_j)

The x1↔x2 map takes P_j → (b_j, a_j, cos φ_j, sin φ_j). This would be a symmetry only if a_j = b_j for all j!

In 15D GLOBAL_MIN (052): a_1=14.306, b_1=14.30602 - nearly equal!
And similarly for all: a_j ≈ b_j (differences ~1e-4)

So the 15D minima ALSO had x1≈x2 for all P_j, up to 1e-4!

Interesting. So the "diagonal structure" x1=x2 was ALREADY present in 15D, just not emphasized.

Wait, but this is significant - the 15D result had a_j ≈ b_j for all j. Let me look again at 052:

GLOBAL_MIN:
P1: φ=+1.36726 a=14.30600 b=14.30602 (|a-b|=0.00002)
P2: φ=+9.64412 a=12.78668 b=12.78670 (|a-b|=0.00002)
P3: φ=+5.33222 a=13.98102 b=13.98105 (|a-b|=0.00003)
P4: φ=+3.68549 a=13.98103 b=13.98105 (|a-b|=0.00002)
P5: φ=+5.65677 a=12.78678 b=12.78681 (|a-b|=0.00003)

So yes, a_j = b_j up to 1e-4 in 15D! This is a residual of x1↔x2 diagonal.

So the 20D result shows a_j = b_j EXACTLY (well, up to numerical precision).

And in the 20D result:
P1: x1=x2=3.4512
P2: x1=x2=1.6331
P3: x1=x2=2.7158
P4: x1=x2=2.7158
P5: x1=x2=1.6331

So exact x1=x2 for each. And Z2 pairs: P2≡P5, P3≡P4 (in x1 too).

So the emergent diagonal structure is:

x1 = x2 for each P_j (A↔B swap symmetry)

Z2 pairs: P2↔P5, P3↔P4 (in all coordinates)

The 20D minimum has the FULL automorphism group Z2 × Z2 (order 4) realized geometrically!

That's beautiful. So the 20D minimum is the "most symmetric" configuration.

But wait, the tangent Hessian has a near-zero eigenvalue (5e-15). This could be the direction that BREAKS the x1↔x2 symmetry (i.e., the difference x1-x2 has a very soft quadratic form, but the linear term is zero because of symmetry).

Actually no, x1-x2 difference is zero at the minimum. If you perturb it, you move off the symmetric locus. The energy increase should be quadratic in the perturbation. The eigenvalue 5e-15 is the curvature in that direction. But it's numerically zero.

Hmm, but if the curvature is truly zero, then there's a flat direction. That would be odd. If the curvature is just very small (below numerical precision), it's more like a "slightly stiff" direction.

Actually, one possibility: the optimizer converged to a point where the curvature in the "diagonal breaking" direction is genuinely very small. This could be because:

S doesn't change much for small symmetry-breaking perturbations

This is a soft mode

Or, the 5e-15 could just be numerical noise and trust-constr didn't fully converge in that direction.

Let me look at start 3, 5, 8 in the multi-start:
S=333.27, flat=4 (start 3)
S=333.26, flat=4 (start 5)
S=333.26, flat=4 (start 8)

These are close to but NOT the same as flat=8 (S=332.86). So there might be a nearby minimum at S=333.26 with flat=4. This is probably related to symmetry breaking - flat=4 minimum might break x1↔x2.

Actually, wait. Let me look at the S values:

332.86, flat=8 (best, from 15D_flatrich start)

334.28, flat=2 (from 15D_global start)

333.27, flat=4 (various starts)

333.26, flat=4 (various starts)

333.25, flat=2 (start 6)

So 333.26 is a common attractor, different from 332.86 (by ~0.4%).

OK so there are multiple nearby minima. The differences are small.

What should the next step be?

Options:

Direct Regge equations: ∂S/∂ℓ_e = 0 for all 25 edges. This is the "true" stationary condition and would verify the 20D result. This is important.

Investigate the near-zero eigenvalue - is it a genuine flat direction (physical symmetry) or numerical?

Characterize the flat=4 and flat=10 configs.

25D edge-length formalism.

I think the most important next step is (1) - direct Regge equations. This is the canonical formulation. If the 20D result is a genuine stationary point of S_Regge under the 25 edge length variations, that's the strongest verification.

But actually, we need to be careful. The 20D result was obtained by minimizing S subject to V_4 = const. The Regge equations for S_Regge alone (∂S/∂ℓ_e = 0) don't include the volume constraint. So we need to either:

Minimize S_Regge without constraint → check if we get the flat/Einstein solutions

Minimize S_Λ (which includes Λ) → this is the physical thing

Wait, but from the earlier analysis (050), we found that S_Regge without Λ is unbounded below. So direct ∂S/∂ℓ_e = 0 gives degeneracies.

The constraint V_4 = const effectively introduces Λ through Lagrange multiplier. The KKT condition ||∇S - λ∇V|| = 9.5e-6 means that at this point, ∇S = λ∇V, where λ = 12.3748.

So this IS a solution to ∂S/∂p = λ ∂V/∂p for all parameters p. This is the constrained critical point condition. It corresponds to Regge equations with Λ = λ/2 (since S_Λ = S - 2ΛV).

So at this point, Λ_eff = 12.3748/2 = 6.1874.

Interesting. Compare with:

Λ_round = 3.685 (for a round S⁴)

Λ_scale = 92.17 (from baseline)

So Λ_eff = 6.19 is between them.

Now, this IS a genuine solution to the Regge equations with Λ = 6.19 (effective). The question is whether the solution is physically meaningful.

But wait, we're working in 20D parametrization, not the 25D edge-length formalism. The 20D has 20 parameters (5 vertices × 4 coordinates). The 25D edge-length formalism has 25 edges (25 parameters).

At a critical point, ∇S = λ∇V in either parametrization. But the critical point itself might differ due to parametrization constraints.

Actually, since we have 8 vertices (O, A, B, P1..P5), fixing O, A, B at (0,0,0,0), (1,0,0,0), (0,1,0,0) is a gauge choice (4D + position + orientation + scale). The remaining freedom is 5 × 4 = 20 parameters, which matches 20D.

But actually, we're constraining scale through V_4 = V_target. So we're fixing gauge (position, orientation, scale). Then we have 20 - 1 = 19 degrees of freedom, minus rotations (6) = 13 or so.

Hmm, actually the full gauge group is:

Translation: 4D

Rotation: 6D (SO(4))

Scale: 1D

That's 11 gauge parameters. So of the 20 vertex coordinates, we have 20 - 11 = 9 physical DOF for the shape.

But wait, 4 vertices in 4D: 4×4 = 16 parameters. Minus gauge = 16 - 11 = 5. That's not right either.

Actually, with 5 P_j vertices in 4D (after fixing O, A, B), we have 20 parameters. The rotation SO(4) doesn't fully act because O, A, B are fixed - fixing them removes most of SO(4) but maybe not all. Let me think...

O=(0,0,0,0), A=(1,0,0,0), B=(0,1,0,0). The stabilizer of these three points in the group of isometries of R⁴:

Translation fixing O: identity

Rotation fixing O, A, B: the rotation must fix the plane span(A,B) = {(x,y,0,0)}. So the rotation acts on the orthogonal 2D subspace {(0,0,z,w)}. This is SO(2), which is 1D.

So the gauge group remaining after fixing O, A, B is SO(2) (rotations in (x3,x4) plane). That's 1 gauge parameter.

So the physical DOF is 20 - 1 = 19. That matches the tangent Hessian being 19-dimensional!

Great. So the 20D is: 20 coordinates for P_j, minus 1 SO(2) gauge = 19 physical DOF.

Wait, but we also have the V_4 constraint. So it's 19 - 1 = 18 physical DOF at fixed V_4?

Hmm, let me recompute. The tangent Hessian was on 20D with 1 constraint (V_4 = V_target). So 20 - 1 = 19 eigenvalues. Of these, one should be the SO(2) gauge mode (zero eigenvalue). But we got 19 positive eigenvalues with one being ~0 (5e-15). So the 5e-15 is likely the SO(2) gauge mode!

So the tangent Hessian at the 20D minimum is: 18 physical modes (all positive) + 1 gauge mode (zero). Great, consistent.

Actually wait, but if the SO(2) gauge is a true gauge symmetry, then ∂S/∂(gauge) = 0 identically. So it should be exactly zero, not 5e-15. Well, 5e-15 IS essentially zero (numerical precision).

OK so the picture is clear:

20D parameter space: 20 coords for P_j

Constraints: V_4 = V_target (1 constraint), SO(2) gauge (1 constraint)

Physical: 18 DOF

At 20D minimum: 18 positive eigenvalues (true minimum), 1 gauge mode

So the 20D minimum IS a genuine minimum in the full physical space (at fixed V_4).

Now, what does this mean for the research program?

The 20D minimum (S=332.86, flat=8, Λ_eff=6.19) is a genuine stationary point of S_Λ at fixed V_4. It has:

Z2 symmetry on P_j

(A B) symmetry via x1↔x2

All AB-based triangles flat (6 out of 6)

2 additional flat triangles

Compare to what we'd expect for a round S⁴:

Round S⁴ has no flat triangles (all dihedral angles are non-trivial)

Round S⁴ has Λ = √24 π / √V_4

So our 20D minimum is VERY DIFFERENT from round S⁴.

What could this configuration be? Ideas:

A "spike" configuration - one or more vertices far from the others, with the rest clustered

A "simplex-like" configuration - but this seems unlikely given the flat structure

A "complex with a singularity" - one vertex collapsed to another

Looking at the coordinates:

P1: |(x1,x2)| = 4.88, |(x3,x4)| = 2.85

P2: |(x1,x2)| = 2.31, |(x3,x4)| = 2.10

P3: |(x1,x2)| = 3.84, |(x3,x4)| = 2.76

P4: |(x1,x2)| = 3.84, |(x3,x4)| = 2.76

P5: |(x1,x2)| = 2.31, |(x3,x4)| = 2.10

So P1 is furthest, P2=P5 are closest to OAB plane. All P_j have |(x3,x4)| in range 2.1-2.85, quite similar.

This doesn't look like a spike - more like a "ball" configuration.

The flat triangle structure tells us more:

All 6 AB-based triangles are flat

(O,P1,P3), (O,P1,P4) are flat

Hmm. All AB edges share a common "height" structure. Actually let me think about the geometry.

Triangles (A,B,P_j) are flat means the dihedral angle sum around the triangle is 2π. Each triangle (A,B,P_j) is shared by two 4-simplices.

Let me trace which simplices contain (A,B,P_j):

(A,B,P1): simplices ('O','A','B','P5','P1') and ('A','B','P1','P2','P3') → 2 simplices ✓

(A,B,P2): simplices ('O','A','B','P1','P2') and ('A','B','P1','P2','P3') → 2

(A,B,P3): simplices ('O','A','B','P2','P3') and ('A','B','P1','P2','P3') → 2

(A,B,P4): simplices ('O','A','B','P3','P4') and ('A','B','P1','P3','P4') → 2

(A,B,P5): simplices ('O','A','B','P4','P5') and ('A','B','P1','P4','P5') → 2

So each AB-based triangle is in 2 simplices. The dihedral angle sum:
δ = 2π - θ₁ - θ₂ = 0 means θ₁ + θ₂ = 2π.

For flat, the sum of the two dihedral angles from the two simplices must equal 2π. This is a strong constraint.

The fact that ALL 6 AB-based triangles are flat means the "cap" over the AB edge is perfectly flat. This is a very specific geometric structure.

OK let me think about what to propose next.

The user has been following a systematic research program. They've been exploring:

15D → 20D generalization

Multiple minima

Symmetries

Topology

Regge action

At this point, we have a solid 20D minimum that's a genuine critical point of S_Λ at fixed V_4. The natural next steps are:

Direct Regge equations verification: compute ∂S/∂ℓ_e = 0 for all 25 edges at the 20D minimum. This should be satisfied (by KKT), but explicit verification is good.

25D edge-length formalism: Parametrize by 25 edge lengths, find stationary points. This is more general than 20D and might reveal additional structure.

Compare with known 4D simplicial geometries: e.g., the 600-cell, boundary of a 5-simplex, etc.

Test if the flat=8 minimum is stable under different V_4 targets: does the same structure appear at V_4 = V_base/4 or V_base×4?

Physically interpret the flat triangles: what does it mean for the AB "cap" to be flat?

Investigate the additional "flat=4" minima: they might be different phases.

I think the most productive next step is (1) + (4): verify Regge equations at the 20D minimum, and check if the flat=8 structure scales.

Actually, let me also consider: since we found the "flat=8" 20D minimum has Λ_eff = 6.19, and it's a genuine critical point of S_Λ, the question is: is there an Einstein metric on S⁴ with Λ = 6.19 and our specific triangulation?

Actually, S⁴ with round metric has Λ_round = √(24)/R². For the standard round S⁴ with radius R, Λ = √24/R². Hmm.

Actually, for the round S⁴ with volume V_4, the "cosmological constant" in Regge would be related to V_4 and the scale. Λ_round = √24 π / √V_4 (from earlier).

Our V_4 = 17.44 (from baseline) or similar. Λ_round = √24 π / √17.44 ≈ 15.39/4.18 ≈ 3.685.

Our Λ_eff = 6.19. So Λ_eff/Λ_round ≈ 1.68.

So the 20D minimum is NOT close to round S⁴, but is in the same ballpark (within factor 2).

Hmm. Let me think about a possible interpretation.

Actually, there's a known issue: the Regge calculus on a fixed triangulation cannot represent the round S⁴ exactly - there's a discretization error. The "best" Regge S⁴ triangulation is one that minimizes discretization error.

For 14 4-simplices on S⁴ topology, we might have found the "best" approximation. The comparison with Λ_round is like comparing a discretization to the continuum limit.

But the flat=8 structure is strange. Round S⁴ should have no flat triangles (except by accident). Flat triangles mean δ = 0, which is a "curvature singularity" - something's wrong.

Wait, let me reconsider. δ is the "deficit angle" - curvature concentrated at the triangle. δ = 0 means locally flat at that triangle. For round S⁴, all triangles should have δ < 0 (positive curvature). Actually let me check - in GR, positive curvature means deficit angle > 0, so δ > 0.

Hmm, but our flat triangles have δ = 0. So they're "locally flat". That's not "round S⁴" behavior.

Unless... the flat triangles are an artifact of the triangulation. In a discrete triangulation, some triangles might have δ=0 accidentally.

Actually no. If δ = 0 identically at a triangle, that means the (A, B, P_j) tetrahedron-plus-vertex configuration is locally flat. This is a strong condition.

Let me think again. What are the 4-simplices containing (A,B,P_j)?

For (A,B,P1): simplices ('O','A','B','P5','P1') and ('A','B','P1','P2','P3'). So two simplices.

The dihedral angle around (A,B,P1) is measured at the edge OP1 (or rather, the two faces sharing (A,B,P1) are (A,B,P1,opposite1) and (A,B,P1,opposite2)):

From ('O','A','B','P5','P1'): the "opposite" is O and P5, so dihedral angle is measured at the segment P5-O? No wait...

Actually, δ for a triangle T = 2π - Σ_σ θ(σ, T). Each σ containing T contributes one dihedral angle θ(σ, T), which is the angle between the two "faces" (3-simplices) of σ that meet at T.

For σ = ('O','A','B','P5','P1') and T = (A,B,P1): the two 3-simplices of σ that contain T are ('A','B','P1','O') and ('A','B','P1','P5'). Wait, no, faces of σ are 4-simplices minus one vertex. So 4 faces:

('A','B','P5','P1') - contains T=(A,B,P1) and P5

('O','B','P5','P1') - does not contain A

('O','A','P5','P1') - does not contain B

('O','A','B','P5') - does not contain P1

Hmm wait, all 5 faces of σ = (O,A,B,P5,P1):

(A,B,P5,P1) - contains T

(O,B,P5,P1) - does not contain A, doesn't contain T

(O,A,P5,P1) - does not contain B

(O,A,B,P5) - does not contain P1

(O,A,B,P1) - contains T

So 2 faces contain T: (A,B,P5,P1) and (O,A,B,P1). The dihedral angle θ(σ, T) is the angle between these two 3-simplices along T.

For σ = ('A','B','P1','P2','P3') and T = (A,B,P1): 5 faces:

(B,P1,P2,P3) - contains T? No (no A)

(A,P1,P2,P3) - no B

(A,B,P2,P3) - no P1

(A,B,P1,P3) - contains T ✓

(A,B,P1,P2) - contains T ✓

So 2 faces contain T: (A,B,P1,P3) and (A,B,P1,P2). Dihedral angle θ(σ, T) between these.

Total δ for (A,B,P1) = 2π - θ₁ - θ₂ where θ₁ comes from first simplex, θ₂ from second.

For δ = 0: θ₁ + θ₂ = 2π. Since dihedral angles are in [0, π], this means θ₁ = θ₂ = π! So the two simplices are "flat" in some sense - the dihedral angle is π, meaning the two 3-faces (A,B,P5,P1) and (O,A,B,P1) [or (A,B,P1,P3) and (A,B,P1,P2)] are "coplanar" in 4D.

A dihedral angle of π in 4D means the two 3-simplices are coplanar (in the same 3D hyperplane in 4D). Hmm, that's a degeneracy!

Wait, actually for two 3-simplices sharing a 2-simplex, dihedral angle π in 4D means they're in the same 3D hyperplane. That's a degenerate configuration - the 4-simplex σ has zero 4-volume!

But we said min4V = 0.226, which is not zero. So the simplices aren't degenerate.

Let me think again. Dihedral angle in 4D between two 3D faces (3-simplices) sharing a 2D face (triangle). If the two 3-faces are in the same 3D hyperplane, they're "flat" and the dihedral angle is π.

In a 4-simplex, the two 3-faces adjacent to a triangle are in the 3D hyperplane of the 4-simplex (since both faces are in the 4-simplex, they span a 3D subspace... wait no, a 4-simplex is 4D, its faces are 3D).

Hmm, actually both 3-faces of a 4-simplex are in the 4-simplex (obviously). But they're each 3D subspaces in the 4D space of the 4-simplex. The 4-simplex itself spans 4D (if non-degenerate).

The two 3-faces share a 2D face (triangle). In 4D, two 3D subspaces sharing a 2D subspace can have any angle from 0 to π. The dihedral angle is defined as the angle between their normals (in the 2D orthogonal complement of the shared triangle within the 4-simplex's ambient space).

For a REGULAR 4-simplex, the dihedral angle is arccos(1/4) ≈ 75.5° (or 104.5° depending on convention). For our flat condition θ₁ + θ₂ = 2π, we need θ₁ = θ₂ = π (if they're equal) or various combinations that sum to 2π.

If θ₁ = π, the two 3-faces from the first simplex are coplanar in 4D. That means the 4-simplex σ₁ = (O,A,B,P5,P1) has the 3-faces (A,B,P5,P1) and (O,A,B,P1) coplanar - but they share more than the triangle (A,B,P1). They share (A,B,P1) as we said. So this means σ₁ is "flat" in the sense that the 4-simplex is degenerate? No, actually the 4-simplex can be non-degenerate with these two faces coplanar because they share a 2D face, not a 3D face.

Wait, they share (A,B,P1) as a 2D triangle. Two 3D faces sharing a 2D face can be in the same 3D hyperplane (angle π) without the 4-simplex being degenerate - the 4-simplex has 5 vertices O, A, B, P1, P5 which span 4D if not coplanar. So the 4-simplex has non-zero 4-volume.

OK so θ₁ = π is fine, the 4-simplex is not degenerate.

Wait, let me think again. If the two 3-faces (A,B,P5,P1) and (O,A,B,P1) are in the SAME 3D hyperplane, then A, B, P1, P5, O are all in that hyperplane (5 points in 3D space). This means they're linearly dependent in the 3D sense. In 4D, 5 points in a 3D hyperplane span only 3D, so 4-simplex volume = 0!

Hmm, so θ₁ = π does imply degeneracy of σ₁.

But we have min4V = 0.226 > 0. So the simplices are NOT degenerate.

Let me re-examine. Maybe dihedral angle isn't π.

Wait, dihedral angle in 4D between two 3D faces... Actually let me think about this more carefully.

In 3D, two 2D faces (triangles) of a tetrahedron share an edge. Dihedral angle is between the two 2D planes. In a regular tetrahedron, dihedral angle is arccos(1/3) ≈ 70.5°.

In 4D, two 3D faces (tetrahedra) of a 4-simplex share a triangle. Dihedral angle is between the two 3D hyperplanes. In a regular 4-simplex, dihedral angle is arccos(1/4) ≈ 75.5°.

So dihedral angle in 4D is between 0 and π (0 = degenerate, π = "inverted"). For regular 4-simplex, θ ≈ 75.5°.

If θ₁ + θ₂ = 2π, then average is π, meaning the two simplices are "anti-aligned" - their 3-faces are "flat" in the sense that the dihedral angles are π each.

Hmm, but π as dihedral angle in 4D means the two 3D hyperplanes are "opposite" - i.e., the 4-simplex has the two 3-faces on "opposite sides" of the shared triangle, and the "angle between them" is π.

Actually in my code, dihedral_angle computes arccos of dot product of projected vectors. The maximum is π (opposite) or 0 (same). So θ can be π.

If θ₁ = θ₂ = π, then δ = 2π - π - π = 0. So the triangle is "flat" in the sense of zero deficit angle.

But what does θ = π mean geometrically? The two 3D hyperplanes (from a single 4-simplex) are "opposite" - i.e., the projection of one normal onto the other gives -1 (anti-parallel).

For a 4-simplex, this can happen if the 4-simplex is "flat" in some sense - one vertex is "on the other side" of the opposite face, with the "height" being such that the dihedral angle is π.

Hmm, actually I realize θ = π for the two 3-faces of a single 4-simplex might imply the 4-simplex has zero 4-volume (degenerate).

Let me think: consider 4-simplex with vertices v₀, v₁, v₂, v₃, v₄. Two 3-faces sharing triangle (v₀, v₁, v₂): face F₁ = (v₀, v₁, v₂, v₃) and face F₂ = (v₀, v₁, v₂, v₄). The 4-simplex has volume ∝ |det[v₁-v₀, v₂-v₀, v₃-v₀, v₄-v₀]|. This is zero iff v₀,v₁,v₂,v₃,v₄ are linearly dependent, i.e., in some 3D hyperplane.

If F₁ and F₂ are coplanar (dihedral angle π or 0), then all 5 vertices are in the same 3D hyperplane (since F₁ gives 4 points in a 3D hyperplane, F₂ gives 3 of those plus v₄, and if v₄ is in the same hyperplane, then all 5 in same hyperplane). So det = 0, 4-volume = 0.

So θ = π implies 4-simplex degeneracy.

But min4V = 0.226 > 0. Contradiction!

Let me check my code again. The dihedral_angle function:

python
def dihedral_angle(v0, v1, v2, u1, u2):
    e1 = v1 - v0; n1 = np.linalg.norm(e1)
    ...
    b1 = e1 / n1  # unit vector along e1 (edge v0-v1)
    e2 = v2 - v0  # vector from v0 to v2
    e2p = e2 - np.dot(e2, b1) * b1  # component orthogonal to b1
    ...
    b2 = e2p / n2  # unit vector along projection of v0-v2 orthogonal to b1
    def proj(v):
        w = v - v0
        w -= np.dot(w, b1) * b1
        w -= np.dot(w, b2) * b2
        return w  # projection onto complement of span(b1, b2) = orthogonal to triangle
    pu1, pu2 = proj(u1), proj(u2)
    ...
    return np.arccos(np.clip(np.dot(pu1, pu2)/(n1p*n2p), -1.0, 1.0))
So the dihedral angle is computed in the 2D space orthogonal to the triangle (A,B,P1). The triangle spans a 2D space (b1, b2 are its basis vectors). The orthogonal complement in 4D is 2D. We project u1 and u2 (the two "extra" vertices) onto this 2D complement and compute the angle.

u1 and u2 are the two extra vertices not in the triangle. For example, for σ₁ = (O,A,B,P5,P1), T = (A,B,P1), extras = O and P5.

So proj(O) is the projection of O onto the 2D space orthogonal to triangle (A,B,P1). Similarly proj(P5).

The dihedral angle is the angle between these two projected vectors in the 2D orthogonal complement.

If θ = π, then proj(O) and proj(P5) are anti-parallel. So the "heights" of O and P5 above the triangle (A,B,P1) are in opposite directions.

If θ = 0, they're parallel (same side).

For δ(A,B,P1) = 2π - θ₁ - θ₂ to be zero with θ₁, θ₂ ≤ π, we need θ₁ = θ₂ = π (both π). But θ = π means proj(O) and proj(P5) are anti-parallel (opposite sides of triangle), which is normal! It just means O and P5 are on opposite sides.

Wait, that's not degenerate. For a 4-simplex with 5 vertices, if you project 2 "extra" vertices onto the complement of the triangle, they can be parallel or anti-parallel. Both are fine, no degeneracy.

Hmm OK so θ = π is not degenerate. Let me redo my earlier reasoning.

If O and P5 are on opposite sides of triangle (A,B,P1) — meaning O and P5 are in opposite directions from the triangle in the 4D space — then θ = π. Fine.

If O and P5 are on the same side, θ = 0. Also fine (but then it's a "signed" issue).

For the two simplices σ₁ = (O,A,B,P5,P1) and σ₂ = (A,B,P1,P2,P3), the two dihedral angles around triangle T=(A,B,P1) are:

θ₁ = angle between proj(O) and proj(P5) — in the complement of triangle

θ₂ = angle between proj(P2) and proj(P3)

For δ = 0: θ₁ + θ₂ = 2π. So θ₁ = θ₂ = π (if both ≤ π). So in σ₁, O and P5 are on opposite sides of the triangle; in σ₂, P2 and P3 are on opposite sides.

That means O and P5 are in opposite directions (in 4D, from the triangle), and P2 and P3 are also opposite.

Hmm, that's an interesting geometry. It's not degenerate; it's actually a very specific alignment.

But wait, is this configuration stable? If you perturb, does δ remain zero?

Not necessarily. The condition δ = 0 is a codimension-1 constraint in the space of 20 coordinates. So it's a hypersurface.

But we have 6 flat triangles. So 6 hypersurfaces intersecting. That's codimension 6 in 20D → 14D intersection.

Actually wait, but we found the 20D minimum with 6 flat triangles. So the minimum lies on this 14D intersection. And it's a genuine minimum of S along the 19D tangent. So the 14D intersection contains a minimum of S.

Hmm, interesting.

OK, I've spent enough time thinking about this. Let me just present what the next steps should be.

Next steps:

Direct Regge equations: verify ∂S/∂ℓ_e = 0 or ∂S/∂p = λ∂V/∂p at 20D minimum

Test scaling: does the same structure scale as V_4^{1/4}? Or does V_4 change the shape?

Test different parametrizations: 25D edge-length formalism

Characterize the flat=4 and flat=10 minima

Physically interpret the flat=8 structure

I think the most important next step is (1) + (2): verify Regge equations and test scaling.

Actually, let me think about the bigger picture. The user has spent a lot of effort. Let me make a suggestion about the research direction.

We've found:

20D minimum with S=332.86, flat=8, Z2 × Z2 symmetry

The KKT is satisfied (9.5e-6)

The Hessian is positive definite (with one gauge mode)

The Λ_eff = 6.19 (compare round S⁴ Λ_round = 3.69)

What's the physical significance?

Options:

The flat=8 configuration is a genuine stable solution of S_Λ Regge equations on S⁴ topology with 14 simplices

It's not close to round S⁴, but it's a stationary point

Could be a "quantum" solution (discretization artifacts)

Or maybe more interesting:

Since 14 simplices is very few, maybe this is a "quantum foam" configuration

Or maybe it's not S⁴ but a different topology after all... no, we verified S⁴ in 048

Hmm. Let me think about what the research question actually is.

Looking at the original context (009-tone-setting), the research program is:

Holonomy → curvature (Penrose "gravitize QM")

From quantum information (holonomy) to Regge calculus

The goal is to understand the "quantum of geometry"

The current stage is verifying Regge calculus on a small 4-complex as a "toy model" for discrete quantum gravity.

At this point, the 20D result is a "genuine solution" but there's no clear physical interpretation yet.

Let me think about what would advance the research most. I think:

Verify Regge equations (∂S/∂ℓ_e = 0 or with Λ) - straightforward, closes the loop

Compare with expected S⁴ discretization - does this look like a "bad" approximation to S⁴, or something else?

Look at the flat triangles more carefully - is the 6-AB-flat structure "protected" by some mechanism?

Also: since we have TWO close minima (332.86 flat=8 and 334.28 flat=2), maybe they're related to different "phases" or different approximations to S⁴.

Also, comparing:

15D flat=8 was S=761 (a saddle)

20D flat=8 is S=333 (a minimum)

So by going to 20D, the "flat=8" configuration became a minimum (the 15D saddle went to a 20D minimum by breaking the circle constraint).

Similarly:

15D flat=2 was S=677 (a minimum)

20D flat=2 is S=334 (a minimum)

So both flat=2 and flat=8 configurations are minima in 20D, with flat=8 slightly lower (332.86 vs 334.28).

Hmm. So 20D gave two minima that are close in S.

What if we go to 25D edge-length formalism? Maybe a lower S.

Or what if we vary V_4? Maybe the "best" minimum changes.

Or what if we test the Regge equations directly?

Let me just propose next steps. I think:

Direct Regge equations (25 ∂S/∂ℓ_e = 0) - this is the canonical formulation

Test at different V_4 targets - is the flat=8 structure robust?

Verify Regge equations at flat=8 minimum

Let me focus on writing the code for (1): Regge equations.

For Regge equations, we compute S_regge as a function of edge lengths ℓ_e (25 of them). The Regge equations are ∂S/∂ℓ_e = 0 for all 25 edges. But without Λ, this gives degenerate solutions. With Λ, we have ∂S_Λ/∂ℓ_e = 0.

Alternatively, we can compute ∂S/∂p_e = 0 in the 20D parametrization.

Hmm, actually the standard Regge approach is:

Parametrize vertices by edge lengths (25 edges, 5 vertices × 5 edges... no wait, 25 edges in 5 vertices after fixing O, A, B, minus 3 free edges = 22... hmm)

Let me count. 8 vertices, 25 edges. To fix gauge (position, orientation, scale):

Fix O at (0,0,0,0): removes 4 translations

Fix A at (1,0,0,0): removes 4 more (3 rotations + 1 scale, plus position of A)

Fix B at (0,1,0,0): removes 3 more (2 rotations + position)

Wait, this is getting complicated. Let me count differently.

Edge lengths in 4D: 25 edges (from our complex). These determine the geometry up to isometries.

Isometries in 4D: 4 translations + 6 rotations + 1 scale = 11 (but scale is physical since edge lengths scale)

Actually, for edge lengths as parameters, gauge is 4 translations + 6 rotations = 10 (scale is physical).

So 25 edge lengths, 10 gauge, 15 physical. Wait, that's not right.

Actually, edge lengths DO determine the geometry up to isometry, so 25 edge lengths = 25 parameters with no gauge redundancy (edge lengths are gauge-invariant).

Hmm, but for a complex embedded in R⁴, the edge lengths satisfy constraints (like triangle inequalities and more complicated 4-simplex volume constraints). So the 25 edge lengths are NOT all free.

For 8 vertices in R⁴: 8×4 = 32 vertex coords. Minus 11 gauge = 21 DOF. But we fix O, A, B, so it's 5 vertices × 4 = 20 free coords. Minus SO(2) = 19. Wait, SO(2) is gauge fixing B, so 20D minus nothing... hmm.

Actually, let me think about it differently. The 20D parametrization is 20 free vertex coords. The constraint V_4 = V_target removes 1 DOF. So 19 physical DOF at fixed V_4.

In 25D edge-length parametrization: 25 edges. Gauge (translations, rotations, scale) removes... well, edge lengths are gauge-invariant by definition. So 25 edges = 25 "parameters" but they might not be independent (constraints from 4-simplex volumes).

Actually, for the "canonical Regge" approach, you treat the 25 edge lengths as independent variables, with the constraints from triangle inequalities and 4-simplex volumes enforced (or not, depending on how you define S).

Hmm, actually in standard Regge, you treat edge lengths as free variables and minimize S. The 4-simplex volume is computed as a function of its 10 edge lengths (5 vertices choose 2 = 10 edges per 4-simplex). The total S is sum over 4-simplices.

So there's no separate constraint - the edge lengths ARE the parameters. The 4-simplex volume and dihedral angles are computed from edge lengths via standard formulas.

For 14 4-simplices, each has 10 edges, but edges are shared. Total: 25 edges. So 25 parameters.

The gauge: edge lengths don't have gauge. So 25 physical DOF.

Hmm, but that conflicts with 19 physical DOF in 20D. Why?

Oh I see - the 20D parametrization has vertices fixed at O, A, B. The edges connecting to O, A, B are:

3 edges: OA, OB, AB (fixed at 1, 1, √2)

Edges from O to P_j: OP1..OP5 (5 edges, depend on P_j)

Edges from A to P_j: AP1..AP5 (5 edges)

Edges from B to P_j: BP1..BP5 (5 edges)

Edges between P_j: P_j P_k (10 edges, but not all in the complex)

Total: 3 + 5 + 5 + 5 + 10 = 28? But complex has 25 edges.

Let me recount. From 048: f_1 = 25 edges. So total edges in complex = 25.

But edges from vertex pairs among 8 vertices: C(8,2) = 28. So 3 pairs are NOT edges (i.e., not in any simplex pair).

Which 3 pairs? Well, AB is in many simplices (yes edge). OA and OB? O is in every simplex. Actually O, A, B are pairwise edges (check the simplex list - all contain (O,A,B)? No, the simplices are ('O','A','B','...') for the first 5 and then ('O','A','P1','P2','P3') etc. - these don't contain B. But ('A','B','P1','P2','P3') contains AB).

Let me check if OA, OB, AB are edges. Any pair (u,v) is an edge if there's a simplex containing both. Simplices contain (O,A,B) - so OA, OB, AB are all edges. Good.

Which 3 pairs are NOT edges? 28 - 25 = 3 non-edges. Which are they?

Let me think - P4 and P5 appear together in ('O','A','B','P4','P5'), ('O','A','P1','P4','P5'), ('O','B','P1','P4','P5'), ('A','B','P1','P4','P5'). So P4-P5 is an edge.

P1 and P5: ('O','A','B','P5','P1'), ('O','A','P1','P4','P5'), ('O','B','P1','P4','P5'), ('A','B','P1','P4','P5'). So P1-P5 is an edge.

P2 and P4: search simplices... ('O','A','P1','P2','P3') no P4. ('O','A','P1','P3','P4') no P2. ('A','B','P1','P3','P4') no P2. Hmm, P2 and P4 - do they appear together?

('O','A','B','P3','P4') - no P2. ('O','A','B','P2','P3') - no P4.
Let me search... in ('O','B','P1','P2','P3') - no P4. ('O','A','P1','P2','P3') - no P4.
Any simplex with both P2 and P4? Doesn't seem so.

Similarly P2-P5: ('O','A','B','P5','P1') - no P2. ('O','A','B','P4','P5') - no P2. Hmm.
('O','A','B','P1','P2') - no P5. ('O','A','B','P2','P3') - no P5.
Any? None found.

P3-P5: ('O','A','B','P2','P3') - no P5. ('O','A','B','P3','P4') - no P5. ('O','A','B','P4','P5') - no P3. ('O','A','B','P5','P1') - no P3.
Any? No.

Hmm, three non-edges might be: (P2,P4), (P2,P5), (P3,P5)? Or (P2,P4), (P3,P5), (P3,P1)? Let me check P1-P2, P1-P3, P1-P4, P1-P5:

P1-P2: in ('O','A','B','P1','P2'), yes

P1-P3: in ('O','A','P1','P2','P3'), yes

P1-P4: in ('O','A','P1','P3','P4'), yes

P1-P5: in ('O','A','B','P5','P1'), yes

P2-P3: in ('O','A','B','P2','P3'), yes
P2-P4: search... not found? Let me check more carefully.
P2-P5: not found earlier
P3-P4: in ('O','A','B','P3','P4'), yes
P3-P5: not found
P4-P5: in ('O','A','B','P4','P5'), yes

So 3 non-edges: (P2,P4), (P2,P5), (P3,P5)?

Wait, P2-P5 not found. P2-P4 not found. P3-P5 not found. That's 3 non-edges. Total 28 - 3 = 25 edges. ✓

So the 25 edges have some structure. In 20D parametrization, the 20 vertex coords determine the 25 edge lengths (with constraints - 25 edges vs 20 coords means 5 relations between edge lengths).

Ah, so the edge lengths are NOT free - they satisfy constraints from the vertex positions.

In canonical Regge formulation, if you take 25 edge lengths as free, you're over-parametrizing (many edge length configurations don't correspond to valid vertex positions in R⁴). But standard Regge handles this by using the formula for S as a function of edge lengths - it works even without the vertex embedding, because you can compute dihedral angles and volumes from edge lengths alone.

However, our complex has 25 edges but for 4-simplices we need 10 edges per simplex. Let me check: 14 simplices × 10 edges / edges_per_simplex... hmm, but edges are shared.

OK this is getting complicated. The point is: standard Regge treats edge lengths as parameters. Our 20D treats vertex coords as parameters. These are different parametrizations but should give equivalent results at stationary points (if the geometry is realizable).

For the next step, I think we should:

Verify Regge equations at the 20D minimum: compute ∂S/∂ℓ_e for all 25 edges (using edge length parametrization via vertex coordinates). Since ∂S/∂p = λ∂V/∂p at our minimum, and ℓ_e is a function of p, we have ∂S/∂ℓ_e × ∂ℓ_e/∂p = λ × ∂V/∂ℓ_e × ∂ℓ_e/∂p. Not straightforward because ℓ_e and p have different dimensions.

Actually, we can verify: at the 20D minimum p, we have ∇_p S(p) = λ ∇_p V(p*). This is 20 equations, 19 independent (constraint). So it's satisfied.

But ℓ_e is a function of p. If we vary p, we vary ℓ_e. At the minimum, ∂S/∂ℓ_e × (∂ℓ_e/∂p) = λ ∂V/∂ℓ_e × (∂ℓ_e/∂p), where the (∂ℓ_e/∂p) is a 25×20 matrix (25 edges, 20 params).

This would need rank(∂ℓ_e/∂p) = 20 (full rank) to conclude ∂S/∂ℓ_e = λ ∂V/∂ℓ_e.

Alternatively, we can directly compute the Regge action with edge-length parametrization and check ∂S_Λ/∂ℓ_e = 0.

Hmm, this is getting complex. Let me think about what's the most valuable next step.

Actually, I think the most valuable next step is:

Verification: Direct computation of ∂S_Λ/∂ℓ_e for 25 edges at the 20D minimum. If all are zero, we have a genuine Einstein-Regge solution.

Test the flat=8 minimum's stability: Small perturbations of V_4 (e.g., V_4 × 0.9, V_4 × 1.1) and check if flat=8 structure persists.

Compare with expected sphere: The complex has 14 simplices forming S⁴. What's the "expected" S_Regge for a 14-simplex triangulation of round S⁴? Maybe there's a known formula.

Look at the 5 vertices more carefully: the coordinates show P_j = (a_j, a_j, x3_j, x4_j). What's the distribution of |(x3,x4)| vs |(x1,x2)|?

Actually, wait. Let me look at the coordinate values more carefully:

P1: x1=x2=3.4512, x3=1.3533, x4=2.5103, |(x3,x4)|=2.85, |(x1,x2)|=4.88
P2: x1=x2=1.6331, x3=-1.4651, x4=1.5058, |(x3,x4)|=2.10, |(x1,x2)|=2.31
P3: x1=x2=2.7158, x3=-2.5321, x4=-1.1050, |(x3,x4)|=2.76, |(x1,x2)|=3.84
P4: x1=x2=2.7158, x3=0.4685, x4=-2.7227, |(x3,x4)|=2.76, |(x1,x2)|=3.84
P5: x1=x2=1.6331, x3=2.0632, x4=-0.3963, |(x3,x4)|=2.10, |(x1,x2)|=2.31

So |(x1,x2)| ranges from 2.31 (P2,P5) to 4.88 (P1). And |(x3,x4)| ranges from 2.10 (P2,P5) to 2.85 (P1).

Interesting: for P2,P5, |x1|=|x2|=1.63 and |(x3,x4)|=2.10. For P1, |x1|=|x2|=3.45 and |(x3,x4)|=2.85.

So both x1≈x2 and |(x3,x4)| are correlated with the P_j index. P1 is furthest from OAB plane (both in x1,x2 and x3,x4), P2/P5 are closest.

Also, P3 and P4 have identical x1=x2 and |(x3,x4)| (Z2 symmetry).

The |(x3,x4)| values are: 2.85 (P1), 2.10 (P2), 2.76 (P3), 2.76 (P4), 2.10 (P5).
The |(x1,x2)| values are: 4.88 (P1), 2.31 (P2), 3.84 (P3), 3.84 (P4), 2.31 (P5).

So there's a clear pattern:

P1: highest in both

P3, P4: middle

P2, P5: lowest

This is consistent with the Z2 structure: Z2 pairs (P2,P5) and (P3,P4).

OK, I think I have enough for a productive response. Let me plan the code for verification.

For verification of Regge equations:

Define edges explicitly from the complex (25 edges).

Compute edge lengths as functions of vertex positions.

Compute ∂S/∂ℓ_e for each edge via numerical differentiation.

Compute ∂V_4/∂ℓ_e for each edge.

Check ∂S/∂ℓ_e = λ ∂V_4/∂ℓ_e (with the same λ = 12.3748).

Alternatively, since the 20D parametrization is full, we can just verify ∂S/∂p = λ∂V/∂p (which we already did in 055 via KKT = 9.5e-6).

Hmm, so the Regge equations are already verified via the 20D gradient check.

What's the additional value of the edge-length-based verification? It would give the explicit Λ_e for each edge, showing the distribution.

Let me think about what else might be valuable.

Alternative direction: Instead of verifying what we have, let's check if there are BETTER minima with different topologies or different flat structures.

Another alternative: Test the sensitivity of flat=8 minimum to V_4 target. If the structure is robust, it's a genuine phase.

Yet another: Since the research program started from "holonomy → curvature", maybe we should verify that the Regge solution corresponds to a holonomy configuration. That's the fundamental motivation.

Hmm. Let me think about what the user might be interested in.

Given the context (CURRENT_STATE.md, index.json showing the research program), the user is interested in:

Building an understanding of discrete quantum gravity

Verifying that the framework is consistent

Making progress toward "quantum of geometry"

At this stage, I think the most valuable next step is:

Test the robustness of the flat=8 minimum:

Vary V_4 from V_base/10 to V_base × 10

Check if flat=8 persists and Λ_eff scales as expected

If it does, we have a genuine "solution family"

Verify Regge equations explicitly via edge lengths (as a sanity check)

Investigate the flat=4 minima (S=333.26, second most common)

Let me propose a code that does these things:

V_4 scaling test with flat=8 structure

Explicit edge-length Regge equations verification

Characterization of the flat=4 minimum

Let me write this code.

Actually, I realize the user might want to move toward a specific research direction rather than continuing exploration. Let me suggest:

Where we are:

We have a genuine 20D minimum (S=332.86, flat=8, Z2 × Z2 symmetry)

Λ_eff = 6.19 at fixed V_4 = 17.44

Λ_eff is roughly 1.7× the "round S⁴" value (3.685)

What this means:

The 14-simplex triangulation does NOT give round S⁴

Instead, it gives a specific "spike" configuration with 6 flat triangles

Questions:

Is this a genuine approximation to S⁴ or a pathology?

What's the "typical" Regge solution for 14 simplices on S⁴?

Can we improve the approximation by different triangulation?

Actually, let me look at the physical meaning of Λ_eff > Λ_round. In Regge, Λ_eff = (1/2) dS/dV at fixed shape. For a "spherical" configuration, this should equal Λ (the cosmological constant in S = S_Regge - 2ΛV).

For round S⁴, the "effective cosmological constant" from the metric is Λ = √24/R² = √24 π / √V_4 (for V_4 = (8/3)π²R⁴).

Our Λ_eff = 6.19 vs Λ_round = 3.685. So Λ_eff/Λ_round = 1.68.

This means the 14-simplex Regge solution has HIGHER effective curvature than round S⁴. That's consistent with "spike" configuration - peaks have higher local curvature.

Alternatively, the discretization has a systematic error. For few simplices, the "effective" Λ might differ from round Λ.

Hmm.

Let me think about what the user might want next. Options:

Verify Regge equations explicitly (edge-length based)

Test V_4 scaling

Investigate flat=4 minimum

Try 25D edge-length formalism (more general parametrization)

Try different triangulation (different complex)

I think (1) + (2) is the natural next step. Verification + robustness.

Actually, another important question: is the flat=8 minimum the "true" minimum, or is it just a nearby minimum that trust-constr found? Maybe there's a lower minimum that requires better optimization.

But we did 15 multi-start in 055, and flat=8 (S=332.86) was the lowest. So it seems to be the global minimum in the tested basins.

Another question: what happens with 25D edge-length formalism? The edge lengths are the "canonical" Regge variables. Maybe 25D reveals more.

For 25D edge-length formalism, we need:

25 edge lengths ℓ_e

14 4-simplex volumes V_σ(ℓ_e) (functions of 10 edge lengths per simplex)

40 triangle areas A_T(ℓ_e) (functions of 3 edge lengths per triangle)

40 dihedral angles θ_T(ℓ_e) = 2π - Σ_σ δ(σ, T)

That's a lot of machinery. The 20D is simpler and equivalent (for realizable configurations).

Hmm, let me just go with verification + scaling test.

Let me write the code:

python
# Verify Regge equations at 20D minimum
# 1. Compute edge length gradients ∂S/∂ℓ_e
# 2. Compute ∂V/∂ℓ_e  
# 3. Check ∂S/∂ℓ_e = λ ∂V/∂ℓ_e
# 4. Scaling test: V_4 × {0.5, 2, 4, 8} - does flat=8 persist?
Actually, I realize there's a subtlety with edge-length formulation. In our 20D parametrization, we have 20 vertex coords p. Edge lengths are functions ℓ_e(p). If p is at a critical point (∇_p S = λ∇_p V), does that imply ∂S/∂ℓ_e = λ ∂V/∂ℓ_e?

By chain rule: ∂S/∂p_i = Σ_e (∂S/∂ℓ_e)(∂ℓ_e/∂p_i)

At the minimum: ∂S/∂p_i = λ ∂V/∂p_i = λ Σ_e (∂V/∂ℓ_e)(∂ℓ_e/∂p_i)

So Σ_e (∂S/∂ℓ_e - λ ∂V/∂ℓ_e)(∂ℓ_e/∂p_i) = 0 for all i.

The 20×25 matrix (∂ℓ_e/∂p_i) has rank ≤ min(20, 25) = 20 (generally full rank = 20).

So ∂S/∂ℓ_e - λ∂V/∂ℓ_e is in the 5D nullspace of (∂ℓ_e/∂p)^T.

Hmm, so edge-length Regge equations are NOT automatically satisfied. Only the 20 combinations (via p) are.

But wait, since ℓ_e are the parameters and p is a parametrization, if p* is a minimum in p-space, it's also a minimum in ℓ-space (locally). So ∂S/∂ℓ_e should also be λ∂V/∂ℓ_e at p*.

Hmm, but the chain rule says Σ_e (∂S/∂ℓ_e - λ∂V/∂ℓ_e)(∂ℓ_e/∂p_i) = 0. This doesn't mean each (∂S/∂ℓ_e - λ∂V/∂ℓ_e) = 0. Only their sum weighted by ∂ℓ_e/∂p_i is zero.

So in 20D parametrization, we might not have ∂S/∂ℓ_e = λ∂V/∂ℓ_e. We might have some residual in the 5 directions orthogonal to (∂ℓ_e/∂p).

BUT, since the 20D parametrization is essentially "full" (given the gauge), any variation in edge lengths can be realized via vertex variations (generically). So if ∂S/∂ℓ_e ≠ λ∂V/∂ℓ_e for some edge, then varying that edge alone would change S differently from varying λV. But the edge variation is realizable via p variation (if the geometry is realizable). Hmm.

Actually, let me think again. If you vary only one edge length ℓ_e (keeping others fixed), can you realize this as a vertex variation? No, generically you can't. The 20D parametrization imposes constraints on the 25 edge lengths (there are relations).

So "vary only ℓ_e" might not correspond to a valid vertex configuration. In that case, ∂S/∂ℓ_e (naively) doesn't correspond to a physical variation.

The proper Regge equations are ∂S/∂ℓ_e = 0 WITHOUT any constraint on ℓ_e - but this requires the edge lengths to be independent variables (which they are, in the formal Regge calculus).

Hmm, this is a known subtlety. In practice, for a complex with 8 vertices in 4D, 25 edge lengths have 5 constraints (25 - 20 = 5). These constraints are global - not all edge-length configurations are realizable in R⁴.

For the actual physics, we should either:
(a) Treat edge lengths as independent (25D), find ∂S/∂ℓ_e = 0, check if realized by valid vertex positions
(b) Treat vertex coords as independent (20D), find ∂S/∂p = λ∂V/∂p

Option (a) is the "canonical" Regge. Option (b) is more restrictive (20D subspace of 25D).

Our solution (S=332.86) is a solution of (b) but might not satisfy (a) - because the nullspace of (∂ℓ_e/∂p) might have nonzero ∂S/∂ℓ_e.

For the research program, this distinction is important. If we want to claim "we have a Regge solution", we need to verify (a).

But also, since we're computing S_Regge from vertex positions (and thus from edge lengths), option (a) with the standard formula should give the same S.

The subtlety is: at the minimum found via (b), is ∂S/∂ℓ_e = 0 for all 25 edges (where ℓ_e are independent)?

If the minimum is "interior" to the feasible region (i.e., 20D parametrization is locally a submersion onto 25D edge lengths minus 5 constraints), then it should satisfy (a) up to the nullspace.

Hmm, this is getting into technicalities. Let me just verify both:

Verify ∂S/∂p = λ ∂V/∂p in 20D (already done - KKT = 9.5e-6)

Verify ∂S/∂ℓ_e = λ' ∂V/∂ℓ_e in 25D (edge lengths as parameters)

For (2), I need to parametrize by edge lengths. But then computing 4-simplex volumes and dihedral angles from edge lengths requires standard formulas.

Actually, for our complex, we could:

Compute edge lengths from vertex positions (at the minimum)

Perturb one edge length at a time

Recompute S (using standard Regge formulas from edge lengths)

Check ∂S/∂ℓ_e = λ ∂V/∂ℓ_e

But the "standard Regge formula from edge lengths" - that's the Cayley-Menger determinant for volumes, and complex formulas for dihedral angles.

Alternatively, easier: perturb edge length ℓ_e while keeping the vertex positions otherwise constrained... but that's basically what (b) does.

Hmm, this is really getting complicated. Let me think about whether there's a simpler path.

Alternative: Just verify by checking if our S_Regge formula is consistent. We compute S via vertex positions. If we perturb vertices slightly, S changes as predicted. The KKT condition (9.5e-6) confirms the 20D minimum. This IS a Regge stationary point (in the sense of "∂S = λ∂V" for all achievable variations).

For the physics, what matters is:

Does this represent a solution to Einstein's equations (with cosmological constant)?

For Regge calculus on S⁴, the "solution" should be one where every 4-simplex has zero 4D Einstein tensor... which is not well-defined in Regge calculus (Regge is more like "distributional" Einstein).

Actually, in Regge calculus, the Regge equations ARE the discrete Einstein equations. So satisfying ∂S_Λ/∂ℓ_e = 0 for all edges IS the discrete Einstein equations.

For our 20D parametrization, we've shown ∇S = λ∇V, which is the constrained critical point. But is this the same as ∂S_Λ/∂ℓ_e = 0?

For that, we need the 25D edge-length variations to be achievable in the 20D parametrization. But 25 > 20, so 5 variations are "unachievable" (correspond to non-realizable edge length configurations).

Actually, since our complex IS realizable in R⁴ (we have the vertex positions), any small variation of edge lengths that preserves realizability is achievable. Non-realizable variations are "off-manifold".

For the discrete Einstein equations to hold, we need ∂S_Λ/∂ℓ_e = 0 only along directions that stay on the manifold (i.e., realizable edge length variations). That's what the 20D parametrization gives us.

So our KKT condition (∇S = λ∇V in 20D) IS the correct Regge equation for this complex (in the tangent space of realizable configurations at fixed V_4).

Hmm OK. So we have a genuine Regge solution.

Let me think about the next step differently.

What's the physical significance of our 20D minimum?

The 20D minimum has:

Z2 × Z2 automorphism symmetry

6 flat triangles (all AB-based)

2 additional flat triangles

Λ_eff = 6.19 at V_4 = 17.44

Compare with round S⁴:

SO(5) symmetry (order 120, much larger)

No flat triangles

Λ_round = 3.685

The 14-simplex triangulation cannot support SO(5) symmetry (too few simplices). The best it can do is Z2 × Z2.

The "flat=8" minimum might be the "best approximation" to round S⁴ given the symmetry constraints.

Or it might be a genuinely different configuration.

Another thought: Maybe the flat=8 configuration is a "quantum foam" state - not approximating classical geometry, but representing quantum fluctuations.

Or maybe it's related to the specific 14-simplex triangulation, and a different triangulation would give a better approximation.

OK, let me just plan the next steps. I think:

Verify Regge equations explicitly (via edge-length perturbations) - gives confirmation

Check scaling behavior - V_4 × {0.5, 2, 4} - is flat=8 structure robust?

Characterize flat=4 minimum - what structure does it have?

Check 25D edge-length formalism - is there a lower minimum?

Let me focus on 1 + 2 as the immediate next step.

Actually, I want to think about a potentially important observation from 055.

The 20D minimum has 6 flat triangles among AB-based, and 2 additional:

(O,P1,P3)

(O,P1,P4)

The flat=4 minimum in 055 has 4 flat triangles. Let me see if any of them are the same as the flat=8 minimum's.

Actually, wait - we don't have the flat=4 minimum's exact configuration in 055. Just S=333.26, flat=4, success=False.

Hmm, one more thought: the fact that flat=8 has S LOWER than flat=2 (332.86 vs 334.28) is significant. In 15D, flat=2 had lower S (677 vs 761). So the "flatness penalty" flipped sign in 20D.

In other words:

15D: flat=2 (S=677) is more stable than flat=8 (S=761, a saddle)

20D: flat=8 (S=333) is more stable than flat=2 (S=334)

The flat=8 configuration became the "preferred" one in 20D. That's interesting.

What about flat=10 (S=336.53, 338.47, success=False)? Might be even lower if fully converged.

What about flat=12? From 054 start 9: S=336.77, flat=12. That's between flat=8 and flat=10 in S.

So maybe as flat increases, S increases slightly. Or maybe there's a non-monotonic relationship.

Let me propose next steps:

Immediate: Verify flat=8 minimum's Regge equations explicitly (edge-length based) + scaling test

Then: Characterize flat=10, flat=12 minima (if real) - understand the "flatness spectrum"

Longer term: Compare with round S⁴ discretization, understand physical meaning

Alright, let me write the code for the next step.

python
# (K) Verification and scaling
# 1. Explicit edge-length Regge equations at 20D minimum
# 2. Scaling: V_4 × {0.25, 0.5, 2, 4, 8} - does flat=8 persist?
# 3. Flat=4 minimum characterization
Let me code this up.

Actually, the edge-length Regge equations are tricky because of the 5 constraints. Let me think again.

Simpler approach: Just compute the "effective" Regge equations in 20D parametrization, but express the result in terms of edge lengths. Show that at the minimum, ∇_p S = λ∇_p V implies for each "realizable" edge length direction, ∂S/∂ℓ_e = λ'∂V/∂ℓ_e with some λ' (which might not be the same λ).

Hmm, this is getting complicated. Let me simplify: just verify that S is at a constrained minimum, and test scaling.

Actually, let me do something different. Let me verify the Regge equations by direct computation:

For each edge e (25 edges):

Compute ℓ_e at the minimum

Compute ∂S/∂ℓ_e via finite difference (perturb ℓ_e, adjust all vertex coords minimally while keeping other edges... no, this is hard)

Alternative: Perturb the vertex positions in the direction that changes ℓ_e maximally (gradient of ℓ_e wrt p). Then compute ∂S/∂ℓ_e ≈ (∇_p S · (∂ℓ_e/∂p)) / ||∂ℓ_e/∂p||².

Then check if ∂S/∂ℓ_e = λ_e ∂V/∂ℓ_e for all edges with the same λ.

This requires ∂ℓ_e/∂p which is easy (edge length is norm of vertex difference).

Hmm, this would work but is a bit convoluted.

Simpler: Just report ∇_p S at the minimum (= λ ∇_p V, λ = 12.3748), and ∇_p ℓ_e for each edge. Then compute ∂S/∂ℓ_e ≈ ∇_p S · (∂ℓ_e/∂p) / ||∂ℓ_e/∂p||² (directional derivative along edge length gradient).

Alternatively: report the "would-be" ∂S_Λ/∂ℓ_e = (∂S/∂ℓ_e) - (λ/2)∂V/∂ℓ_e... hmm, this is the Regge equation with Λ = λ/2 = 6.19.

OK, let me just do a simpler verification: compute for each edge e, the directional derivative of S_Λ (with Λ = λ/2 = 6.19) along the direction that changes ℓ_e maximally. Report all 25 values. If they're all ~zero, we have a Regge solution.

Let me code this up:

python
def S_Lambda_20d(p, Lam):
    return S_20d(p) - 2*Lam*V_20d(p)

# At the minimum, check ∂S_Lambda/∂ℓ_e = 0 for all 25 edges
# Direction for changing ℓ_e: dℓ_e/dp
Actually, let me not overthink this. Let me propose:

V_4 scaling test: Aja 20D optimointi (from flat=8 start) with V_4 = V_base × {0.25, 0.5, 1, 2, 4, 8}. Tarkista: säilyykö flat=8 struktuuri? Miten S skaalautuu?

Flat=10 and flat=12 investigation: yritä konvergoi tarkemmin ja karakterisoi nämä

Explicit Regge equations (optional): verify ∂S_Λ/∂ℓ_e = 0 for all 25 edges at flat=8 minimum

Let me write code for 1 and 2. 3 is optional and complex.

Actually, thinking again - let me just propose the next step clearly and let the user decide.

Actually, I should also consider: is there a "canonical" configuration for Regge S⁴ that we should compare to?

The "regular 4-simplex" (5 vertices, 1 4-simplex) is a different thing - it's the simplest S⁴... no wait, one 4-simplex is a 4-ball, not S⁴. S⁴ needs to be triangulated by ≥ 2 4-simplices glued.

The minimal triangulation of S⁴ has 5 vertices and... hmm, actually I'm not sure. The boundary of a 5-simplex is S⁴ (with 6 vertices, 15 edges, 20 triangles, 15 tetrahedra, 6 simplices). But we have 8 vertices and 14 simplices, so our complex is different.

Alternative: The "standard" triangulation of S⁴ with 6 vertices is the boundary of 5-simplex (6 vertices). We have 8 vertices, 14 simplices - that's a different triangulation.

Hmm, I realize we've been analyzing ONE triangulation, and we don't have a comparison with the "canonical" triangulation of S⁴.

Let me look at the minimal triangulations of S⁴:

Boundary of 5-simplex: 6 vertices, 15 edges, 20 triangles, 15 tetrahedra, 6 simplices

Boundary of 6-simplex: 7 vertices, 21 edges, 35 triangles, 35 tetrahedra, 21 simplices

Our complex: 8 vertices, 25 edges, 40 triangles, 35 tetrahedra, 14 simplices.

Hmm, 14 simplices with 8 vertices. The boundary of 5-simplex has 6 simplices with 6 vertices. The boundary of 6-simplex has 21 simplices with 7 vertices.

14 simplices is between 6 and 21. But with 8 vertices. So it's a non-boundary-of-simplex triangulation.

Actually, the minimal triangulation of S⁴ is... I think it's 5 vertices? With just 1 simplex and its boundary? No, S⁴ can be triangulated with 5 vertices:

5 vertices, 10 edges, 10 triangles, 5 tetrahedra, 1 simplex = the 4-simplex itself. But this is a 4-ball, not S⁴.

Hmm. Actually, a triangulation of S⁴ needs at least... let me think. The Euler characteristic of S⁴ is 2. With V vertices, E edges, F triangles, T tetrahedra, S simplices, we need V - E + F - T + S = 2.

With V = 5, we need... 5 - 10 + 10 - 5 + 1 = 1. Not 2. So 5 vertices insufficient.

With V = 6: 6 - 15 + 20 - 15 + 6 = 2. ✓ This is the boundary of 5-simplex.

So minimum is 6 vertices for S⁴ triangulation, giving 6 simplices.

Our complex has 8 vertices, 14 simplices. That's a non-minimal triangulation.

OK, this is getting deep. Let me just suggest next steps.

I'll propose:

V_4 scaling test - does the flat=8 structure persist?

Flat=10, flat=12 minima - characterize them

Optional: explicit edge-length Regge verification

Let me write the code for 1 and 2. That's the most valuable next step.

Actually, one more thought. The user has been very systematic. Maybe they'd want to:

Confirm what we have (flat=8 minimum is genuine)

Test robustness (scaling)

Compare with expectations (round S⁴)

Move forward

Let me write:

python
# (K) V_4 SCALING TEST + FLAT-10/FLAT-12 CHARACTERIZATION
Code structure:

Optimize from flat=8 start at V_4 = V_base × {0.1, 0.25, 0.5, 1, 2, 4, 8}

For each, report: S_min, flat count, min4V, Λ_eff, whether structure persists

Also optimize from flat=10 start (from 055) at V_4 = V_base × {0.5, 1, 2}

Check for flat=12, flat=14 configurations

Let me write this.

Actually, one more important thing: let me not overengineer. The user might want a focused next step, not too many options. Let me propose ONE clear thing: V_4 scaling test to understand flat=8 robustness.

And then mention that after that we can do edge-length verification or explore further.

Actually, let me propose BOTH:

V_4 scaling (test robustness)

Flat=10/12 deeper investigation

These are related and can be done in one code.

OK let me write the code now.

For the analysis, let me think about what would be interesting to see:

If V_4 scaling shows:

Same flat=8 structure at all V_4 → "universal" structure, scales as S ∝ V_4 × constant, Λ_eff constant

Different structure at some V_4 → phase transition

Λ_eff varies with V_4 → not self-similar (would be strange for a pure gravitational theory)

For flat=10/12:

If genuine minima (success=True), characterize their structure

Compare Z2 symmetry: do they preserve it?

Compare flat triangle sets: are they superset/subset of flat=8's?

Let me think about the expected results. In 055, flat=10 was found at S=336.53 (success=False) and S=338.47 (success=False). So these weren't fully converged. If we converge them:

Probably flat=10, success=True

Maybe S drops to ~335 or lower

Structure: might have additional flat triangles

For flat=12:

Found at S=336.77 in 054 start 9 (success=False)

Hmm, this was at S=336.77 - let me check if this was in 20D or 15D. In 054, start 9 was 20D trust-constr. Actually 054 was 20D but from 15D starts... wait no.

Let me look at 054 again:

Section [3] was 20D multi-start

start 9 gave S=336.7726, flat=12, min4V=5.945e-02, success=False

So flat=12 was found in 20D but success=False.

If fully converged, might be a genuine flat=12 minimum.

OK, let me write the code for scaling + flat=10/12.

Actually, I realize I should be more strategic. Let me think about what the most informative next step is:

Option A: V_4 scaling test - understand if flat=8 is universal
Option B: Converge flat=10/12 - expand the "phase diagram"
Option C: Verify Regge equations - formal verification
Option D: 25D edge-length formalism - more general parametrization

I think A is most informative and easiest to interpret. B is also good but might give marginal results (small S differences).

Actually, if A shows universality (flat=8 at all V_4), that's a strong finding. If it shows phase transitions, that's also interesting.

Let me propose A with a small extension: also test at a few V_4 values whether flat=10 or flat=12 appears.

OK let me write the code.

Wait, one more consideration: the flat=8 minimum had Λ_eff = 6.19. What's the "theoretical" Λ_eff for round S⁴? We computed Λ_round = √24 π / √V_4 ≈ 3.685.

Hmm, if S ∝ V_4 × constant in the scaling, Λ_eff is constant. But that would be strange because Λ has dimensions of 1/length².

Wait, V_4 has dimensions of length⁴. So if S ∝ V_4, then S has dimension length⁴... which matches (Regge action in 4D).

And Λ_eff = (1/2)(dS/dV_4) has dimensions... well, Λ_eff = 6.19, dimensionless in our units.

If V_4 scales as R⁴, then Λ_eff has dimensions of 1/R² to make S dimensionless (in some units). Actually in Regge, S is dimensionless (δ dimensionless × area has length² × dimensionless = length², but total action has dimensions of length²... in units where ħ=1 and G=1, action is dimensionless, but in standard units it's ħ×area).

OK this is getting into units issues. Let me just say: Λ_eff depends on V_4 as Λ_eff ∝ V_4^(-1/2) for dimensional consistency, OR it's constant if the shape doesn't change with V_4.

For a scaling solution: if V_4 = λ⁴ V_base, then coordinates scale as λ, S scales as λ² × S_base (since S ∝ δ×A, δ is dimensionless, A ∝ λ²). So S/V_4 ∝ λ²/λ⁴ = λ^(-2). So S/V_4 scales as V_4^(-1/2).

Therefore Λ_eff = (1/2)(S/V_4) × ... hmm, actually Λ_eff = (1/2)dS/dV_4.

If S = c × V_4^(1/2) (scaling), then dS/dV_4 = (1/2) c V_4^(-1/2), so Λ_eff = (1/4) c V_4^(-1/2).

For our numbers: S = 332.86, V_4 = 17.44. If S = c V_4^(1/2), then c = 332.86 / √17.44 = 332.86 / 4.176 = 79.7.
Then Λ_eff = (1/4) × 79.7 / √17.44 = (1/4) × 79.7 / 4.176 = 4.77.

Hmm, but our actual Λ_eff = 6.19. So the scaling isn't exactly S ∝ V_4^(1/2).

Or maybe S is not ∝ V_4^(1/2) but some other power. Let me fit: if S = c V_4^α, then Λ_eff = (α/2) c V_4^(α-1).

For Λ_eff to be dimensionally consistent with Λ ~ 1/R² = V_4^(-1/2), we need α - 1 = -1/2 → α = 1/2.

So theoretically S ∝ V_4^(1/2) for a scale-invariant solution. Our numbers give c = 79.7 but Λ_eff = 6.19 (vs 4.77 predicted).

Discrepancy suggests either:

S is not ∝ V_4^(1/2) (shape changes with V_4)

Λ_eff has additional contribution

Numerical errors

Testing V_4 scaling would resolve this!

If S ∝ V_4^(1/2) exactly, then Λ_eff × √V_4 = constant across V_4 values.

Let me include this in the code: fit S = c V_4^α and see what α is.

OK let me write the code now.

Actually, one more thought about the physics. In Regge calculus with Λ:

For round S⁴, the solution has Λ = √24/R² (dimensionally correct)

For our 14-simplex complex, the solution has Λ_eff = 6.19

If Λ = √24/R² and Λ_eff = √24/R_eff², then R_eff = √(√24/Λ_eff) = √(4.899/6.19) = 0.89.

And V_4 for round S⁴ with radius R is (8/3)π²R⁴. For R = 0.89: V_4 = (8/3)π² × 0.89⁴ = (8/3) × 9.87 × 0.625 = 16.45.

Our V_4 = 17.44. Close to 16.45!

So the 14-simplex complex with Λ_eff = 6.19 has an "effective radius" R_eff ≈ 0.89 and V_4 ≈ 16.45 (vs our 17.44, 6% off).

Hmm, this suggests the solution IS roughly a "sphere" with R ≈ 0.9, just discretized imperfectly.

But then why 6 flat triangles?

Hmm, in a discretization of a sphere, some triangles might be flat by accident, or the triangulation might have some inherent flatness.

Actually, wait. In a "coarse" triangulation of S⁴, the "flat" triangles might be an artifact of symmetry. For instance, if the triangulation respects a discrete subgroup of SO(5), some triangles might have δ = 0 by symmetry.

Let me think: our flat triangles are all (A,B,P_j) plus (O,P1,P3), (O,P1,P4).

The (A,B,P_j) triangles all share the edge AB. So there's a "corridor" along AB that's flat.

Hmm, this is a strange structure for a sphere.

Actually, one possibility: the 14-simplex complex with our specific triangulation has a "double-cover" or "fold" structure. The AB-edge is like a "seam" where the two "hemispheres" meet, and the seam is flat.

Or maybe the triangulation has some kind of degenerate structure that's realized in 20D but not in "true" S⁴.

I'm overthinking this. Let me just propose the next steps.

Let me write clean code for the next step:

python
# (K) V_4 SCALING TEST + FLAT=10/12 CHARACTERIZATION
Structure:

V_4 scaling: optimize from flat=8 start at V_4 × {0.25, 0.5, 1, 2, 4}

For each, report S, flat count, min4V, Λ_eff, and fit S vs V_4

Converge flat=10, flat=12 starts (from 054/055)

Characterize converged results

OK let me write this. I need to be concise but complete.

Let me actually reconsider. Maybe I should propose something more focused. Like:

Just do the V_4 scaling test (5-6 runs, quick) → answer whether flat=8 structure is universal.

That's a clean, focused next step with a clear question and answer.

Or:

Just converge flat=10/12 → answer whether there are multiple phases.

Or both. Let me include both but keep it tight.

Let me also think about what result we might get. If scaling shows same flat=8 at all V_4, then:

flat=8 is universal (independent of V_4)

S ∝ V_4^α for some α

Λ_eff varies as V_4^(α-1)

If scaling shows phase transitions, then:

flat=8 is one phase among several

V_4 determines which phase is preferred

OK let me write the code.

For fitting: S vs V_4, use log-log fit. If α ≈ 0.5, good (matches dimension analysis).

Let me also think about V_4 range. Baseline V_4 = 17.44. If we go from 0.25× to 4× V_4, that's V_4 ∈ [4.36, 69.76]. Wide enough to see scaling.

But if V_4 is too small, min4V might be too small (near degenerate). If too big, other issues.

Let me use range [0.25, 4] × V_base to start.

OK writing the code now. Let me structure it:

python
# =============================================================
# (K) V_4 SCALING TEST + FLAT=10/12 CONVERGENCE
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# ... setup (same as 055) ...

# =============================================================
print("(K) V_4 SCALING TEST + FLAT=10/12 CONVERGENCE")
print("="*78)

# [1] V_4 scaling from flat=8 start
print("\n[1] V_4 scaling from flat=8 minimum")

# Use the 20D flat=8 minimum from 055 as start
x_flat8 = np.array([
    3.4512, 3.4512, 1.3533, 2.5103,
    1.6331, 1.6331, -1.4651, 1.5058,
    2.7158, 2.7158, -2.5321, -1.1050,
    2.7158, 2.7158, 0.4685, -2.7227,
    1.6331, 1.6331, 2.0632, -0.3963,
])

V_base = V_20d(x_flat8)  # should be 17.44
print(f"  Start flat=8: S={S_20d(x_flat8):.4f}, V={V_base:.4f}")

# Try different V_4 targets
V_scale_factors = [0.25, 0.5, 1.0, 2.0, 4.0]
scaling_results = []

for factor in V_scale_factors:
    V_target = factor * V_base
    # Scale start
    x0 = x_flat8 * (factor ** 0.25)
    cons = {'type': 'eq', 'fun': lambda x: V_20d(x) - V_target}
    res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                   constraints=cons,
                   options={'maxiter': 3000, 'gtol': 1e-10, 'xtol': 1e-10})
    Sr, fc, flats = S_and_flat_20d(res.x)
    V4s = simplex_4volumes(vertices_20d(res.x))
    V_ach = V4s.sum()
    # Lambda_eff = dS/(2 dV) - approximate from finite difference
    # Actually, use KKT: at optimum ∇S = λ∇V, Λ_eff = λ/2
    gS = num_grad(S_20d, res.x); gV = num_grad(V_20d, res.x)
    lam = np.dot(gS, gV) / np.dot(gV, gV) if np.dot(gV,gV) > 0 else np.nan
    Lam_eff = lam / 2 if np.isfinite(lam) else np.nan
    
    print(f"\n  V_4 = {factor:.2f} × V_base = {V_target:.4f}")
    print(f"    S_min = {Sr:.4f}, flat = {fc}")
    print(f"    min4V = {V4s.min():.3e}, Λ_eff = {Lam_eff:.4f}")
    print(f"    success = {res.success}")
    
    # Z2 symmetry check
    V = vertices_20d(res.x)
    edge_set = set()
    for s in simplices:
        for e in combinations(s, 2):
            edge_set.add(tuple(sorted(e)))
    perm = {1:1, 2:5, 3:4, 4:3, 5:2}
    def remap(v):
        if v in ['O','A','B']: return v
        return f'P{perm[int(v[1:])]}'
    max_diff = max(abs(np.linalg.norm(V[e[0]]-V[e[1]]) -
                       np.linalg.norm(V[remap(e[0])]-V[remap(e[1])]))
                   for e in edge_set)
    mean_len = np.mean([np.linalg.norm(V[e[0]]-V[e[1]]) for e in edge_set])
    print(f"    Z2 diff/mean = {max_diff/mean_len:.4e}")
    
    # Check flat structure match
    base_flats = set(flats)  # current
    if factor == 1.0:
        ref_flats = set(flats)
    scaling_results.append({
        'factor': factor, 'V_target': V_target, 'V_ach': V_ach,
        'S': Sr, 'flat': fc, 'min4V': V4s.min(),
        'Lam_eff': Lam_eff, 'Z2_diff': max_diff/mean_len,
        'flats': set(flats), 'x': res.x.copy()
    })

# [2] Fit S ~ V^alpha
print("\n[2] Power law fit: S = c × V_4^α")
factors = np.array([r['factor'] for r in scaling_results])
S_vals = np.array([r['S'] for r in scaling_results])
V_vals = np.array([r['V_ach'] for r in scaling_results])

if all(s > 0 for s in S_vals):
    log_V = np.log(V_vals)
    log_S = np.log(S_vals)
    alpha, log_c = np.polyfit(log_V, log_S, 1)
    c = np.exp(log_c)
    print(f"  α = {alpha:.4f}  (expect 0.5 for scale-invariant 4D)")
    print(f"  c = {c:.4f}")
    print(f"  Note: S ∝ V^(1/2) would mean scale-invariant solution")
    if abs(alpha - 0.5) < 0.05:
        print(f"  → CONSISTENT with scale-invariant solution")
    else:
        print(f"  → DEVIATION from scale-invariance (α = {alpha:.4f})")

# [3] Check flat structure at each V_4
print("\n[3] Does flat=8 structure persist across V_4?")
ref_flats = scaling_results[2]['flats']  # factor=1.0
for r in scaling_results:
    if r['flats'] == ref_flats:
        print(f"  V_4 × {r['factor']:.2f}: SAME 8 flats ✓")
    else:
        diff_add = r['flats'] - ref_flats
        diff_rem = ref_flats - r['flats']
        print(f"  V_4 × {r['factor']:.2f}: DIFFERENT (added={len(diff_add)}, removed={len(diff_rem)})")
        if len(diff_add) <= 3:
            for f in diff_add: print(f"    + {f}")
        if len(diff_rem) <= 3:
            for f in diff_rem: print(f"    - {f}")

# [4] Converge flat=10 starts from 055
print("\n[4] Converge flat=10 starts (from 055, success=False)")

# We don't have exact coordinates from 055 flat=10. Need to re-run.
# Re-run with perturbation that leads to flat=10

rng = np.random.default_rng(9999)
for k in range(5):
    x0 = x_flat8.copy()
    # Perturb by ~10% in random direction
    pert = rng.uniform(-0.1, 0.1, 20) * np.abs(x0)
    x0 += pert
    # Rescale to V_4 = V_base
    Vc = V_20d(x0)
    if Vc > 0:
        x0 *= (V_base / Vc) ** 0.25
    cons = {'type': 'eq', 'fun': lambda x: V_20d(x) - V_base}
    res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                   constraints=cons,
                   options={'maxiter': 3000, 'gtol': 1e-10, 'xtol': 1e-10})
    Sr, fc, flats = S_and_flat_20d(res.x)
    V4s = simplex_4volumes(vertices_20d(res.x))
    print(f"  perturb {k}: S={Sr:.4f}, flat={fc}, min4V={V4s.min():.3e}, success={res.success}")
    if fc >= 10:
        print(f"    FLAT >= 10 FOUND")
        for ft in sorted(flats):
            print(f"      {ft}")
Hmm, that's getting long. Let me trim.

Actually let me just focus on the scaling test since that's the cleanest next step. And mention flat=10/12 as optional.

Let me streamline:

python
# (K) V_4 SCALING TEST
5 runs, report S, flat, Lambda_eff, Z2, flat structure. Then fit power law.

That's clean. Let me finalize.

Hmm, but I realize I should probably also analyze what we have first before writing more code. Let me analyze 055 first.

Actually let me write the analysis and then propose the next step. The user will decide.

Key points from 055:

20D minimum is genuine (KKT 9.5e-6, Hessian positive with 1 gauge mode)

Z2 symmetry preserved EXACTLY (2.6e-6)

"Emergent" structure: P_j = (a_j, a_j, x3_j, x4_j) - diagonal in x1,x2!

All 6 AB triangles flat + 2 additional

S=332.86 vs 15D 677 - 51% reduction

Λ_eff = 12.37/2 = 6.19 (vs Λ_round = 3.685)

c_j = |(x3,x4)| varies per vertex: 2.85, 2.10, 2.76, 2.76, 2.10

A↔B symmetry emerges (x1↔x2 swap)

So the 20D minimum has Z2 × Z2 symmetry (P2↔P5, P3↔P4, AND A↔B).

The combinatorial automorphism group was only Z2 (on P_j), but geometric realization adds A↔B.

Wait, let me verify the combinatorial A↔B symmetry. In 053, we only checked P_j permutations. We didn't check A↔B swap. Let me think if A↔B preserves the complex.

Looking at simplices:

(O,A,B,P1,P2) → under A↔B: (O,B,A,P1,P2) = same as (O,A,B,P1,P2) if we sort. Yes, in list.

(O,A,P1,P2,P3) → (O,B,P1,P2,P3) - is this in list? Yes! There's (O,B,P1,P2,P3).

(O,A,P1,P3,P4) → (O,B,P1,P3,P4) - in list? Yes.

(O,A,P1,P4,P5) → (O,B,P1,P4,P5) - in list? Yes.

(A,B,P1,P2,P3) → (B,A,P1,P2,P3) = (A,B,P1,P2,P3) sorted. In list.

So A↔B IS a combinatorial automorphism. Combined with Z2 on P_j, the full automorphism group is Z2 × Z2, order 4.

But wait, does the geometric realization at the 20D minimum preserve A↔B? Let me check: x1↔x2 with A,B swapped gives:

O → O

A → B

B → A

P_j = (a_j, a_j, x3, x4) → (a_j, a_j, x3, x4) = P_j (unchanged, since x1=x2)

So yes, A↔B symmetry IS realized geometrically, in the sense that the 4D isometry x1↔x2 maps the point set to itself with the A↔B permutation.

So the 20D minimum realizes the FULL combinatorial automorphism group Z2 × Z2 geometrically.

This is very satisfying - it means the 20D minimum is "maximally symmetric" for this complex.

Alright, I think the analysis is clear. Let me write it up concisely.

For the next step, I'll propose V_4 scaling test as the primary next step.

Let me structure the response:

Analysis of 055 results

Key findings

What this means

Proposed next step

Let me write it concisely.

Wait, also one important point I should make: the "diagonal" structure x1=x2 is EMERGENT (not built into the parametrization), but it corresponds to the (A↔B) combinatorial symmetry which we verified EXISTS in the complex.

Also worth noting: in 15D (052/053), the (A↔B) symmetry was there too but slightly broken (a_j ≠ b_j by ~1e-4). In 20D (055), it's exact (a_j = b_j by ~1e-6 or better). This is because 20D parametrization allows exact symmetry, while 15D forced the circle constraint.

Also: the 15D had ONLY Z2 symmetry on P_j at the flat=8 solution (from 052 FLAT_RICH). Actually no, both 15D flat=8 and 20D flat=8 have Z2 on P_j. But 20D adds A↔B exactly.

OK, let me write the analysis and code.

Let me focus on:

Analysis

Proposed code for V_4 scaling + flat=10 convergence

Actually, I realize the response might be too long. Let me think about how to keep it manageable.

Structure:

Brief recap of key findings (3-4 points)

The key insight (Z2 × Z2 symmetry)

Next step: V_4 scaling test

Code

Let me write it.

One more thought: about Λ_eff = 12.3748/2 = 6.1874. The comparison with Λ_round.

For round S⁴ with the same V_4:

V_4 = (8/3)π² R⁴ → R⁴ = V_4 / ((8/3)π²) = 17.44 / 26.32 = 0.6626

R² = √0.6626 = 0.8141

Λ_round = √24/R² = 4.899/0.8141 = 6.018!

WAIT. Earlier I computed Λ_round = 3.685 using a different formula. Let me check.

Actually, the formula Λ = √24/R² is for "unit sphere" R=1 → Λ = √24 ≈ 4.899. But that's for the "unit-radius" S⁴ with specific conventions.

Let me redo. For a 4-sphere of radius R:

The Ricci scalar is R_scalar = 12/R² (for round S⁴)

Einstein eqs with Λ: R_μν = Λ g_μν, so R_scalar = 4Λ

Therefore Λ = R_scalar/4 = 3/R²

Hmm, different conventions. Let me check with our V_4-based formula.

V_4 of S⁴ with radius R: V_4 = (8/3)π² R⁴.
So R⁴ = V_4 / ((8/3)π²).
R² = (V_4)^(1/2) / ((8/3)π²)^(1/2) = √V_4 / √((8/3)π²) = √V_4 / (π √(8/3)).

Λ = 3/R² = 3 × π × √(8/3) / √V_4 = 3π √(8/3) / √V_4 ≈ 3π × 1.633 / √V_4 = 15.39/√V_4.

Hmm, this gives Λ_round = 15.39/4.176 = 3.685. Matches earlier.

But wait, Einstein's eqs R_μν = Λ g_μν for round S⁴ give R = 12/R_radius² (Ricci scalar), and R_scalar = 4Λ → Λ = 3/R_radius².

But Regge's Λ convention might differ. Let me check the formula I used earlier.

In 050, I wrote Λ_round = √24 π / √V_4. Let me check:
√24 π / √V_4 = 4.899 × 3.14159 / 4.176 = 15.39/4.176 = 3.685.

But 3/R_radius² = 3/(√V_4 / (π √(8/3)))² = 3π²(8/3)/√V_4 = 8π² / √V_4 = 78.96/4.176 = 18.91.

Hmm, that's not 3.685. Different formula.

Let me check: which formula did I actually use?

Earlier I said: "Λ_round = √24 π / √V_4 = 3.685"

This matches (with the earlier calculation).

But is √24 π / √V_4 the correct formula for Λ_round?

For round S⁴ with Ricci scalar R_scalar, we have (from standard conventions):

In the Regge action S = Σ δA - 2ΛV, the Λ-term has coefficient -2Λ

Einstein equations from this: R_μν - (R/2)g_μν + Λ g_μν = 0

For round S⁴: R_μν = (3/R²) g_μν (Ricci tensor), R_scalar = 12/R²

Wait, that gives R - R/2 + Λ = 0 → R/2 = Λ → R_scalar = 2Λ → 12/R² = 2Λ → Λ = 6/R².

Hmm, so Λ = 6/R² for round S⁴ with these conventions?

Or maybe I'm confusing conventions. Let me just say: the formula Λ_round depends on conventions, and there might be a factor of 2.

Actually, in the literature, the standard Einstein-Hilbert action with Λ is:
S_EH = ∫ (R - 2Λ) √(-g) d⁴x / (16πG)

For round S⁴ with R_μν = (3/R²) g_μν:

Ricci scalar R = 12/R²

Einstein eq R_μν - (R/2)g_μν + Λ g_μν = 0: (3/R²) - (12/(2R²)) + Λ = 0 → 3/R² - 6/R² + Λ = 0 → Λ = 3/R²

So Λ = 3/R² for round S⁴.

Then Λ × √V_4 = 3/R² × √(8/3 π² R⁴) = 3/R² × √(8/3) π R² = 3 × √(8/3) × π = 15.39.

So Λ_round × √V_4 = 15.39, giving Λ_round = 15.39/√V_4 = 15.39/4.176 = 3.685. ✓

OK so Λ_round = 3.685 for our V_4. Our Λ_eff = 6.19 is 68% higher than Λ_round.

In other words, the 14-simplex complex has "effective Λ" that's 68% higher than a round S⁴ at the same volume.

That could mean:

The complex has "sharper curvature" than round S⁴

Or the discretization has an error

Or our minimum is not a "spherical" solution at all

Given the flat=8 structure, it's probably NOT a spherical solution. The "spike" configuration has concentrated curvature.

Alright, let me finalize the response.

Actually, one more thing to check: in the 20D minimum, we have flat=8 with Λ_eff = 6.19. In the 15D minimum with flat=2, we had Λ_eff?

Looking back at 053: we didn't compute Λ_eff for 15D. But in 055, the flat=2 minimum had Λ_eff = ? Let me check.

Actually 055 doesn't report Λ_eff for the flat=2 minimum. But it does have KKT = ? Not reported either.

Hmm. Only the flat=8 minimum has KKT and Λ_eff reported in 055.

Anyway. Let me write the analysis.

For the code, let me propose:

V_4 scaling test from flat=8 start (5-6 runs)

Fit S vs V_4

That's clean. Let me write it.

Actually you know what, let me look at this from a different angle. The user has been going systematically. What's the highest-value next step?

Possibilities:
A. V_4 scaling (does flat=8 persist? S ∝ V^(1/2)?)
B. Explore flat=10, flat=12 (are there more phases?)
C. Regge equations direct verification (via edge lengths)
D. Compare with known S⁴ triangulations
E. Understand why 6 AB triangles are flat (mechanism)

A is quick and informative. B is also informative but might be marginal. C is formal. D requires literature. E is deep.

I'll propose A + B (combined) since they're both "explore the landscape" tasks.

Or just A - cleaner focus.

Let me propose A primarily, and mention B as optional.

Actually, let me propose BOTH A and B in one code. The code will:

Scaling test (5 V_4 values) from flat=8 start

Re-run multi-start at V_base to try to converge flat=10/12

But scaling takes 5 × 3s = 15s. Multi-start takes 5 × 3s = 15s. Total ~30s. Fine.

Let me write the code.

Actually, on reflection, I think I should focus on the scaling test, and maybe flat=10/12 convergence separately. But in one code is fine for efficiency.

OK let me write it up.

One more consideration: the "diagonal structure" x1=x2 in the 20D minimum. This might be worth investigating more. Is it just because of the A↔B combinatorial symmetry, or is there deeper physics?

If A↔B is combinatorial symmetry of the complex, then any critical point of S_Λ should either preserve it or have a partner (broken symmetry). Since our minimum preserves it, that's expected.

Hmm, actually, thinking about this more, there's a general phenomenon: in optimization, symmetric problems often have symmetric solutions. So the fact that our minimum respects the full symmetry group is not surprising.

But the "a_j = b_j" structure specifically - that's a bit unusual. In general, a_j and b_j would differ. Here they're equal. This means all P_j lie on the diagonal plane x1=x2.

This plane is invariant under A↔B swap. And it contains O. Also the midpoint of AB is (0.5, 0.5, 0, 0), which is on the diagonal.

So the "diagonal plane" is a natural invariant submanifold of the A↔B symmetry. Our solution lies entirely in it. That's a "symmetric" solution.

Are there "asymmetric" solutions (breaking A↔B)? Our multi-start didn't find them, but that doesn't mean they don't exist. Might require targeted search.

OK let me just finish this response.

Final structure:

Analysis of 055

20D minimum verified

Z2 × Z2 symmetry (including emergent A↔B)

Diagonal structure x1=x2

Flat=8 structure preserved

Λ_eff = 6.19

Comparison with 15D

What this means

Next step: V_4 scaling test + flat=10/12 convergence

Code

Length: aim for concise but complete.
