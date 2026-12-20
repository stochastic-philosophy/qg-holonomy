# 052-koodi-konsolituloste-analyysi+053-koodi — Analyysi (G): Emergentti Z₂-symmetria (2 5)(3 4) ja 6/6 AB-flat + Koodi (H): Hessian ja automorfismit

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_010_(G)_geometry_characterization.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_011_(H)_Hessian-analysis_+_complete_symmetry_group.ipynb

## Content
Lauri Arvilommi:
[052-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
# Konsolitulosteen analyysi — symmetria paljastui, ja se on Z₂

Tulos on merkittävä: **löysimme piilotetun symmetrian**, joka ei ollut lähtökonfiguraatiossa. Käyn läpi löydökset ja ehdotan seuraavaa askelta.

## 1. Multi-start paljastaa selkeän maiseman

Nyt näemme selvästi **neljä eri lokaalia minimiä**:

| S | flat | starttien määrä | Huomio |
|---|---|---|---|
| 676.78 | 2 | 2/15 | **globaali** |
| 713.64 | 4 | **8/15** | **dominoiva lokaali** |
| 761.12 | 8 | 3/15 | **flat-rikas** |
| 841.17 | 4 | 1/15 | marginaali |

Huomaa: **4-flat-lokaali (S=713) on kaikkein laajin altaan** — 8/15 starteista päätyy sinne. Globaali minimi on "kapeampi" (vain 2/15). Tämä on tärkeä havainto: 4-flat-minimi saattaa olla **termodynaamisesti dominoiva**, vaikka se ei ole absoluuttinen minimi.

## 2. **Piilotettu symmetria: Z₂ permutaatio (2 5)(3 4)**

Molemmat minimit kunnioittavat permutaatiota `perm = (1, 5, 4, 3, 2)`, joka on involution:

- **P1 pysyy paikallaan**
- **P2 ↔ P5** (a_2 ≈ a_5, b_2 ≈ b_5)
- **P3 ↔ P4** (a_3 ≈ a_4, b_3 ≈ b_4)

Tarkistetaan globaalin minimin arvot:

| | a | b |
|---|---|---|
| P2 | 12.78668 | 12.78670 |
| P5 | 12.78678 | 12.78681 |
| **ero** | **1e-4** | **1e-4** |

| | a | b |
|---|---|---|
| P3 | 13.98102 | 13.98105 |
| P4 | 13.98103 | 13.98105 |
| **ero** | **1e-5** | **0** |

**Erot ovat 4-5 suuruusluokkaa pienempiä kuin tyypillinen särmänpituus.** Symmetria on siis käytännössä eksakti.

**Tämä on emergentti symmetria:** lähtökonfiguraatiossa a_j = j³ = (1,8,27,64,125) ei ole symmetrinen (a₂=8 ≠ a₅=125). Optimoija kuitenkin löysi konfiguraation, jossa tämä Z₂-symmetria on palautettu. Tämä kertoo, että **klassinen ratkaisu (stationaaripiste) kunnioittaa kompleksin automaattista symmetriaa**, vaikka lähtökohta ei.

## 3. Flat-rikas minimi on rakenteellisesti erityinen

Flat-rikkaan minimin 8 flat-kolmiota:

```
(A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5)  ← 6/6 AB-kolmiota!
(O,P1,P3), (O,P1,P4)                                        ← 2 lisää
```

**Kaikki särmän AB sisältämät kolmiot ovat flat!** Tämä on vahva rakenteellinen ominaisuus: särmän AB "ympäristö" on paikallisesti tasainen. Tämä vastaa AB-Rich -vaihetta, jonka näimme aiemmin 2D-skannauksessa (`φ₁ ≥ 0.5`).

Globaali minimi puolestaan säilyttää vain 2 flat-kolmiota: `(A,B,P2)` ja `(A,B,P5)` — jotka ovat **symmetriset pariensa** (perm vaihtaa P2↔P5)!

## 4. Mitä tämä tarkoittaa

- **Z₂-symmetria on aidosti olemassa** ja se on emergentti klassisella tasolla
- **Flat-rikas minimi on erityinen** — se säilyttää 6/6 AB-kolmioista flat
- **S⁴ ei ole Ricci-flat** — kuten teoriakin ennustaa
- **Eri minimien välillä on selkeä hierarkia**, joka ei ole pelkästään "S pienin = paras"

## Mikä on seuraava askel

Ennen kuin katsomme eteenpäin (esim. 25D edge-length formalism tai Regge-yhtälöt suoraan), tarvitsemme kaksi asiaa:

1. **Hessian-analyysi** — ovatko löydetyt pisteet *aitoja* lokaaleja minimejä (kaikki eigenarvot positiivisia) vai satuloita?
2. **Täydellinen automaattinen symmetriaryhmä** — onko (2 5)(3 4) ainoa symmetria, vai onko kompleksilla suurempi symmetriaryhmä (jota optimoija ei ole realisoinut)?

Kirjoitetaan koodi näihin.

# Colab-koodi: (H) Hessian-analyysi + täydellinen symmetriaryhmä

```python
# =============================================================
# (H) HESSIAN ANALYSIS + FULL AUTOMORPHISM GROUP
# =============================================================
import numpy as np
from itertools import combinations, permutations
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
    M = np.column_stack([V[v] - v0 for v in sigma[1:]])
    return abs(np.linalg.det(M)) / 24.0

def simplex_4volumes(V):
    return np.array([simplex_4volume(V, s) for s in simplices])

def S_regge_only(phi, a, b):
    V = make_vertices(a, b, phi); S = 0.0; fc = 0
    for tri in triangles:
        d = delta_for_triangle(V, tri)
        if d is None: continue
        S += d * triangle_area(V, tri)
        if abs(d) < 1e-6: fc += 1
    return S, fc

def V_4_only(phi, a, b):
    return simplex_4volumes(make_vertices(a, b, phi)).sum()

phi_bounds = [(-2*np.pi, 4*np.pi)] * 5
a_bounds = [(0.1, 500.0)] * 5
b_bounds = [(0.1, 500.0)] * 5
bounds = phi_bounds + a_bounds + b_bounds

def S_wrap(x):
    try:
        S, _ = S_regge_only(x[:5], x[5:10], x[10:15])
        return S if np.isfinite(S) else 1e10
    except: return 1e10

def V_constraint(V_target):
    def f(x):
        try: return V_4_only(x[:5], x[5:10], x[10:15]) - V_target
        except: return 1e5
    return f

# ---------- reference ----------
V4_base = V_4_only(phi_base, a_base, b_base)

print("="*78)
print("(H) HESSIAN + FULL AUTOMORPHISM GROUP")
print("="*78)

# =============================================================
# [1] Refine known minima from 052
# =============================================================
initial_minima = {
    'GLOBAL_MIN': {
        'phi': np.array([1.36726, 9.64412, 5.33222, 3.68549, 5.65677]),
        'a':   np.array([14.30600, 12.78668, 13.98102, 13.98103, 12.78678]),
        'b':   np.array([14.30602, 12.78670, 13.98105, 13.98105, 12.78681]),
    },
    'FLAT_RICH': {
        'phi': np.array([7.36020, 2.24386, 3.41151, 11.30888, 6.19334]),
        'a':   np.array([17.98184, 2.28006, 17.32602, 17.32602, 2.28007]),
        'b':   np.array([17.98180, 2.28005, 17.32598, 17.32598, 2.28006]),
    },
}

print("\n[1] Refine known minima")
cons = {'type': 'eq', 'fun': V_constraint(V4_base)}
refined = {}
for name, vals in initial_minima.items():
    x0 = np.concatenate([vals['phi'], vals['a'], vals['b']])
    res = minimize(S_wrap, x0, method='SLSQP', bounds=bounds,
                   constraints=cons,
                   options={'maxiter': 400, 'ftol': 1e-10})
    phi = res.x[:5]; a = res.x[5:10]; b = res.x[10:15]
    Sr, fc = S_regge_only(phi, a, b)
    refined[name] = {'phi': phi.copy(), 'a': a.copy(), 'b': b.copy(),
                     'S': Sr, 'flat': fc}
    print(f"  {name}: S={Sr:.6f}, flat={fc}, success={res.success}")

# =============================================================
# [2] HESSIAN (15x15 unconstrained)
# =============================================================
def compute_hessian(p, eps=1e-6):
    n = len(p)
    H = np.zeros((n, n))
    f0 = S_wrap(p)
    for i in range(n):
        for j in range(i, n):
            if i == j:
                pp = p.copy(); pp[i] += eps
                pm = p.copy(); pm[i] -= eps
                H[i, i] = (S_wrap(pp) - 2*f0 + S_wrap(pm)) / eps**2
            else:
                ppp = p.copy(); ppp[i] += eps; ppp[j] += eps
                ppm = p.copy(); ppm[i] += eps; ppm[j] -= eps
                pmp = p.copy(); pmp[i] -= eps; pmp[j] += eps
                pmm = p.copy(); pmm[i] -= eps; pmm[j] -= eps
                H[i, j] = (S_wrap(ppp) - S_wrap(ppm) - S_wrap(pmp) + S_wrap(pmm)) / (4*eps**2)
                H[j, i] = H[i, j]
    return H

print("\n[2] HESSIAN (15x15, unconstrained)")
for name, cfg in refined.items():
    p = np.concatenate([cfg['phi'], cfg['a'], cfg['b']])
    H = compute_hessian(p)
    eigs = np.sort(np.linalg.eigvalsh(H))
    n_pos = sum(1 for e in eigs if e > 1e-3)
    n_neg = sum(1 for e in eigs if e < -1e-3)
    n_zero = 15 - n_pos - n_neg
    print(f"\n  {name}:  S={cfg['S']:.4f}")
    print(f"    Positive: {n_pos}   Negative: {n_neg}   Zero/near-zero: {n_zero}")
    print(f"    Eigenvalues (sorted):")
    for i, e in enumerate(eigs):
        tag = '+' if e > 1e-3 else ('-' if e < -1e-3 else '~0')
        print(f"      λ{i+1:2d} = {e:+12.4e}  [{tag}]")

# =============================================================
# [3] COMBINATORIAL AUTOMORPHISM GROUP
# =============================================================
def is_comb_sym(perm):
    def remap(v):
        if v in ['O','A','B']: return v
        return f'P{perm[int(v[1:])-1]}'
    simplex_set = {tuple(sorted(s)) for s in simplices}
    for s in simplices:
        if tuple(sorted(remap(v) for v in s)) not in simplex_set:
            return False
    return True

print("\n[3] COMBINATORIAL AUTOMORPHISM GROUP")
print("    (all permutations of {P1..P5} preserving the 14-simplex complex)")

all_perms = list(permutations([1,2,3,4,5]))
comb_syms = [perm for perm in all_perms
             if perm != (1,2,3,4,5) and is_comb_sym(perm)]
print(f"    Trivial: (1,2,3,4,5)")
print(f"    Non-trivial: {len(comb_syms)}")

def cycle_notation(perm):
    # perm is 1-indexed, perm[i] is image of i+1
    mapping = {i+1: perm[i] for i in range(5)}
    seen = set(); cycles = []
    for i in range(1, 6):
        if i in seen: continue
        cyc = []; j = i
        while j not in seen:
            seen.add(j); cyc.append(j); j = mapping[j]
        if len(cyc) > 1: cycles.append(tuple(cyc))
    return cycles if cycles else None

for p in comb_syms:
    cn = cycle_notation(p)
    print(f"    {p}   cycles: {cn}")

# =============================================================
# [4] GEOMETRIC SYMMETRY AT EACH MINIMUM
# =============================================================
def edge_length_diff(perm, V):
    edge_set = set()
    for s in simplices:
        for e in combinations(s, 2):
            edge_set.add(tuple(sorted(e)))
    def remap(v):
        if v in ['O','A','B']: return v
        return f'P{perm[int(v[1:])-1]}'
    max_diff = 0.0
    for e in edge_set:
        ep = tuple(sorted([remap(e[0]), remap(e[1])]))
        d1 = np.linalg.norm(V[e[0]] - V[e[1]])
        d2 = np.linalg.norm(V[ep[0]] - V[ep[1]])
        max_diff = max(max_diff, abs(d1 - d2))
    return max_diff

print("\n[4] GEOMETRIC SYMMETRY (edge lengths preserved)")
print("    tolerance: max edge diff < 0.01")

for name, cfg in refined.items():
    V = make_vertices(cfg['a'], cfg['b'], cfg['phi'])
    edge_set = set()
    for s in simplices:
        for e in combinations(s, 2):
            edge_set.add(tuple(sorted(e)))
    mean_len = np.mean([np.linalg.norm(V[e[0]] - V[e[1]]) for e in edge_set])
    print(f"\n  {name}:  (mean edge length = {mean_len:.4f})")

    geo_hits = []
    for p in comb_syms:
        md = edge_length_diff(p, V)
        rel = md / mean_len
        if md < 0.01:
            geo_hits.append((p, md, rel))
            print(f"    {p}: max_diff={md:.4e} (rel={rel:.4e})  ✓ SYMMETRY")
        elif md < 1.0:
            print(f"    {p}: max_diff={md:.4e} (rel={rel:.4e})  ✗ near-symmetry")
    print(f"    → {len(geo_hits)} genuine geometric symmetries")

# =============================================================
# [5] CONSTRAINED HESSIAN (project onto tangent of ΣV_4 = V_base)
# =============================================================
print("\n[5] CONSTRAINED HESSIAN  (project onto tangent of ΣV_4 = V_base)")

for name, cfg in refined.items():
    p = np.concatenate([cfg['phi'], cfg['a'], cfg['b']])
    # ∇V
    eps = 1e-5
    gV = np.zeros(15)
    for i in range(15):
        pp = p.copy(); pp[i] += eps
        pm = p.copy(); pm[i] -= eps
        gV[i] = (V_4_only(pp[:5], pp[5:10], pp[10:15])
                 - V_4_only(pm[:5], pm[5:10], pm[10:15])) / (2*eps)

    gV_norm = gV / np.linalg.norm(gV)
    P = np.eye(15) - np.outer(gV_norm, gV_norm)

    H = compute_hessian(p)
    H_proj = P @ H @ P
    eigs = np.sort(np.linalg.eigvalsh(H_proj))
    # Drop the trivial zero mode from projection (largest is the constraint direction)
    nz_eigs = eigs[np.abs(eigs) > 1e-4]
    n_pos = sum(1 for e in nz_eigs if e > 0)
    n_neg = sum(1 for e in nz_eigs if e < 0)

    print(f"\n  {name}:")
    print(f"    ||∇V|| = {np.linalg.norm(gV):.4e}")
    print(f"    Tangent eigenvalues ({len(nz_eigs)}):")
    print(f"    Positive: {n_pos}, Negative: {n_neg}")
    for i, e in enumerate(nz_eigs):
        tag = '+' if e > 0 else '-'
        print(f"      μ{i+1:2d} = {e:+12.4e}  [{tag}]")

    if n_neg == 0:
        print(f"    → TRUE LOCAL MINIMUM in constrained problem")
    elif n_neg == 1:
        print(f"    → SADDLE (index 1)")
    elif n_neg <= 3:
        print(f"    → SADDLE (index {n_neg})")
    else:
        print(f"    → HIGHER-ORDER SADDLE (index {n_neg})")

print("\n" + "="*78)
print("DONE -- copy the full console output for analysis")
print("="*78)
```

## Mitä tuloksista katsoa

**Hessian [2]:** Unconstrained 15×15 -eigenarvot. Odotettavissa:
- Useita negatiivisia (koska piste ei ole stationaarinen vapaassa avaruudessa — vain rajoitetussa)
- Muutama nolla (constraint-suunta ∇V)
- Positiivisia (aidot min-suunnat)

**Combinatorial symmetries [3]:** Koko kompleksin symmetriaryhmä. Tähän mennessä olemme nähneet vain yhden: (2 5)(3 4) P1:n kiinnittävän involution. Jos löytyy useampia, kompleksilla on suurempi symmetriaryhmä kuin luulimme.

**Geometric symmetry [4]:** Realisoituvatko löydetyt symmetriat kussakin minimissä? (2 5)(3 4) pitäisi näkyä molemmissa. Muut symmetriat saattavat realisoitua tai olla realisoitumatta.

**Constrained Hessian [5]:** Tämä on **ratkaiseva testi**. Jos kaikki 14 tangentin eigenarvoa ovat positiivisia → kyseessä on **aito lokaali minimi** rajoitetussa ongelmassa. Jos jokin on negatiivinen → kyseessä on **satula** ja minimi on muualla.

Erityisesti: jos flat-rikas (S=761) osoittautuu satulaksi, se ei ole "aito" faasi — vain välivaihe globaaliin minimiin. Jos se on aito minimi, se on itsenäinen faasi, jolla on oma termodynaaminen merkitys.

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta (esim. Regge-yhtälöt suoraan, 25D edge-length formalism, tai Hessian-pohjainen hajoaminen).

---

Deepseek-ajattelu:

