# 050-koodi-virhekonsolituloste-analyysi+050-koodi_v2 — Analyysi (E): Rajoittamaton −2ΛV₄ karkaa + Koodi (E-fix): Rajattu Λ-versio

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_008_(E)_lambda-expanded_Regge-function.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_008_(E)_lambda-expanded_Regge-function_v2.ipynb

## Content
Lauri Arvilommi:
[050-koodi-virhekonsolituloste.md]
Tulee liitteessä olevia virheitä:

---

Deepseek:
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

---

Deepseek-ajattelu:
The user's 15D optimization is blowing up. The Powell optimizer is running away to infinity because with positive Λ and unbounded (a, b), the Λ term −2ΛV₄ can be made arbitrarily negative by pushing P_j to infinity. This is the core issue — the parameter space is unbounded.

We need to constrain the optimization. Options:

Fix (a, b) bounds — keep vertices in a box, or fix norms

Use a different optimization method with bounds

Regularize — add a small penalty term

Use constrained optimization (SLSQP, L-BFGS-B with bounds)

Also, the diagnostic check min_4vol > threshold_4vol was too weak — it didn't catch runaway. We should also add: check that a, b norms don't blow up.

Let me write a corrected version. Key changes:

Bounded optimization with L-BFGS-B or Powell with bounds

Bounds on (a, b): keep them within a reasonable range, e.g. [0.1, 10] * base or absolute bounds

Bounds on φ: restrict to [0, 2π] (or [-π, π])

Regularization: add small penalty ε * (||a||² + ||b||²) to prevent escape — but this changes the physics; alternatively add a soft constraint

Better diagnostics: check ||a_opt||/||a_base|| and ||b_opt||/||b_base||; flag if > 10 or < 0.1

Actually, the cleanest fix is:

Use method='L-BFGS-B' with explicit bounds

Bounds on φ: [0, 2π] (any angle is valid, but this keeps it finite)

Bounds on a, b: [0.01*a_base, 100*a_base] or just [0.01, 10000]

But L-BFGS-B needs finite gradients, and our function has discontinuous behavior near degeneracies. Powell with bounds might be safer.

Actually, Powell in scipy supports bounds parameter in recent versions. Let me use that.

Let me also add a regularized version:

Add a small "confinement" term to prevent escape

Or run with bounds and compare

Actually the simplest and cleanest: use bounds. Let's set:

φ_i ∈ [0, 2π]

a_i ∈ [0.01, 10] (or relative bounds)

b_i ∈ [0.01, 10]

Or relative: a_i ∈ [0.01*a_base[i], 100*a_base[i]] etc.

Hmm, but with relative bounds for a_1 = 1, [0.01, 100] and for a_5 = 125, [1.25, 12500]. That's reasonable.

Wait, but the runaway happened at a_2 = 4.96e+152. So even [0.01, 100] would allow it to escape to 100... no wait, 100 is finite. The issue is Powell's line search can go beyond bounds if bounds aren't enforced.

Actually with bounds= in Powell, scipy will clip during line search. Let me verify — yes, scipy's Powell supports bounds since 1.5.0.

Let me also fix the runaway diagnostics: the 15D optimization should be aborted if ||a|| or ||b|| exceeds some threshold (say, 1e6) — return 1e10.

Also for the "min_4vol > threshold" check — the runaway gave min_4vol = 3.956e-4 which is > threshold (3.6e-4), so it passed! Need better check: also check ||a||/||a_base|| and ||b||/||b_base||.

Let me rewrite:

Add S_Lambda_total with bounds/penalty for runaway

Use L-BFGS-B or Powell with bounds

Better diagnostics for 15D

Also, the user's run showed [2] and [3] didn't complete — we don't have the 5D scan results. We need to see what happened in [1] and [2]. Actually looking more carefully at the output, it starts with "[3] 15D full optimization" — so [1] and [2] did print but the user only pasted from [3] onwards. Or maybe [1] and [2] did complete but user cut off the output. Either way, the issue is in [3].

Actually wait, looking again — the file starts with [3] 15D full optimization. So either [1] and [2] finished and were displayed, but user only copied [3] onwards. Or the user's paste was truncated. But the crash happened inside [3].

The user said "Tulee liitteessä olevia virheitä" (comes with the errors in the attachment). The attachment shows overflow warnings and the run failed at r=30 or r=100.

Let me write a corrected version:

Bounds on φ: [0, 2π]

Bounds on (a, b): [0.01*a_base, 100*a_base] (or absolute [0.01, 1e4])

Guard: if ||a|| or ||b|| > 1e5, return 1e10

Better 15D diagnostics: check ratio to base

Also for [3] to not fail on all 3 candidates, we might want to try candidates in order and stop after 1-2 that work, or use smaller maxiter.

Let me also think: is Powell with bounds really appropriate? scipy.optimize.minimize(..., method='Powell', bounds=bounds) — yes, this works. Line search is bounded.

Alternative: use method='L-BFGS-B' which is gradient-based and handles bounds well. But needs finite differences for gradient. Since our function might be non-smooth at degeneracies, L-BFGS-B could have issues. Powell is more robust for non-smooth functions.

Let me use Powell with bounds for safety.

Actually, let me also think about whether we should use a regularization penalty. The physical issue is that Regge action with positive Λ is unbounded below on non-compact metric spaces (the triangulation is combinatorially fixed but geometrically can be arbitrarily large). For finite-element/Regge calculations, one normally fixes the total 4-volume or uses a box.

Options:

Box constraint (bounds) — simplest

Fix V_4 to baseline — most physical

Fix some edge lengths — reference edges

For a first correction, let me use bounds. It's simplest and lets us see what the optimizer does.

Actually another option: use L-BFGS-B with finite-difference gradients, and normalize parameters so they're comparable in scale. But that's more code.

Simplest fix: bounds. Let me go with that.

python
phi_bounds = [(0.0, 2*np.pi)] * 5
a_bounds = [(0.1*x, 10*x) for x in a_base]
b_bounds = [(0.1*x, 10*x) for x in b_base]
bounds = phi_bounds + a_bounds + b_bounds
For φ bounds: hmm, φ can go beyond 2π and wrap around. But since cos/sin are periodic, any φ gives same point. Actually if we allow φ beyond 2π, we get same geometry, so no loss from bounding at 2π. But if optimizer tries to cross 2π boundary... let's allow [-2π, 4π] to give flexibility.

Actually let me use [-π, 3π] for safety.

For (a, b): base values are [1, 8, 27, 64, 125]. Bounds of 0.1x to 10x would be:

a_1: [0.1, 10]

a_5: [12.5, 1250]

That's reasonable.

Wait but there's an issue: for the (a, b) to be meaningful, the relative ordering matters (j³ scaling). If a_1 grows and a_5 shrinks, the ordering breaks. But that might be what we want to test — whether the optimizer finds a fundamentally different configuration.

Actually let me allow [0.01, 100] for absolute (a, b) bounds. This allows wide exploration but prevents escape. Or relative to base with generous factor.

Let me use absolute bounds: [0.01, 1e3] for both a and b. This is large enough that baseline is included (a_5 = 125 < 1000) and optimizer can explore but not escape.

Hmm, actually let me check: the runaway reached 4.96e152 — obviously escaping. With bounds [0.01, 1e3], it can't exceed 1000, so it's finite.

Better: bounds that prevent runaway but allow reasonable exploration:

a, b: [0.01, 200] (baseline max is 125, factor 200 provides headroom)

φ: [-π, 3π]

Let me also add a guard function that returns 1e10 if ||a|| or ||b|| exceed 1e4, as a double protection.

Also, the current run only printed the first r=100 result and then crashed. Let me make the code more robust:

Wrap the 15D optimization in try/except AND bounds-check result

If failed, print "REJECTED" and continue to next candidate

Let me also think about the 5D results. We don't have them. Let me assume [2] worked (5D doesn't have the runaway issue since a, b are fixed). So we should get:

Actually, I need to think about this. The 5D scan results from the earlier run (049) showed that:

r = 0 → 5D-minimi S = 2144, φ ≈ 4.459 (3D collapse)

We need to see what r > 0 does

For r > 0, the Λ term is -2ΛV_4. At r = 0, S is 2144. For positive Λ:

S_Λ = S_regge - 2ΛV_4

If V_4 collapses to 0, S_Λ = S_regge = 2144

If V_4 stays positive, S_Λ might be lower... wait, -2ΛV_4 is negative when Λ > 0. So making V_4 large makes S_Λ more negative.

So positive Λ favors large V_4. That means:

For small Λ, still collapse to 3D (because V_4 loses to dihedral energies)

For large Λ, vertices spread out to maximize V_4

This is the wrong direction! For Einstein spaces with positive Λ, we want V_4 small (or fixed) and dihedral angles to satisfy Einstein equations. The issue is that:

S = S_regge - 2ΛV_4 is the standard Einstein-Hilbert + Λ action

At a stationary point, ∂S/∂ℓ = 0 gives Einstein equations

For positive Λ, stationary points are de Sitter (round sphere) with specific V_4

But if we just minimize S without constraints, and Λ > 0, then large V_4 is favored → runaway.

The fix: the actual variational problem should fix V_4 (or use Lagrange multiplier). The Regge analogue of "fix the volume" is to constrain ΣV_4 = const, i.e., solve on the constraint manifold.

Alternatively, the standard "Regge calculus with Λ" does not fix V_4 — the stationary point of S_Λ = S_Regge − 2ΛV_4 gives the equations of motion. The problem is that for want of a maximum principle, there's no guarantee a minimum exists (Regge action is indefinite).

For a practical fix, options:

Bounds — prevents runaway but doesn't fix the fundamental issue

Fix V_4 to a target value — reduces parameter space by 1, ensures existence

Search for stationary points (∂S/∂p = 0) rather than minima — use root-finding, not minimization

Option 3 is physically correct. Option 2 is practical. Option 1 is easiest.

For this project, let me propose:

Short-term (this run): Use bounds on (a, b) with method='Powell', bounds=...

Medium-term: Rewrite as root-finding of ∂S/∂p = 0

Also, we should probably fix a scale to remove the trivial scaling. E.g., fix a_5 = 125 (baseline value) or fix some combination.

Actually let me think about this more carefully. The physical problem: for fixed combinatorics and fixed vertex count, the metric is determined by edge lengths. There are E = 25 edges. Scaling all edge lengths by λ scales S by λ² (since δ is scale-invariant but A ~ λ²). So S scales as λ².

For the Einstein action S = Σ δ A - 2Λ Σ V_4:

First term ~ λ²

Second term ~ Λ λ⁴

At stationary point: ∂S/∂λ = 2λ Σ δ A - 8Λ λ³ Σ V_4 = 0, so λ² = (Σ δ A) / (4 Λ Σ V_4).

For a given shape (ratios of edges fixed), the absolute scale is determined by Λ. So the optimizer should find both shape and scale.

But the runaway means: when the shape isn't constrained, the optimizer pushes vertices to infinity, changing the shape, and finds an unbounded minimum.

Fix: fix one edge or scale and vary shape. Or use bounds.

Given complexity, let me just use bounds and see what happens. It's practical and lets us see whether the optimizer wants to escape.

Also, we should also prevent (a, b) from collapsing to 0 or something. Actually collapse to 0 means P_j gets close to some other vertex, which is degenerate but not pathological for the optimizer.

Let me write the fixed code:

python
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# setup...

# Bounds
phi_bounds = [(0.0, 2*np.pi)] * 5
a_bounds = [(0.1, 500.0)] * 5
b_bounds = [(0.1, 500.0)] * 5
bounds_15d = phi_bounds + a_bounds + b_bounds
bounds_5d = phi_bounds

# Guard function
def guard(a, b):
    if np.linalg.norm(a) > 1e4 or np.linalg.norm(b) > 1e4:
        return False
    return True

def S_Lambda_total(params, Lambda):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    if not guard(a, b):
        return 1e10
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        return S if np.isfinite(S) else 1e10
    except:
        return 1e10

# 5D
for r in r_values:
    Lam = r * lam_scale
    res = minimize(S_Lambda_phi, phi_base, args=(Lam, a_base, b_base),
                   method='Powell', bounds=bounds_5d,
                   options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 5000})
    ...

# 15D
for rr in candidates:
    Lam = rr['Lambda']
    res = minimize(S_Lambda_total, p0, args=(Lam,),
                   method='Powell', bounds=bounds_15d,
                   options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 20000})
    ...
Also, for candidate selection, add better check: reject if ||a_opt||/||a_base|| > 10 or similar.

Let me also think about r_values. If r = 100 causes runaway even with bounds, that's a hint that Λ is too large. But we want to see the transition. Maybe start with a smaller range:

r in {0.01, 0.03, 0.1, 0.3, 1, 3, 10} for 5D scan

Actually, let me keep the original range but add bounds. If the bounds make even r=100 well-behaved (no escape), we'll see what the optimizer wants to do.

Also, we should check: what's the 5D-minimi at r=0? From 049 it was S = 2144 with flat=6. The 5D behavior at r > 0 depends on whether V_4 is positive or negative (it's positive, so Λ term is negative).

Let me plan the 5D scan:

At r = 0, minimum is 3D-collapsed (V_4 → 0)

At small r > 0, V_4 might still be ~0, so S_total ≈ S_regge

At some critical r, V_4 starts to grow (or shrink), and S_total changes

Actually wait, we want to see what happens physically:

For small Λ, the 4D universe "wants" to collapse to 3D (Regge action favors it)

For large Λ, the Λ term favors large V_4

The question is whether there's an intermediate Λ where the shape is "round" and V_4 is finite.

This will require the 15D optimization to work correctly (no runaway). With bounds, we'll see what it can find.

Let me also consider: the "5D scan" only varies φ. With (a, b) fixed, V_4 is limited to whatever φ produces. Let me think... V_4 is defined by the 5×5 Gram matrix of edge vectors, which includes both a, b, and φ contributions.

Hmm, so with (a, b) fixed and varying φ, V_4 can still vary. Let me check — at φ = 4.459 (5D-opt), what's V_4?

Actually, I don't have the [1] and [2] output from 050. The user only pasted from [3] onwards. So I don't know what the 5D results were.

Oh wait — maybe I can reconstruct. Let me re-read the user's message. The attachment starts with "[3] 15D full optimization". So either:
(a) [1] and [2] results were displayed but user didn't include them in the paste, OR
(b) the run crashed during [3] and only [3] was partially displayed

Given the crash (overflow in Powell), likely (b) — [1] and [2] succeeded, then [3] crashed. User pasted from the point of failure onwards. Or maybe user pasted the whole thing but truncated.

Since I need to give a corrected code anyway, let me:

Ask user to rerun with the fixed code

Include bounds AND better diagnostics

Also, note: the code has threshold_4vol = 0.01 * V4s0.min() which is 0.01 * 3.608e-2 = 3.608e-4. And the runaway result gave min_4vol = 3.956e-4 > 3.608e-4, so it passed the check. Need stricter check.

Better check: also verify min_dist > 0.1 (no vertex collision) AND ||a||/||a_base|| < 10 AND ||b||/||b_base|| < 10.

Actually let me just add all these checks properly.

Also, I should probably limit maxiter for 15D to avoid long runs, e.g. 5000 instead of 20000, since each iteration is expensive.

Let me also add: after optimization, check that the result is "physically reasonable":

min_4vol > 0.1 * baseline min (not collapsed)

max_4vol < 10 * baseline max (not exploded)

||a_opt||/||a_base|| ∈ [0.1, 10]

||b_opt||/||b_base|| ∈ [0.1, 10]

If any fails, mark as "REJECTED (degenerate)".

Let me write the corrected code. I'll focus on making it robust and informative.

Also, thinking about it more: for the 15D optimization, we might also want to try multiple starting points (baseline + perturbations) to see if we find different local minima. But that's a bigger change; let me stick with baseline start for now.

Another issue: Powell with bounds in scipy might not handle bounds well when bounds are tight. Let me verify — actually scipy's Powell with bounds does clip during line search, so it should work.

Actually, let me use method='L-BFGS-B' for 15D since it handles bounds naturally. It's gradient-based but Powell's line search is not very effective near constraints. Or... hmm, L-BFGS-B needs smooth gradients. Our function has kinks at flatness but should still work.

Let me use Powell with bounds first (more robust), and if that fails, try L-BFGS-B.

Actually simplest: just Powell with bounds. If it doesn't work well, we iterate.

One more thing: the 15D optimization with 20000 iterations took long. Let me reduce maxiter to 5000 to keep runs short. And add a timeout check.

Also, I should probably test on ONE r value first (r = 1.0 or r = 10) to see if the bounded 15D works, before running all 3 candidates.

Let me structure:

Print [1] baseline (verify same as before, plus V_4)

Print [2] 5D scan (with bounds — this should work fine)

Print [3] 15D scan on top-3 non-degenerate candidates (with bounds and guards)

For [3], I want to test on ONE r first (the one with largest V_4 from [2] or with smallest S_total). Then run others.

Actually the user's [3] crashed on the first candidate (r=100, the largest). That's because r=100 has too strong a Λ and Powell escapes. With bounds, it shouldn't escape, but might still be pathological.

Let me also add a test_r mode where we run 15D on just one specific r value to verify things work.

Hmm, let me just make the 15D robust and let it run on candidates sorted by S_total (smallest first, since those are the "most promising" minima).

Wait, but S_total being smallest could mean "most negative" (large V_4 dominated by Λ), which is what we saw with r=100 (S_Lambda = -7.5e155). So sorting by S_total smallest gives r=100 first, which is the runaway case.

Instead, sort candidates by "distance from baseline" or run on the r-value closest to some "balanced" point like r=1 or r=3.

Actually let me think about what r values matter:

r = 0: pure Regge, 3D collapse

r = "critical" where Λ term ~ Regge term (i.e., 2ΛV_4 ~ S_regge), that's r ~ 1

r = large: Λ dominates, runaway

So maybe test 15D on r ∈ {0.1, 1, 10} or similar — small/medium/large, but not extremes.

Actually, the best is to pick candidates from [2] where the 5D minimum had:

Non-degenerate (min_4vol > threshold)

Moderate ||V_4|| ratio (not too small or too large)

Balanced S_regge/S_Lambda ratio

Let me instead sort by "closest to r=1" or pick specific r values: 0.1, 1, 10.

Or actually: sort candidates by S_total descending (least negative), which tends to pick smaller r. Let me think... at r=0, S = 2144. At larger r, S gets more negative. So descending S_total gives small r's first.

Hmm, actually let me just test r values in a specific order: pick the smallest r > 0 that gives non-degenerate 5D minimum. Then r = 1, 3, 10 in sequence.

Or simpler: just test ALL non-degenerate r values in ascending r order, stop after 3 that give valid 15D results.

Let me restructure:

python
# Sort candidates by r (ascending) — small r first (more physically interesting)
candidates_sorted = sorted(candidates, key=lambda rr: rr['r'])
tested = 0
for rr in candidates_sorted:
    if tested >= 3: break
    ...
    tested += 1
But wait, the first non-degenerate might still cause issues. Let me add "reject if any of these fails".

OK let me just write the code:

python
# Bounds
phi_bounds = [(0.0, 2*np.pi)] * 5
a_bounds = [(0.1, 500.0)] * 5
b_bounds = [(0.1, 500.0)] * 5
bounds_5d = phi_bounds
bounds_15d = phi_bounds + a_bounds + b_bounds

# Add guard in S_Lambda functions
def S_Lambda_total_safe(params, Lambda):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    if (np.linalg.norm(a) > 1e4 or np.linalg.norm(b) > 1e4):
        return 1e10
    if any(a < 0) or any(b < 0):
        return 1e10
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        if not np.isfinite(S) or abs(S) > 1e12:
            return 1e10
        return S
    except:
        return 1e10
Actually wait, ||a|| at baseline is sqrt(1+64+729+4096+15625) = sqrt(20515) ≈ 143. So ||a|| > 1e4 means 70x base. With bounds [0.1, 500], max ||a|| = 5*500 = 2500. So guard 1e4 is safe.

For 5D, no bounds check needed (a, b fixed).

Let me also add: after 15D, do sanity checks:

||a_opt - a_base|| / ||a_base|| < 5

||b_opt - b_base|| / ||b_base|| < 5

min_4vol > 0.01 * V4s0.min()

min_dist > 0.1

If any fails, print "REJECTED" and don't use the result.

Actually, given all this complexity, let me write a clean version that:

Fixes the runaway with bounds + guards

Runs 5D scan with bounds (should be fine)

Runs 15D scan with bounds on non-degenerate candidates (sorted by r ascending, i.e. small Λ first)

Adds sanity check diagnostics

Reports clearly

Let me also think about whether to add a regularization instead of/in addition to bounds.

A common trick: S_reg = S_Λ + ε * (||a||² + ||b||²) with tiny ε. This softly prevents escape without hard boundaries. But it changes the physics slightly (any stationary point becomes slightly different).

For this project, bounds are cleaner (no physics change) but might not be effective if the optimizer just pins to bounds.

Let me try bounds first. If the optimizer just pushes to bounds, that tells us something (physics wants to escape) — which is itself informative.

Let me write the code:

python
# =============================================================
# (E) Λ-EXTENDED REGGE ACTION — BOUNDED VERSION
# Fix: adds bounds to prevent escape in 15D optimization
# =============================================================

import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# ... setup identical to before ...

# ---------- bounds ----------
phi_bounds = [(0.0, 2*np.pi)] * 5
a_bounds = [(0.1, 500.0)] * 5
b_bounds = [(0.1, 500.0)] * 5
bounds_5d = phi_bounds
bounds_15d = phi_bounds + a_bounds + b_bounds

# Guard in S_Lambda functions
def S_Lambda_total_safe(params, Lambda):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    if np.linalg.norm(a) > 1e4 or np.linalg.norm(b) > 1e4:
        return 1e10
    if np.any(a <= 0) or np.any(b <= 0):
        return 1e10
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        if not np.isfinite(S) or abs(S) > 1e12:
            return 1e10
        return S
    except:
        return 1e10

# ... rest of code with bounds ...

# 5D scan
for r in r_values:
    Lam = r * lam_scale
    try:
        res = minimize(S_Lambda_phi, phi_base, args=(Lam, a_base, b_base),
                       method='Powell', bounds=bounds_5d,
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 5000})
        ...
    except Exception as e:
        print(f"  r={r}: FAILED ({e})")

# 15D scan
candidates = [rr for rr in results_5d
              if rr['min_4vol'] > threshold_4vol and rr['Lambda'] > 0
              and rr['min_dist'] > 0.1]
candidates_sorted = sorted(candidates, key=lambda rr: rr['r'])
tested = 0
for rr in candidates_sorted:
    if tested >= 3: break
    Lam = rr['Lambda']
    print(f"\n  r={rr['r']}, Λ={Lam:.4e}")
    p0 = np.concatenate([phi_base, a_base, b_base])
    try:
        res = minimize(S_Lambda_total_safe, p0, args=(Lam,),
                       method='Powell', bounds=bounds_15d,
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 5000})
        ...
        # sanity checks
        ratio_a = np.linalg.norm(res.x[5:10]) / np.linalg.norm(a_base)
        ratio_b = np.linalg.norm(res.x[10:15]) / np.linalg.norm(b_base)
        if ratio_a > 10 or ratio_b > 10 or ratio_a < 0.1 or ratio_b < 0.1:
            print("  REJECTED: escaped bounds")
            continue
        ...
        tested += 1
    except Exception as e:
        print(f"  15D FAILED: {e}")
Let me also handle the case where results_5d is empty (if all 5D failed). Actually 5D with bounds should always succeed, but let's guard.

OK let me write the full corrected code now. I'll make it compact but complete.

Actually let me think one more thing: with bounds [0.1, 500] for a_1 (base = 1), the optimizer can shrink a_1 to 0.1 or grow to 500. That's a factor of 0.1 to 500x baseline. For a_5 (base = 125), range is [0.1, 500], so it can shrink to 0.1 (1250x shrink!) or grow to 500 (4x growth).

Hmm, that might cause issues if a_1 and a_5 swap order. But that's actually interesting — it would mean the optimizer found a fundamentally different configuration.

Let me use absolute bounds [0.1, 500] — this allows a_1 to be any value and a_5 to shrink dramatically. That's fine — the combinatorics is fixed, only labels change... wait no, labels matter because simplices reference specific vertices.

Actually the labels matter because:

Simplices contain specific vertex labels (e.g., 'P1', 'P2')

If P1 and P5 swap roles, the same simplex set represents different geometry

So allowing a_1 < a_5 (inverted order) is valid — it's a different metric on the same topology.

That's fine. Let me keep absolute bounds.

But we should note: the baseline (a, b) has 5-fold scaling j³ = (1, 8, 27, 64, 125). If the optimizer finds something without this structure, it's a different metric. Still valid as a metric.

OK let me write it now.

One more thing: the overflow in Powell's line search. Even with bounds, Powell might have internal overflow if the objective is very sensitive. Adding the abs(S) > 1e12 guard in the objective should prevent this — Powell evaluates the objective at many points, and returns 1e10 for "bad" points, which tells Powell "don't go there".

Actually 1e10 might not be "bad enough" if the actual landscape has values around 1e8. Let me use a much larger sentinel like 1e30.

Hmm but then Powell's line search might see "1e30" and think it's a valid value, and try to interpolate. Let me use np.inf for "invalid" — Powell handles infinities better.

Wait actually let me think. Powell uses a bracketing approach:

Start at x0, evaluate f(x0)

Try f(x0 + h*d)

Try f(x0 + 2h*d)

If f increases, bracket found; else continue

Use parabolic interpolation

If f suddenly jumps from 100 to 1e30, Powell will see a huge jump and might not bracket correctly. But it will find that moving in that direction is bad, and try the other direction.

If f jumps to np.inf, Powell might do weird things. Better to use a large finite value like 1e10 or 1e15.

Let me use 1e15 as sentinel. That's larger than any "reasonable" S_Lambda (which should be maybe 1e3 to 1e6 for reasonable parameters).

Actually wait, at r=100 baseline, S_regge = 3214 and 2ΛV_4 = 2*9216.5*V_4. If V_4 total is ~0.1 (baseline is small), then 2ΛV_4 ~ 1843. So S_Lambda ~ 3214 - 1843 ~ 1371. That's within reasonable range.

But if a, b are pushed to escape, V_4 grows like a⁴ (or a⁸ for 4D volume of full complex), so 2ΛV_4 can be enormous. That's what happened.

With bounds [0.1, 500], V_4 is limited. Let me estimate: 4D volume ~ (typical edge)⁴ ~ (500)⁴ = 6.25e10 per simplex. For 14 simplexes, V_4_total ~ 8.75e11. Then 2ΛV_4 ~ 2*9216*8.75e11 ~ 1.6e16. That's huge.

So sentinel needs to be larger than 1.6e16. Let me use 1e20 as sentinel for "invalid" — still identifiable as sentinel.

Or actually: check if V_4_total exceeds some threshold (e.g., 1e8) and return sentinel. That's more targeted.

Let me add: if V_4_total > 1e6, return 1e10 (sentinel).

Hmm, but this is artificial. Let me think...

Actually let me use np.inf — Powell handles inf correctly (it just won't bracket with inf, and will try other directions). Let me check scipy docs... yes, Powell's _linesearch_powell should handle inf by rejecting that direction.

Actually I recall Powell can have issues with inf. Let me use 1e10 which is definitely larger than any reasonable S but doesn't cause overflow issues.

At r=100, Λ=9216, baseline V_4 ~ 0.05 (let me estimate: at 5D optimum with a, b fixed, V_4 might be smaller than baseline, maybe 0.01). Then 2ΛV_4 ~ 184. That's fine.

At r=100 with escape, V_4 ~ 1e151 (from earlier result). 2ΛV_4 ~ 2e155. That would overflow to inf in objective (we got -7.5e155 as S_Lambda which didn't overflow but was astronomically large).

So sentinel 1e10 is fine — anything with |S| > 1e10 is "escaped" and we reject.

Let me use if abs(S) > 1e10: return 1e20. That gives a clear "bad" signal to Powell.

Actually simpler: just if abs(S) > 1e10: return 1e20. Powell will see 1e20 as a huge value and not go there.

OK let me finalize the code. Let me write it cleanly.

Actually, I realize I should also add a sanity check on the base vertices in the diagnostics. E.g., after 15D, check that ||a_opt||/||a_base|| ∈ [0.5, 2]. If it's [0.1, 10], that's suspicious but maybe valid. If it's [0.001, 1000], definitely escaped.

Let me use [0.1, 10] as "suspicious" threshold and print a warning.

OK let me just write the code:

python
# =============================================================
# (E-fix) Λ-EXTENDED REGGE ACTION — BOUNDED VERSION
# =============================================================
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# [setup identical to before]

# ---------- bounds ----------
phi_bounds = [(0.0, 2*np.pi)] * 5
a_bounds = [(0.1, 500.0)] * 5
b_bounds = [(0.1, 500.0)] * 5
bounds_5d = phi_bounds
bounds_15d = phi_bounds + a_bounds + b_bounds

# ---------- sentinel-guarded objectives ----------
S_SENTINEL = 1e20

def S_Lambda_phi_safe(phi, Lambda, a, b):
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        if not np.isfinite(S) or abs(S) > 1e12:
            return S_SENTINEL
        return S
    except:
        return S_SENTINEL

def S_Lambda_total_safe(params, Lambda):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    if np.any(a <= 0) or np.any(b <= 0):
        return S_SENTINEL
    try:
        Sr, V4s, _ = S_regge_vol_flat(a, b, phi)
        S = Sr - 2*Lambda*V4s.sum()
        if not np.isfinite(S) or abs(S) > 1e12:
            return S_SENTINEL
        return S
    except:
        return S_SENTINEL

# ---------- baseline ----------
print("="*78)
print("(E-fix) Λ-EXTENDED REGGE ACTION — bounded version")
print("="*78)
Sr0, V4s0, fc0 = S_regge_vol_flat(a_base, b_base, phi_base)
V4tot0 = V4s0.sum()
lam_scale = Sr0 / (2 * V4tot0)
lam_round = np.sqrt(24) * np.pi / np.sqrt(V4tot0)

print(f"\n[1] Baseline")
print(f"    S_Regge            = {Sr0:.6f}")
print(f"    V_4_total          = {V4tot0:.6e}")
print(f"    min/max simplex V_4 = {V4s0.min():.3e} / {V4s0.max():.3e}")
print(f"    flat               = {fc0}/40")
print(f"    Λ_scale = S/(2V_4) = {lam_scale:.6e}")
print(f"    Λ_round            = {lam_round:.6e}")
print(f"    a bounds           = [0.1, 500]")
print(f"    b bounds           = [0.1, 500]")
print(f"    φ bounds           = [0, 2π]")

# ---------- 5D scan ----------
print(f"\n[2] 5D φ-scan  (a, b fixed, φ bounded in [0, 2π])")
print(f"{'r':>8s} {'Λ':>12s} {'S_regge':>12s} {'S_Λ':>12s} "
      f"{'2ΛV/Sr':>9s} {'flat':>5s} {'min4V':>11s} {'minDist':>10s}")
print("-"*95)

r_values = [-0.1, -0.01, 0.0, 0.01, 0.03, 0.1, 0.3, 1.0, 3.0, 10.0, 30.0, 100.0]
results_5d = []
for r in r_values:
    Lam = r * lam_scale
    try:
        res = minimize(S_Lambda_phi_safe, phi_base, args=(Lam, a_base, b_base),
                       method='Powell', bounds=bounds_5d,
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 5000})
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
        print(f"{r:8.3f} {Lam:12.4e}  FAILED ({e})")

# ---------- candidate selection ----------
threshold_4vol = 0.01 * V4s0.min()
candidates = [rr for rr in results_5d
              if rr['min_4vol'] > threshold_4vol and rr['Lambda'] > 0]

print(f"\n[3] 15D candidates: {len(candidates)} non-degenerate r-values")
print(f"    threshold min_4vol > {threshold_4vol:.3e}")
print(f"    candidate r-values: {[rr['r'] for rr in candidates]}")

# ---------- 15D ----------
print(f"\n[4] 15D full optimization  (bounded, guard S>1e12 or a,b≤0)")
# Sort by ascending r (smallest Λ first — most physically interesting)
candidates_sorted = sorted(candidates, key=lambda rr: rr['r'])
tested = 0
for rr in candidates_sorted:
    if tested >= 3: break
    Lam = rr['Lambda']
    print(f"\n    --- r = {rr['r']:.3f}, Λ = {Lam:.4e} ---")
    p0 = np.concatenate([phi_base, a_base, b_base])
    try:
        res = minimize(S_Lambda_total_safe, p0, args=(Lam,),
                       method='Powell', bounds=bounds_15d,
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 5000})
    except Exception as e:
        print(f"      FAILED: {e}")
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
    print(f"      phi_opt  = {np.array2string(phi_opt, precision=4)}")
    print(f"      a_opt    = {np.array2string(a_opt, precision=4)}")
    print(f"      b_opt    = {np.array2string(b_opt, precision=4)}")

    # validity checks
    if ratio_a > 10 or ratio_b > 10 or ratio_a < 0.1 or ratio_b < 0.1:
        print("      ⚠ REJECTED: ||a|| or ||b|| escaped normal range")
        continue
    if V4s.min() < 0.01 * V4s0.min():
        print("      ⚠ REJECTED: 4-volume degenerated")
        continue
    if md < 0.1:
        print("      ⚠ REJECTED: vertex collision (minDist < 0.1)")
        continue

    tested += 1
    print("      ✓ VALID non-degenerate 15D result")

print(f"\n{'='*78}")
print("DONE — {} valid 15D results tested".format(tested))
print("="*78)
Hmm, this is good but let me reconsider one thing: the candidates_sorted by r — should I sort by ascending r or descending? Ascending gives smallest Λ first, which is closest to "pure Regge". That seems right for finding the most physically meaningful minima.

But wait — at small r, the 5D minimum is 3D-collapsed (min_4vol → 0), so those are excluded by candidates filter. The first non-degenerate candidate would be at the largest r that still gives a non-degenerate 5D minimum.

Actually if 5D min_4vol grows with r (larger Λ pushes V_4 up), then larger r gives more non-degenerate candidates. Small r gives degenerate ones. So sorted by r ascending, the first candidate would be around the "critical r" where non-degenerate starts. That's the transition point, which is physically interesting.

But it might still be fragile. Let me think...

Actually 5D only varies φ (with a, b fixed). At r = 0, φ → 4.459 (3D collapse). At larger r, V_4 term makes optimizer keep φ higher to preserve V_4. As r grows, φ moves away from 4.459.

Hmm, but with a, b fixed at baseline, V_4 is already limited. Let me think what V_4 is at φ = 4.459 (3D collapse)... all P_j coplanar → 4-volume = 0 → V_4s.min() = 0 → excluded.

At larger r, the optimizer keeps φ such that V_4 > 0. But how much > 0 depends on how much Λ term penalizes V_4 = 0.

For r large, V_4 wants to be as large as possible (a, b fixed, but φ free). But V_4 max is limited by a, b bounds. Since a, b are fixed at baseline, V_4 max is at some φ that maximizes V_4.

So the 5D scan probably shows:

r = 0: min_4vol = 0 (degenerate)

r small: min_4vol > 0 (small, but non-degenerate)

r large: min_4vol larger (V_4 favored)

For candidate selection, the first non-degenerate r (smallest positive) is interesting but might give tiny V_4. Let me sort by descending r instead — pick large-Λ 5D minima first?

Actually let me just test 3 candidates spanning r range: the smallest, middle, and largest non-degenerate r. That's most informative.

Or... let me sort by r descending (largest first) — the largest r will have the most robust non-degenerate 5D minimum, so 15D is most likely to succeed there. Then middle, then smallest.

Let me sort by r descending:

python
candidates_sorted = sorted(candidates, key=lambda rr: -rr['r'])
Or by S_regge descending (which correlates with r)?

Hmm, let me try descending r first. If r=30 works well, great. Then r=3, then r=0.3. This tests large/medium/small Λ.

Actually there's no right answer for what order. Let me just test all candidates (there are at most ~6-8). Cap at 5 to avoid too-long runs. Each 15D Powell run with maxiter=5000 might take 1-2 minutes.

Let me update to test up to 5 candidates, sorted by descending r.

Actually, wait. Let me reconsider what "candidates" means. If 5D gives min_4vol > threshold at r values {0.1, 0.3, 1, 3, 10, 30}, then we have 6 candidates. Testing all 6 is fine if each takes ~30s. But Powell with 5000 iters on 15 params might take minutes.

Let me cap at 4 candidates. Sort by r descending (large first).

OK let me just finalize the code. Let me make it clean.

Actually, one more optimization thought: Powell with maxiter=5000 might not converge well. Let me increase to 10000 for 15D but with maxfev limit too.

scipy.optimize.minimize(..., options={'maxiter': 10000, 'maxfev': 10000})

Powell uses maxfev to limit function evaluations. That's the real cost.

Let me use maxfev=20000 for 15D and maxfev=10000 for 5D.

Wait actually, let me think about time. Powell with 15 params and 20000 function evals: each eval is ~40 triangle evaluations with dihedral_angle, which is ~microseconds each. So 40 * 20000 = 800,000 dihedral evals → ~1 second. Plus overhead. So 20000 maxfev is fine.

But the overflow earlier was in Powell's internal line search, not in our function. With bounds, that shouldn't happen. And with sentinel guarding, our function returns clean values.

OK let me finalize.

One concern: with bounds in Powell, does the line search respect bounds? Let me verify by checking scipy source... yes, scipy's Powell supports bounds and clips.

Actually, there's a subtle issue: scipy's Powell with bounds does NOT do coordinate-wise bounded line search by default in older versions. Let me check... Actually since scipy 1.5, Powell with bounds does clip. Let me trust this.

Alright, final code coming up.

Also, let me add one more thing to the diagnostics for 15D: check whether the (a, b) values are at bounds. If any is at the bound value (0.1 or 500), it means the optimizer wanted to go further. Print a warning.

python
at_bounds = []
for i in range(5):
    if a_opt[i] <= 0.11 or a_opt[i] >= 499:
        at_bounds.append(f'a{i+1}={a_opt[i]:.2f}')
    if b_opt[i] <= 0.11 or b_opt[i] >= 499:
        at_bounds.append(f'b{i+1}={b_opt[i]:.2f}')
if at_bounds:
    print(f"      ⚠ parameters at bounds: {', '.join(at_bounds)}")
Good. Let me finalize.

Actually, one more thought: the code should be runnable in one cell, but part [3] took too long or crashed. Let me make the 15D optional or add a timeout. Actually let me just run it — with bounds and guards, it should be OK.

