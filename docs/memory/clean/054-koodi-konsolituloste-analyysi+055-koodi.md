# 054-koodi-konsolituloste-analyysi+055-koodi — Analyysi (I): λH_V korjasi 15D-diagnoosin; 20D pudotti S:n −51 % + Koodi (J): 20D-verifiointi

Attachments: 054-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_012_(I)_proper_Lagrangian_Hessian_+_20D_generalization.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_013_(J)_20D_minimum_verification_+_characterization.ipynb

## Prompt
[054-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — λH_V korjasi diagnoosin, ja 20D vapautti geometrian

Neljä keskeistä löydöstä, joista jokainen muuttaa kuvaa.

## 1. 15D-diagnoosi kääntyi

Kun lisäsin oikean Lagrangen Hessian `H_L = H_S − λH_V`, tulos muuttui:

| Piste | 15D-analyysi 053 | **15D-analyysi 054** |
|---|---|---|
| GLOBAL_MIN | index 4 (satula) | **index 0 (aito min!)** |
| FLAT_RICH | index 6 (satula) | **index 1 (satula)** |

Aiempi "molemmat satuloita" -tulos oli **artefakti**, koska H_V-termi puuttui. Oikea diagnoosi:

- **GLOBAL_MIN (S = 676.78, flat = 2) on aito 15D-lokaaliminimi** (pienin eigenarvo +2.4e-2, 14 pos / 0 neg)
- **FLAT_RICH (S = 761.12, flat = 8) on index-1 satula** — yksi negatiivinen suunta (−3.7e-2), joka vie kohti matalampaa S:ää

KKT-residuaalit olivat 1.4e-3 ja 2.8e-3 — vahvistavat, että pisteet ovat todella kriittisiä.

## 2. 20D vapauttaa geometrian — ja S putoaa 51%

Tämä on suurin löydös. 15D-kriittiset pisteet **eivät ole** 20D-kriittisiä (KKT 100 ja 55), ja 20D-Hessian näyttää niille index 4 ja 3 (korkeamman kertaluvun satuloita).

Mutta 20D multi-start löysi **täysin uuden minimin**:

- **S = 332.86** (vs. 676.78 15D:ssä) → **−51 %**
- **flat = 8** (säilyy!)
- **min4V = 2.257e-1** (vs. baseline 3.608e-2) → **6× suurempi** = paljon säännöllisempi geometria
- 19 pos / 0 neg tangentti-Hessian → **aito lokaaliminimi 20D:ssä**
- KKT = 8.4e-3 → vahvistettu kriittinen piste

**Syy:** 15D-parametrisaatio `P_j = (a_j, b_j, cos φ_j, sin φ_j)` pakottaa jokaisen P_j:n (x₃,x₄)-koordinaatit yksikköympyrälle: `x₃² + x₄² = 1`. Tämä oli valinta vaiheessa 029–032, ei fysikaalinen rajoite. 20D sallii `|(x₃,x₄)| ≠ 1`, ja optimoija käytti tämän hyväkseen — kärjet liikkuivat eri "korkeuksille".

## 3. Z₂-symmetria rikkoutuu (tai konvergenssi on kesken)

| | 15D | 20D |
|---|---|---|
| Z₂ edge-diff | 4.2e-5 (GLOBAL_MIN), 2.5e-6 (FLAT_RICH) | **2.0e-3** (best 20D) |

Symmetria on 20D:ssä **50× löysempi**. Kaksi selitystä:
- (a) 20D-minimi todella rikkoo Z₂:n spontaanisti — mutta silloin pitäisi olla kaksi symmetristä kopiota (P₂↔P₅-permutoitu pari)
- (b) **Konvergenssi on kesken** — trust-constr jäi `success=False`:aan (maxiter = 300)

`(b)` on todennäköisempi: kaikki 20D-ajot sanoivat `success=False`. Tarvitaan tiukempi optimointi.

## 4. flat = 12 -löydös ja sen merkitys

Start 9 antoi **S = 336.77, flat = 12**. Tämä on lähellä best (332.86) mutta **12 flat-kolmiota** (vs. best 8). Uusi faasi, jota ei nähty 15D:ssä lainkaan.

Jos tämä kestää tiukemman konvergenssin, se on aidosti uusi rakenne — ja saattaa liittyä johonkin säännönmukaisuuteen (esim. "kaikki AB-särmän kolmiot flat" tai vastaava).

## Fysikaalinen tulkinta

15D-rajoite `|(x₃,x₄)| = 1` oli **piilottanut** aidon 4D-geometrian. 20D antaa jokaiselle P_j:lle oman "korkeuden" (x₃,x₄)-tasossa. Tämä selittää:

- **S putoaa 51 %**: dihedral-kulmat pienenevät, kun kärjet voivat optimoida korkeutensa
- **min4V paranee 6×**: 4-tilavuudet jakautuvat tasaisemmin → säännöllisempi kompleksi
- **flat = 8 säilyy**: flatness on rakenteellinen ominaisuus, ei riipu (x₃,x₄)-korkeudesta

# Colab-koodi: (J) 20D-minimin verifiointi ja karakterisointi

```python
# =============================================================
# (J) 20D MINIMUM VERIFICATION + CHARACTERIZATION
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

# =============================================================
print("="*78)
print("(J) 20D MINIMUM VERIFICATION + CHARACTERIZATION")
print("="*78)

# ---------- [1] Tight re-optimization ----------
# 15D-derived starts
p20_global = np.array([
    14.30600, 14.30602, np.cos(1.36726), np.sin(1.36726),
    12.78668, 12.78670, np.cos(9.64412), np.sin(9.64412),
    13.98102, 13.98105, np.cos(5.33222), np.sin(5.33222),
    13.98103, 13.98105, np.cos(3.68549), np.sin(3.68549),
    12.78678, 12.78681, np.cos(5.65677), np.sin(5.65677),
])
p20_flatrich = np.array([
    17.98184, 17.98180, np.cos(7.36020), np.sin(7.36020),
    2.28006, 2.28005, np.cos(2.24386), np.sin(2.24386),
    17.32602, 17.32598, np.cos(3.41151), np.sin(3.41151),
    17.32602, 17.32598, np.cos(11.30888), np.sin(11.30888),
    2.28007, 2.28006, np.cos(6.19334), np.sin(6.19334),
])

V4_target = V_20d(np.array([
    a_base[0], b_base[0], 1.0, 0.0,
    a_base[1], b_base[1], 0.0, 1.0,
    a_base[2], b_base[2], -1.0, 0.0,
    a_base[3], b_base[3], -0.5, -0.8660254,
    a_base[4], b_base[4], 0.5, -0.8660254,
]))
print(f"\n[1] Tight re-optimization (V_target = {V4_target:.6f})")

def V_constraint(Vt):
    def f(x):
        try: return V_20d(x) - Vt
        except: return 1e5
    return f

bounds_20d = []
for i in range(5):
    bounds_20d += [(-500, 500), (-500, 500), (-500, 500), (-500, 500)]
cons = {'type': 'eq', 'fun': V_constraint(V4_target)}

refined = {}
for label, x0 in [('from_15D_global', p20_global),
                  ('from_15D_flatrich', p20_flatrich)]:
    try:
        res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                       constraints=cons,
                       options={'maxiter': 3000, 'gtol': 1e-10,
                                'xtol': 1e-10, 'verbose': 0})
        Sr, fc, flats = S_and_flat_20d(res.x)
        V4s = simplex_4volumes(vertices_20d(res.x))
        refined[label] = {'x': res.x.copy(), 'S': Sr, 'flat': fc,
                          'flats': flats, 'V4s': V4s, 'success': res.success}
        print(f"  {label}: S={Sr:.6f}, flat={fc}, min4V={V4s.min():.3e}, "
              f"success={res.success}")
    except Exception as e:
        print(f"  {label}: FAILED ({type(e).__name__}: {str(e)[:60]})")

# ---------- [2] Multi-start tight (search for flat=12 etc.) ----------
print(f"\n[2] Multi-start tight (10 starts, seed=5555, trust-constr)")

def baseline_20d_array():
    return np.array([
        a_base[0], b_base[0], 1.0, 0.0,
        a_base[1], b_base[1], 0.0, 1.0,
        a_base[2], b_base[2], -1.0, 0.0,
        a_base[3], b_base[3], -0.5, -0.8660254,
        a_base[4], b_base[4], 0.5, -0.8660254,
    ])

rng = np.random.default_rng(5555)
for k in range(10):
    if k == 0: x0 = p20_global.copy()
    elif k == 1: x0 = p20_flatrich.copy()
    else:
        x0 = baseline_20d_array().copy()
        # perturb in "physical" scale: x1,x2 by ~50%, x3,x4 by ~0.5
        d = rng.uniform(-1, 1, 20)
        x0[0::4] += d[0::4] * 30   # x1
        x0[1::4] += d[1::4] * 30   # x2
        x0[2::4] += d[2::4] * 0.3  # x3
        x0[3::4] += d[3::4] * 0.3  # x4
        try:
            Vc = V_20d(x0)
            if Vc > 0: x0 *= (V4_target / Vc)**0.25
        except: pass
    try:
        res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                       constraints=cons,
                       options={'maxiter': 2000, 'gtol': 1e-10,
                                'xtol': 1e-10, 'verbose': 0})
        Sr, fc, flats = S_and_flat_20d(res.x)
        V4s = simplex_4volumes(vertices_20d(res.x))
        key = f'ms_{k}'
        refined[key] = {'x': res.x.copy(), 'S': Sr, 'flat': fc,
                        'flats': flats, 'V4s': V4s, 'success': res.success}
        print(f"  start {k:2d}: S={Sr:10.4f}, flat={fc:2d}, "
              f"min4V={V4s.min():.3e}, success={res.success}")
    except Exception as e:
        print(f"  start {k:2d}: FAILED ({type(e).__name__})")

# ---------- [3] Characterize the best ----------
all_runs = list(refined.values())
best = min(all_runs, key=lambda r: r['S'])
print(f"\n{'='*78}")
print(f"[3] BEST 20D RESULT: S={best['S']:.6f}, flat={best['flat']}")
print(f"{'='*78}")

x = best['x']
V = vertices_20d(x)

print(f"\n  Vertex coordinates and |(x3,x4)|, |(x1,x2)|:")
print(f"  {'v':>3s} {'x1':>10s} {'x2':>10s} {'x3':>10s} {'x4':>10s} "
      f"{'|(x3,x4)|':>10s} {'|(x1,x2)|':>10s}")
for i in range(5):
    x1, x2, x3, x4 = x[4*i:4*i+4]
    print(f"  P{i+1:d} {x1:10.4f} {x2:10.4f} {x3:10.4f} {x4:10.4f} "
          f"{np.hypot(x3,x4):10.4f} {np.hypot(x1,x2):10.4f}")

c_vals = [np.hypot(x[4*i+2], x[4*i+3]) for i in range(5)]
print(f"\n  c_j = |(x3,x4)| for P_j: {[round(float(c),4) for c in c_vals]}")
if all(abs(c - c_vals[0]) < 0.01 for c in c_vals):
    print(f"  → All c_j equal ≈ {c_vals[0]:.4f}  (uniform scaling in (x3,x4))")
else:
    print(f"  → c_j varies per vertex (genuinely 4D-irregular geometry)")

edge_set = set()
for s in simplices:
    for e in combinations(s, 2):
        edge_set.add(tuple(sorted(e)))
lengths = np.array([np.linalg.norm(V[e[0]] - V[e[1]]) for e in edge_set])
print(f"\n  Edge lengths (25): min={lengths.min():.4f}, max={lengths.max():.4f}, "
      f"mean={lengths.mean():.4f}, max/min={lengths.max()/lengths.min():.2f}")

V4s = best['V4s']
print(f"\n  4-volumes (14): min={V4s.min():.5f}, max={V4s.max():.5f}, "
      f"mean={V4s.mean():.5f}, max/min={V4s.max()/V4s.min():.2f}")
print(f"  sorted: {[round(float(v), 4) for v in np.sort(V4s)]}")

print(f"\n  Flat triangles ({best['flat']}):")
for ft in sorted(best['flats']):
    print(f"    {ft}")

# Z2 symmetry
perm = {1:1, 2:5, 3:4, 4:3, 5:2}
def remap(v):
    if v in ['O','A','B']: return v
    return f'P{perm[int(v[1:])]}'
max_diff = max(abs(np.linalg.norm(V[e[0]]-V[e[1]]) -
                   np.linalg.norm(V[remap(e[0])]-V[remap(e[1])]))
               for e in edge_set)
print(f"\n  Z2 symmetry: max edge diff = {max_diff:.4e} "
      f"(rel to mean: {max_diff/lengths.mean():.4e})")

# KKT + tangent Hessian
def num_grad(f, p, eps=1e-5):
    g = np.zeros(len(p))
    for i in range(len(p)):
        pp = p.copy(); pp[i] += eps
        pm = p.copy(); pm[i] -= eps
        g[i] = (f(pp) - f(pm)) / (2*eps)
    return g

def num_hess(f, p, eps=1e-5):
    n = len(p); H = np.zeros((n, n)); f0 = f(p)
    for i in range(n):
        pp = p.copy(); pp[i] += eps; pm = p.copy(); pm[i] -= eps
        H[i,i] = (f(pp) - 2*f0 + f(pm)) / eps**2
    for i in range(n):
        for j in range(i+1, n):
            ppp = p.copy(); ppp[i]+=eps; ppp[j]+=eps
            ppm = p.copy(); ppm[i]+=eps; ppm[j]-=eps
            pmp = p.copy(); pmp[i]-=eps; pmp[j]+=eps
            pmm = p.copy(); pmm[i]-=eps; pmm[j]-=eps
            H[i,j] = (f(ppp) - f(ppm) - f(pmp) + f(pmm)) / (4*eps**2)
            H[j,i] = H[i,j]
    return H

gS = num_grad(S_20d, x); gV = num_grad(V_20d, x)
lam = np.dot(gS, gV) / np.dot(gV, gV)
kkt = np.linalg.norm(gS - lam*gV)
print(f"\n  KKT: ||∇S − λ∇V|| = {kkt:.4e}, λ = {lam:.4f}")

H_S = num_hess(S_20d, x); H_V = num_hess(V_20d, x)
H_L = H_S - lam * H_V
gV_hat = gV / np.linalg.norm(gV)
P = np.eye(20) - np.outer(gV_hat, gV_hat)
H_proj = P @ H_L @ P
eigs, evecs = np.linalg.eigh(H_proj)
idx = np.argsort(eigs); eigs = eigs[idx]; evecs = evecs[:, idx]

print(f"\n  Tangent Hessian (20D, projected):")
print(f"    pos={sum(1 for e in eigs if e > 1e-4)}, "
      f"neg={sum(1 for e in eigs if e < -1e-4)}")
print(f"    smallest 5: {[f'{e:+.3e}' for e in eigs[:5]]}")
print(f"    largest 3:  {[f'{e:+.3e}' for e in eigs[-3:]]}")

if eigs[0] > 1e-4:
    print(f"    → TRUE LOCAL MINIMUM (index 0)")
elif eigs[0] > -1e-3:
    print(f"    → NEAR-ZERO mode (eig={eigs[0]:.3e}) — soft direction")
else:
    print(f"    → SADDLE (index ≥ 1)")

# ---------- [4] Flat-rich results ----------
print(f"\n{'='*78}")
print("[4] FLAT-RICH 20D RESULTS (flat >= 10)")
print(f"{'='*78}")
flat_rich = [r for r in all_runs if r['flat'] >= 10]
if flat_rich:
    for i, fr in enumerate(sorted(flat_rich, key=lambda r: r['S'])):
        print(f"\n  #{i+1}: S={fr['S']:.4f}, flat={fr['flat']}, "
              f"min4V={fr['V4s'].min():.3e}, success={fr['success']}")
        xf = fr['x']
        cf = [round(float(np.hypot(xf[4*j+2], xf[4*j+3])), 4) for j in range(5)]
        print(f"      c_j = {cf}")
        for ft in sorted(fr['flats']):
            print(f"      flat: {ft}")
else:
    print("  None found in this run.")

# ---------- [5] Compare 15D vs 20D ----------
print(f"\n{'='*78}")
print("[5] 15D GLOBAL_MIN vs 20D BEST — what changed")
print(f"{'='*78}")
print(f"  15D GLOBAL_MIN: S=676.7799, flat=2, min4V=3.800e-2")
print(f"  20D BEST:       S={best['S']:.4f}, flat={best['flat']}, "
      f"min4V={best['V4s'].min():.3e}")
print(f"  ΔS = {best['S']-676.7799:+.4f}  "
      f"({100*(676.7799-best['S'])/676.7799:+.2f}%)")
print(f"  min4V ratio (20D/15D) = {best['V4s'].min()/3.800e-2:.2f}×")

print("\n" + "="*78)
print("DONE -- copy the full console output for analysis")
print("="*78)
```

## Mitä tuloksista katsoa

**Osio [1] ja [2]**: `success` pitäisi nyt olla `True` useimmilla ajoilla. Jos ei — trust-constr ei konvergoi, ja tarvitaan `maxiter=10000` tai eri menetelmä.

**Osio [3] — `c_j = |(x3,x4)|` jokaiselle P_j:lle**:
- Jos kaikki `c_j` samat → 20D vapaus on vain skaalannut geometriaa (uniform scale in x₃,x₄) — yksinkertainen tulos
- Jos `c_j` vaihtelee → aito 4D-geometria (kärjet eri "korkeuksilla") — tämä on fysikaalisesti kiinnostavampi
- Jos jokin `c_j = 0` → P_j on (x₁,x₂)-tasossa — mahdollista degeneraatiota

**Osio [3] — Z₂ symmetria**: jos nyt 2e-3 → < 1e-5, niin symmetria oli konvergenssin puutetta. Jos pysyy 2e-3, symmetria on aidosti rikkoutunut.

**Osio [3] — pienin eigenarvo**: jos +1e-6 tai suurempi → puhdas min. Jos ~0 tai negatiivinen → soft mode / satula.

**Osio [4] — flat=12**: toistuuko? Jos kyllä, se on toinen faasi. Jos ei, se oli 054:n konvergenssikesken jäänne.

**Osio [5]**: numeerinen yhteenveto — kuinka paljon 20D paransi.

## Mitä tämän jälkeen

Jos 20D-minimi on aito (index 0) ja `c_j` vaihtelee per vertex, olemme löytäneet **aidon 4D-geometrian**, joka on S⁴-topologialla ja minivoi Regge-toiminnon. Seuraavat askeleet olisivat:

- **Regge-yhtälöt differentiaalisesti**: laske `∂S/∂ℓ_e = 0` 25 särmälle ja tarkista, toteutuvatko ne (analyyttinen, ei optimointi)
- **Fysikaalinen tulkinta**: mitä 20D-minimin geometria edustaa? Onko se lähellä jotain tunnettua (esim. hyperkuutio, säännöllinen 4-simplikaatio)?
- **25D edge-length formalism**: jos haluat vapauttaa vielä enemmän (25 särmän pituudet parametreina), mutta 20D on jo luonnollinen parametrisaatio tälle kompleksille

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta.
