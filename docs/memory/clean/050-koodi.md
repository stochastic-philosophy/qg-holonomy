# 050-koodi — Python-koodi (E): Λ-laajennettu Regge-toiminto (rajaamaton versio)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_008_(E)_lambda-expanded_Regge-function.ipynb

## Prompt
Kirjoita Λ-koodi.

## Content
# Colab-koodi: (E) Λ-laajennettu Regge-toiminto

Alla oleva koodi on **yksi solu**. Se tekee neljä asiaa:

1. **Laskee 4-tilavuudet** kaikille 14 simplikaatiolle (Gram-determinantti) ja raportoi baseline-tilanteen
2. **Määrittää luonnollisen Λ-skaalan** `Λ_scale = S_Regge / (2 V_4)` ja vertaa sitä pyöreän S⁴:n kaavaan `Λ_round = √24 π / √V_4`
3. **Skannaa r = Λ/Λ_scale** arvoilla `r ∈ {−0.1, −0.01, 0, 0.01, 0.03, 0.1, 0.3, 1, 3, 10, 30, 100}` ja ajaa **5D φ-optimoinnin** jokaisella — raportoi `min_4vol` (degeneraatiotarkistus), `min_dist` ja flat-määrän
4. **Ajaa 15D-optimoinnin** niille r-arvoille, jotka antavat **ei-degeneraatin** 5D-minimin (top 3)

```python
# =============================================================
# (E) LAMBDA-EXTENDED REGGE ACTION
# S_Lambda = S_Regge - 2 * Lambda * V_4
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# ---------- setup ----------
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

def make_vertices(a, b, phi):
    V = {'O': np.array([0.,0.,0.,0.]), 'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([a[i], b[i], np.cos(phi[i]), np.sin(phi[i])])
    return V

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
    M = np.column_stack([V[v] - v0 for v in sigma[1:]])  # 4x4
    return abs(np.linalg.det(M)) / 24.0

def simplex_4volumes(V):
    return np.array([simplex_4volume(V, s) for s in simplices])

def S_regge_vol_flat(a, b, phi):
    V = make_vertices(a, b, phi)
    S_regge = 0.0; flat_count = 0
    for tri in triangles:
        delta = delta_for_triangle(V, tri)
        if delta is None: continue
        area = triangle_area(V, tri)
        S_regge += delta * area
        if abs(delta) < 1e-6: flat_count += 1
    return S_regge, simplex_4volumes(V), flat_count

def S_Lambda_total(params, Lambda):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        return S if np.isfinite(S) else 1e10
    except:
        return 1e10

def S_Lambda_phi(phi, Lambda, a, b):
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        return S if np.isfinite(S) else 1e10
    except:
        return 1e10

def diagnostics(a, b, phi):
    V = make_vertices(a, b, phi)
    V4s = simplex_4volumes(V)
    keys = ['O','A','B','P1','P2','P3','P4','P5']
    vlist = [V[k] for k in keys]
    md = min(np.linalg.norm(vlist[i]-vlist[j])
             for i in range(8) for j in range(i+1, 8))
    return V4s, md

# =============================================================
print("=" * 78)
print("(E) LAMBDA-EXTENDED REGGE ACTION")
print("=" * 78)

# ---------- baseline ----------
Sr0, V4s0, fc0 = S_regge_vol_flat(a_base, b_base, phi_base)
V4tot0 = V4s0.sum()
_, md_base = diagnostics(a_base, b_base, phi_base)
lam_scale = Sr0 / (2 * V4tot0)
lam_round = np.sqrt(24) * np.pi / np.sqrt(V4tot0)

print(f"\n[1] Baseline:")
print(f"    S_Regge           = {Sr0:.6f}")
print(f"    V_4_total         = {V4tot0:.6e}")
print(f"    min/max simplex V_4 = {V4s0.min():.3e} / {V4s0.max():.3e}")
print(f"    flat triangles    = {fc0}/40")
print(f"    min vertex dist   = {md_base:.3e}")
print(f"    Lambda_scale = S_Regge/(2 V_4) = {lam_scale:.6e}")
print(f"    Lambda_round = sqrt(24)pi/sqrt(V_4) = {lam_round:.6e}  (round S^4 estimate)")

# ---------- 5D phi scan ----------
print(f"\n[2] 5D phi-optimization  (a, b fixed;  Lambda = r * Lambda_scale)")
print(f"\n{'r':>8s} {'Lambda':>12s} {'S_regge':>12s} {'S_Lambda':>12s} {'2LV4/Sr':>9s} "
      f"{'flat':>5s} {'min4V':>11s} {'minDist':>10s}")
print("-" * 95)

r_values = [-0.1, -0.01, 0.0, 0.01, 0.03, 0.1, 0.3, 1.0, 3.0, 10.0, 30.0, 100.0]
results_5d = []
for r in r_values:
    Lam = r * lam_scale
    try:
        res = minimize(S_Lambda_phi, phi_base, args=(Lam, a_base, b_base),
                       method='Powell',
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 5000})
        phi_opt = res.x
    except Exception as e:
        print(f"{r:8.3f} {Lam:12.4e}  FAILED: {e}")
        continue
    Sr, V4s, fc = S_regge_vol_flat(a_base, b_base, phi_opt)
    V4t = V4s.sum()
    St = Sr - 2*Lam*V4t
    _, md = diagnostics(a_base, b_base, phi_opt)
    ratio = 2*Lam*V4t/Sr if Sr != 0 else 0.0
    print(f"{r:8.3f} {Lam:12.4e} {Sr:12.4f} {St:12.4f} {ratio:9.4f} "
          f"{fc:5d} {V4s.min():11.3e} {md:10.3e}")
    results_5d.append({'r': r, 'Lambda': Lam, 'phi_opt': phi_opt.copy(),
                       'S_regge': Sr, 'S_total': St, 'flat': fc,
                       'min_4vol': float(V4s.min()), 'min_dist': float(md)})

# ---------- 15D full optimization ----------
print(f"\n[3] 15D full optimization  (phi, a, b free;  selected Lambda)")
threshold_4vol = 0.01 * V4s0.min()
candidates = [rr for rr in results_5d
              if rr['min_4vol'] > threshold_4vol and rr['Lambda'] > 0]

if not candidates:
    print(f"    No non-degenerate candidate "
          f"(threshold min_4vol > {threshold_4vol:.3e})")
else:
    candidates_sorted = sorted(candidates, key=lambda rr: rr['S_total'])
    tested_r = []
    for rr in candidates_sorted:
        if len(tested_r) >= 3: break
        if any(abs(rr['r'] - t) < 1e-6 for t in tested_r): continue
        tested_r.append(rr['r'])

        Lam = rr['Lambda']
        print(f"\n    --- r = {rr['r']:.3f}, Lambda = {Lam:.4e} ---")
        p0 = np.concatenate([phi_base, a_base, b_base])
        try:
            res = minimize(S_Lambda_total, p0, args=(Lam,),
                           method='Powell',
                           options={'xtol': 1e-6, 'ftol': 1e-8,
                                    'maxiter': 20000})
            phi_opt = res.x[:5]; a_opt = res.x[5:10]; b_opt = res.x[10:15]
        except Exception as e:
            print(f"      15D FAILED: {e}")
            continue

        Sr, V4s, fc = S_regge_vol_flat(a_opt, b_opt, phi_opt)
        V4t = V4s.sum()
        St = Sr - 2*Lam*V4t
        _, md = diagnostics(a_opt, b_opt, phi_opt)
        print(f"      S_Lambda = {St:.4f}")
        print(f"      S_regge  = {Sr:.4f}")
        print(f"      V_4_tot  = {V4t:.4e}")
        print(f"      2*Lam*V4 = {2*Lam*V4t:.4f}")
        print(f"      flat     = {fc}/40")
        print(f"      min 4vol = {V4s.min():.3e}  (baseline {V4s0.min():.3e})")
        print(f"      min vdist= {md:.3e}")
        print(f"      phi_opt  = {np.array2string(phi_opt, precision=4)}")
        print(f"      a_opt    = {np.array2string(a_opt, precision=4)}")
        print(f"      b_opt    = {np.array2string(b_opt, precision=4)}")

        if np.std(phi_opt) < 0.01:
            mp = float(np.mean(phi_opt))
            print(f"      phi all equal = {mp:.4f}")
            for nm, vl in [('pi+arccos(1/4)', np.pi + np.arccos(0.25)),
                           ('pi', np.pi), ('3pi/2', 1.5*np.pi),
                           ('2pi', 2*np.pi)]:
                if abs(mp - vl) < 0.05:
                    print(f"        -> close to {nm} = {vl:.4f}")
        # vertex coincidence check
        for i in range(5):
            for j in range(i+1, 5):
                d_ab = np.hypot(a_opt[i]-a_opt[j], b_opt[i]-b_opt[j])
                if d_ab < 1.0:
                    print(f"      WARNING: P{i+1}, P{j+1} close in (a,b): "
                          f"dist={d_ab:.4f}")

print("\n" + "=" * 78)
print("DONE -- copy the full console output for analysis")
print("=" * 78)
```

## Mitä tuloksista kannattaa katsoa

**Taulukko [2]** kertoo, kuinka Λ muuttaa 5D-minimiä:

- **r = 0** (puhdas Regge) → pitäisi palauttaa aiempi 5D-tulos: S = 2144, φ ≈ 4.459, `min4V → 0` (3D-romahtaminen)
- **Pieni r > 0** → Λ-termi alkaa penalisoida romahtamista; `min4V` kasvaa
- **Kriittinen r** → jossakin kohdassa 5D-minimi siirtyy ei-degeneraatista degeneraattiin tai päinvastoin (vaihesiirtymä). Tämä näkyy `min4V`-sarakkeen hyppäyksenä
- **Suuri r > 0** → Λ-termi dominoi; minimi pyrkii maksimoimaan V_4:n, mahdollisesti epäfysikaalinen (kärjet erkanevat)
- **r < 0** → Λ-termi suosii pienempää V_4:ää → entistä voimakkaampi romahdus

**Taulukko [3]** antaa 15D-tulokset niille r-arvoille, joissa 5D-minimi on ei-degeneraatti. Katso erityisesti:

- Onko `phi_opt` taas symmetrinen (kaikki samat)? Jos kyllä ja arvo on jokin "sievä" (π, 2π, jne.), löysimme geometrisen identiteetin
- Onko `min_4vol` samaa suuruusluokkaa kuin baseline (ei romahdus)?
- Onko `S_Lambda` pienempi kuin 5D-tulos (ts. paraniko optimointi)?
- Muuttuuko flat-kolmioiden määrä?

**Erityinen kiinnostuksen kohde:** jos jokin r-arvo antaa **symmetrisen ei-degeneraatin** 15D-minimin, se on vahva kandidaatti "diskreetiksi pyöreäksi S⁴:ksi" — ja voimme verifioida sen analyyttisesti (esim. onko dihedral-kulma θ = 2π/n jollekin kokonaisluvulle n, tai onko `2Λ V_4` tasan jokin kaunis murto-osa `S_Regge`:sta).

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta (esim. tarkempi Λ:n viritys kriittisen r:n ympärillä, tai symmetrisen pisteen analyyttinen karakterisointi).
