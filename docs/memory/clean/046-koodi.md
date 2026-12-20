# 046-koodi — Python-koodi (A+B): Kaksi perturbaatiota ja φ₁-skannaus [-1, +1]

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_004_(A)_two_perturbations_+_(B)_phi_1-scan.ipynb

## Prompt
Edetään A ja B avulla. Kirjoitatko Colab koodin, joka ajaa joko A tai B tai sekä A ja B ja jonka tulosteen konsoilissa voin sitten näyttää sinulle analyysiäsi varten?

## Content
# Colab-koodi: (A) kaksi perturbaatiota + (B) φ₁-skannaus

Alla oleva koodi on tarkoitettu **yhdeksi solusta** Colabissa. Se:

1. Rekonstruoi 14-simplikaation 4-kompleksin ja 40 kolmiota `CURRENT_STATE.md`:n mukaan
2. Verifioi, että baseline-tilassa löytyy täsmälleen **8 flat-kolmiota** (sama lista kuin `CURRENT_STATE`:ssa)
3. **(A)** Ajaa perturbaatiot `φ₁ − 0.5` ja `φ₃ + 0.5`, tulostaa **uudet ja kadonneet** flat-kolmiot sekä δ-arvot epäilyttäville kolmioille
4. **(B)** Skannaa `φ₁ ∈ [−1, +1]` 401 pisteellä, luokittelee jokaisen kolmion (aina flat / flat intervalleilla / koskettaa flatnessia / ei koskaan) ja **tarkentaa kriittiset pisteet** `scipy.optimize.minimize_scalar`:lla

Voit kopioida konsolitulosteen sellaisenaan takaisin — analysoin sen.