Also, I want to print the a_opt and b_opt more clearly, since those show the structure. Let me add ratios:

python
print(f"      a_opt / a_base = {np.array2string(a_opt/a_base, precision=3)}")
print(f"      b_opt / b_base = {np.array2string(b_opt/b_base, precision=3)}")
That shows immediately if the (a, b) pattern changed.

OK let me finalize. One more concern: 5000 maxiter for 15D might be too slow with bounds since Powell can't easily escape bounds. Let me use 3000 and add maxfev=10000.

Actually let me just use whatever and let the user run it. If it's slow, we optimize later.

Let me finalize:

python
options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 3000, 'maxfev': 15000}
That should be enough and not too slow.

OK writing the code now. Also need to remember: the phi_bounds set to [0, 2π] might cause issues if the optimizer tries to wrap around. Some φ might want to go to -0.5 (equivalent to 2π-0.5). But since the baseline φ has π/2, π, 4π/3, 5π/3 — all in [0, 2π] — this is fine.

Actually, the baseline has φ_1 = 0 which is at the lower bound. This could cause issues at boundary. Let me use [-π, 3π] instead for safety:

python
phi_bounds = [(-np.pi, 3*np.pi)] * 5
That gives headroom on both sides.

Alternatively [-2π, 4π]:

python
phi_bounds = [(-2*np.pi, 4*np.pi)] * 5
Let me use this.

OK writing final code:

python
# =============================================================
# (E-fix) Λ-EXTENDED REGGE ACTION — BOUNDED VERSION
# Fix: bounds prevent runaway + guard against overflow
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
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 3000, 'maxfev': 8000})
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

# [3] candidate selection
threshold_4vol = 0.01 * V4s0.min()
candidates = [rr for rr in results_5d
              if rr['min_4vol'] > threshold_4vol and rr['Lambda'] > 0
              and rr['min_dist'] > 0.1]
print(f"\n[3] 15D candidates: {len(candidates)}")
print(f"    threshold: min_4vol > {threshold_4vol:.3e}, min_dist > 0.1")
print(f"    candidate r-values: {[rr['r'] for rr in candidates]}")

# [4] 15D (bounded, largest r first)
print(f"\n[4] 15D full optimization  (bounded)")
candidates_sorted = sorted(candidates, key=lambda rr: -rr['r'])  # large r first
tested = 0
for rr in candidates_sorted:
    if tested >= 4: break
    Lam = rr['Lambda']
    print(f"\n    --- r = {rr['r']:.3f}, Λ = {Lam:.4e} ---")
    p0 = np.concatenate([phi_base, a_base, b_base])
    try:
        res = minimize(S_Lambda_total_safe, p0, args=(Lam,),
                       method='Powell', bounds=bounds_15d,
                       options={'xtol': 1e-6, 'ftol': 1e-8, 'maxiter': 3000, 'maxfev': 15000})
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

    # at-bounds warning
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
I think this is complete. Let me review once more...

Hmm, one issue: with bounds [0.1, 500] for a, b, the baseline a_1 = 1 is near the lower bound. What if optimizer wants to shrink a_1 to less than 0.1? Then we'd see at-bounds warning.

Also: for a_5 = 125, range is [0.1, 500], so 0.1 is 1250x smaller. That would completely invert the ordering. Might find "mirror" configuration.

OK, that's fine — we want to explore.

One more thing: I use bounds_5d = phi_bounds but Powell might have trouble with bounds=None for some dims. Since we pass bounds_5d which has 5 entries for 5 φ params, that should work.

Alright, I think the code is good. Let me finalize the response.

Oh wait, I should also think: what if the answer is that with bounds, the optimizer just pushes to the bounds (e.g., a_5 = 500 always)? Then S_Lambda is minimized at "max out everything" — that tells us Λ > 0 wants to escape, and bounds are the only thing stopping it. That would be a useful negative result.

Or: what if the optimizer finds a genuinely nice interior minimum? Then we've found something.

Either way, the bounded version is the right next step.

Let me also double check the 2ΛV4/Sr ratio column in [2] — if it's small (< 1), Regge term dominates; if > 1, Λ term dominates. That's a useful diagnostic.

OK let me write the final response.

One more thought: should I add multiple starting points for 15D? E.g., baseline + a few perturbations? That would explore more of the landscape. But it makes the code longer and slower. Let me skip for now and add as "next step" if needed.

Also: for the current run, the code should be safer. Let me add one more guard: abs(S) > 1e12 returns sentinel. With bounds max V_4 ~ 5×10^10 per simplex × 14 ~ 7e11, and 2ΛV_4 at r=100 ~ 2*9216*7e11 ~ 1.3e16 >> 1e12. So it would hit the sentinel. Good.

But this means: with the sentinel, the optimizer will see 1e20 for any configuration with |S| > 1e12. It might get stuck if it can't find any config with |S| < 1e12. In that case, Powell will fail to converge and the result will be garbage.

Actually Powell starts at baseline where |S| ~ 3000 (well below 1e12), so it will have a valid starting point. It just can't go too far.

Alright, I'm confident in the code. Let me write the response.

Also, I should mention: the "5D scan" results weren't shown by the user for 050. So we need to re-run everything. The bounded code will redo [1], [2], and [3]. But [1] and [2] should give the same results as before (5D doesn't have the runaway issue — only 15D does).

Wait, actually the 5D scan should be identical to what was in the (broken) run. And the user's crash was in [3], so [1] and [2] printed successfully. But user only pasted the crash portion.

Let me note: I'm providing the FULL corrected code, so user should rerun everything and paste the whole output. That way we see [1], [2], and [3].

OK let me finalize the response.
