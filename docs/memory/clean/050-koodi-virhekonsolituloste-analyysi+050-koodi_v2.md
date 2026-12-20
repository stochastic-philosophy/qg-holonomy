# 050-koodi-virhekonsolituloste-analyysi+050-koodi_v2 — Analyysi (E): Rajoittamaton −2ΛV₄ karkaa + Koodi (E-fix): Rajattu Λ-versio

Attachments: 050-koodi-virhekonsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_008_(E)_lambda-expanded_Regge-function.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_008_(E)_lambda-expanded_Regge-function_v2.ipynb

## Prompt
[050-koodi-virhekonsolituloste.md]
Tulee liitteessä olevia virheitä:

## Content
# Korjaus: 15D-optimointi karkasi äärettömyyteen — rajattu versio

Virhe on selvä: **Powell-optimoija päästi (a, b)-parametrit karkaamaan** arvoon `a₂ = 4.96e+152`. Syy on fysikaalinen: positiivisella Λ:lla termi `−2ΛV₄` on **alhaalta rajoittamaton** parametriavaruudessa, jos kärjet saavat liikkua vapaasti — optimoija "pakenee" työntämällä kärjet äärettömyyteen ja kasvattamalla V₄:n mielivaltaisen suureksi. Tämä on tunnettu ongelma: S⁴:llä ei ole Λ=0 -Ricci-flat-metriikkaa, ja positiivisella Λ:lla varioimaton toiminto ilman tilavuusrajoitetta ei ole alhaalta rajoitettu.

**Korjaukset koodiin:**

1. **Eksplisiittiset rajat** (`bounds=`) — φ ∈ [−2π, 4π], a, b ∈ [0.1, 500]
2. **Sentinel-vahti** — jos |S| > 1e12 tai a/b ≤ 0, palautetaan 1e20 jotta Powell ei mene sinne
3. **Tarkemmat hylkäyskriteerit 15D:lle** — ||a||,||b|| suhde baselineen, V₄-minimi, kärkien etäisyys, at-bounds-varoitus
4. **Korkeintaan 4 15D-ajoa** ja aikakatkaisu (`maxfev=15000`) — ei jumita

