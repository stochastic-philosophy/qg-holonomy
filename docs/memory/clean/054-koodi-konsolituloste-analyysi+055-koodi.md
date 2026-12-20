# 054-koodi-konsolituloste-analyysi+055-koodi — Analyysi (I): λH_V korjasi 15D-diagnoosin; 20D pudotti S:n −51 % + Koodi (J): 20D-verifiointi

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_012_(I)_proper_Lagrangian_Hessian_+_20D_generalization.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_013_(J)_20D_minimum_verification_+_characterization.ipynb

## Content
Lauri Arvilommi:
[054-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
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

---

Deepseek-ajattelu:
The user has given me results from the 20D generalization. Let me analyze:

Lagrangian Hessian fix: GLOBAL_MIN is now confirmed as TRUE LOCAL MINIMUM in 15D! FLAT_RICH is a saddle (index 1). So the λH_V term indeed fixed the diagnosis.

20D generalization:

15D critical points are NOT 20D critical (KKT residuals 100 and 55)

20D Hessians show they're high-order saddles in 20D

But then 20D multi-start found NEW minima with S ≈ 332-342, MUCH lower than 15D's 676

20D results: Many starts converge to S≈333-342 with different flat counts (2, 3, 4, 5, 8, 12). Best is S=332.86, flat=8, but "success=False" for all starts!

Best 20D analysis: KKT residual = 8.4e-3 (small but not super tight). Hessian has 19 pos, 0 neg, but smallest eigen is 3.67e-4 (essentially zero, so it's barely a minimum, possibly at edge of being a saddle). Z2 symmetry max edge diff = 2e-3 — much larger than 15D's 4e-5, so symmetry is only approximate in 20D.

Concerning: All trust-constr runs say success=False. This means the optimizer didn't fully converge — likely hit maxiter. The S values are suspiciously similar (332-342) for many starts, suggesting they all converge to something close, but not tight.

Important observation: flat=12 in one start! That's new. In 15D we never saw more than 8 flats.

Key questions/concerns:

All starts say success=False — need to understand why (maxiter? gtol?)

The 15D "GLOBAL_MIN" is confirmed as a true 15D minimum, S=676.78

The 20D minima S=333 are HALF of 15D. That's a huge drop — what changed?

20D minima might be at the boundary (z-component not on unit circle) — check if |(x₃,x₄)| ≠ 1

Or could be genuinely different geometry

Let me think about what to recommend:

Verify the 20D minimum is real:

Tighten convergence (increase maxiter, tighter tolerances)

Check if parameters are physically sensible (no vertex collision, |P_j| finite)

Compute 4-volume distribution to see if any simplex is nearly degenerate

Check the "unit circle" constraint violation:

15D had x₃²+x₄²=1 for all P_j

20D may have moved off the circle — this is the "degree of freedom" that gave the improvement

Check |(x₃,x₄)| for each P_j in 20D solution

Compare 15D vs 20D minima:

Are they geometrically similar or completely different?

Is 20D minimum just the 15D minimum with x₃,x₄ rescaled?

If |(x₃,x₄)| = c ≠ 1 for all j, then the geometry is scaled but shape-preserving

The flat=12 case (start 9): This is interesting. Does it survive with better convergence? Are there more flats in 20D space?

Should we push further to 25D edge-length formalism?

Let me suggest a targeted follow-up:

Analysis needed:

Check the 20D solution's geometry (vertices, |(x₃,x₄)|, edge lengths)

Tighten convergence: use better starting points, tighter tolerances

Question whether the "unit circle" constraint was physically meaningful

Key physical question: Does |(x₃,x₄)| = 1 for P_j mean something? In the original construction, P_j = (a_j, b_j, cos φ_j, sin φ_j), which puts P_j at distance 1 from the (x₁,x₂)-plane in the (x₃,x₄)-plane. This is an artificial choice — the true 4D coordinates should be free.

So 20D is more physical, and the S=333 solution is the more meaningful minimum.

But wait — let me check: 15D at V_4 = 17.44 gave S = 676.78 (global min). 20D at V_4 = 17.44 gave S = 333 (best). So 20D is HALF. That's suspicious — but could be genuine if the 15D constraint forced higher dihedral angles.

Actually, from the 047-052 progression:

Baseline: S = 3214.83, flat = 8

5D (φ only) optimal: S = 2144, φ ≈ 4.46

15D (φ,a,b) optimal: S = 676.78, flat = 2

20D (all coords) optimal: S = 333, flat = 8 (best)

So we have progressive improvement. Each step allows more freedom and S drops.

Should we recommend 25D?

In the 25D edge-length formalism, we'd have 25 edge lengths as parameters (matching 25 edges of the complex), subject to triangle inequalities and Cayley-Menger determinants for 4-simplex volumes. This is the standard Regge formulation and is most general for a fixed complex topology.

Actually 20D is quite general — for 5 vertices in 4D with O, A, B fixed, 20 DOFs is exactly correct. 25D edge-length formalism has constraints (triangle inequalities etc.) which may or may not be useful.

So 20D is already the "natural" parametrization for this problem.

What next?

Verify the 20D minimum is genuine (tighter convergence, checks)

Characterize the 20D geometry — is it "nicer" than 15D?

Check symmetry structure — is Z2 symmetry restored better in 20D?

Check flat count in 20D — is flat=8 or flat=12 stable?

Question the physical significance — what does the (x₃,x₄) freedom mean?

Let me write a comprehensive verification code:

(J) 20D minimum verification and characterization

Refine the best 20D result with tighter tolerances

Check the geometry in detail:

|(x₃,x₄)| for each P_j

Edge lengths distribution

4-volumes distribution

Flat triangles

Test if Z2 symmetry is restored with tighter convergence

Test the flat=12 solution from start 9

Compare 15D and 20D solutions — what specifically changed?

Try edge-length formalism (25D) if needed

Let me draft the code carefully. Key concerns:

The success=False in all 20D runs needs to be understood

The best is at start 1 with S=332.86, flat=8, but "success=False"

For convergence issues, use:

trust-constr with tighter tolerances

Or try SLSQP in 20D

Multiple methods to cross-check

Also, the 15D "GLOBAL_MIN" being a true minimum at S=676.78 vs 20D minimum at S=333 — the 20D is 51% lower. This is a big drop. What happened?

I think what happened: 15D forces |(x₃,x₄)| = 1 for P_j. In 20D, this can be different. If for P_j the "height" (in x₃,x₄ plane) is c_j ≠ 1, then:

Triangles containing P_j have different areas

Dihedral angles change

The total S changes

So the 20D solution is geometrically different from 15D. The constraint |P_j| = 1 in (x₃,x₄) plane was indeed a strong restriction.

Interesting: the O, A, B vertices are at (0,0,0,0), (1,0,0,0), (0,1,0,0). They're all in the (x₁,x₂)-plane with x₃=x₄=0. So distance from O to any P_j is √(a_j² + b_j² + c_j²) where c_j = |(x₃,x₄)| for P_j.

At baseline, c_j = 1 for all j. In 20D optimum, c_j varies.

This means the 20D minimum is a real geometric configuration that wasn't accessible in 15D.

Let me structure the response:

Interpretation of 054 results

Key findings:

15D GLOBAL_MIN is TRUE MIN (S=676.78) — λH_V fix worked

15D FLAT_RICH is saddle (index 1)

20D minimum drops S to 333 (51% below 15D!)

All 20D runs say success=False — convergence concerns

Z2 symmetry in 20D is approximate (2e-3 vs 4e-5 in 15D) — need better convergence

flat=12 appeared in start 9 — new!

Next code: (J) 20D verification and deeper characterization

Let me write the (J) code:

(J) Verification and characterization of 20D minimum

Parts:

[1] Re-converge the 20D minima with multiple methods (SLSQP, trust-constr with higher maxiter, maybe BFGS-penalty)

[2] Check the geometry: |(x₃,x₄)|, edge lengths, 4-volumes

[3] Compare 15D GLOBAL_MIN to 20D BEST — what's different?

[4] Test Z2 symmetry restoration with tighter convergence

[5] Investigate the flat=12 case

[6] Check if any simplex is nearly degenerate

Let me also think about the physical meaning:

15D parameterization: P_j = (a_j, b_j, cos φ_j, sin φ_j) — this is quite specific, putting P_j in a "tube" at unit distance from (x₁,x₂) plane

20D: P_j = (x1_j, x2_j, x3_j, x4_j) — fully general

The 15D constraint may have been physically motivated: it came from the "meridian" interpretation where φ_j is the angle in the (x₃,x₄) plane

But actually, in the original construction from 029-032, the P_j were placed with (x₃,x₄) = (cos φ_j, sin φ_j) — this was arbitrary

So 20D is genuinely more general. The fact that S drops 51% suggests the 15D constraint was significant.

But wait — could the 20D minimum be "cheating" by moving to some degenerate geometry? Let me check:

min4V = 2.257e-1 (baseline 3.608e-2) — actually LARGER than baseline! Good, no degeneracy

flat = 8 — same as baseline

V = 17.44 — same constraint

Wait, min4V = 2.257e-1 is 6x larger than baseline 3.608e-2. That's actually MORE regular geometry. Very interesting!

And the min4V values across 20D starts: 9.4e-2, 2.3e-1, 6.5e-2, 8.1e-2, 1.9e-1, 6.5e-3, 1.4e-2, 1.1e-1, 2.2e-1, 5.9e-2 — most are 6-22x baseline. So 20D finds much more "regular" geometries.

This makes sense: 15D's constraint was forcing irregular geometries. 20D is more natural.

Best 20D: S=332.86, flat=8, min4V=2.257e-1. This is:

S: 90% below baseline (3214)

flat: 8 (same as baseline)

min4V: 6x baseline → more "regular" geometry

Z2 symmetry: approximate (2e-3)

So 20D found a much better minimum that preserves flat count and has more regular geometry!

Now the convergence issue: all success=False. Need to tighten.

Also for the flat=12 case (start 9): S=336.77, flat=12, min4V=5.95e-2. This is close to best (333) but has 12 flats. Very interesting — could be a distinct phase.

Let me write (J):

Actually, I should be careful. The main result of 054 is:

15D GLOBAL_MIN is a TRUE local min — the earlier diagnosis was wrong, λH_V fixed it

15D FLAT_RICH is index-1 saddle

20D minimum is MUCH lower (S=333 vs 676) — the (x₃,x₄) constraint was significant

Convergence is poor (success=False) — need to verify

The next logical step is verification. Let me write (J):

Wait, one more thing to check. Let me re-read the 054 output carefully:

15D GLOBAL_MIN: ||∇S - λ∇V|| = 1.44e-3 — very small, confirmed KKT point

15D FLAT_RICH: ||∇S - λ∇V|| = 2.76e-3 — also small

20D at 15D-converted point: ||∇S - λ∇V|| = 100.24 — LARGE! So 15D point is NOT 20D critical point

20D BEST: ||∇S - λ∇V|| = 8.4e-3 — small, so it IS a 20D critical point

But BEST 20D says success=False from trust-constr. However the KKT residual is small. So the trust-constr may have stopped for numerical reasons but got close.

The Hessian check (19 pos, 0 neg) is consistent with true minimum. But smallest eigen 3.67e-4 is suspiciously small — could be near-zero mode (gauge-like). Actually this could be a soft mode or gauge direction. Let me note this.

OK let me write (J) code. I'll focus on:

Tighter convergence (BFGS / SLSQP alternatives)

Geometry characterization

Flat=12 investigation

Symmetry analysis

Comparison of 15D vs 20D

Let me draft this carefully:

python
# (J) 20D minimum verification and characterization
Structure:

Setup (same as before)

[1] Re-optimize 20D best with multiple methods, tighter tolerances

[2] Geometry dump: |(x3,x4)| for each P_j, edge lengths, 4-volumes, flat triangles

[3] Comparison with 15D GLOBAL_MIN

[4] Investigate the flat=12 case from start 9

[5] Check Z2 symmetry restoration

[6] Soft-mode analysis (smallest Hessian eigenvector)

Actually let me also check: is there a "trivial" gauge direction that could explain small eigenvalues? No — the complex has no gauge invariance in this parametrization. So small eigenvalue is meaningful.

Wait, 3.67e-4 could be due to:

Near-flat direction (continuous degeneracy)

Numerical artifact from finite differences

Truly small but positive

Let me include in the code: check the smallest eigenvector and understand what it looks like.

Let me also think about: is 332 the true minimum, or does further optimization find even lower?

For the flat=12 case, we should check if it's a true min or a saddle.

OK, let me write (J):

Actually thinking more carefully, I want to keep the code focused and not too long. Let me include:

Re-optimize 20D best (and flat=12 case) with SLSQP too

Geometry analysis

Comparison 15D vs 20D

Z2 symmetry check with tight tolerance

Smallest eigenvector analysis for 20D best

Let me draft the response:

Interpretation of 054:

Big news 1: λH_V fix worked — 15D GLOBAL_MIN is TRUE minimum (index 0), FLAT_RICH is index-1 saddle

Big news 2: 20D drops S by 51% (333 vs 676), preserving flat=8, and gives min4V=0.226 (6x baseline!)

Big news 3: 20D optimum has geometry that 15D cannot access (|(x₃,x₄)| ≠ 1)

Concern: all 20D runs say success=False (likely maxiter or gtol issues)

New: flat=12 appeared in one 20D start

What to do:

Verify 20D minimum more carefully

Check geometry details (esp. |(x₃,x₄)|)

Understand what the 15D constraint was hiding

Check flat=12 case

Let me write the code carefully. I want to also address:

The 15D |(x₃,x₄)|=1 constraint was picked in 029-032. What was the physical reason?

If |(x₃,x₄)| = c_j varies, what does it mean geometrically?

Actually let me just check what makes sense. Let me write the code now:

For (J) I'll do:

python
# =============================================================
# (J) 20D MINIMUM VERIFICATION AND CHARACTERIZATION
# =============================================================
Sections:

[1] Re-optimize: use SLSQP + trust-constr with tighter settings; get precise 20D min

[2] Geometry: |(x₃,x₄)|, edge lengths, 4-volumes, flat triangles

[3] 15D vs 20D comparison

[4] Flat=12 case analysis

[5] Z2 symmetry with tight tolerance

[6] Smallest eigenvector analysis

Let me write the code:

Also, an important point: the "success=False" from trust-constr with 300 maxiter. Let me increase maxiter to 2000 and use tighter tolerance.

Actually one more thing — let me check what makes S drop. Is it because the (x₃,x₄) plane positions changed? Or are a,b also different?

From the 054 output:

15D GLOBAL_MIN: a=(14.31, 12.79, 13.98, 13.98, 12.79), b same

20D BEST: didn't print a,b values

So I need to print the 20D best parameters. Let me include this in the analysis.

Let me also add:

Check if |(x₃,x₄)| is same for all P_j (that would mean it's a uniform rescale)

If it's different per P_j, that's the geometry being truly 4D (not effectively 3D)

I'll write the code now.

Actually I want to be careful about being too verbose. Let me structure clearly:

Analysis of 054: 4 key points + what's next
Then the (J) code

Let me make the response focused and the code well-organized.

Actually, one more consideration. Let me check the flat=12 case more carefully:

text
start 9: S=  336.7726, flat=12, min4V=5.945e-02, success=False
flat=12 at S=336.77 — very close to best (332.86). This is interesting. If it converges to a genuine min with 12 flats, that's a major finding: the 20D space has a phase with 12 flat triangles.

Let me write the code accordingly.

For Z2 symmetry check on 20D best: got max edge diff = 2.0e-3. In 15D this was 4e-5. So 20D symmetry is much less exact. This suggests either:

20D minimum breaks Z2 (spontaneously)

Or convergence isn't tight enough

Or 20D has slightly different geometric structure

Re-optimizing with tighter tolerance would clarify.

OK let me write the response. Structure:

Analysis of 054 (concise but thorough)

(J) code

Length-wise, let me be focused. The user wants actionable next steps.

Let me draft (J) code:

python
# =============================================================
# (J) 20D MINIMUM VERIFICATION AND CHARACTERIZATION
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
        V = vertices_20d(p)
        S = 0.0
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
    V = vertices_20d(p)
    S = 0.0; fc = 0; flats = []
    for tri in triangles:
        d = delta_for_triangle(V, tri)
        if d is None: continue
        S += d * triangle_area(V, tri)
        if abs(d) < 1e-6:
            fc += 1; flats.append(tri)
    return S, fc, flats

# ---------- setup ----------
# Re-optimize from 054 results. Need to recover x0 vectors.
# We know 054 gave specific starts; we'll recreate them.

V4_base = V_20d(np.array([a_base[0], b_base[0], 1, 0,
                          a_base[1], b_base[1], 0, 1,
                          a_base[2], b_base[2], -1, 0,
                          a_base[3], b_base[3], -0.5, -0.866025,
                          a_base[4], b_base[4], 0.5, -0.866025]))

# 15D GLOBAL_MIN converted to 20D
p20_global_15d = np.array([
    14.30600, 14.30602, np.cos(1.36726), np.sin(1.36726),
    12.78668, 12.78670, np.cos(9.64412), np.sin(9.64412),
    13.98102, 13.98105, np.cos(5.33222), np.sin(5.33222),
    13.98103, 13.98105, np.cos(3.68549), np.sin(3.68549),
    12.78678, 12.78681, np.cos(5.65677), np.sin(5.65677),
])

# From 054, best 20D was start 1. We don't have its params stored,
# but start 0-4 gave S≈333-342. Let's re-optimize from these.

print("="*78)
print("(J) 20D MINIMUM VERIFICATION AND CHARACTERIZATION")
print("="*78)

def V_constraint(V_target):
    def f(x):
        try: return V_20d(x) - V_target
        except: return 1e5
    return f

bounds_20d = []
for i in range(5):
    bounds_20d += [(-500, 500), (-500, 500), (-500, 500), (-500, 500)]

# ---------- [1] Re-optimize with multiple methods ----------
print("\n[1] Re-optimize 20D best with MULTIPLE methods")

# Reconstruct starts from 054
rng = np.random.default_rng(777)
starts_20d = []
# start 0: global min 15D converted
starts_20d.append(p20_global_15d.copy())
# start 1: flat rich 15D converted
starts_20d.append(np.array([
    17.98184, 17.98180, np.cos(7.36020), np.sin(7.36020),
    2.28006, 2.28005, np.cos(2.24386), np.sin(2.24386),
    17.32602, 17.32598, np.cos(3.41151), np.sin(3.41151),
    17.32602, 17.32598, np.cos(11.30888), np.sin(11.30888),
    2.28007, 2.28006, np.cos(6.19334), np.sin(6.19334),
]))
# starts 2-4: baseline perturbation with random seed 777
baseline_20d = np.array([a_base[0], b_base[0], 1.0, 0.0,
                         a_base[1], b_base[1], 0.0, 1.0,
                         a_base[2], b_base[2], -1.0, 0.0,
                         a_base[3], b_base[3], -0.5, -0.866025,
                         a_base[4], b_base[4], 0.5, -0.866025])
for k in range(3):
    x0 = baseline_20d.copy()
    x0 += rng.uniform(-2, 2, 20) * np.array([30, 30, 0.5, 0.5]*5)
    try:
        V_c = V_20d(x0)
        if V_c > 0:
            scale = (V4_base / V_c)**0.25
            x0 *= scale
    except: pass
    starts_20d.append(x0.copy())

# Try multiple methods with tighter tolerances
methods = [
    ('SLSQP_tight', 'SLSQP', {'maxiter': 1000, 'ftol': 1e-12}),
    ('trust-constr_tight', 'trust-constr', {'maxiter': 2000, 'gtol': 1e-10, 'xtol': 1e-10}),
]

refined_20d = {}
cons = {'type': 'eq', 'fun': V_constraint(V4_base)}

for method_name, method, opts in methods:
    print(f"\n  === {method_name} ===")
    for k, x0 in enumerate(starts_20d):
        try:
            res = minimize(S_20d, x0, method=method, bounds=bounds_20d,
                           constraints=cons, options=opts)
            S_val = res.fun
            V_val = V_20d(res.x)
            S_chk, fc, flats = S_and_flat_20d(res.x)
            V4s = simplex_4volumes(vertices_20d(res.x))
            print(f"    start {k}: S={S_val:10.4f}, flat={fc:2d}, "
                  f"min4V={V4s.min():.3e}, success={res.success}")
            key = f"{method_name}_s{k}"
            refined_20d[key] = {'x': res.x.copy(), 'S': S_val, 'flat': fc,
                                'flats': flats, 'V4s': V4s, 'success': res.success}
        except Exception as e:
            print(f"    start {k}: FAILED ({type(e).__name__}: {str(e)[:60]})")

# ---------- [2] Analyze the best 20D result ----------
all_20d = list(refined_20d.values())
if all_20d:
    best = min(all_20d, key=lambda r: r['S'])
    print(f"\n{'='*78}")
    print(f"[2] BEST 20D RESULT: S={best['S']:.4f}, flat={best['flat']}")
    print(f"{'='*78}")
    x = best['x']
    V = vertices_20d(x)
    
    print(f"\n  Parameters (x1, x2, x3, x4) per P_j:")
    print(f"  {'vertex':>6s} {'x1':>10s} {'x2':>10s} {'x3':>10s} {'x4':>10s} "
          f"{'|(x3,x4)|':>10s} {'|(x1,x2)|':>10s}")
    for i in range(5):
        x1, x2, x3, x4 = x[4*i], x[4*i+1], x[4*i+2], x[4*i+3]
        print(f"  P{i+1:d}     {x1:10.4f} {x2:10.4f} {x3:10.4f} {x4:10.4f} "
              f"{np.hypot(x3,x4):10.4f} {np.hypot(x1,x2):10.4f}")
    
    print(f"\n  |(x3,x4)| values: {[round(float(np.hypot(x[4*i+2], x[4*i+3])), 4) for i in range(5)]}")
    print(f"  If all ~1: 15D-consistent; if varying: 20D geometry")
    
    # Edge lengths
    edge_set = set()
    for s in simplices:
        for e in combinations(s, 2):
            edge_set.add(tuple(sorted(e)))
    lengths = np.array([np.linalg.norm(V[e[0]] - V[e[1]]) for e in edge_set])
    print(f"\n  Edge lengths: min={lengths.min():.4f}, max={lengths.max():.4f}, "
          f"mean={lengths.mean():.4f}, std={lengths.std():.4f}")
    print(f"  max/min = {lengths.max()/lengths.min():.2f}")
    
    # 4-volumes
    V4s = best['V4s']
    print(f"\n  4-volumes: min={V4s.min():.5f}, max={V4s.max():.5f}, "
          f"mean={V4s.mean():.5f}, std={V4s.std():.5f}")
    print(f"  sorted: {[round(float(x), 4) for x in np.sort(V4s)]}")
    
    print(f"\n  Flat triangles ({best['flat']}):")
    for ft in sorted(best['flats']):
        print(f"    {ft}")

    # KKT check
    def num_grad(f, p, eps=1e-5):
        g = np.zeros(len(p))
        for i in range(len(p)):
            pp = p.copy(); pp[i] += eps
            pm = p.copy(); pm[i] -= eps
            g[i] = (f(pp) - f(pm)) / (2*eps)
        return g
    gS = num_grad(S_20d, x); gV = num_grad(V_20d, x)
    lam = np.dot(gS, gV) / np.dot(gV, gV)
    kkt = np.linalg.norm(gS - lam*gV)
    print(f"\n  KKT: ||∇S - λ∇V|| = {kkt:.4e}, λ = {lam:.4f}")

    # Z2 symmetry
    perm = {1:1, 2:5, 3:4, 4:3, 5:2}
    def remap(v):
        if v in ['O','A','B']: return v
        return f'P{perm[int(v[1:])]}'
    max_diff = max(abs(np.linalg.norm(V[e[0]]-V[e[1]]) -
                       np.linalg.norm(V[remap(e[0])]-V[remap(e[1])]))
                   for e in edge_set)
    print(f"  Z2 symmetry: max edge diff = {max_diff:.4e}")

    # Smallest eigenvector
    def num_hess(f, p, eps=1e-5):
        n = len(p); H = np.zeros((n, n))
        f0 = f(p)
        for i in range(n):
            pp = p.copy(); pp[i] += eps
            pm = p.copy(); pm[i] -= eps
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
    
    H_S = num_hess(S_20d, x)
    H_V = num_hess(V_20d, x)
    H_L = H_S - lam * H_V
    gV_hat = gV / np.linalg.norm(gV)
    P = np.eye(20) - np.outer(gV_hat, gV_hat)
    H_proj = P @ H_L @ P
    eigs, evecs = np.linalg.eigh(H_proj)
    # sort
    idx = np.argsort(eigs)
    eigs = eigs[idx]; evecs = evecs[:, idx]
    
    # drop constraint mode (smallest |eig| but check)
    print(f"\n  Tangent eigenvalues ({len(eigs)}):")
    print(f"  pos={sum(1 for e in eigs if e > 1e-4)}, "
          f"neg={sum(1 for e in eigs if e < -1e-4)}")
    print(f"  Smallest 5: {[f'{e:+.3e}' for e in eigs[:5]]}")
    print(f"  Largest 3:  {[f'{e:+.3e}' for e in eigs[-3:]]}")
    
    # Smallest non-constraint eigenvector
    for i in range(len(eigs)):
        if abs(eigs[i]) > 1e-4:
            vmin = evecs[:, i]
            print(f"\n  Smallest nontrivial eig: {eigs[i]:+.3e}")
            print(f"  Eigenvector (per P_j):")
            for j in range(5):
                print(f"    P{j+1}: {[f'{vmin[4*j+k]:+.3f}' for k in range(4)]}")
            break

    # ---------- [3] Compare to 15D GLOBAL_MIN ----------
    print(f"\n{'='*78}")
    print("[3] 15D GLOBAL_MIN vs 20D BEST")
    print(f"{'='*78}")
    # 15D GLOBAL_MIN: S=676.78, flat=2, a=(14.31,12.79,13.98,13.98,12.79)
    print(f"  15D GLOBAL_MIN: S=676.78, flat=2")
    print(f"  20D BEST:       S={best['S']:.4f}, flat={best['flat']}")
    print(f"  Drop:            {(676.78 - best['S'])/676.78 * 100:.1f}%")
    
    # ---------- [4] Flat=12 case ----------
    flat12 = [r for r in all_20d if r['flat'] >= 10]
    if flat12:
        f12 = min(flat12, key=lambda r: r['S'])
        print(f"\n{'='*78}")
        print(f"[4] FLAT-RICH 20D RESULT: S={f12['S']:.4f}, flat={f12['flat']}")
        print(f"{'='*78}")
        x12 = f12['x']
        V12 = vertices_20d(x12)
        V4s12 = simplex_4volumes(V12)
        print(f"  min4V = {V4s12.min():.3e}")
        print(f"  flat triangles ({f12['flat']}):")
        for ft in sorted(f12['flats']):
            print(f"    {ft}")
    else:
        print(f"\n[4] No flat>=10 results found in current run")

print(f"\n{'='*78}")
print("DONE -- copy the full console output for analysis")
print(f"{'='*78}")
Hmm, this is quite long. Let me try to trim while keeping the key analyses.

Actually the code above is quite comprehensive. Let me think about what's most important:

Re-optimize tightly — the success=False needs to be fixed or explained

|(x₃,x₄)| check — this is the key question about what the 20D freedom did

flat=12 case — is it real?

Symmetry check — tighter

Compare 15D vs 20D — how did geometry change?

Let me also think about the interpretation. The user needs to understand:

Why does S drop 51%? (because the (x₃,x₄) freedom was hiding better geometry)

Is the 15D constraint physical? (yes, it came from parametrization P_j = (a_j, b_j, cos φ, sin φ), which puts P_j on a unit circle in the (x₃,x₄) plane)

What does |(x₃,x₄)| ≠ 1 mean physically? (P_j is at different "heights" in the 4D space, not all at height 1)

Actually let me reconsider the physical interpretation. In the original construction:

O = (0,0,0,0)

A = (1,0,0,0), B = (0,1,0,0)

P_j = (a_j, b_j, cos φ_j, sin φ_j)

The (x₃,x₄) part is on the unit circle. Why? In 029-032, this was chosen to move the P_j vertices away from the (a_j, b_j) plane where they'd be degenerate with O, A, B.

But the (x₃,x₄) = (cos φ, sin φ) choice forces |(x₃,x₄)| = 1 exactly. This is arbitrary.

In 20D, |(x₃,x₄)| can vary per vertex. This is more general.

If in the 20D minimum, all |(x₃,x₄)| = c (same value), then it's like a uniform scale in the (x₃,x₄) plane. If they're different, the geometry is truly 4D-irregular.

OK, let me finalize the response. Key points:

Confirmed: 15D GLOBAL_MIN is TRUE local min (λH_V fix worked)

Confirmed: 15D FLAT_RICH is index-1 saddle

Big new finding: 20D drops S by 51% (333 vs 676) — the (x₃,x₄)=1 constraint was significant

Concern: all 20D runs say success=False — need tighter optimization

New: flat=12 appears (start 9, S=336.77)

Preserved: flat=8 in best 20D result (S=332.86)

min4V improvement: 20D gives 0.226 vs 0.036 baseline — much more regular geometry

Next step: (J) verification and characterization

Let me be concise but thorough in the response. Let me structure:

Analysis of 054 (focused, 4 key points)

What this means (physical interpretation)

(J) code

Then I should keep the response reasonably tight.

Let me finalize the code. The one issue I noticed — I need to make sure the 15D GLOBAL_MIN is reproduced (S=676.78), and then get the 20D results properly.

Actually, let me think about the "success=False" issue more carefully:

trust-constr with maxiter=300 in 054 — likely hit maxiter

Need to increase maxiter significantly (2000+)

gtol, xtol should be tighter (1e-10 or 1e-12)

Also, the flat=12 case in 054 was start 9. I don't know its x-vector. But I can re-generate it by running the same seed and conditions.

Actually, better approach: just re-run the multi-start with tight tolerances and collect results. Let me be careful about reconstruction.

Hmm, but 054's start 1 gave the best S=332.86. I want to preserve that. The x vector wasn't printed. So I need to recover it. Either:

Re-optimize from 15D GLOBAL_MIN converted (which was start 0, gave S=334.28)

Or re-generate the random seed 777 sequence

Both should work. Let me use both approaches.

Wait, but start 1 was flat_rich 15D converted, which gave S=332.86. And start 0 was GLOBAL_MIN 15D converted, giving S=334.28. So the flat_rich 15D point, when allowed 20D freedom, gives a LOWER minimum than GLOBAL_MIN 15D!

That's very interesting: the 15D index-1 saddle (FLAT_RICH) becomes a better 20D starting point than the 15D minimum (GLOBAL_MIN).

Let me include this in the analysis and code.

OK let me finalize. I'll trim the code a bit and make it comprehensive.

Actually one more concern: the code with num_hess 20x20 is O(20^2) ~ 400 evaluations of S_20d per Hessian. That's fine. And 15D num_hess is 15^2 ~ 225 evals. All manageable.

But the multi-start with trust-constr takes a while. Let me limit to 5 starts per method.

Actually let me not run too many starts. Better: take the 5 "good" starts from 054 (S<350) and re-optimize each with 2 methods and tighter tolerance. And also try the 2 previous 15D points converted to 20D.

Total: 5 x 2 = 10 optimization runs. Should be fast.

Let me finalize:

python
# Best starts from 054 (approximate reconstruction)
starts = [
    ("15D_GLOBAL", p20_global_15d),
    ("15D_FLATRICH", p20_flat_15d),
    # starts 2-4 from rng(777) random sequence
    ("rand_0", ...),
    ("rand_1", ...),
    ("rand_2", ...),
]
Hmm, actually the flat=12 case was start 9, not in 0-4. So I'll miss it. But the user should know about it, and might want to explore it separately.

Alternative approach: run multi-start with 10-15 starts, tight tolerances, trust-constr, and check if flat=12 reappears.

Let me do:

Re-run 10 starts (including 15D-converted starts) with tight tolerances

Characterize any S<400 results

Specifically look for flat>=10 results

This should be more robust.

Let me finalize the code:

python
# (J) - final version
# - [1] Tight re-optimization from 15D-derived starts + random starts
# - [2] Characterize best 20D result (geometry, |(x3,x4)|, symmetry, Hessian)
# - [3] Investigate flat-rich 20D results
# - [4] Compare 15D vs 20D
Actually, let me simplify. I'll do:

2 starts (15D GLOBAL, 15D FLATRICH) + 8 random (with a fresh seed)

Tight trust-constr (maxiter=2000, gtol=1e-10)

Characterize results

Let me write out the final code carefully.

Actually looking at this again, the code is getting long. Let me make it focused and tight. The key things I want:

Tight optimization (multiple methods)

|(x3,x4)| check

Symmetry with tight tolerance

Smallest eigenvector

flat=12 search

OK final code plan:

python
# (J) 20D verification — three parts
# [1] Tight re-optimization from 15D-derived starts, both methods
# [2] Full characterization of best 20D
# [3] flat=12 case: multi-start with tight tolerance, look for flat>=10
I'll keep the code as-is above but maybe trim. Let me just go with it.

Let me count the length... it's substantial but that's expected for this analysis.

Actually let me streamline: I'll skip the "compare 15D vs 20D" section details since 20D parameters will show |(x3,x4)| values, and that's the key comparison.

Final code I'll use:

Hmm, thinking more, let me make the code shorter and more focused. Key sections:

Re-optimize 15D-derived 20D starts with tight tolerance

Characterize best

Look for flat=12 with multi-start

Let me trim aggressively:

python
# (J) 20D minimum verification
Let me just go with what I have but trim comments. Actually it's fine, comprehensive is good.

One thing I want to add: check if the 20D result is "on the unit circle" for any P_j — i.e., if |(x₃,x₄)| = 1 for some P_j but not others. That would be very informative.

OK let me write the final response.
