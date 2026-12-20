# 051-koodi-konsolituloste-analyysi+052-koodi — Analyysi (F): S ∝ V₄ itsesimilaari perhe ja flat=8-lokaaliminimi + Koodi (G): Geometrian karakterisointi

Attachments: 051-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_009_(F)_volume-constrained_minimization.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_010_(G)_geometry_characterization.ipynb

## Prompt
[051-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — S ∝ V on tärkein löydös, ja nyt on aika katsoa mitä optimoija löysi

Tulokset ovat erittäin puhtaita. Käyn läpi kolme päähavaintoa ja ehdotan seuraavaa askelta.

## 1. S ∝ V tarkasti — itsesimilaari perhe

Taulukosta F laskettu S/V-suhde:

| V₀/V_base | S_min | **S/V** |
|---|---|---|
| 0.25 | 176.21 | 40.42 |
| 0.50 | 341.79 | 39.19 |
| 1.00 | 676.78 | **38.80** |
| 2.00 | 1348.66 | 38.66 |
| 4.00 | 2693.34 | 38.61 |
| 8.00 | 5383.19 | 38.59 |
| 16.00 | 10763.70 | 38.57 |
| 32.00 | 21624.97 | 38.75 |

Suhde konvergoi **38.57**:ään suurilla V₀:illa. Tämä tarkoittaa:

- **Optimoitu muoto on geometrisesti sama kaikilla V₀:illa** — itsesimilaari perhe
- **Λ_eff = (1/2)(dS/dV) ≈ 19.3** on hyvin määritelty
- **S⁴:n Λ_round = 3.69** (aiempi kaava) → **Λ_eff on 5.25 × suurempi**

Fysikaalisesti: 14-simplikaation kompleksi on **olennaisesti "piikikäs"** — se ei ole lähellä pyöreää S⁴:tä. Tämä on odotettua: 14 simplikaatiota on liian vähän muodostamaan sileää 4-palloa. Kvantitatiivinen ero Λ_eff/Λ_round ≈ 5 on kuitenkin suuri ja ansaitsee selityksen.

## 2. Baseline on kaukana optimista — ja flat=8 on erillinen lokaali minimi

- **Baseline: S = 3214.8** (8 flat)
- **Globaali minimi: S = 676.8** (2 flat) — **79 % pudotus**
- **Flat=8 lokaali minimi: S = 846** (8 flat) — säilyttää flat-rakenteen!

Tämä on tärkein yksittäinen löydös: **on olemassa lokaali minimi, joka säilyttää 8 flat-kolmiota**. Se on 4× matalampi kuin baseline, mutta 25 % korkeampi kuin globaali minimi. Tämä kertoo, että flat-rakenne ei ole sattumaa — se on aidosti "paikallinen rakenne", joka kestää optimoinnin.

## 3. Monimutkainen maisema — 6 eri lokaalia minimiä

Multi-start paljasti useita erillisiä minimejä samalla tilavuudella:

| S | flat | min4V | Huomio |
|---|---|---|---|
| 676.78 | 2 | 3.80e-2 | globaali, 5/10 start |
| 713.64 | 4 | 3.77e-2 | lokaali |
| 718.48 | 4 | 3.34e-2 | lokaali |
| **845.99** | **8** | 5.62e-4 | **flat-rikas** |
| 939.72 | 9 | 2.83e-10 | lähes-degeneroitu |
| 1252.92 | 6 | 4.38e-16 | degeneroitu |

Huomaa: flat=8-minimillä `min4V = 5.6e-4` — yksi simplikaatti on kutistunut 60× pienemmäksi kuin baseline. Se on lähellä degeneraatiota, mutta ei kuitenkaan.

## Mitä seuraavaksi

Kaikki kvantitatiivinen data on nyt kasassa. Seuraava looginen askel on **katsoa, mitä optimoija oikeasti löysi** — eli kuvata globaalin minimin ja flat=8-minimin geometria yksityiskohtaisesti. Tämä vastaa kysymyksiin:

1. **Onko globaali minimi symmetrinen?** Onko P₁..P₅:llä jokin permutaatiosymmetria, vai onko rakenne asymmetrinen?
2. **Kuinka "säännöllinen" kukin konfiguraatio on?** Särmänpituuksien ja 4-tilavuuksien jakauma kertoo, onko kyseessä "sileä" kompleksi vai hyvin epätasainen.
3. **Mikä erottaa flat=8-minimin globaalista minimistä?** Mitkä parametrit liikkuivat, mitkä pysyivät?
4. **Missä 2 flat-kolmiota ovat globaalissa minimissä?** Ovatko ne samat kuin baselinen 8:n osajoukko, vai täysin eri kolmioita?

# Colab-koodi: (G) Geometrian karakterisointi

```python
# =============================================================
# (G) GEOMETRY CHARACTERIZATION of optimal configurations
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

def diagnostics(a, b, phi):
    V = make_vertices(a, b, phi); V4s = simplex_4volumes(V)
    keys = ['O','A','B','P1','P2','P3','P4','P5']
    vlist = [V[k] for k in keys]
    md = min(np.linalg.norm(vlist[i]-vlist[j])
             for i in range(8) for j in range(i+1, 8))
    return V4s, md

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

# Reference baseline
Sr0, fc0 = S_regge_only(phi_base, a_base, b_base)
V4s0, md0 = diagnostics(a_base, b_base, phi_base)
V4_base = V4s0.sum()

print("="*78)
print("(G) GEOMETRY CHARACTERIZATION of optimal configurations")
print("="*78)

# =============================================================
# [1] Multi-start (new seed to explore basins broadly)
# =============================================================
print(f"\n[1] Multi-start at V_target = V_base = {V4_base:.4f}")
print(f"    n_starts = 15, seed = 2024")

V_target = V4_base
cons = {'type': 'eq', 'fun': V_constraint(V_target)}
rng = np.random.default_rng(2024)

results = []
for k in range(15):
    if k == 0:
        x0 = np.concatenate([phi_base, a_base, b_base])
    else:
        dphi = rng.uniform(-1.0, 1.0, 5)
        dlog = rng.uniform(-0.5, 0.5, 10)
        phi0 = phi_base + dphi
        a0 = a_base * np.exp(dlog[:5])
        b0 = b_base * np.exp(dlog[5:])
        x0 = np.concatenate([phi0, a0, b0])
        try:
            V_c = V_4_only(x0[:5], x0[5:10], x0[10:15])
            scale = (V_target / V_c)**0.25
            x0[5:10] *= scale; x0[10:15] *= scale
        except: pass
    try:
        res = minimize(S_wrap, x0, method='SLSQP', bounds=bounds,
                       constraints=cons,
                       options={'maxiter': 300, 'ftol': 1e-9})
        phi = res.x[:5]; a = res.x[5:10]; b = res.x[10:15]
        Sr, fc = S_regge_only(phi, a, b)
        V4s, md = diagnostics(a, b, phi)
        results.append({
            'start': k, 'S': Sr, 'flat': fc,
            'phi': phi.copy(), 'a': a.copy(), 'b': b.copy(),
            'V4s': V4s.copy(), 'min4V': V4s.min(), 'minDist': md,
            'V': V4s.sum()
        })
        print(f"  start {k:2d}: S={Sr:10.4f}, flat={fc:2d}, "
              f"min4V={V4s.min():.3e}, minDist={md:.3e}")
    except Exception as e:
        print(f"  start {k:2d}: FAILED: {str(e)[:60]}")

if not results:
    print("NO RESULTS — exit")
else:
    global_min = min(results, key=lambda r: r['S'])
    flat_rich = [r for r in results if r['flat'] >= 7]
    flat8_min = min(flat_rich, key=lambda r: r['S']) if flat_rich else None

    print(f"\n    Global min:  S={global_min['S']:.4f}, "
          f"flat={global_min['flat']}, start={global_min['start']}")
    if flat8_min:
        print(f"    Flat>=7 min: S={flat8_min['S']:.4f}, "
              f"flat={flat8_min['flat']}, start={flat8_min['start']}")
    else:
        print(f"    Flat>=7: NOT FOUND in 15 starts (try different seed)")

    # =============================================================
    # [2] Geometry dump
    # =============================================================
    def dump_geometry(name, config):
        print(f"\n{'='*78}")
        print(f"[GEOMETRY] {name}")
        print(f"{'='*78}")
        print(f"  S_Regge  = {config['S']:.6f}")
        print(f"  V_4_tot  = {config['V']:.6f}")
        print(f"  flat     = {config['flat']}/40")
        print(f"  min4V    = {config['min4V']:.4e}")
        print(f"  minDist  = {config['minDist']:.4e}")
        phi, a, b = config['phi'], config['a'], config['b']
        print(f"\n  Parameters:")
        for i in range(5):
            print(f"    P{i+1}: φ={phi[i]:+10.5f}  a={a[i]:10.5f}  b={b[i]:10.5f}")
        V = make_vertices(a, b, phi)
        print(f"\n  Vertices (4D coords):")
        for k in ['O','A','B','P1','P2','P3','P4','P5']:
            print(f"    {k:2s} = [{V[k][0]:+10.4f} {V[k][1]:+10.4f} "
                  f"{V[k][2]:+10.4f} {V[k][3]:+10.4f}]")
        edge_set = set()
        for s in simplices:
            for e in combinations(s, 2):
                edge_set.add(tuple(sorted(e)))
        lengths = np.array([np.linalg.norm(V[e[0]] - V[e[1]]) for e in edge_set])
        ls = np.sort(lengths)
        print(f"\n  Edge lengths (25):")
        print(f"    min={ls[0]:.4f}  max={ls[-1]:.4f}  mean={ls.mean():.4f}  "
              f"std={ls.std():.4f}")
        print(f"    max/min = {ls[-1]/ls[0]:.2f}")
        print(f"    all sorted: {[round(float(x), 3) for x in ls]}")
        V4s = config['V4s']
        print(f"\n  Simplex 4-volumes (14):")
        print(f"    min={V4s.min():.5f}  max={V4s.max():.5f}  "
              f"mean={V4s.mean():.5f}  std={V4s.std():.5f}")
        print(f"    sorted: {[round(float(x), 4) for x in np.sort(V4s)]}")
        deltas = []; areas = []; flats = []
        for tri in triangles:
            d = delta_for_triangle(V, tri); ar = triangle_area(V, tri)
            if d is not None:
                deltas.append(d); areas.append(ar)
                if abs(d) < 1e-6: flats.append(tri)
        deltas = np.array(deltas); areas = np.array(areas)
        print(f"\n  Triangles (40):")
        print(f"    areas: min={areas.min():.4f}  max={areas.max():.4f}  "
              f"mean={areas.mean():.4f}")
        print(f"    |δ|:   min={abs(deltas).min():.4e}  "
              f"max={abs(deltas).max():.4f}  "
              f"median={np.median(abs(deltas)):.4f}")
        print(f"    flat triangles ({len(flats)}):")
        for ft in sorted(flats):
            print(f"      {ft}")

    baseline_config = {
        'phi': phi_base.copy(), 'a': a_base.copy(), 'b': b_base.copy(),
        'S': Sr0, 'flat': fc0, 'V4s': V4s0.copy(),
        'min4V': V4s0.min(), 'minDist': md0, 'V': V4_base
    }
    dump_geometry("BASELINE", baseline_config)
    dump_geometry("GLOBAL MINIMUM", global_min)
    if flat8_min:
        dump_geometry("FLAT-RICH LOCAL MIN", flat8_min)

    # =============================================================
    # [3] Symmetry check (P_j permutation preserving edge lengths)
    # =============================================================
    print(f"\n{'='*78}")
    print("[3] P_j-permutation symmetry check (tolerance: 5% of edge length)")
    print(f"{'='*78}")

    def check_perm_sym(config, tol_rel=0.05):
        V = make_vertices(config['a'], config['b'], config['phi'])
        edge_set = set()
        for s in simplices:
            for e in combinations(s, 2):
                edge_set.add(tuple(sorted(e)))
        base_len = {e: np.linalg.norm(V[e[0]] - V[e[1]]) for e in edge_set}
        mean_len = np.mean(list(base_len.values()))
        tol = tol_rel * mean_len
        syms = []
        for perm in permutations([1,2,3,4,5]):
            if perm == (1,2,3,4,5): continue
            def remap(v):
                if v in ['O','A','B']: return v
                return f'P{perm[int(v[1:])-1]}'
            max_diff = 0
            for e in edge_set:
                ep = tuple(sorted([remap(e[0]), remap(e[1])]))
                if ep not in base_len:
                    max_diff = float('inf'); break
                max_diff = max(max_diff, abs(base_len[e] - base_len[ep]))
            if max_diff < tol:
                syms.append((perm, max_diff))
        return syms

    for label, cfg in [('baseline', baseline_config),
                       ('global_min', global_min)] + \
                      ([('flat_rich', flat8_min)] if flat8_min else []):
        syms = check_perm_sym(cfg)
        if syms:
            print(f"    {label}: {len(syms)} symmetries")
            for perm, md in syms[:5]:
                print(f"      perm={perm}, max_diff={md:.4e}")
        else:
            print(f"    {label}: no P_j-symmetry")

    # =============================================================
    # [4] Which flats survive? Cross-compare flat triangle sets
    # =============================================================
    print(f"\n{'='*78}")
    print("[4] Flat-triangle comparison between configurations")
    print(f"{'='*78}")

    def get_flat_set(config):
        V = make_vertices(config['a'], config['b'], config['phi'])
        return sorted([tri for tri in triangles
                       if (d := delta_for_triangle(V, tri)) is not None
                       and abs(d) < 1e-6])

    base_flats = set(get_flat_set(baseline_config))
    glob_flats = set(get_flat_set(global_min))
    print(f"    Baseline flats ({len(base_flats)}): {sorted(base_flats)}")
    print(f"    Global-min flats ({len(glob_flats)}): {sorted(glob_flats)}")
    print(f"    Overlap: {len(base_flats & glob_flats)} triangles")
    if base_flats & glob_flats:
        print(f"      shared: {sorted(base_flats & glob_flats)}")
    if flat8_min:
        fr_flats = set(get_flat_set(flat8_min))
        print(f"    Flat-rich flats ({len(fr_flats)}): {sorted(fr_flats)}")
        print(f"    Overlap with baseline: "
              f"{len(base_flats & fr_flats)} triangles")
        if base_flats & fr_flats:
            print(f"      shared: {sorted(base_flats & fr_flats)}")

print(f"\n{'='*78}")
print("DONE — copy the full console output for analysis")
print(f"{'='*78}")
```

## Mitä tuloksista kannattaa erityisesti katsoa

**Kohdassa [2]** (geometry dump):
- **Särmänpituuksien jakauma**: onko `max/min` lähellä 1:tä (säännöllinen) vai suuri (epätasainen)? Tämä kertoo, kuinka "sileä" kompleksi on
- **4-tilavuuksien jakauma**: erityisesti `min/max`-suhde. Baseline oli `0.036 / 4.37` (suhde 120), mikä on hyvin epätasainen
- **Flat-kolmioiden lista**: ovatko globaalin minimin 2 flat-kolmiota sama kolmio kuin jokin baselinen 8:sta, vai täysin eri?

**Kohdassa [3]** (symmetria):
- Jos `global_min` tai `flat_rich` antaa symmetrioita (esim. P₁↔P₃ ja P₂↔P₄), se paljastaa piilotetun rakenteen — optimoija löysi symmetrisen konfiguraation
- Jos ei symmetrioita → optimoitu muoto on aidosti asymmetrinen, ja "kanoninen muoto" on epäsäännöllinen

**Kohdassa [4]** (flat-vertailu):
- Jos globaalin minimin 2 flat-kolmiota ovat osa baselinen 8:aa → flatness on "osittain säilyvää"
- Jos täysin eri kolmioita → flatness on "liikkuva" rakenne, joka määräytyy paikallisesta geometriasta

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja voimme päättää, onko seuraava askel (H) 25D edge-length -formalismi, Hessian-analyysi, vai jotain muuta.