```python
# =============================================================
# (E-fix) Λ-EXTENDED REGGE ACTION — BOUNDED VERSION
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

def diagnostics(a, b, phi):
    V = make_vertices(a, b, phi)
    V4s = simplex_4volumes(V)
    keys = ['O','A','B','P1','P2','P3','P4','P5']
    vlist = [V[k] for k in keys]
    md = min(np.linalg.norm(vlist[i]-vlist[j])
             for i in range(8) for j in range(i+1, 8))
    return V4s, md

# ---------- bounds & sentinel ----------
phi_bounds = [(-2*np.pi, 4*np.pi)] * 5
a_bounds = [(0.1, 500.0)] * 5
b_bounds = [(0.1, 500.0)] * 5
bounds_5d = phi_bounds
bounds_15d = phi_bounds + a_bounds + b_bounds
S_SENTINEL = 1e20

def S_Lambda_phi_safe(phi, Lambda, a, b):
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        if not np.isfinite(S) or abs(S) > 1e12: return S_SENTINEL
        return S
    except: return S_SENTINEL

def S_Lambda_total_safe(params, Lambda):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    if np.any(a <= 0) or np.any(b <= 0): return S_SENTINEL
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        if not np.isfinite(S) or abs(S) > 1e12: return S_SENTINEL
        return S
    except: return S_SENTINEL

# =============================================================
print("="*78)
print("(E-fix) Λ-EXTENDED REGGE ACTION — bounded version")
print("="*78)

# [1] Baseline
Sr0, V4s0, fc0 = S_regge_vol_flat(a_base, b_base, phi_base)
V4tot0 = V4s0.sum()
lam_scale = Sr0 / (2*V4tot0)
lam_round = np.sqrt(24)*np.pi / np.sqrt(V4tot0)
print(f"\n[1] Baseline")
print(f"    S_Regge             = {Sr0:.6f}")
print(f"    V_4_total           = {V4tot0:.6e}")
print(f"    min/max simplex V_4 = {V4s0.min():.3e} / {V4s0.max():.3e}")
print(f"    flat                = {fc0}/40")
print(f"    Λ_scale = S/(2V_4)  = {lam_scale:.6e}")
print(f"    Λ_round             = {lam_round:.6e}")
print(f"    bounds: φ∈[-2π,4π], a,b∈[0.1,500]")

# [2] 5D scan
print(f"\n[2] 5D φ-scan  (a, b fixed, φ bounded)")
print(f"{'r':>8s} {'Λ':>12s} {'S_regge':>12s} {'S_Λ':>12s} {'2ΛV/Sr':>9s} "
      f"{'flat':>5s} {'min4V':>11s} {'minDist':>10s}")
print("-"*95)
r_values = [-0.1, -0.01, 0.0, 0.01, 0.03, 0.1, 0.3, 1.0, 3.0, 10.0, 30.0, 100.0]
results_5d = []
for r in r_values:
    Lam = r * lam_scale
    try:
        res = minimize(S_Lambda_phi_safe, phi_base, args=(Lam, a_base, b_base),
                       method='Powell', bounds=bounds_5d,
                       options={'xtol': 1e-6, 'ftol': 1e-8,
                                'maxiter': 3000, 'maxfev': 8000})
        phi_opt = res.x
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
    except Exception as e:
        print(f"{r:8.3f} {Lam:12.4e}  FAILED ({type(e).__name__}: {str(e)[:50]})")

# [3] candidates
threshold_4vol = 0.01 * V4s0.min()
candidates = [rr for rr in results_5d
              if rr['min_4vol'] > threshold_4vol and rr['Lambda'] > 0
              and rr['min_dist'] > 0.1]
print(f"\n[3] 15D candidates: {len(candidates)}")
print(f"    threshold: min_4vol > {threshold_4vol:.3e}, min_dist > 0.1")
print(f"    candidate r-values: {[rr['r'] for rr in candidates]}")

# [4] 15D (bounded, largest r first)
print(f"\n[4] 15D full optimization  (bounded)")
candidates_sorted = sorted(candidates, key=lambda rr: -rr['r'])
tested = 0
for rr in candidates_sorted:
    if tested >= 4: break
    Lam = rr['Lambda']
    print(f"\n    --- r = {rr['r']:.3f}, Λ = {Lam:.4e} ---")
    p0 = np.concatenate([phi_base, a_base, b_base])
    try:
        res = minimize(S_Lambda_total_safe, p0, args=(Lam,),
                       method='Powell', bounds=bounds_15d,
                       options={'xtol': 1e-6, 'ftol': 1e-8,
                                'maxiter': 3000, 'maxfev': 15000})
    except Exception as e:
        print(f"      FAILED: {type(e).__name__}: {str(e)[:80]}")
        continue
    phi_opt = res.x[:5]; a_opt = res.x[5:10]; b_opt = res.x[10:15]
    Sr, V4s, fc = S_regge_vol_flat(a_opt, b_opt, phi_opt)
    V4t = V4s.sum()
    St = Sr - 2*Lam*V4t
    _, md = diagnostics(a_opt, b_opt, phi_opt)
    ratio_a = np.linalg.norm(a_opt) / np.linalg.norm(a_base)
    ratio_b = np.linalg.norm(b_opt) / np.linalg.norm(b_base)

    print(f"      S_Λ      = {St:.4f}")
    print(f"      S_Regge  = {Sr:.4f}")
    print(f"      V_4_tot  = {V4t:.4e}")
    print(f"      2ΛV_4    = {2*Lam*V4t:.4f}")
    print(f"      flat     = {fc}/40")
    print(f"      min 4vol = {V4s.min():.3e}  (baseline {V4s0.min():.3e})")
    print(f"      min vdist= {md:.3e}")
    print(f"      ||a||/||a_base|| = {ratio_a:.4f}")
    print(f"      ||b||/||b_base|| = {ratio_b:.4f}")
    print(f"      a_opt/a_base = {np.array2string(a_opt/a_base, precision=3)}")
    print(f"      b_opt/b_base = {np.array2string(b_opt/b_base, precision=3)}")
    print(f"      phi_opt      = {np.array2string(phi_opt, precision=4)}")

    at_b = []
    for i in range(5):
        if a_opt[i] <= 0.11 or a_opt[i] >= 499: at_b.append(f'a{i+1}={a_opt[i]:.1f}')
        if b_opt[i] <= 0.11 or b_opt[i] >= 499: at_b.append(f'b{i+1}={b_opt[i]:.1f}')
    if at_b:
        print(f"      ⚠ at bounds: {', '.join(at_b[:6])}"
              + (f" (+{len(at_b)-6} more)" if len(at_b) > 6 else ""))

    # reject checks
    if ratio_a > 10 or ratio_b > 10 or ratio_a < 0.1 or ratio_b < 0.1:
        print("      ⚠ REJECTED: (a,b) escaped normal range")
        continue
    if V4s.min() < 0.01 * V4s0.min():
        print("      ⚠ REJECTED: 4-volume degenerated")
        continue
    if md < 0.1:
        print("      ⚠ REJECTED: vertex collision")
        continue

    tested += 1
    print("      ✓ VALID non-degenerate 15D result")

print(f"\n{'='*78}")
print(f"DONE — {tested} valid 15D results")
print("="*78)
```

## Mitä korjaukset tekevät ja mitä tuloksista katsoa

**Bounded 5D-skannaus [2]**: 5D:ssä (a, b kiinnitetty) ei ollut ongelmaa — mutta nyt φ on rajattu [−2π, 4π], joten tulos on identtinen aiemman kanssa. Kriittinen sarake on **`2ΛV/Sr`**:
- `r = 0` → 0 (puhdas Regge)
- `r` kasvaa → suhde kasvaa
- Kun suhde ~ 1, Λ-termi ja Regge-termi ovat tasapainossa (kiinnostava alue)

**Bounded 15D [4]**: Kolme mahdollista lopputulosta:
1. **Sisäpisteminimi** (kaikki parametrit tiukasti rajojen sisällä) → löysimme ei-degeneraatin stationaaripisteen — merkittävä tulos
2. **"At bounds" -varoitus** → optimoija haluaa paeta, mutta rajat estävät. Tämä on itsessään tulos: Λ > 0 ei anna sisäistä minimiä tällä kompleksilla, kuten teoria ennustaa
3. **Hylkäys** (ratio_a/b > 10 tai V₄ degeneroitu) → 15D epäonnistuu turvallisesti, ei karkaa

**Erityisesti katso**:
- Onko `a_opt/a_base` tai `b_opt/b_base` kaikki lähellä 1:tä (parametrit eivät liikkuneet paljon) → perustaso on lähellä stationaarisuutta Λ:n ollessa oikea
- Onko jokin parametri **täsmälleen** 0.1 tai 500 → optimoija olisi halunnut mennä pidemmälle
- `phi_opt`: jos kaikki φ:t konvergoivat symmetriseen arvoon (kuten π + arccos(1/4) tai jokin muu), se on geometrinen identiteetti

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta. Jos 15D edelleen haluaa paeta rajoille, seuraava korjaus on **tilavuuden kiinnittäminen** (Lagrangen kerroin tai eksplisiittinen `ΣV₄ = V₄_baseline` -rajoite), mikä on fysikaalisesti oikea tapa ratkaista Λ-Regge-yhtälöt.
