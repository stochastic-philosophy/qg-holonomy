# 047-koodi — Python-koodi (A2+B): Tarkat 1D-transitiot, siirtosymmetria ja 2D-skannaus

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_005_(A)_exact_1D-transitions_+_symmetry_test_+_(B)_2D-scan.ipynb

## Prompt
Kirjoittaisitko minulle koodin ehdottamaasi ajoa varten?

## Content
# Colab-koodi: (A) tarkat 1D-transitiot + symmetriatesti + (B) 2D-skannaus

Alla oleva koodi on **yksi solu**. Se tekee kolme asiaa:

1. **Part A** — tarkentaa kaikki 18 kriittistä 1D-transitiota (kiss-pisteet ja intervallien rajat) `brentq`- ja `minimize_scalar`-menetelmillä 8 desimaalin tarkkuudella
2. **Part A2** — testaa suoraan, onko `δ(O,P1,P3)` ja `δ(O,P1,P5)` aidosti vain `φ₁ − φ₃`:n funktio (kuten (A)-osion identtiset δ-arvot vihjasivat)
3. **Part B** — 2D-skannaus `(φ₁, φ₃−π) ∈ [−1,1]×[−1,1]` ja flat-lokuksen luokittelu + ASCII-kuvat avainkolmioille

```python
# =============================================================
# (A) Refined 1D transitions + symmetry test + (B) 2D scan
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import brentq, minimize_scalar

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
    return np.arccos(np.clip(np.dot(pu1, pu2) / (n1p*n2p), -1.0, 1.0))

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

def delta_at_phi1(p1, tri):
    phi = phi_base.copy(); phi[0] = p1
    return delta_for_triangle(make_vertices(a_base, b_base, phi), tri)

def delta_at_phi1_phi3(p1, p3, tri):
    phi = phi_base.copy(); phi[0] = p1; phi[2] = p3
    return delta_for_triangle(make_vertices(a_base, b_base, phi), tri)

# =============================================================
# PART A: refined 1D transitions
# =============================================================
print("="*80)
print("PART A: refined 1D transitions  (previous hints from 046 run)")
print("="*80)

hint_list = [
    ('kiss',     ('P1','P3','P4'), -0.4450),
    ('kiss',     ('P1','P4','P5'), +0.5044),
    ('kiss?',    ('A','P1','P4'),  +0.0445),
    ('kiss?',    ('B','P1','P4'),  +0.0445),
    ('interval', ('O','P1','P3'),  -0.4500),
    ('interval', ('A','B','P3'),   -0.4400),
    ('interval', ('A','O','P4'),   -0.4500),
    ('interval', ('B','O','P4'),   -0.4500),
    ('interval', ('O','P1','P4'),  -0.4500),
    ('interval', ('O','P1','P4'),  +0.5000),
    ('interval', ('O','P3','P4'),  -0.4500),
    ('interval', ('A','O','P5'),   +0.5000),
    ('interval', ('B','O','P5'),   +0.5000),
    ('interval', ('O','P1','P5'),  +0.5000),
    ('interval', ('O','P4','P5'),  +0.5000),
    ('interval', ('A','B','P1'),   +0.5050),
    ('interval', ('A','B','P4'),   +0.5050),
    ('interval', ('A','B','P5'),   +0.5050),
]

def refine_transition(tri, hint, window=0.02):
    grid = np.linspace(hint - window, hint + window, 801)
    vals = np.array([delta_at_phi1(p, tri) for p in grid])
    vals = np.where(np.isnan(vals), 0.0, vals)
    eps = 1e-10

    boundaries = []
    for sign in (+1, -1):
        shifted = vals - sign * eps
        for i in range(len(grid) - 1):
            if shifted[i] * shifted[i+1] < 0:
                try:
                    def g(x):
                        d = delta_at_phi1(x, tri)
                        return (d - sign*eps) if d is not None else 1e10
                    r = brentq(g, grid[i], grid[i+1], xtol=1e-14)
                    boundaries.append(r)
                except: pass

    abs_v = np.abs(vals)
    j = np.argmin(abs_v)
    kiss = None
    if abs_v[j] < 1e-3:
        lo, hi = grid[max(0, j-2)], grid[min(len(grid)-1, j+2)]
        try:
            def fa(x):
                d = delta_at_phi1(x, tri)
                return abs(d) if d is not None else 1e10
            res = minimize_scalar(fa, bounds=(lo, hi), method='bounded',
                                   options={'xatol': 1e-14})
            kiss = (res.x, res.fun)
        except: pass
    return {'boundaries': boundaries, 'kiss': kiss}

print(f"\n{'triangle':26s} {'hint':>9s} {'method':>10s} {'phi1*':>15s} {'|delta|':>12s}")
print("-"*80)
for kind, tri, hint in hint_list:
    res = refine_transition(tri, hint)
    if res['kiss'] is not None and res['kiss'][1] < 1e-8:
        print(f"{str(tri):26s} {hint:+9.4f} {'KISS':>10s} {res['kiss'][0]:+15.8f} {res['kiss'][1]:12.3e}")
    for b in res['boundaries']:
        try: fv = abs(delta_at_phi1(b, tri))
        except: fv = float('nan')
        if np.isfinite(fv):
            print(f"{str(tri):26s} {hint:+9.4f} {'BOUNDARY':>10s} {b:+15.8f} {fv:12.3e}")

# =============================================================
# PART A2: shift-symmetry test  (phi1 - phi3 invariant?)
# =============================================================
print("\n" + "="*80)
print("PART A2: shift-symmetry test  (does delta(p1,p3) = delta(p1+c,p3+c)?)")
print("="*80)

def test_shift_symmetry(tri, p1_0, p3_0):
    print(f"\nTriangle {tri}, base point (phi1={p1_0:+.2f}, phi3-pi={p3_0-np.pi:+.2f}):")
    print(f"{'c':>8s} {'phi1':>8s} {'phi3-pi':>9s} {'delta':>15s} {'|d-d0|':>12s}")
    print("-"*56)
    d0 = delta_at_phi1_phi3(p1_0, p3_0, tri)
    print(f"{0.0:>8.3f} {p1_0:>8.3f} {p3_0-np.pi:>9.3f} {d0:>15.6e} {'—':>12s}")
    for c in [-1.0, -0.5, 0.5, 1.0]:
        p1, p3 = p1_0 + c, p3_0 + c
        d = delta_at_phi1_phi3(p1, p3, tri)
        diff = abs(d - d0) if d is not None and d0 is not None else np.nan
        print(f"{c:>8.3f} {p1:>8.3f} {p3-np.pi:>9.3f} {d:>15.6e} {diff:>12.3e}")

# Test points chosen to be OUTSIDE flat region (so delta != 0, more informative)
test_shift_symmetry(('O','P1','P3'), -0.8, np.pi)        # outside flat
test_shift_symmetry(('O','P1','P3'), +0.3, np.pi + 0.7)  # mix
test_shift_symmetry(('A','B','P3'),  -0.8, np.pi)        # negative control
test_shift_symmetry(('A','B','P3'),  +0.3, np.pi + 0.7)  # mix
test_shift_symmetry(('O','P1','P5'), -0.8, np.pi)
test_shift_symmetry(('O','P1','P5'), +0.3, np.pi + 0.7)

# =============================================================
# PART B: 2D scan (phi1, phi3 - pi)
# =============================================================
print("\n" + "="*80)
print("PART B: 2D scan  (phi1, phi3-pi) in [-1,1] x [-1,1]")
print("="*80)

N = 51
p1_grid = np.linspace(-1.0, 1.0, N)
p3_grid = np.linspace(-1.0, 1.0, N)          # shifted phi3 - pi
phi3_grid = p3_grid + np.pi                  # actual phi3

FLAT_THR = 1e-6
flat_masks = {tri: np.zeros((N, N), dtype=bool) for tri in triangles}
print(f"Grid: {N}x{N} = {N*N} pts. Computing...")
for tri in triangles:
    m = flat_masks[tri]
    for i, p1 in enumerate(p1_grid):
        for j, p3 in enumerate(p3_grid):
            dd = delta_at_phi1_phi3(p1, phi3_grid[j], tri)
            if dd is not None and abs(dd) < FLAT_THR:
                m[i, j] = True
print("Done.\n")

print(f"{'triangle':26s} {'#flat':>6s} {'%':>5s}  classification")
print("-"*100)
for tri in triangles:
    mask = flat_masks[tri]
    n = int(mask.sum())
    if n == 0: continue
    pct = 100 * n / (N * N)
    ii, jj = np.where(mask)
    p1s, p3s = p1_grid[ii], p3_grid[jj]

    if n == 1:
        cls = f"POINT at (phi1={p1s[0]:+.3f}, phi3-pi={p3s[0]:+.3f})"
    else:
        pts = np.column_stack([p1s, p3s])
        pts_c = pts - pts.mean(axis=0)
        cov = pts_c.T @ pts_c / n
        ev, evec = np.linalg.eigh(cov)
        ratio = ev[0] / (ev[1] + 1e-15)
        if ratio < 0.02:
            direction, normal = evec[:, 1], evec[:, 0]
            resid = np.max(np.abs(pts_c @ normal))
            slope = direction[1] / direction[0] if abs(direction[0]) > 1e-10 else np.inf
            if   abs(slope - 1.0) < 0.15: lt = "LINE phi3-phi1=c (slope +1)"
            elif abs(slope + 1.0) < 0.15: lt = "LINE phi3+phi1=c (slope -1)"
            elif abs(slope) < 0.05:       lt = "HORIZONTAL phi3=const"
            elif abs(slope) > 20:         lt = "VERTICAL phi1=const"
            else:                         lt = f"LINE slope={slope:+.3f}"
            cls = f"1D {lt}, resid={resid:.3f}"
        else:
            cls = f"2D REGION (ratio={ratio:.3f})"
    print(f"{str(tri):26s} {n:6d} {pct:4.1f}%  {cls}")

# =============================================================
# PART B2: ASCII plots for key triangles
# =============================================================
print("\n" + "="*80)
print("PART B2: ASCII flatness maps  (x-axis: phi1, y-axis: phi3-pi)")
print("(block = flat, dot = not flat)")
print("="*80)

key_triangles = [
    ('O','P1','P3'), ('A','B','P3'), ('O','P1','P5'),
    ('P1','P3','P4'), ('P1','P4','P5'), ('O','P1','P4'), ('A','P1','P4'),
]
for tk in key_triangles:
    tri = tuple(sorted(tk))
    if tri not in flat_masks: continue
    mask = flat_masks[tri]
    print(f"\n--- {tri} ---")
    for j in range(N-1, -1, -3):
        row = "".join("#" if mask[i, j] else "." for i in range(N))
        print(f"{p3_grid[j]:+5.2f} {row}")
    print(f"      phi1 in [{p1_grid[0]:+.2f}, {p1_grid[-1]:+.2f}], "
          f"phi3-pi in [{p3_grid[0]:+.2f}, {p3_grid[-1]:+.2f}]")

print("\n" + "="*80)
print("DONE -- copy the full console output for analysis")
print("="*80)
```

