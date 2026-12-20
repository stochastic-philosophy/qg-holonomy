# 053-koodi-konsolituloste-analyysi+054-koodi — Analyysi (H): Molemmat 15D-pisteet satuloita ilman λH_V-termiä + Koodi (I): Lagrangen Hessian ja 20D

Attachments: 053-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_011_(H)_Hessian-analysis_+_complete_symmetry_group.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_012_(I)_proper_Lagrangian_Hessian_+_20D_generalization.ipynb

## Prompt
[053-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — molemmat "minimit" ovat satuloita

Tämä on käännekohta. Käyn läpi löydökset ja kerron, mitä ne tarkoittavat ja mitä seuraavaksi pitää tehdä.

## 1. Päälöydös: kumpikaan piste ei ole aito minimi

| Konfiguraatio | S | **Index** | Negatiivisia eigenarvoja |
|---|---|---|---|
| GLOBAL_MIN | 676.78 | **4** | 4 (mm. −94, −51, −49, −1.66) |
| FLAT_RICH | 761.12 | **6** | 6 (mm. −95.8, −30.4, −3.3) |

Molemmat ovat **korkeamman kertaluvun satuloita** rajoitetussa ongelmassa. Tämä tarkoittaa:

- **SLSQP löysi KKT-pisteitä, ei minimejä** — optimointi pysähtyi pisteeseen, joka on vakaa "joissakin suunnissa" mutta epävakaa useissa
- **Kumpikaan ei ole paikallinen minimi** edes 14D tangenttiavaruudessa
- **Multi-startin "dominoiva allas" (8/15) ei ole allas** vaan satulan vetovoima-alue, johon SLSQP konvergoi

Tämä ei ole bugi — se on tunnettu piirre SLSQP:ssa: se ratkaisee KKT-ehdot eikä takaa, että tulos on minimi.

## 2. Mahdollinen tekninen selitys: λH_V puuttuu

Käytin projisoitua Hessiania `P H_S P`, mutta **oikea Lagrangen Hessian** on

$$H_L = H_S - \lambda H_V, \quad \lambda = \frac{\nabla S \cdot \nabla V}{\|\nabla V\|^2}$$

λH_V-termi voi muuttaa eigenarvojen etumerkkejä. Jos λ on positiivinen ja H_V:llä on negatiivisia eigenarvoja, `−λH_V` lisää positiivisia. Jos taas H_V on positiivisesti definiitti ja λ > 0, se tekee Hessianista entistä negatiivisemman.

**Tämä on tarkistettava ennen kuin satuladiagnoosi on lopullinen.** On mahdollista, että oikea H_L antaa positiivisia eigenarvoja ja pisteet ovatkin minimejä.

## 3. Z₂-symmetria vahvistettu — ja se on ainoa

Kombinatorinen automaattiryhmä on **täsmälleen Z₂**:

- Triviaali: (1,2,3,4,5)
- Ei-triviaali: **(2 5)(3 4)** — eli P₁ kiinnitetty, P₂↔P₅, P₃↔P₄

Molemmat löydetyt pisteet kunnioittavat tätä symmetriaa geometrisesti:

| | max edge diff | rel. diff |
|---|---|---|
| GLOBAL_MIN | 4.23e-5 | 3.5e-6 |
| FLAT_RICH | 2.48e-6 | 1.9e-7 |

**Symmetria on emergentti** — se ei ole lähtökonfiguraatiossa (a = j³), mutta optimoija löysi sen.

## 4. Kriittinen havainto: 15D-parametrisaatio on rajoittunut

Tämä on tärkein tekninen havainto: nykyinen parametrisaatio

$$P_j = (a_j, b_j, \cos\varphi_j, \sin\varphi_j)$$

**pakottaa** jokaisen P_j:n (x₃,x₄)-koordinaatit yksikköympyrälle: `x₃² + x₄² = 1`. Tämä ei ole fysikaalinen rajoite — se on parametrisaation artefakti.

Yleisessä 4D-konfiguraatiossa (O, A, B kiinnitettyinä) on **20 vapausastetta** (5 P_j × 4 koordinaattia), ei 15. Nykyinen 15D-avaruus on **20D:n osajoukko**.

**Seuraus:** on täysin mahdollista, että aidot minimit ovat 20D-avaruudessa mutta 15D-osajoukon ulkopuolella. Satulat, jotka löysimme, saattavat olla 15D:n "leikkauspisteitä" 20D:n satuloiden tai minien kanssa.

## 5. Mitä seuraavaksi

Kaksi askelta, tässä järjestyksessä:

**(I-a) Oikea Lagrangen Hessian** — lisää λH_V-termi ja tarkista, muuttuuko satuladiagnoosi. Nopea tarkistus.

**(I-b) 20D-yleistys** — vapauta (x₃,x₄)-rajoite, aja multi-start trust-constr -menetelmällä, etsi aidot minimit.

Kirjoitan koodin, joka tekee molemmat.

# Colab-koodi: (I) Oikea Lagrangen Hessian + 20D-yleistys

```python
# =============================================================
# (I) PROPER LAGRANGIAN HESSIAN + 20D GENERALIZATION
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

# ---------- 15D (original) parameterization ----------
def vertices_15d(p):
    phi = p[:5]; a = p[5:10]; b = p[10:15]
    V = {'O': np.array([0.,0.,0.,0.]), 'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([a[i], b[i], np.cos(phi[i]), np.sin(phi[i])])
    return V

# ---------- 20D (generalized) parameterization ----------
def vertices_20d(p):
    V = {'O': np.array([0.,0.,0.,0.]), 'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([p[4*i], p[4*i+1], p[4*i+2], p[4*i+3]])
    return V

def S_regge_V(V):
    S = 0.0; fc = 0
    for tri in triangles:
        d = delta_for_triangle(V, tri)
        if d is None: continue
        S += d * triangle_area(V, tri)
        if abs(d) < 1e-6: fc += 1
    return S, fc

def S_15d(p):
    try:
        S, _ = S_regge_V(vertices_15d(p))
        return S if np.isfinite(S) else 1e10
    except: return 1e10

def V_15d(p):
    try: return simplex_4volumes(vertices_15d(p)).sum()
    except: return 0.0

def S_20d(p):
    try:
        S, _ = S_regge_V(vertices_20d(p))
        return S if np.isfinite(S) else 1e10
    except: return 1e10

def V_20d(p):
    try: return simplex_4volumes(vertices_20d(p)).sum()
    except: return 0.0

def convert_15d_to_20d(p15):
    phi = p15[:5]; a = p15[5:10]; b = p15[10:15]
    out = np.zeros(20)
    for i in range(5):
        out[4*i]   = a[i]
        out[4*i+1] = b[i]
        out[4*i+2] = np.cos(phi[i])
        out[4*i+3] = np.sin(phi[i])
    return out

def numerical_grad(f, p, eps=1e-5):
    g = np.zeros(len(p))
    for i in range(len(p)):
        pp = p.copy(); pp[i] += eps
        pm = p.copy(); pm[i] -= eps
        g[i] = (f(pp) - f(pm)) / (2*eps)
    return g

def numerical_hess(f, p, eps=1e-5):
    n = len(p); H = np.zeros((n, n))
    f0 = f(p)
    for i in range(n):
        pp = p.copy(); pp[i] += eps
        pm = p.copy(); pm[i] -= eps
        H[i, i] = (f(pp) - 2*f0 + f(pm)) / eps**2
    for i in range(n):
        for j in range(i+1, n):
            ppp = p.copy(); ppp[i]+=eps; ppp[j]+=eps
            ppm = p.copy(); ppm[i]+=eps; ppm[j]-=eps
            pmp = p.copy(); pmp[i]-=eps; pmp[j]+=eps
            pmm = p.copy(); pmm[i]-=eps; pmm[j]-=eps
            H[i,j] = (f(ppp) - f(ppm) - f(pmp) + f(pmm)) / (4*eps**2)
            H[j,i] = H[i,j]
    return H

# Reference configuration (from 053)
p15_global = np.concatenate([
    [1.36726, 9.64412, 5.33222, 3.68549, 5.65677],
    [14.30600, 12.78668, 13.98102, 13.98103, 12.78678],
    [14.30602, 12.78670, 13.98105, 13.98105, 12.78681],
])
p15_flat = np.concatenate([
    [7.36020, 2.24386, 3.41151, 11.30888, 6.19334],
    [17.98184, 2.28006, 17.32602, 17.32602, 2.28007],
    [17.98180, 2.28005, 17.32598, 17.32598, 2.28006],
])

print("="*78)
print("(I) PROPER LAGRANGIAN HESSIAN + 20D GENERALIZATION")
print("="*78)

# =============================================================
# [1] Proper Lagrangian Hessian: H_L = H_S - λ H_V
# =============================================================
print("\n[1] Proper Lagrangian Hessian (including λ H_V term)")
print("    λ = (∇S · ∇V) / ||∇V||²")
print("    H_L = H_S - λ H_V")
print("    Project H_L onto tangent of {V = V_0}")

def analyze_lagrangian_hessian(name, p, V_of_p, S_of_p, dim):
    gS = numerical_grad(S_of_p, p)
    gV = numerical_grad(V_of_p, p)
    nV = np.linalg.norm(gV)
    lam = np.dot(gS, gV) / (nV**2) if nV > 0 else 0.0

    print(f"\n  --- {name} ---")
    print(f"  ||∇S|| = {np.linalg.norm(gS):.4e}")
    print(f"  ||∇V|| = {nV:.4e}")
    print(f"  λ      = {lam:+.4e}")

    # KKT residual: ∇S - λ∇V
    kkt_res = np.linalg.norm(gS - lam * gV)
    print(f"  ||∇S - λ∇V|| = {kkt_res:.4e}   (should be small if at critical point)")

    H_S = numerical_hess(S_of_p, p)
    H_V = numerical_hess(V_of_p, p)
    H_L = H_S - lam * H_V

    # Project onto tangent of V=V0
    gV_hat = gV / nV
    P = np.eye(dim) - np.outer(gV_hat, gV_hat)
    H_proj = P @ H_L @ P

    eigs = np.sort(np.linalg.eigvalsh(H_proj))
    # drop trivial (constraint) mode
    nz = eigs[np.abs(eigs) > 1e-4]
    npos = sum(1 for e in nz if e > 0)
    nneg = sum(1 for e in nz if e < 0)

    print(f"  Tangent eigs ({len(nz)}):  pos={npos}, neg={nneg}, index={nneg}")
    print(f"  Smallest 5 eigs: {[f'{e:+.2e}' for e in nz[:5]]}")
    print(f"  Largest 3 eigs:  {[f'{e:+.2e}' for e in nz[-3:]]}")

    if nneg == 0:
        print(f"  → TRUE LOCAL MINIMUM (constrained)")
    elif nneg <= 2:
        print(f"  → SADDLE (index {nneg})")
    else:
        print(f"  → HIGH-ORDER SADDLE (index {nneg})")

    return {'lam': lam, 'kkt': kkt_res, 'index': nneg, 'eigs': nz}

for name, p15 in [('GLOBAL_MIN', p15_global), ('FLAT_RICH', p15_flat)]:
    analyze_lagrangian_hessian(name, p15, V_15d, S_15d, 15)

# =============================================================
# [2] 20D generalization: does it change the conclusion?
# =============================================================
print("\n" + "="*78)
print("[2] 20D GENERALIZATION  (P_j = (x1,x2,x3,x4), NO unit circle constraint)")
print("="*78)

# Verify the 15D minima are also 20D critical points?
print("\n[2a] Check: is 15D critical point also 20D critical?")
for name, p15 in [('GLOBAL_MIN', p15_global), ('FLAT_RICH', p15_flat)]:
    p20 = convert_15d_to_20d(p15)
    gS20 = numerical_grad(S_20d, p20)
    gV20 = numerical_grad(V_20d, p20)
    nV = np.linalg.norm(gV20)
    lam = np.dot(gS20, gV20) / (nV**2) if nV > 0 else 0.0
    kkt = np.linalg.norm(gS20 - lam*gV20)
    print(f"  {name}: ||∇S_20D - λ∇V_20D|| = {kkt:.4e}   "
          f"(gradient norm in 15D subspace: {np.linalg.norm(numerical_grad(S_15d, p15)):.4e})")

# [2b] 20D Hessian at these points
print("\n[2b] 20D Lagrangian Hessian at 15D-converted points")
for name, p15 in [('GLOBAL_MIN', p15_global), ('FLAT_RICH', p15_flat)]:
    p20 = convert_15d_to_20d(p15)
    analyze_lagrangian_hessian(name + '_20D', p20, V_20d, S_20d, 20)

# =============================================================
# [3] 20D multi-start trust-constr
# =============================================================
print("\n" + "="*78)
print("[3] 20D MULTI-START with trust-constr")
print("="*78)

V4_base = V_15d(np.concatenate([phi_base, a_base, b_base]))
print(f"  V_target = {V4_base:.6f}")

def V_constraint_20d(V_target):
    def f(x):
        try: return V_20d(x) - V_target
        except: return 1e5
    return f

# Bounds in 20D
bounds_20d = []
for i in range(5):
    bounds_20d += [(-500, 500), (-500, 500), (-500, 500), (-500, 500)]

rng = np.random.default_rng(777)
n_starts = 10
results_20d = []

for k in range(n_starts):
    if k == 0:
        x0 = convert_15d_to_20d(p15_global)
    elif k == 1:
        x0 = convert_15d_to_20d(p15_flat)
    else:
        # Random perturbation of baseline
        x0 = convert_15d_to_20d(np.concatenate([phi_base, a_base, b_base]))
        x0 += rng.uniform(-2, 2, 20) * np.array([30, 30, 0.5, 0.5]*5)
        try:
            V_check = V_20d(x0)
            if V_check > 0:
                scale = (V4_base / V_check)**0.25
                x0 *= scale
        except: pass

    cons = {'type': 'eq', 'fun': V_constraint_20d(V4_base)}
    try:
        res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                       constraints=cons,
                       options={'maxiter': 300, 'gtol': 1e-8, 'xtol': 1e-8,
                                'verbose': 0})
        S_val = res.fun
        V_val = V_20d(res.x)
        V4s = simplex_4volumes(vertices_20d(res.x))
        fc = S_regge_V(vertices_20d(res.x))[1]
        results_20d.append({
            'start': k, 'S': S_val, 'V': V_val, 'flat': fc,
            'min4V': V4s.min(), 'x': res.x.copy(),
            'success': res.success
        })
        print(f"  start {k:2d}: S={S_val:10.4f}, flat={fc:2d}, "
              f"min4V={V4s.min():.3e}, success={res.success}")
    except Exception as e:
        print(f"  start {k:2d}: FAILED ({type(e).__name__}: {str(e)[:60]})")

if results_20d:
    best = min(results_20d, key=lambda r: r['S'])
    print(f"\n  Best 20D: S={best['S']:.4f}, flat={best['flat']}")

    # Analyze the best
    print(f"\n  [3b] Lagrangian Hessian at best 20D result")
    analyze_lagrangian_hessian('BEST_20D', best['x'], V_20d, S_20d, 20)

    # Check if it's still symmetric under Z2
    V = vertices_20d(best['x'])
    edge_set = set()
    for s in simplices:
        for e in combinations(s, 2):
            edge_set.add(tuple(sorted(e)))
    def remap(v):
        if v in ['O','A','B']: return v
        perm = {1:1, 2:5, 3:4, 4:3, 5:2}
        return f'P{perm[int(v[1:])]}'
    max_diff = max(abs(np.linalg.norm(V[e[0]]-V[e[1]]) -
                       np.linalg.norm(V[remap(e[0])]-V[remap(e[1])]))
                   for e in edge_set)
    print(f"  Z2 symmetry check: max edge diff = {max_diff:.4e}")

print("\n" + "="*78)
print("DONE -- copy the full console output for analysis")
print("="*78)
```

## Mitä tuloksista kannattaa katsoa

**Osio [1]** — Oikea Lagrangen Hessian:
- `||∇S - λ∇V||`: jos pieni (< 1e-2), KKT-ehdot toteutuvat → piste on todella kriittinen piste
- Eigenarvojen etumerkit: jos nyt positiivisia → pisteet **ovat** minimejä (aiempi diagnoosi oli artefakti λH_V:n puutteesta). Jos edelleen negatiivisia → satulat vahvistuvat
- **Tämä on kriittinen tarkistus** — se ratkaisee, oliko 053:n johtopäätös oikea

**Osio [2]** — 20D-yleistys:
- `[2a]`: jos 15D-kriittinen piste EI ole 20D-kriittinen (KKT-residuaali suuri), se tarkoittaa, että optimoija olisi halunnut liikkua (x₃,x₄)-suunnassa mutta 15D-rajoite esti sen. Tämä vahvistaa, että 15D on rajoittunut
- `[2b]`: 20D-Hessian eigenarvojen etumerkit kertovat, ovatko pisteet satuloita myös 20D:ssä vai muuttuvatko ne minimeiksi

**Osio [3]** — 20D multi-start:
- Löytyykö **aitoja minimejä** (index 0) 20D:ssä?
- Jos löytyy: karakterisoi ne (S, flat-määrä, symmetria)
- Jos ei: 15D:n satulat ovat 20D:n satuloita, ja ongelma on fundamentaalimpi

## Mitä tämä tarkoittaa tutkimusohjelmalle

Jos 20D:ssä löytyy aitoja minimejä, voimme siirtyä eteenpäin niiden karakterisointiin. Jos ei — jos kaikki kriittiset pisteet ovat satuloita myös 20D:ssä — se on itsessään tärkeä tulos: **14-simplikaation kompleksilla ei ole sisäistä minimiä S⁴-topologialla, mikä on linjassa Λ = 0 -Reggen teorian kanssa**. Silloin seuraava askel on joko:

- **25D edge-length formalismi** (vielä yleisempi)
- **Regge-yhtälöt suoraan** (∂S/∂ℓ_e = 0 kaikille 25 särmälle)
- **Erilainen toiminto** (esim. Holst-toiminto, jossa on Barbero-Immirzi-parametri γ)

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta.
