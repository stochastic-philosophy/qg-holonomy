# 053-koodi-konsolituloste-analyysi+054-koodi — Analyysi (H): Molemmat 15D-pisteet satuloita ilman λH_V-termiä + Koodi (I): Lagrangen Hessian ja 20D

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_011_(H)_Hessian-analysis_+_complete_symmetry_group.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_012_(I)_proper_Lagrangian_Hessian_+_20D_generalization.ipynb

## Content
Lauri Arvilommi:
[053-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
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

---

Deepseek-ajattelu:
The user shared console output from the Hessian analysis. Key findings:

Both minima are saddles, not true minima — GLOBAL_MIN has index 4 (4 negative eigenvalues), FLAT_RICH has index 6 (6 negative eigenvalues) in the constrained problem.

Combinatorial automorphism group is Z₂ only — just (1,5,4,3,2) = (2 5)(3 4). No larger symmetry.

Both minima respect the Z₂ symmetry to high precision (relative diff ~10^-6 to 10^-7).

The SLSQP "minima" are not true minima — they are saddles on the constrained manifold.

This is significant. It means our previous "minima" from multi-start are actually saddle points. The constrained optimization (SLSQP with equality constraint) converged to points that aren't even locally optimal.

Why? Because SLSQP doesn't guarantee finding local minima — it finds critical points of the Lagrangian. If the constraint manifold has saddles, SLSQP may terminate at them.

Wait — SLSQP is designed to find minima. But if it terminates at a saddle, that suggests:

The constraint surface has multiple critical points

SLSQP stopped at one that isn't a minimum

Or numerical issues

Actually looking more carefully: SLSQP with equality constraint finds points where ∇S = λ∇V. These are critical points of S restricted to {V=V_target}. If the Hessian has negative directions, SLSQP should in principle continue... but it may terminate due to step size, tolerance, or local structure.

Key implication: The "minima" we found are actually saddle points of the constrained problem. Real minima must be elsewhere.

But wait — the flat count is different. Both GLOBAL_MIN (flat=2) and FLAT_RICH (flat=8) are saddles. So what are the actual minima?

Possible interpretations:

There are no interior minima — only saddles and boundary points. The constrained problem may have its "minimum" at the boundary.

SLSQP is failing — it's finding saddles instead of minima.

The volume constraint changes things fundamentally — maybe with volume constraint, the problem doesn't have clean minima.

Also interesting: ||∇V|| is not zero — it's 2.68 and 0.76 respectively. That means the gradient of V is NOT perpendicular to the constrained tangent... wait no, that's expected. ||∇V|| is just the norm of the volume gradient, not related to the constrained problem. What matters is the projection.

Actually the projected Hessian has 4 (GLOBAL_MIN) and 6 (FLAT_RICH) negative eigenvalues. That's a lot.

Hmm — could there be an issue with the projection? The projection P = I - ĝV ĝV^T projects onto the tangent of the constraint surface at p. The Hessian of the Lagrangian is actually H - λ H_V, where λ is the Lagrange multiplier. But we didn't include that — we just projected H.

Actually — the correct Lagrangian Hessian is:
H_L = H_S - λ H_V

where λ = ∇S · ∇V / ||∇V||² (the Lagrange multiplier).

Our projected Hessian should be:
H_constrained = P (H_S - λ H_V) P

We only used H_S. This might overestimate negative eigenvalues if λ H_V contributes positively.

But actually at a critical point of the Lagrangian, ∇S = λ∇V (that's what SLSQP found), and the constrained Hessian is P H_L P. Without λH_V term, we get wrong eigenvalues.

However, the qualitative result — "these points are saddles, not minima" — is likely correct because negative eigenvalues are large (-93, -50, etc.). Even if we add λH_V, it's unlikely to change signs drastically.

Let me think about what to recommend:

Proper constrained Hessian — include λH_V

Try different optimization — perhaps trust-constr, or interior-point methods

Multi-start with different optimizers — maybe some minima exist that SLSQP doesn't find

Direct Regge equations — solve ∇S = 0 in the full 25D space (edge lengths)

Check if the problem has interior minima at all — maybe the "flat_rich" attractor basin (8/15 starts) is actually a saddle because SLSQP falls into it from many directions

Actually — this is a known issue. When minimizing a function with equality constraints, if the constraint surface is not smooth (has self-intersections, cusps) or if the objective has saddle points, gradient-based methods can get stuck.

One important observation: the volume constraint couples the parameters nonlinearly. The "minima" might be near singular points of V(p) or in regions where V has unusual behavior.

Let me think about what's most useful to recommend next:

Option A: Verify with constrained Hessian including λH_V
Quick fix, could confirm whether these are truly saddles or artifacts.

Option B: Direct Regge equations in 25D edge-length space
This is the standard canonical formulation. 25 edge lengths, 15 linear constraints (triangle inequalities, and other constraints). This might reveal solutions we haven't found.

Option C: Search for actual interior minima with different optimizer
Use trust-constr or similar with different tolerances.

Option D: Accept that these are saddles, and study what the topology of the landscape is
Map the index of each critical point. The index gives a Morse-theoretic picture.

I think the most productive next step is:

Verify the constrained Hessian with proper Lagrangian (λH_V term)

Try different optimizers to see if true minima exist

If not, move to 25D edge-length formalism

Actually — a very important realization. If these are saddles, then the "baseline" flat=8 is not special either, and neither is the S=676 global min. The true physics question is:

What are the actual critical points of S with ΣV_4 = V_target?

What is their Morse index?

What does this tell us about the flatness phenomenon?

Also, an important theoretical question emerges: is the flatness constraint (δ_t = 0) actually a property we should impose, or is it emergent? If the flat solutions are saddles, not minima, then the "flatness phenomenon" is not an energetically preferred state.

Let me think about the optimal next step for the user.

I think the best response is:

Interpret the findings clearly

Point out the two main issues: (a) these are saddles, not minima, (b) the projection is not the proper constrained Hessian

Recommend:

First verify with proper Lagrangian Hessian

Then try trust-constr or SLSQP with tighter tolerances

If confirmed as saddles, then either:

Study the landscape/Morse theory

Move to 25D edge-length formalism

Or revisit the fundamental question: what does "flatness" mean here?

Let me write a koodi that:

Computes proper Lagrangian Hessian

Tries trust-constr optimizer

Does a limited 25D edge-length formulation check (at least: parameterize via 25 edge lengths, see if the 15D subspace misses solutions)

Actually — 25D would be a big jump. Let me focus on:

Proper constrained Hessian verification

Multi-start with trust-constr

Small landscape characterization — find critical points and their indices

Let me also think about whether there's a subtle issue with our volume constraint. V_4 is quartic in edge lengths, which makes the constraint surface potentially non-smooth. At a critical point where ∇V is small (like ||∇V||=0.76 for FLAT_RICH), the constraint might be nearly degenerate.

Actually — looking at the numbers again:

GLOBAL_MIN: ||∇V|| = 2.68
FLAT_RICH: ||∇V|| = 0.76

These are much smaller than typical gradient scales (S gradients were ~635 in baseline). Wait — actually S gradient was huge at baseline (635), so ||∇V|| being 2.68 is small.

Hmm, but ||∇V|| at baseline should be sizable (V_4 is not constant).

Actually — the ||∇V|| should be evaluated at the current point, not baseline. Let me not overthink.

OK let me write the response. Focus on:

Key finding: both are saddles — this changes interpretation significantly

The Z₂ symmetry is genuine — confirmed both combinatorially and geometrically

Next steps:

a) Verify with proper Lagrangian Hessian (include λH_V term)

b) Multi-start with different optimizers

