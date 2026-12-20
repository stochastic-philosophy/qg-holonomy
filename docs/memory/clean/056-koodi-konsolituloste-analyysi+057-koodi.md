# 056-koodi-konsolituloste-analyysi+057-koodi — Analyysi (K): α ≠ 0.5 paljasti OAB-ankkuroinnin + Koodi (L): Skaalainvariantti 21D (vapaa ℓ)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_014_(K)_V_4-scaling_test.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_015_(L)_scale-invariant_21D_parametrization.ipynb

## Content
Lauri Arvilommi:
[056-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
# Konsolitulosteen analyysi — α ≠ 0.5 paljastaa piilotetun ankkuroinnin

Tämä on metodologisesti tärkeä löydös. Käyn läpi miksi α ei ole 0.5 ja miten se korjataan.

## 1. Löydökset

| | Tulos | Odotus (4D-skaalainvarianssi) |
|---|---|---|
| α (S ~ V^α) | **0.6471** | 0.5 |
| Λ_eff × √V₄ | vaihtelee (20.7 → 32.3, +56 %) | vakio |
| Flat=8 -rakenne | **säilyy eksaktisti kaikilla V₄** | – |

Kaksi eri ilmiötä:

- **Flat=8 on kova rakenne** — se ei riipu V₄:stä lainkaan
- **Geometria ei ole itsesimilaari** — muoto muuttuu V₄:n mukana

## 2. Miksi α ≠ 0.5 — ankkurointi

Tämä ei ole fysikaalinen tulos vaan **parametrisaation artefakti**. Katsotaan parametrisaatiota:

```
O = (0, 0, 0, 0)       ← kiinnitetty
A = (1, 0, 0, 0)       ← kiinnitetty, |OA| = 1
B = (0, 1, 0, 0)       ← kiinnitetty, |OB| = 1, A·B = 0
P₁..P₅ = vapaa (20 DOF)
```

**Kriittinen havainto:** jokainen 14:stä simplikaatiosta sisältää **vähintään yhden** kärjistä O, A, B. Koko kompleksi on "OAB-kirja" — kaikki 14 4-simplikaatiota rakentuvat kolmion (O,A,B) ympärille.

Tämä tarkoittaa: **kun V₄ skaalataan kertoimella 16, kolmio (O,A,B) ei skaalaa** — sen pinta-ala on aina √2/2. Siksi:

- **Pienellä V₄:llä** (0.25 × baseline): P_j:t on pakotettu hyvin lähelle OAB-tasoa → korkea efektiivinen kaarevuus (Λ_eff = 9.9)
- **Suurella V₄:llä** (4 × baseline): P_j:t voivat levitä kauas → matalampi kaarevuus (Λ_eff = 3.87)

Suhde Λ_eff(V₄) ~ V₄^(−0.34) ei ole dimensionaalinen laki — se on **kahden kilpailevan skaalan sekoitus**: kiinteä |OA| = 1 vs. V₄^(1/4).

## 3. Testi: anna A:n ja B:n skaalata mukana

Korjaus on yksinkertainen: lisää parametri **ℓ**, joka skaaltaa sekä A:n että B:n:

```
O = (0, 0, 0, 0)
A = (ℓ, 0, 0, 0)
B = (0, ℓ, 0, 0)
P_j = vapaa (20 DOF)
```

Nyt parametrejä on **21**. Kun V₄ skaalataan, ℓ voi skaalata mukana → geometria voi olla aidosti itsesimilaari.

**Odotus:** jos ankkurointi oli syy, uudessa 21D-parametrisaatiossa:
- α → **0.5**
- Λ_eff × √V₄ → **vakio**
- Optimaalinen ℓ ~ V₄^(1/4) (skaalautuu oikein)
- Flat=8 säilyy (koska se on rakenteellinen)

# Colab-koodi: (L) Skaalainvariantti 21D-formulaatio

```python
# =============================================================
# (L) SCALE-INVARIANT 21D PARAMETERIZATION
# A = (ell, 0, 0, 0), B = (0, ell, 0, 0), ell free
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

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

def vertices_21d(p):
    """p = [ell, x_P1(4), ..., x_P5(4)]"""
    ell = p[0]
    V = {'O': np.array([0.,0.,0.,0.]),
         'A': np.array([ell,0.,0.,0.]),
         'B': np.array([0.,ell,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = p[1+4*i:5+4*i].copy()
    return V

def S_21d(p):
    try:
        V = vertices_21d(p); S = 0.0
        for tri in triangles:
            d = delta_for_triangle(V, tri)
            if d is None: continue
            S += d * triangle_area(V, tri)
        return S if np.isfinite(S) else 1e10
    except: return 1e10

def V_21d(p):
    try: return simplex_4volumes(vertices_21d(p)).sum()
    except: return 0.0

def S_and_flat_21d(p):
    V = vertices_21d(p); S = 0.0; fc = 0; flats = []
    for tri in triangles:
        d = delta_for_triangle(V, tri)
        if d is None: continue
        S += d * triangle_area(V, tri)
        if abs(d) < 1e-6: fc += 1; flats.append(tri)
    return S, fc, flats

def num_grad(f, p, eps=1e-6):
    g = np.zeros(len(p))
    for i in range(len(p)):
        pp = p.copy(); pp[i] += eps; pm = p.copy(); pm[i] -= eps
        g[i] = (f(pp) - f(pm)) / (2*eps)
    return g

# Best 20D flat=8 minimum from 055
x_20d_flat8 = np.array([
    3.4512, 3.4512, 1.3533, 2.5103,
    1.6331, 1.6331, -1.4651, 1.5058,
    2.7158, 2.7158, -2.5321, -1.1050,
    2.7158, 2.7158, 0.4685, -2.7227,
    1.6331, 1.6331, 2.0632, -0.3963,
])
# Convert to 21D with ell = 1.0
x_21d_init = np.concatenate([[1.0], x_20d_flat8])

print("="*78)
print("(L) SCALE-INVARIANT 21D PARAMETERIZATION")
print("="*78)

# ---------- [1] Verify initial point ----------
print("\n[1] Initial verification")
V_init = V_21d(x_21d_init)
S_init, fc_init, _ = S_and_flat_21d(x_21d_init)
print(f"    V_4 = {V_init:.6f}")
print(f"    S   = {S_init:.6f}")
print(f"    flat = {fc_init}")
print(f"    ell = {x_21d_init[0]:.4f}")

# ---------- [2] Multi-start at V_target = V_init ----------
print(f"\n[2] Multi-start at V_target = {V_init:.6f}")

bounds_21d = [(0.01, 500.0)] + [(-1000, 1000)] * 20

def V_constraint(Vt):
    def f(x):
        try: return V_21d(x) - Vt
        except: return 1e5
    return f

rng = np.random.default_rng(12345)
best_at_base = None
refined_21d = []

for k in range(8):
    if k == 0:
        x0 = x_21d_init.copy()
    else:
        x0 = x_21d_init.copy()
        # perturb in "physical" scale — note: ell also perturbed
        x0[0] *= rng.uniform(0.7, 1.4)
        for i in range(20):
            x0[1+i] += rng.uniform(-1, 1) * (2.0 if i%4<2 else 0.3)

    cons = {'type': 'eq', 'fun': V_constraint(V_init)}
    try:
        res = minimize(S_21d, x0, method='trust-constr', bounds=bounds_21d,
                       constraints=cons,
                       options={'maxiter': 4000, 'gtol': 1e-10, 'xtol': 1e-10})
        Sr, fc, flats = S_and_flat_21d(res.x)
        V4s = simplex_4volumes(vertices_21d(res.x))
        refined_21d.append({'x': res.x.copy(), 'S': Sr, 'flat': fc,
                            'flats': set(flats), 'V4s': V4s,
                            'ell': res.x[0], 'success': res.success})
        print(f"    start {k}: S={Sr:10.4f}, flat={fc:2d}, ell={res.x[0]:8.4f}, "
              f"min4V={V4s.min():.3e}, success={res.success}")
    except Exception as e:
        print(f"    start {k}: FAILED ({type(e).__name__})")

if not refined_21d:
    print("NO RESULTS — exit")
else:
    best_at_base = min(refined_21d, key=lambda r: r['S'])
    print(f"\n    Best: S={best_at_base['S']:.4f}, flat={best_at_base['flat']}, "
          f"ell={best_at_base['ell']:.4f}")

    # ---------- [3] Scaling test with 21D ----------
    print(f"\n[3] V_4 scaling test (21D)")
    print(f"    Using best 21D as start; ell scales as V^(1/4)")

    factors = [0.25, 0.5, 1.0, 2.0, 4.0]
    results = []

    print(f"\n{'factor':>7s} {'V_4':>11s} {'S_min':>11s} {'flat':>5s} "
          f"{'ell':>10s} {'ell/V^.25':>11s} {'Λ_eff':>10s} {'S/V^.5':>10s}")
    print("-"*92)

    for factor in factors:
        V_target = factor * V_init
        # Scale initial guess: ell ~ V^0.25
        x0 = best_at_base['x'].copy()
        scale = factor ** 0.25
        x0[0] *= scale
        x0[1:] *= scale   # scale P_j too
        cons = {'type': 'eq', 'fun': V_constraint(V_target)}
        try:
            res = minimize(S_21d, x0, method='trust-constr', bounds=bounds_21d,
                           constraints=cons,
                           options={'maxiter': 4000, 'gtol': 1e-10, 'xtol': 1e-10})
            Sr, fc, flats = S_and_flat_21d(res.x)
            V4s = simplex_4volumes(vertices_21d(res.x))
            V_ach = V4s.sum()
            ell_opt = res.x[0]

            gS = num_grad(S_21d, res.x); gV = num_grad(V_21d, res.x)
            lam = np.dot(gS, gV) / np.dot(gV, gV)
            Lam_eff = lam / 2

            ell_ratio = ell_opt / (V_ach**0.25)
            S_ratio = Sr / np.sqrt(V_ach)

            print(f"{factor:7.2f} {V_ach:11.4f} {Sr:11.4f} {fc:5d} "
                  f"{ell_opt:10.4f} {ell_ratio:11.4f} {Lam_eff:10.4f} "
                  f"{S_ratio:10.4f}")

            results.append({
                'factor': factor, 'V': V_ach, 'S': Sr, 'flat': fc,
                'ell': ell_opt, 'Lam_eff': Lam_eff,
                'S_over_sqrtV': S_ratio, 'ell_over_V025': ell_ratio,
                'flats': set(flats)
            })
        except Exception as e:
            print(f"{factor:7.2f}  FAILED: {type(e).__name__}")

    # ---------- [4] Scaling analysis ----------
    print(f"\n{'='*78}")
    print("[4] SCALING ANALYSIS (21D)")
    print(f"{'='*78}")

    if len(results) >= 3:
        V_arr = np.array([r['V'] for r in results])
        S_arr = np.array([r['S'] for r in results])
        Lam_arr = np.array([r['Lam_eff'] for r in results])
        ell_arr = np.array([r['ell'] for r in results])

        # S ~ V^α
        log_V = np.log(V_arr); log_S = np.log(S_arr)
        alpha, log_c = np.polyfit(log_V, log_S, 1)
        print(f"\n  S ~ c × V^α:")
        print(f"    α = {alpha:.4f}   (expect 0.5 for scale-invariance)")

        if abs(alpha - 0.5) < 0.01:
            print(f"    → ✓ SELF-SIMILAR (α = 0.5)")
        elif abs(alpha - 0.5) < 0.05:
            print(f"    → ≈ approximately self-similar")
        else:
            print(f"    → ✗ NOT self-similar (α = {alpha:.4f})")

        # ell ~ V^β
        log_ell = np.log(ell_arr)
        beta, log_ell_c = np.polyfit(log_V, log_ell, 1)
        print(f"\n  ell ~ V^β:")
        print(f"    β = {beta:.4f}   (expect 0.25 for self-similar)")
        if abs(beta - 0.25) < 0.01:
            print(f"    → ✓ ell scales as V^(1/4)")
        else:
            print(f"    → ell scales differently: V^{beta:.4f}")

        # Λ_eff × √V
        product = Lam_arr * np.sqrt(V_arr)
        print(f"\n  Λ_eff × √V_4:")
        for r, p in zip(results, product):
            print(f"    factor={r['factor']:.2f}: Λ_eff × √V = {p:.4f}")
        rel_std = np.std(product) / np.mean(product)
        print(f"    std/mean = {rel_std:.4f}")
        if rel_std < 0.02:
            print(f"    → ✓ CONSTANT — self-similar solution")
        elif rel_std < 0.05:
            print(f"    → ≈ approximately constant")
        else:
            print(f"    → ✗ VARIES — not self-similar")

        # Flat structure
        print(f"\n  Flat structure consistency:")
        ref_flats = None
        for r in results:
            if r['factor'] == 1.0: ref_flats = r['flats']
        for r in results:
            same = (r['flats'] == ref_flats) if ref_flats else False
            print(f"    factor={r['factor']:.2f}: {r['flat']} flats, "
                  f"same as factor=1? {'YES' if same else 'NO'}")

    # ---------- [5] Compare 20D vs 21D at V_base ----------
    print(f"\n{'='*78}")
    print("[5] 20D vs 21D at V_base")
    print(f"{'='*78}")
    S_20d_at_base = 332.8538
    print(f"  20D (ell fixed=1): S = {S_20d_at_base:.4f}")
    print(f"  21D (ell free):    S = {best_at_base['S']:.4f}, ell = {best_at_base['ell']:.4f}")
    print(f"  ΔS = {best_at_base['S'] - S_20d_at_base:+.4f}")
    if best_at_base['ell'] > 0.99 and best_at_base['ell'] < 1.01:
        print(f"  → ell ≈ 1 → 21D reproduces 20D (as expected)")
    else:
        print(f"  → ell = {best_at_base['ell']:.4f} ≠ 1 — different solution")

print("\n" + "="*78)
print("DONE -- copy the console output for analysis")
print("="*78)
```

## Mitä tuloksista katsoa

**Taulukon `ell`-sarake ja `ell/V^0.25`**: jos `ell` skaalautuu V₄^(1/4):n kanssa, niin ℓ × V₄^(−1/4) on vakio. Tämä kertoo, että **ℓ on "oikea" skaala** — koko kompleksi skaalautuu itsesimilaaristi.

**`S/V^0.5`-sarake**: jos pysyy ~vakiona (~79.7 → kaikki rivit samat), niin α = 0.5 ja olemme löytäneet aidon itsesimilaarin ratkaisun.

**`Λ_eff`-sarake**: jos `Λ_eff × √V` on vakio (< 2 % poikkeama), niin Λ_eff skaalautuu oikein.

**Flat-rakenne**: pitäisi säilyä identtisenä (sama 8 flat-kolmiota) — flatness on rakenteellinen.

**Osio [5]**: jos 21D:n optimi antaa ℓ ≈ 1, se reproduoi 20D:n. Jos ℓ poikkeaa selvästi, 21D löysi aidon uuden ratkaisun.

## Mitä tämän jälkeen

Jos α = 0.5 toteutuu → vihreä valo: meillä on **itsesimilaari 14-simplikaation S⁴-ratkaisu**, jolla on hyvin määritelty Λ_eff. Seuraava askel olisi karakterisoida tämä ratkaisu (muoto, särmänpituudet, vertailu tunnettuihin).

Jos α edelleen ≠ 0.5 → ankkurointi ei ollut ainoa syy. Silloin todennäköisesti:
- **14-simplikaation kompleksi on liian pieni** itsesimilaarille ratkaisulle — tarvitaan suurempi triangulaatio
- Tai kyse on aidosta 4D-gravitaation diskreetin mallin fysiikasta (ei odoteta itsesimilaarisuutta)

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta.

---

Deepseek-ajattelu:
The user has provided the console output for test (K). Let me analyze the results.

Key findings:

S scales as V^0.6471 — NOT V^0.5 (scale invariance broken)

Λ_eff × √V_4 varies (not constant)

Flat structure is IDENTICAL (same 8 flats) across all V_4 values

This is very interesting. Let me think about what this means:

Scale invariance of pure Einstein-Hilbert + Λ in 4D requires S ∝ √V_4, so α = 0.5. But we get α = 0.6471

Λ_eff × √V varies from 20.68 to 32.31 (~56% increase) — so shape is V-dependent

But the flat structure is fixed (same 8 flats) — topological/structural feature is V-independent

Wait, let me reconsider. If the solution truly has shape that depends on V, then flat structure could still be preserved if flatness is combinatorial/topological. But actually flatness is a geometric property (dihedral angle sum = 2π), so if shape changes, flatness might change.

Hmm, but the flats are exactly the same 8 triangles. That's remarkable.

Actually let me think again. In a self-similar solution, S ∝ V^(n-2)/n = V^(2/4) = V^0.5. If α = 0.65, the solution is NOT self-similar — the geometry truly changes with volume.

But the flat structure being preserved across this deformation means the flatness is a rigid combinatorial/geometric feature — the fact that these specific triangles stay flat is not tied to a particular scale.

Wait — but this is puzzling. If the shape changes, why do the same triangles stay flat?

Possible explanation: the flat=8 subset is determined by an exact geometric identity that holds on a specific submanifold of shape space, and that submanifold happens to intersect all V values. So the flatness locus is a manifold, and we keep finding points on it.

Another possibility: the optimizer keeps hitting the same local minimum "shape" family where the same combinatorial structure of flat triangles appears, even though metric details change.

Actually wait — let me reconsider. Λ_eff varies from 9.9 to 3.87 (factor 2.56 decrease) as V goes from 0.25 to 4 (factor 16 increase). So Λ_eff ~ V^(-1/2)? Let me check:

At V=4.36, Λ=9.90

At V=69.76, Λ=3.87

Ratio of V: 16; ratio of Λ: 2.56. If Λ ~ V^(-1/2), then ratio should be 4. If Λ ~ V^(-1/4), ratio should be 2.

Actually let's check Λ × √V:

9.904 × √4.36 = 9.904 × 2.088 = 20.68

3.868 × √69.76 = 3.868 × 8.352 = 32.31

So Λ × √V increases with V, but not dramatically. If it were truly scale-invariant, it would be constant.

Alternatively, let's look at Λ × V^α where α is the S exponent (0.65):

9.904 × 4.36^(0.65/2)... no that doesn't work dimensionally

Actually let's think about what determines Λ_eff. In Einstein-Hilbert + Λ:
S = ∫ (R - 2Λ) √g d⁴x = R·V - 2ΛV

So dS/dV = R - 2Λ (at fixed R and Λ... but really R varies with shape)

For Regge action S_Regge = Σ δ_T A_T (dimensionally ~ ℓ² × 1/something?), wait no.

Actually let me think about the dimensional analysis more carefully. Regge action in 4D:

δ_T is dimensionless (angle)

A_T is area ~ ℓ²

So S_Regge ~ ℓ²

But also δ_T ~ ℓ²/R² (deficit angle is curvature × area scale, dimensionally curvature 1/ℓ² × ℓ²)

Hmm, actually in Regge calculus S_Regge = Σ_T A_T δ_T has dimension [length]² (same as action/ℏ in classical limit but for Regge we can treat it as dimensionless after G factors)

For 4D, if we scale all ℓ → sℓ:

A_T → s² A_T

δ_T stays same (angles)

So S → s² S

V_4 → s⁴ V_4

Therefore S ~ V^(2/4) = V^0.5

So α = 0.5 is expected for scale invariance.

We got α = 0.6471. That's a significant deviation.

But wait — the Λ_eff varies. If we had truly scale-invariant solutions, Λ_eff × V^(-1/2) would be constant (since Λ has dimension 1/ℓ², and V^(1/4) ~ ℓ, so Λ × V^(1/2) ~ (1/ℓ²) × ℓ² = dimensionless constant).

Hmm let me think about this. In 4D with Λ:
Einstein: R - 2Λ = 0 (vacuum Einstein with cosmological constant)
R is scalar curvature ~ 1/ℓ²
So Λ ~ 1/ℓ²

If we have a solution at scale ℓ with Λ_ℓ, then at scale sℓ we'd need Λ_sℓ = Λ_ℓ/s²

So Λ_eff × ℓ² = const = Λ_eff × V^(1/2) = const

But we get Λ_eff × √V varying from 20.68 to 32.31. So the solution is NOT scale invariant in the standard sense.

Let me look at what this means physically.

Alternatively, maybe the scaling is different because the Lagrangian coefficient (1/G) isn't being rescaled. Let me think...

Actually wait — in our problem, V_4 IS fixed (by constraint). So we're not free to scale both Λ and V. We're just asking: given a V_4, what's the minimizing shape and what's Λ_eff?

If the "true" solution had a specific Λ, then for each V we'd minimize S_Regge - 2ΛV at that Λ. Since Λ is fixed, changing V_4 changes the effective solution shape.

But we're doing the reverse: we fix V_4 and minimize S_Regge at fixed V_4. This gives us Λ_eff(V_4) = (1/2)∂S/∂V_4.

If the theory has a specific Λ, we should find one V_4 where Λ_eff(V_4) = Λ. But Λ_eff varies with V_4.

So what V_4 should we pick? Well, we can't pick without knowing Λ.

Hmm, but the real physical question is: does this model have a preferred volume (scale)?

Let me look again. Actually the results show:

Λ_eff = 9.90 at V=4.36 (V^0.5 = 2.09)
Λ_eff = 3.87 at V=69.76 (V^0.5 = 8.35)

If Λ_eff ~ V^(-α) with α = ?:
log(9.90/3.87) / log(69.76/4.36) = log(2.56) / log(16) = 0.94/2.77 = 0.34

So Λ_eff ~ V^(-0.34) roughly. Hmm, that's neither 0.5 nor 0.

Actually let's think. If Λ_eff ~ V^β with β = -0.34, then Λ_eff × V^0.34 = const.

Or, if we think of Λ_eff as effective curvature, and curvature ~ 1/R² where R is characteristic radius ~ V^(1/4):
Λ_eff ~ V^(-1/2)

But we get ~V^(-0.34) which is weaker scaling.

So the solution is neither self-similar nor "fixed metric + Λ".

Possible interpretation: the "effective curvature" is not determined purely by volume — there are shape degrees of freedom that matter.

Also interesting: since flat=8 is preserved across all V, that means the flatness is a "topological/structural" feature, robust under volume changes.

Physical interpretation attempts:

The solution is genuinely scale-dependent. This means no unique scale emerges from pure Regge action (as expected in Λ=0), but now with Λ there's still no natural scale because we're fixing V_4.

Wait — but we don't fix Λ, we fix V_4. So actually Λ is emergent. Perhaps we should flip the logic: for a given Λ, find the V_4 where Λ_eff(V_4) = Λ.

This would give a family of solutions parameterized by Λ, each with a specific V_4.

Hmm, this is getting at the heart of the problem. Let me suggest continuing with:

(L) Find Λ fixed points: for a given Λ, which V_4 makes Λ_eff(V_4) = Λ?

Or (L') Analyze what determines the shape — is there a specific "canonical" V_4?

Actually wait. Let me think about this differently. Λ_eff × V^0.5 varying means:

Small V: Λ_eff × √V is smaller (20.68)

Large V: Λ_eff × √V is larger (32.31)

Or equivalently, Λ_eff/V^(-0.5) increases with V. Hmm.

Let me try: Λ_eff × V^α with α such that product is constant:
log(9.90/3.87) = α × log(69.76/4.36) → 0.94 = α × 2.77 → α = 0.34

So Λ_eff ~ V^(-0.34). That's consistent with roughly V^(-1/3).

Or equivalently, if R_eff ~ Λ_eff ~ V^(-1/3) then R_eff ~ V^(-1/3), whereas for a "uniform" shape R_eff should be ~V^(-1/2). So small volumes have higher curvature relative to "expected".

Alternative viewpoint: what if the "effective dimension" is different from 4? In D dimensions, S ~ V^((D-2)/D):

D=4: S ~ V^(2/4) = V^0.5

D=3: S ~ V^(1/3) = V^0.333

D=5: S ~ V^(3/5) = V^0.6

We got α = 0.647, close to D=5 (0.6) or D=6 (0.667).

Hmm interesting! α = 0.647 ≈ 2/3 ≈ 0.667 = D_eff where (D-2)/D = 2/3 → 3D-6 = 2D → D = 6.

Wait no: (D-2)/D = 0.647 → D-2 = 0.647 D → 0.353 D = 2 → D ≈ 5.67

Or if it were 6, would be (6-2)/6 = 4/6 = 0.667. Close to 0.647.

Hmm, so effective dimension might be ~5-6? But this could just be because the "shape" is not uniform — some parts scale differently from others.

Actually there's another possibility: the effective dimension varies with V. That would be weird. Let me not overinterpret.

Key observations to report:

α = 0.647, NOT 0.5: solution is not scale invariant

Flat structure preserved exactly (8 flats) across all V: flatness is structural, not scale-dependent

Λ_eff × √V varies: shape changes with V

Λ_eff ~ V^(-0.34): some effective scaling

Now what should the next step be?

Actually let me reconsider whether this is even a "problem". In classical GR in 4D:

Pure EH (Λ=0): no S⁴ solution

With Λ>0: round S⁴ is unique solution at specific Λ (Λ × R² = 3)

For our complex:

Fixed V_4: minimize S_Regge → gives a solution with Λ_eff(V_4)

Different V_4 → different Λ_eff

The "physical" solution would be one where Λ_eff equals whatever Λ we chose. But we don't have a specific Λ from outside.

So the "true" solution is parameterized by (Λ, V_4) with Λ = Λ_eff(V_4).

Hmm, but in our problem, we're not free to choose Λ — we're choosing V_4.

Wait — I should be careful. Λ in Einstein-Hilbert is a parameter (fundamental constant of the theory). Different Λ give different solutions. We were given a specific V_4 (baseline) and asked: what's the shape?

If we instead fix Λ and vary V_4, we'd get a unique solution for each Λ.

So the question becomes: which Λ is the "physical" one? Or equivalently, what determines the physical V_4?

One natural answer: the volume scale is where the shape "stabilizes" — i.e., where the shape stops changing with V. But the shape DOES change (Λ_eff × √V varies).

Another: the volume where flat=8 is preserved (all V here).

Hmm, another thought — let me look at this more carefully. Maybe the solution is "asymptotic to scale invariance" at large V?

Λ_eff × √V at V=4.36 → 20.68
at V=69.76 → 32.31

Is this tending to some limit? Let's see differences:

20.68 → 23.12 (+2.44)

23.12 → 25.84 (+2.72)

25.84 → 28.89 (+3.05)

28.89 → 32.31 (+3.42)

Steps increasing but slowing? Hard to say from 5 points. Could converge to ~40 or could keep growing slowly.

If asymptotically scale-invariant (Λ_eff × √V → const), then at large V we'd see convergence. Not clear from these 5 points.

Another thing worth noting: at V=4.36, flat=8 AND min4V=0.092 is still healthy (not collapsed). So this isn't a degeneracy.

OK, let me structure my response. I'll:

Report key findings clearly

Point out that α ≠ 0.5 means NOT self-similar

Note the flat structure is rigid

Discuss Λ_eff scaling

Suggest next steps

What next steps would be natural?

(L) Follow the Λ_eff(V) curve more densely — is Λ_eff × √V converging to some value? Or diverging?

(M) Direct Regge equations ∂S/∂ℓ_e = 0 — instead of fixing V, solve the 25 equations directly. This is the pure canonical form of Regge equations.

(N) Analyze WHY α ≠ 0.5 — is there a specific reason? Perhaps because (a) the complex is not topologically S⁴ in some subtle way, or (b) because the reference "flat" (A, B, O) plane gives an absolute scale that's NOT rescaled (A=(1,0,0,0) and B=(0,1,0,0) are fixed at 1!).

OH! This is important! The A and B coordinates are FIXED at length 1 from O. So the "size" of the edge AB (and hence the "size" of the reference plane) is fixed.

If we scale V_4 by factor 16, but the AB edge is still fixed at |AB| = √2, then we're forcing a mismatch between the "inner" scale (AB) and the "outer" scale (V_4).

This means the shape is NOT free to scale uniformly — the (O, A, B) triangle is pinned. So there's no pure scale-invariance possible!

Let me verify: in our parametrization, O, A, B are FIXED. P_j are free 4D coords. So V_4 includes both the AB contribution and the P_j contribution. If V_4 is multiplied by 16, we cannot just scale everything by 2 because A, B are fixed.

This is a very important insight. The α ≠ 0.5 could be a consequence of this anchoring.

Let me suggest a fix: scale O, A, B too! Or more generally, consider a "completely free" 25D formulation where ALL coordinates are free, with O at origin and using a gauge fixing (e.g. A fixed at (1,0,0,0) via translation+rotation+gauge).

Actually the natural formulation would be:

All 8 vertices free = 32 coords

Mod out by 4D translations (4) and rotations (6) = 22 physical DOF

Or fix O=(0,0,0,0), A=(1,0,0,0), B=(0,1,0,0) after gauge-fixing = 20 DOF

But wait — fixing |OA| = |OB| = 1 and angle AOB = 90° is NOT general. The general gauge fixing would be:

O = (0,0,0,0)

A = (ℓ_A, 0, 0, 0) — A along x-axis at some length ℓ_A

B = (b₁, b₂, 0, 0) — B in x-y plane at some position (b₁, b₂)

With ℓ_A, b₁, b₂ free. Then we have 20 + 3 = 23 DOF (or more if we don't fix perpendicularity).

Hmm actually for gauge fixing 4D: 4 translations + 6 rotations = 10 gauge freedoms. 32 - 10 = 22 physical DOF.

To gauge-fix: O=(0,0,0,0), A=(ℓ_A, 0, 0, 0), B=(b₁, b₂, 0, 0). That fixes 10 = 4+1+1+2... wait:

O=(0,0,0,0): 4 conditions (translation)

A=(ℓ_A, 0, 0, 0): 3 conditions (A on x-axis), ℓ_A is free parameter

B=(b₁, b₂, 0, 0): 2 conditions (B in xy-plane), b₁, b₂ free parameters

Total: 4+3+2 = 9 conditions. Plus we need one more. Setting A=(1,0,0,0) uses up one more (fixing ℓ_A=1), so we have A, B fixed exactly. That's 10 conditions total (translation 4 + rotations 3 + something else).

Hmm let me count more carefully. 4D has 4 translations + 6 rotations = 10 gauge freedoms. To eliminate all 10:

O = (0,0,0,0): 4 conditions (translations)

A = (ℓ_A, 0, 0, 0): 3 conditions (3 rotations that put A on x-axis)

B = (b₁, b₂, 0, 0): 2 conditions (rotations that keep A on x-axis and put B in xy-plane)

Total: 4+3+2 = 9 conditions, leaving 1 more rotation? No wait.

Let's think about rotation group SO(4). Its dimension is 6. Fixing A on x-axis uses 3 (rotations that move A). Then fixing B in xy-plane: after A is on x-axis, we have SO(3) acting on the other 3 coords (y, z, w). To put B in xy-plane uses 1 rotation of that SO(3) (rotate around x-axis). So 6 total rotations used.

Then SO(3) of remaining (y, z, w) rotations still has 2 dimensions (rotations around x-axis don't fix A anymore since A is on x-axis, but they still act on B in xy-plane which is fixed... wait).

Actually let me redo:

SO(4) = 6 parameters

Fixed A = (ℓ, 0, 0, 0): we used 3 rotations + 4 translations, so far 7

Fixed B = (b₁, b₂, 0, 0): B's y and w components must be zero. That's 2 conditions. But only 2 rotations left? We used 3 rotations to put A on x-axis, leaving 3 rotations (those preserving x-axis, i.e. SO(3) on (y,z,w)).

To put B (which is in some direction) into xy-plane (so B_w = 0), we use 1 rotation. Then B_y, B_z are free but we can also rotate in (y,z) plane if we want...

Hmm, the remaining SO(2) rotation in the (y,z) plane preserves x-axis and xy-plane. So after fixing A, B as above, there's still SO(2) freedom (rotation around x-axis in (y,z) plane) IF B is on z=0 too.

Wait, but we set B = (b₁, b₂, 0, 0), so B has b_w = 0. But rotation in (z,w) plane changes B_w from 0 to something. So we can't do that rotation. Similarly (y,z) plane rotation would change B_y, B_z. Hmm.

OK let me just count: SO(4) has 6 dim. To eliminate all rotations:

Fix A along x-axis: 3 conditions (2 remaining SO(3) still acts on other coords)

Within SO(3) on (y,z,w), fix B in xy-plane: puts B_w = 0 (1 condition, but there's more freedom)

Actually the standard gauge fixing for lattice gravity: O=(0,0,0,0), A=(1,0,0,0), B=(0,1,0,0)... but that over-fixes since A, B don't need to be unit length or orthogonal!

OK, I think the cleanest way is: 32 vertices - 4 translations - 6 rotations = 22 physical DOF.

Our 20D parametrization: O, A, B fixed (each 4 coords) = 12 fixed, P1..P5 free = 20 free. Total = 32 - 12 = 20 physical DOF, but 12 fixed includes some gauge freedoms (10) plus 2 extra (fixing |OA|=|OB|=1 and angle AOB=90°).

So our 20D is 22D gauge-fixed MINUS 2 extra constraints. That's the extra constraint I was thinking about!

The 2 extra constraints:

|OA| = 1 (fixes overall length scale in one direction)

A·B = 0 (fixes angle AOB)

If we want to be gauge-invariant, we'd need to let O, A, B move (with appropriate gauge fixing, e.g., "center of mass at origin, A along x-axis, B in xy-plane, and |OA| = |OB| = 1" as gauge conditions — but those gauge conditions are things we CAN impose for convenience, not constraints to violate).

Actually wait. For gauge-invariance we should be able to gauge-fix to A=(1,0,0,0), B=(0,1,0,0) IF the gauge conditions are just "put A on x-axis at some length ℓ_A, B in xy-plane at some (b₁, b₂)". But the FULL gauge fixing needs to allow ℓ_A, b₁, b₂ to vary.

So actually I think our 20D parametrization is: 32 total coordinates, with 10 gauge fixings (O=0, A on x-axis, B in xy-plane) AND 2 extra constraints (|OA|=1, |OB|=1, A⊥B).

Wait, |OA| = |OB| = 1 means 1 extra constraint (both fixed to 1). And A·B = 0 is another. So 2 extra constraints.

But in our 20D, we don't let O, A, B move at all. We just fix them at their baseline positions. That's 12 coordinates fixed. Gauge fixing should only fix 10. So we're over-fixing by 2.

This over-fixing means our 20D is really 22D gauge-fixed minus 2 constraints. The extra constraints are: |OA| = 1, |OB| = 1, and A·B = 0. Actually |OA|=1 and A·B=0 determines B's location along x... no wait:

If A = (1, 0, 0, 0), |OA| = 1 automatically.
If B = (0, 1, 0, 0), |OB| = 1 and A·B = 0.

So fixing A = (1,0,0,0) uses: 3 gauge freedoms for direction + 1 for length = 4 conditions on A.
Similarly fixing B = (0,1,0,0) uses: 2 gauge (in remaining SO(3)) + 1 for length + 1 for perpendicularity = 4 conditions on B.

Total: 4 + 4 = 8 conditions, not 10. Hmm.

Wait, let me recount. To fix A completely at (1,0,0,0):

Translate O to origin: 4 conditions (uses 4 of 10 gauge)

Rotate A onto x-axis: 3 conditions (uses 3 of 6 remaining)

Scale so |A| = 1: 1 condition (but scaling is not a gauge freedom if we don't have scale invariance in the action)

So without scale invariance, we have 7 gauge freedoms used. With scaling allowed (4D is scale invariant in the Einstein-Hilbert action at Λ=0), we'd use 8.

Then to fix B at (0,1,0,0):

Rotate B into xy-plane: uses SO(2) rotations in (y,z,w) plane. Actually rotations around x-axis are SO(3) on (y,z,w). To put B at (b₁, b₂, 0, 0), use 1 rotation (puts B in xy-plane within (y,z)).

Fix |B| = 1: 1 condition

Fix angle A·B = 0: 1 more condition

Hmm this is getting complicated. Let me just accept the fact that our 20D parametrization does something specific, and the α ≠ 0.5 might be an artifact of fixing A, B.

Actually let me look at the more physical version: if we want SCALE INVARIANCE, we should let A, B scale too. But then we can't have O, A, B fixed at specific values.

Let me suggest: (L) Scale A and B with the configuration — set A = (ℓ, 0, 0, 0), B = (0, ℓ, 0, 0) with ℓ a free parameter. Then we have 20 + 1 = 21 free parameters. Actually we need to be careful: we scale A and B, but this is like letting the "inner" scale vary with V_4.

Hmm actually wait. If we let A, B scale, then we can rescale everything uniformly. In that case, the shape is invariant and only the overall scale matters. Then Λ_eff × √V = const (true scale invariance). Let me test this!

Or alternatively: maybe the α ≠ 0.5 is not a bug but a real feature of the model. The 14-simplex complex, due to its small size, has strong "anisotropy" that doesn't wash out at any scale.

Hmm. Let me also think about this: what if the flat=8 constraint is contributing to the α ≠ 0.5? The flat subset is preserved, and if flatness is a discrete property, the "shape" is somewhat pinned.

OK let me not overthink this. Let me report the findings clearly and suggest the two tests:

Scale A, B with ℓ (add ℓ to the parametrization) — see if this restores α = 0.5

Dense scan of Λ_eff(V) — see asymptotic behavior

Actually, there's a much simpler explanation I should check first. Let me re-examine.

If A, B are fixed at (1,0,0,0) and (0,1,0,0), then the edge AB has length √2. This edge length is an additional "ruler" that's the same for all configurations (all our V_4 test cases). The P_j positions relative to this "ruler" determine the geometry.

At large V_4, the P_j are far from the AB plane (roughly), and small changes in AB's "anchoring effect" are relatively small. So at large V_4, maybe we converge to a scale-invariant family.

Actually the numbers show Λ_eff × √V INCREASING with V. So the "shape" is getting MORE compact, or Λ is getting relatively smaller... hmm.

Or: at small V_4, P_j are close to AB plane, so AB dominates. At large V_4, P_j are far, AB is small perturbation. So the shape changes from "AB-dominated" to "P-dominated".

This would explain the α ≠ 0.5.

OK let me write the response. I'll be structured:

1. Key findings:

α = 0.647 ≠ 0.5 → solution is NOT self-similar in 4D

Λ_eff × √V_4 varies (20.7 → 32.3, +56%)

Flat structure is RIGID (same 8 flats at all V)

2. Possible explanations:

(a) A, B fixed at (1,0,0,0) and (0,1,0,0) anchor the geometry — this "ruler" is not scaled with V_4

(b) The complex itself has inherent anisotropy (small size)

(c) Genuine physics of 4D quantum gravity on this triangulation

3. Test: let A, B scale too (add ℓ parameter) — this should restore scale invariance if (a) is the cause.

4. What does Λ_eff ~ V^(-0.34) mean?

Let me draft. And then the code for (L).

Actually, I realize the code for (L) needs to be careful about how we let A, B scale. Simple approach: add a parameter ℓ that scales A and B:

A = (ℓ, 0, 0, 0)

B = (0, ℓ, 0, 0)

Then 21 parameters total. Constraint V_4 = V_target. Minimize S.

If the answer is α = 0.5, then (a) is the cause. If still α ≠ 0.5, then it's intrinsic to the model.

Actually hmm, but then Λ_eff would need to scale too. Let's think about it.

For a truly self-similar solution:

ℓ_P ~ s ℓ_P

A, B scale by s

V_4 ~ s⁴ V_4

S ~ s² S

Λ_eff ~ 1/s² Λ_eff = Λ_eff / s²

If we scale V_4 by 16, then s = 16^(1/4) = 2, and Λ_eff should scale by 1/4. So Λ_eff(V=4×V_base) should be Λ_eff(V_base)/4.

Observed:

Λ_eff at factor=1 is 6.19

Λ_eff at factor=4 is 3.87

Ratio: 3.87/6.19 = 0.625. Not 0.25 (that would be 1/4 = 0.25 if self-similar with s=2).

So truly not self-similar even ignoring A, B scaling.

Hmm. Let me think about what the observed scaling means.

Λ_eff ~ V^(-0.34). If Λ_eff were ~ V^(-0.5), we'd have self-similar (s=2 → Λ ~ 1/4, but observed ~ 0.63).

If Λ_eff were ~ V^(-0.25), that would be weird (not a natural dimension).

Λ_eff ~ V^(-1/3) is what we see approximately. In 3D, self-similar would give Λ ~ 1/ℓ² ~ 1/V^(2/3), which is V^(-0.667), not V^(-0.333).

Or maybe: S ~ V^(2/3) is the 3D scaling. In 3D, S ~ V^(2/3) where V is 3-volume. Hmm.

Actually maybe we're seeing some "effective dimension" different from 4. But this complex is genuinely 4D combinatorially...

Let me check: if α = 0.647, then S ~ V^0.647. If we interpret this as D_eff where (D-2)/D = 0.647: D = 2/(1-0.647) = 2/0.353 = 5.67. Weird value.

If we interpret as "effective dimension in some other formula"... I don't know.

Let me focus on testing (a): scale A, B. That's the cleanest test.

Actually, let me also suggest examining the shape at different V_4 more carefully — maybe the "flat" nature pins things, or maybe there's some feature like "at large V_4, the P's pull far apart while A, B stay near" or similar.

OK let me write the code and response.

For the code (L), I'll:

Add ℓ parameter that scales A, B

Optimize at V_4 = {0.25, 1, 4} × V_base

Compare: does α become 0.5?

Also characterize the shape at each V_4 (are P_j more spread out at large V?)

Also I should consider: maybe the "true" gauge-invariant formulation is 25D edge-length formalism. That's the canonical Regge formulation. Let me consider suggesting that too.

Hmm, but for a complete test, let me focus on the simplest fix first: scale A, B.

Also, one more thought: the α = 0.647 might be showing that at very large V, we'd get a different α. Let me suggest a wider range of V values.

Let me write the response and code.

Actually wait, let me think about the fixed A, B issue more carefully.

In gauge-fixed formulation:

O = (0, 0, 0, 0)

A = (ℓ_A, 0, 0, 0)

B = (b₁, b₂, 0, 0)

The parameters ℓ_A, b₁, b₂ are NOT gauge freedoms, they're physical. They describe the "size" of the AB segment.

Our parametrization fixes ℓ_A = 1, b₁ = 0, b₂ = 1. This is 3 extra conditions beyond gauge fixing.

Adding them back = 23 free parameters (instead of 20). Let's call this 23D generalized.

Even more generally, we could let ALL 8 vertices move (32 params), gauge fix 10 = 22 physical. Adding scale (like self-similar) = 1 more, but that's gauge if we have scale invariance.

Let me think about the cleanest next test. Two options:

Option A: scale A, B (add ℓ) — 21D, tests if AB anchoring is the cause
Option B: full 23D (O, A, B gauge-fixed generically) — 23D, tests scale invariance more properly

Let me suggest Option A first (simpler, more targeted). Or do both.

Actually, let me think about what's physically most interesting. If the model has some natural "shape" that's determined by the 14-simplex combinatorics, then any scale-fixing gauge should work. But if the shape is "locked" by A, B being at specific positions, then the gauge choice matters.

The cleanest test: use 23D parametrization (O=(0,0,0,0) fixed, but A=(ℓ,0,0,0), B=(b₁,b₂,0,0) with ℓ, b₁, b₂ free). Then V_4 varies freely (no additional constraint needed except V_4 = V_target). This is what's called "fully gauge-fixed" formulation.

Let me write this.

Actually I realize there might be an issue with just letting ℓ scale: if we let ℓ scale AND we constrain V_4 = V_target, we might find that the optimal ℓ is always proportional to V_target^(1/4). In that case, the shape is truly self-similar and we'd get α = 0.5.

Let me code this up.

python
# Add ℓ parameter that scales A and B
# p = [ℓ, x_P1(4), x_P2(4), ..., x_P5(4)]  → 21 params
# Or p = [ℓ, b₁, b₂, ...]  → 23 params (fully gauge-fixed)
Actually let me do 21D first (just ℓ), because it's cleaner.

Wait, let me also consider: should we scale A and B together with ℓ? Yes:

A = (ℓ, 0, 0, 0)

B = (0, ℓ, 0, 0)

That preserves the "unit square" structure but scales it.

21D: ℓ + 20 P_j coords.

Let me code this.

python
def vertices_21d(p):
    ell = p[0]
    V = {'O': np.array([0.,0.,0.,0.]),
         'A': np.array([ell,0.,0.,0.]),
         'B': np.array([0.,ell,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array(p[1+4*i:5+4*i])
    return V
Then optimize S at various V_4.

Also, since A, B now scale, we should expect:

S ~ V^0.5 (self-similar)

Λ_eff × √V = const

Shape of P_j relative to ℓ should be V-independent

Let me test this.

Also good idea: check what the optimal ℓ is at each V_4. If ℓ ~ V^(1/4), then scale invariance is restored.

OK let me write the response.

One more thought: also important to look at whether the flat=8 structure survives 21D. If yes, then it's truly scale-invariant AND flat=8 is a robust feature.

Alright, drafting the response now.

Also — the user showed me a warning message:

text
UserWarning: delta_grad == 0.0. Check if the approximated function is linear. If the function is linear better results can be obtained by defining the Hessian as zero instead of using quasi-Newton approximations.
This is a benign warning from trust-constr suggesting it's using quasi-Newton. Not a problem — it converged successfully in all cases.

Let me now write up the analysis and code.

Structure of response:

Key findings recap

Why α ≠ 0.5 (my hypothesis: A, B anchoring)

Testing this (code L)

What to look for

Let me draft.

Actually wait, I want to double-check my understanding of what's happening. The scaling:

V_4 factor = 0.25 → S = 136.88, Λ_eff = 9.904

V_4 factor = 4.00 → S = 822.64, Λ_eff = 3.868

Ratio S: 822.64/136.88 = 6.01. Ratio V_4^0.5: √(4.00/0.25) = √16 = 4. So S scales faster than V^0.5. If S ~ V^0.647, then S(4)/S(0.25) = 16^0.647 = 6.00. ✓ Consistent.

Ratio Λ_eff: 3.868/9.904 = 0.391. Ratio V_4^(-0.5): (4.00/0.25)^(-0.5) = 16^(-0.5) = 0.25. So Λ_eff scales LESS than V^(-0.5). If Λ ~ V^(-0.34), then Λ(4)/Λ(0.25) = 16^(-0.34) = 0.39. ✓

Interesting. So Λ_eff is falling slower than V^(-1/2) would predict.

Physical interpretation: at small V_4, the geometry has relatively higher curvature (Λ_eff); at large V_4, relatively lower curvature. So "density of curvature" is higher at small V.

For self-similar solution, Λ_eff ~ V^(-1/2), which would mean curvature × V^(1/2) is constant.

But we're seeing curvature × V^(0.34) ~ constant. So the geometry is "more curved than expected" at small V.

Physical reason: at small V_4, the (A, B, O) reference triangle with |OA| = |OB| = 1 dominates. The AB edge has length √2. If V_4 is small (say V_4 = 4), then most of V_4 could be "occupied" by the AB-related region. If V_4 is large, the AB region is a small fraction.

Actually here's the thing: the fixed AB triangle contributes to V_4. The 14 simplices all involve O, A, or B (let me verify — the 5 "kirjasivua" are all OAB-* and the 9 "korjaussimplikaatiota" involve O-A, O-B, or A-B as edges). Yes! Every simplex has at least one of O, A, B.

So the AB reference triangle is not just a boundary, it's PART of every simplex. This means V_4 is "polluted" by the fixed AB plane.

At small V_4, the P_j have to be very close to O, A, B to make V_4 small. The result: degenerate geometry with high curvature.

At large V_4, the P_j can be far away, and the AB contribution is small.

This is the physical explanation for why α ≠ 0.5: the fixed AB reference contaminates V_4.

To test this: let A, B scale with ℓ. Then at small V_4, the AB plane is also small, and at large V_4, it's also large. The "shape" becomes scale-invariant.

Great, this is a testable hypothesis. Let me code it.

Alright, writing the response.