## Mitä tuloksista kannattaa katsoa

**Part A**: Jokaisen kolmion kohdalla näet, onko kyseessä `KISS` (δ koskettaa nollaa yhdessä pisteessä) vai `BOUNDARY` (|δ| pudotus 1e-10-tasolle). Jos jokin luku on lähellä "sieviä" arvoja (esim. −π/7 ≈ −0.449, −4/9 ≈ −0.444, π/6 ≈ +0.524, +1/2), se paljastaa geometrisen symmetrian.

**Part A2**: Jos `(O,P1,P3)`:n ja `(O,P1,P5)`:n rivit näyttävät `|d−d0| ≈ 0` kaikilla `c`:n arvoilla, niin φ₁ − φ₃ -symmetria on **vahvistettu**. Jos `(A,B,P3)`:lla `|d−d0|` on suuri, se on negatiivinen kontrolli — symmetria ei ole universaali vaan kolmiokohtainen.

**Part B**: Luokittelu kertoo, onko kunkin kolmion flat-lokus 2D:ssä **viiva**, **piste** vai **alue**. Erityisen tärkeää:
- Jos `(O,P1,P3)` näkyy `LINE slope +1` → se on suora `φ₃ − φ₁ = c`, mikä vahvistaa monisto-hypoteesin
- Jos `(P1,P3,P4)` näkyy `POINT` tai hyvin lyhyt viiva → 1D-kiss ei laajene 2D-käyräksi
- Jos jokin näkyy `2D REGION` → flatness on aidosti 2-ulotteinen alue (yllättävä ja merkittävä löydös)

**ASCII-kuvat** antavat välittömän visuaalisen tuntuman: suorat viivat, pisteet ja alueet erottuvat heti.
