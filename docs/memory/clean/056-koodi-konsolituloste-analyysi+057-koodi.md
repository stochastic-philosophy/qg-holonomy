# 056-koodi-konsolituloste-analyysi+057-koodi — Analyysi (K): α ≠ 0.5 paljasti OAB-ankkuroinnin + Koodi (L): Skaalainvariantti 21D (vapaa ℓ)

Attachments: 056-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_014_(K)_V_4-scaling_test.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_015_(L)_scale-invariant_21D_parametrization.ipynb

## Prompt
[056-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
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