c) Consider whether we should fix the volume differently

Let me also think — is there a chance that the projection approach is wrong and the "saddles" are actually minima?

The Lagrangian Hessian at a critical point is:
H_L = H_S - λ H_V

where λ is defined at the critical point. If ∇S = λ∇V, then λ is well-defined.

We didn't compute λ. We just projected H_S onto tangent of V=V0.

If λ is positive, then -λ H_V could add negative eigenvalues... wait, at a minimum of S with V=V0 constraint, we need H_L |_tan > 0.

H_L |_tan = P H_S P - λ P H_V P

We only computed P H_S P. If P H_V P has positive eigenvalues, and λ is positive, then the true Hessian is more negative. If P H_V P has negative eigenvalues and λ is negative, then the true Hessian is more positive.

We don't know λ without computing it. We should compute it.

Actually the correct way: at the SLSQP critical point, the gradient of S is proportional to gradient of V. So λ = (∇S · ∇V) / ||∇V||².

Let me write code that:

Computes λ at each "minimum"

Computes proper constrained Hessian with -λ H_V

Reclassifies the critical point

Then:

Multi-start with trust-constr (more reliable)

Look for true minima

Let me also consider — the flat_rich point was found 8/15 times, but is a saddle. That's strange for SLSQP. Normally SLSQP should continue if it's at a saddle... unless:

The tolerance was too loose

It's a local minimum in the reduced (2D-constraint) sense but not in tangent space

Numerical noise

Actually — a key insight. SLSQP finds points where the KKT conditions are satisfied:
∇S = λ∇V + μ∇(ineq)
For equality constraints only: ∇S = λ∇V

This is the condition for a critical point of the constrained problem, not necessarily a minimum. SLSQP can converge to any critical point.

So the "minima" we found are the points where SLSQP satisfied KKT. They could be minima, saddles, or maxima of the constrained problem.

The projected Hessian we computed tells us the type: positive definite = min, mixed = saddle.

To find true minima, we need either:

A better optimizer (that escapes saddles)

Better initial points

Different parameterization

Let me also think about the 25D edge-length formalism:

25 edges as variables

Volume constraint = 1 equation

24D search space

Our 15D is a subspace

True minima might be in the 24D space but not in the 15D subspace

This is actually a big deal — we've been searching only 15 out of 24 dimensions.

OK let me write the response.

Response plan:

Key findings summary

Interpretation

Recommended next steps

Code for next step

Let me write the code. Focus:

A) Proper Lagrangian Hessian verification (quick sanity check)
B) Multi-start with trust-constr
C) Try 25D edge-length parameterization (at least briefly)

Actually let me not do 25D yet. Let me first do:

Proper Lagrangian Hessian

trust-constr multi-start

If we find true minima, characterize them

If still saddles, then we need to think about why

Let me write the code:

python
# (I) Verify Hessian with Lagrangian + trust-constr multi-start

# 1. For each "minimum", compute λ = (∇S·∇V)/||∇V||²
# 2. Compute H_L = H_S - λ H_V
# 3. Project H_L onto tangent
# 4. Check eigenvalues

# 5. Multi-start with trust-constr

# 6. If any true min found, characterize it
Wait — I should also think about whether 25D might be essential. The user has been doing 15D throughout. But the fundamental issue: with only 15 parameters and 1 volume constraint, we're searching 14D. If the true minimum is outside this 15D subspace, we'll never find it.

Actually — the (a,b,φ) parameterization is a natural one because it directly encodes the position of P_j in 4D. But there are constraints: each P_j must be at distance exactly 1 from the origin in the (x3,x4) plane... wait, no. P_j = (a_j, b_j, cos φ_j, sin φ_j). So the (x3,x4) projection is always on unit circle. That's a constraint!

This is a fundamental parameterization issue. Every P_j must satisfy: x3(P_j)² + x4(P_j)² = 1.

That means our 15D space is a 15D subspace of the true 24D edge-length space (25 edges - 1 volume constraint = 24D). But actually, 15D already has fewer degrees of freedom than the full 25D... wait, let me count.

25 edge lengths, 1 volume constraint = 24D moduli space of triangulations.
But 25 edge lengths must satisfy triangle inequalities and other consistency conditions, so the actual moduli is much smaller.

Actually, for an n-vertex 4D triangulation, the moduli space has dimension:

8 vertices × 4 coordinates = 32

minus 4D Euclidean isometries (rotations + translations) = 4 + 6 = 10 (4 translations + 6 rotations)

= 22 dimensions

But we fixed O at origin, A at (1,0,0,0), B at (0,1,0,0) — that's 4 + 4 + 4 = 12 fixed coordinates, but 3 of them are constraints (A-B = 1, A-O = 1, B-O = 1)... actually the distances are fixed.

Hmm, let me recount:

8 vertices × 4D = 32 coordinates

O = (0,0,0,0) fixes 4 coordinates

A = (1,0,0,0) fixes 4 coordinates

B = (0,1,0,0) fixes 4 coordinates

Remaining: 5 P_j × 4D = 20 coordinates

Plus 1 constraint: each P_j has unit (x3,x4) - wait, that's a specific constraint

Hmm. So our setup:

O, A, B fixed at known positions (12 coords)

P_j each have (a_j, b_j, φ_j) with 3 parameters (15 total)

Constraint: P_j's x3,x4 are on unit circle → cos²φ + sin²φ = 1, automatically satisfied

But we don't allow P_j to have arbitrary x3,x4 - they're always on unit circle

So our 15D is genuinely a subspace of the 20D (or 22D) moduli of 8-point configurations in 4D (with O, A, B fixed).