```python
# =============================================================
# (A) Two targeted perturbations + (B) phi_1 scan  [-1, +1]
# 14-simplex 4-complex from CURRENT_STATE.md (001-043)
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import minimize_scalar

RUN_A = True
RUN_B = True

# ---------- geometry / combinatorics ----------
a_base   = np.array([1.0, 8.0, 27.0, 64.0, 125.0])         # j^3
b_base   = np.array([1.0, 8.0, 27.0, 64.0, 125.0])         # j^3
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
print(f"Triangles reconstructed: {len(triangles)} (expected 40)")

KNOWN_FLATS = sorted([tuple(sorted(t)) for t in [
    ('A','B','O'), ('A','B','P2'), ('A','B','P3'),
    ('A','O','P5'), ('B','O','P5'), ('O','P1','P3'), ('O','P1','P5'), ('O','P4','P5'),
]])
SUSPICIOUS = [tuple(sorted(x)) for x in [('A','B','P3'), ('O','P1','P3')]]

def make_vertices(a, b, phi):
    V = {'O': np.array([0.,0.,0.,0.]),
         'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([a[i], b[i], np.cos(phi[i]), np.sin(phi[i])])
    return V

def dihedral_angle(v0, v1, v2, u1, u2):
    e1 = v1 - v0
    n1 = np.linalg.norm(e1)
    if n1 < 1e-14: return None
    b1 = e1 / n1
    e2 = v2 - v0
    e2p = e2 - np.dot(e2, b1) * b1
    n2 = np.linalg.norm(e2p)
    if n2 < 1e-14: return None
    b2 = e2p / n2
    def proj_orth(v):
        w = v - v0
        w -= np.dot(w, b1) * b1
        w -= np.dot(w, b2) * b2
        return w
    pu1, pu2 = proj_orth(u1), proj_orth(u2)
    n1p, n2p = np.linalg.norm(pu1), np.linalg.norm(pu2)
    if n1p < 1e-14 or n2p < 1e-14: return None
    c = np.clip(np.dot(pu1, pu2) / (n1p * n2p), -1.0, 1.0)
    return np.arccos(c)

def delta_for_triangle(V, tri):
    tri_set = set(tri)
    thetas = []
    for sigma in simplices:
        if tri_set.issubset(set(sigma)):
            extras = [v for v in sigma if v not in tri_set]
            v0, v1, v2 = [V[v] for v in tri]
            u1, u2 = [V[v] for v in extras]
            th = dihedral_angle(v0, v1, v2, u1, u2)
            if th is not None: thetas.append(th)
    return None if not thetas else 2*np.pi - sum(thetas)

def all_deltas(a, b, phi):
    V = make_vertices(a, b, phi)
    return {tri: delta_for_triangle(V, tri) for tri in triangles}

FLAT_THR = 1e-6

# =============================================================
# BASELINE
# =============================================================
print("\n" + "="*72)
print("BASELINE  (default parameters)")
print("="*72)
d0 = all_deltas(a_base, b_base, phi_base)
flats0 = sorted([t for t, v in d0.items() if v is not None and abs(v) < FLAT_THR])
print(f"Flat triangles found: {len(flats0)} (expected 8)")
for t in flats0: print(f"  {t}  δ = {d0[t]:.3e}")
print(f"Match CURRENT_STATE 8-list: {set(flats0) == set(KNOWN_FLATS)}")
if set(flats0) != set(KNOWN_FLATS):
    print("  extra :", set(flats0) - set(KNOWN_FLATS))
    print("  missing:", set(KNOWN_FLATS) - set(flats0))

# =============================================================
# (A)  PERTURBATIONS  phi1 - 0.5   and   phi3 + 0.5
# =============================================================
if RUN_A:
    print("\n" + "="*72)
    print("(A)  PERTURBATIONS")
    print("="*72)
    cases = [("phi1 - 0.5", phi_base.copy(), 0, -0.5),
             ("phi3 + 0.5", phi_base.copy(), 2, +0.5)]
    for name, phi, idx, delta_val in cases:
        phi[idx] += delta_val
        d = all_deltas(a_base, b_base, phi)
        flats = sorted([t for t, v in d.items() if v is not None and abs(v) < FLAT_THR])
        new   = set(flats) - set(flats0)
        lost  = set(flats0) - set(flats)
        print(f"\n--- {name} ---")
        print(f"  total flats: {len(flats)}   new: {len(new)}   lost: {len(lost)}")
        print("  NEW flats:")
        for t in sorted(new): print(f"    + {t}   δ = {d[t]:.6e}")
        print("  LOST flats:")
        for t in sorted(lost): print(f"    - {t}   δ = {d[t]:.6e}")
        print("  suspicious triangles:")
        for t in SUSPICIOUS:
            print(f"    {t}   δ = {d[t]:.6e}   flat? {abs(d[t])<FLAT_THR}")

# =============================================================
# (B)  SCAN  phi_1 in [-1, +1]
# =============================================================
if RUN_B:
    print("\n" + "="*72)
    print("(B)  SCAN phi_1 in [-1, +1]   (N=401)")
    print("="*72)
    N = 401
    phi1_grid = np.linspace(-1.0, 1.0, N)
    delta_tbl = np.full((len(triangles), N), np.nan)
    for k, p1 in enumerate(phi1_grid):
        phi = phi_base.copy(); phi[0] = p1
        V = make_vertices(a_base, b_base, phi)
        for i, tri in enumerate(triangles):
            dd = delta_for_triangle(V, tri)
            if dd is not None: delta_tbl[i, k] = dd
    print(f"NaNs (degenerate configs): {np.isnan(delta_tbl).sum()}")

    print("\n--- per-triangle classification ---")
    print(f"{'triangle':28s} {'min|δ|':>10s} {'@phi1*':>9s} {'flat_pts':>9s}  status")
    print("-"*95)
    for i, tri in enumerate(triangles):
        vals = delta_tbl[i]; av = np.abs(vals)
        if np.all(np.isnan(vals)): continue
        j = int(np.nanargmin(av)); m = av[j]; pj = phi1_grid[j]
        nf = int(np.sum(av < FLAT_THR))
        if nf == N:                    status = "ALWAYS_FLAT"
        elif nf == 0 and m < 1e-3:     status = f"TOUCHES_FLAT_AT_{pj:+.4f}"
        elif nf == 0:                  continue
        else:
            mask = (av < FLAT_THR).astype(int)
            dint = np.diff(mask)
            starts = list(phi1_grid[:-1][dint == 1])
            ends   = list(phi1_grid[:-1][dint == -1])
            if mask[0] == 1: starts.insert(0, -1.0)
            if mask[-1] == 1: ends.append(1.0)
            status = "INTERVALS: " + ", ".join(f"[{a:+.4f},{b:+.4f}]" for a,b in zip(starts,ends))
        print(f"{str(tri):28s} {m:10.3e} {pj:+9.4f} {nf:9d}  {status}")

    # ---- refined minima for "touch" cases ----
    print("\n--- refined local minima (|δ|_grid < 1e-2) ---")
    print(f"{'triangle':28s} {'phi1*':>10s} {'|δ(phi1*)|':>12s}")
    print("-"*55)
    def abs_delta(p1, tri):
        phi = phi_base.copy(); phi[0] = p1
        V = make_vertices(a_base, b_base, phi)
        dd = delta_for_triangle(V, tri)
        return 1e10 if dd is None else abs(dd)
    for i, tri in enumerate(triangles):
        av = np.abs(delta_tbl[i])
        if np.all(np.isnan(av)): continue
        j = int(np.nanargmin(av))
        if av[j] >= 1e-2: continue
        lo = max(-1.0, phi1_grid[max(0, j-2)])
        hi = min( 1.0, phi1_grid[min(N-1, j+2)])
        res = minimize_scalar(lambda x: abs_delta(x, tri), bounds=(lo,hi),
                              method='bounded', options={'xatol':1e-9})
        print(f"{str(tri):28s} {res.x:+10.6f} {res.fun:12.4e}")

    # ---- track the two suspicious triangles explicitly ----
    print("\n--- explicit tracking of (A,B,P3) and (O,P1,P3) ---")
    for tri in SUSPICIOUS:
        i = triangles.index(tri)
        av = np.abs(delta_tbl[i])
        mask = (av < FLAT_THR).astype(int)
        dint = np.diff(mask)
        starts = list(phi1_grid[:-1][dint == 1])
        ends   = list(phi1_grid[:-1][dint == -1])
        if mask[0] == 1: starts.insert(0, -1.0)
        if mask[-1] == 1: ends.append(1.0)
        print(f"  {tri}: flat intervals = "
              + (", ".join(f"[{a:+.4f},{b:+.4f}]" for a,b in zip(starts,ends))
                 if starts else "NONE"))
        # boundary deltas on either side of each transition
        for a, b in zip(starts, ends):
            print(f"    around {a:+.4f}: δ = {delta_tbl[i, max(0,np.searchsorted(phi1_grid,a)-1)]:+.3e} → "
                  f"{delta_tbl[i, min(N-1,np.searchsorted(phi1_grid,a)+1)]:+.3e}")
            print(f"    around {b:+.4f}: δ = {delta_tbl[i, max(0,np.searchsorted(phi1_grid,b)-1)]:+.3e} → "
                  f"{delta_tbl[i, min(N-1,np.searchsorted(phi1_grid,b)+1)]:+.3e}")

    # ---- collect *new* flat triangles that appear anywhere in the scan ----
    print("\n--- triangles that become flat somewhere in [-1,+1] but are NOT in baseline 8 ---")
    for i, tri in enumerate(triangles):
        if tri in set(KNOWN_FLATS): continue
        av = np.abs(delta_tbl[i])
        nf = int(np.sum(av < FLAT_THR))
        if nf > 0:
            j = int(np.nanargmin(av))
            print(f"  {tri}   flat_pts={nf}/{N}   min|δ|={av[j]:.3e} @ phi1={phi1_grid[j]:+.4f}")

print("\n[DONE] copy the console output into the chat for analysis.")
```

## Mitä koodi tuottaa ja miksi se on olennainen

**Osio A** vastaa suoraan `CURRENT_STATE`:n tehtävää (A): *"Tunnista 2 uutta flat-kolmiota kohdissa `phi1 - 0.5` ja `phi3 + 0.5`"*. Tulosteen `NEW flats` -lista kertoo täsmälleen, mitkä kaksi kolmiota aktivoituvat, ja `LOST flats` vahvistaa, että `(A,B,P3)` ja `(O,P1,P3)` todella pettävät.

**Osio B** vastaa tehtävää (B): *"Skannaa φ₁ ∈ [−1, +1] tiheällä hilalla: missä täsmällisessä pisteessä `(A,B,P3)` ja `(O,P1,P3)` pettävät ja uudet flatit syntyvät"*. Kolme keskeistä tulostetta:

- `per-triangle classification` — jokaisen kolmion tila koko skannauksen yli (aina flat / tietyillä intervalleilla / koskettaa flatnessia yhdessä pisteessä / ei koskaan)
- `refined local minima` — `scipy.optimize.minimize_scalar` löytää tarkat pisteet, joissa |δ| saavuttaa miniminsä (paljastaa, onko kyseessä eristetty piste vai käyrän päätepiste)
- `explicit tracking` — `(A,B,P3)` ja `(O,P1,P3)` intervaltien rajat ja δ-arvot rajojen molemmin puolin

**Viimeinen lohko** (`triangles that become flat somewhere but are NOT in baseline`) on suoraan se, mitä tarvitaan hypoteesin *"flatness-lokus on monisto"* testaamiseen: jos uusia flat-kolmioita ilmestyy tietyillä φ₁-arvoilla, ne ovat ehdokkaita moniston pisteeksi tai käyräksi.

## Kun olet ajanut

Kopioi koko konsolituloste takaisin. Analysoin sen perusteella:

1. Vahvistuvatko kaksi uutta flat-kolmiota ja mitkä ne ovat
2. Onko `(A,B,P3)`/`(O,P1,P3)` pettäminen **piste** vai **intervallin raja** (tämä ratkaisee, onko flatness-lokus 0-ulotteinen piste vai positiivisulotteinen monisto)
3. Seuraava askel: joko **(C)** topologiaverifiointi (Betti-luvut, kärkien linkit) tai **(B')** φ₃-skannaus, jos (B) paljastaa että φ₃ on symmetrinen tapaus