The constraint x3²+x4² = 1 for each P_j is non-trivial — it forces the P_j's (x3,x4) projections onto unit circle.

Why was this parameterization chosen? Let me look at CURRENT_STATE:
"P_j = (a_j, b_j, cos φ_j, sin φ_j)"

So all P_j live in (x1,x2) 2D plane at arbitrary position, plus a unit circle in (x3,x4). That's a 3D manifold per vertex, 15D total.

But wait — for a genuine 4D point, we should allow (x3, x4) to be anywhere in R², not just on unit circle. The unit circle constraint is an artifact of parameterization.

So why was this parameterization used? Probably to simplify the code — it ensures φ has direct geometric meaning.

But this means: we cannot reach arbitrary 4D configurations in this parameterization. There might be minima in the full 20D (or 25D edge-length) space that we're missing.

This is a significant issue. Let me recommend going to 25D edge-length formalism.

Actually wait — let me re-examine. If P_j = (a_j, b_j, cos φ_j, sin φ_j), then:

x1(P_j) = a_j

x2(P_j) = b_j

x3(P_j) = cos φ_j

x4(P_j) = sin φ_j

So x3²+x4² = 1. That's a constraint. The point is always at unit distance from the (x3=x4=0) plane in the (x3,x4) subspace.

But that doesn't make sense for arbitrary 4D configurations. To be general, we need:

x3(P_j), x4(P_j) arbitrary

So P_j = (a_j, b_j, c_j, d_j), with 4 parameters per vertex

Total 20D

Or the 25D edge-length formalism (more fundamental):

All 25 edges as independent variables

Volume constraint = 1

= 24D search space

Plus triangle inequalities and consistency

The user's parameterization (15D) is a subspace of the 20D.

Hmm — but the current parameterization was selected for good reasons (simplicity, direct geometric meaning, avoiding degeneracies). We should:

Acknowledge the limitation

Recommend going to 20D (extending (a, b) to (a, b, c, d))

Or 25D edge-length

Let me focus the response on:

The saddles issue (proper Hessian + alternative optimizers)

The parameterization issue (should we expand to 20D?)

Let me write focused code:

python
# (I) VERIFY SADDLES + TRY GENERAL 20D PARAMETERIZATION

# Part 1: Proper Lagrangian Hessian check
# Part 2: trust-constr multi-start in 15D
# Part 3: Extend to 20D (P_j = (a_j, b_j, c_j, d_j))
# Part 4: Multi-start in 20D with volume constraint
This is a big code block. Let me split or focus.

Actually let me think — is 20D the right generalization?

For a general 4D point P_j, we have 4 coordinates. Setting O=(0,0,0,0), A=(1,0,0,0), B=(0,1,0,0) fixes 3 points, leaving 5 vertices × 4D = 20D.

The current parameterization has 15D because it uses the constraint x3²+x4² = 1 for each P_j.

Going to 20D: this is more general. Each P_j = (a_j, b_j, c_j, d_j) with c_j, d_j arbitrary.

But wait — at "baseline" we have c_j = cos φ_j, d_j = sin φ_j, so c_j²+d_j² = 1. For general 20D, c_j²+d_j² can be anything.

Will this change the result? Possibly:

Degeneracies at 20D might differ

The "flat" configurations might have specific c_j²+d_j² values

The volume constraint might interact differently

Let me include this in the code.

Actually — hold on. If P_j's (x3,x4) is on unit circle, then the "height" of each P_j from the (x3=x4=0) hyperplane is exactly 1.

But a general point in R^4 has 4 free coordinates. The parameterization is limiting.

Hmm. Let me look at this from a physics perspective:

The 4-simplex volumes depend on the 4D geometry

With x3²+x4² = 1 for all P_j, the P_j's are "hemisphere-constrained"

This might over-constrain the problem

Wait, actually — I need to check. At baseline, S_Regge = 3214.8. At "global min" (S=676.8), all P_j's (x3, x4) values are:

P1: (0.2021, 0.9794) → norm² = 0.0408 + 0.9592 = 1.0000 ✓

P2: (-0.976, -0.2176) → 0.9526 + 0.0473 = 0.9999 ✓

...

So yes, in the current parameterization, all P_j's (x3,x4) are always on unit circle. That's baked in.

For the true 4D geometry, we should allow arbitrary (x3, x4). So 20D parameterization would be more general.

Let me recommend this in the response AND provide code.

OK let me write the response.

Key findings from 053:

Both "minima" are HIGHER-ORDER SADDLES (index 4 and 6)

The Z₂ automorphism is the ONLY symmetry

Both configurations respect Z₂ geometrically

||∇V|| is NOT zero (2.68, 0.76) — this is interesting, means the volume constraint surface is not flat... wait, ||∇V|| is not zero, but that's expected. What matters is KKT satisfaction. Actually ||∇V|| being 0 would be degenerate. Being nonzero is fine.

But wait — for the constrained problem ∇S = λ∇V should hold at critical point. If ||∇V|| is 0.76, that's not small but not zero. So the constraint is well-behaved.

The issue is that H_L (proper Lagrangian Hessian) has negative eigenvalues.

Hmm, and we didn't include the λH_V term. Let me suggest including that.

Recommendation:

Verify with proper Lagrangian Hessian (add λH_V term)

Try alternative optimizers (trust-constr)

Expand parameterization to 20D (allow arbitrary (x3,x4))

If still saddles, either:

Look for minima on other constraint surfaces (different V_target values)

Study Morse theory / landscape topology

Reconsider what "flatness" means physically

I think the most important insight to communicate is:

The parameterization x3²+x4²=1 is restrictive

We're searching 15D out of 20D (or 25D edge lengths)

True minima might exist in the full 20D space

Let me write the code:

python
# (I) LAGRANGIAN HESSIAN + 20D GENERALIZATION

# Part 1: Proper Lagrangian Hessian
#   H_L = H_S - λ H_V where λ = (∇S·∇V)/||∇V||²
# Part 2: Multi-start trust-constr in 15D
# Part 3: Extend to 20D, multi-start
Actually let me make this more focused. The main insight is:

Confirm the saddles with proper Hessian

Try to find true minima (better optimizer or better parameterization)

Let me focus the code on:

Part 1: Proper Lagrangian Hessian (verify saddles)

Part 2: 20D generalization + multi-start with trust-constr

Actually, let me be strategic. The user has done a lot of computation. Let me:

Clearly state the findings

Propose ONE focused next step (not many)

Provide code for that step

Most productive next step: 20D generalization. Because:

The 15D parameterization is clearly limited

The saddles might be artifacts of the limitation

Going to 20D is a natural extension

Let me code 20D:

python
# 20D: each P_j = (a_j, b_j, c_j, d_j) with c_j, d_j arbitrary

def make_vertices_20d(p):
    V = {'O': np.array([0.,0.,0.,0.]), 'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([p[4*i], p[4*i+1], p[4*i+2], p[4*i+3]])
    return V
Then optimize in 20D.

Let me write this.

Also — I should think about what the code needs. The user needs:

Proper Hessian to verify saddles

20D multi-start to see if true minima exist

Let me write compact code:

python
# (I) LAGRANGIAN HESSIAN + 20D GENERALIZATION

# Part 1: compute λ = (∇S·∇V)/||∇V||² at each "minimum"
#         compute H_L = H_S - λ H_V
#         project H_L onto tangent
#         check eigenvalues

# Part 2: 20D parameterization
#         multi-start trust-constr
#         check if new minima found
Let me write it out. I'll aim for a comprehensive but focused code.

Also — I noticed ||∇V|| isn't zero at either point. This is actually expected for a critical point. The volume constraint is "active" — the surface is locally a codim-1 manifold.

Wait — but the constraint is V = V_target. So ∇V shouldn't be zero. That's expected.

OK let me finalize the response.

Key numbers for response:

GLOBAL_MIN: S=676.78, index 4, 4 negative eigs (-93, -51, -49, -1.7), Z₂ symmetry to 3.5e-6

FLAT_RICH: S=761.12, index 6, 6 negative eigs, Z₂ symmetry to 1.9e-7

Only symmetry is Z₂ = (2 5)(3 4)

Neither point is a true minimum

Implications:

SLSQP found critical points, not minima

The Z₂ symmetry is genuine (only combinatoric symmetry)

Both configurations respect Z₂ geometrically

The 15D parameterization may be limiting (constrains x3,x4 to unit circle)

For the response:

Report findings clearly

Recommend: (a) proper Hessian to verify (b) 20D generalization

Provide code for both

Let me write concise code.

Actually — the user's followup will be "kirjoita koodi" so let me structure the response carefully.

Response structure:

Main finding: both are saddles

Interpretation:

SLSQP finds KKT points, not always minima

The 15D parameterization is limited

Z₂ symmetry confirmed

Recommendation: verify + expand

Code

Let me write compact, correct code.
