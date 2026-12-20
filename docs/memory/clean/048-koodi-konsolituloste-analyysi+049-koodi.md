# 048-koodi-konsolituloste-analyysi+049-koodi — Analyysi (C): Kompleksi verifioitu S⁴:ksi + Koodi (D): Regge-stationaarisuus

Attachments: 048-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_006_(C)_topology_verification.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_007_(D)_Regge-equations_and_stationarity.ipynb

## Prompt
[048-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Colab-koodi: (D) Regge-yhtälöt / stationaarisuus

Alla oleva koodi on **yksi solu**. Se suorittaa viisi osiota:

1. **Perustaso** — S_Regge ja top-10 kontribuutiot (vahvistaa aiemman ~3214.83)
2. **Numeerinen gradientti** — ∂S/∂p kaikille 15 parametrille (φ₁..φ₅, a₁..a₅, b₁..b₅)
3. **5D φ-optimointi** — etsii minimin φ-avaruudessa (a, b kiinnitetty)
4. **15D optimointi** — etsii minimin kaikkien parametrien suhteen
5. **Yhteenveto** — onko perustaso stationaarinen, paljonko S pienenee, muuttuuko flat-kolmioiden määrä

```python
# =============================================================
# (D) REGGE EQUATIONS / STATIONARITY
# 14-simplex 4-complex, verified S^4  (048)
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

def triangle_area(V, tri):
    p1, p2, p3 = V[tri[0]], V[tri[1]], V[tri[2]]
    v1 = p2 - p1; v2 = p3 - p1
    G = np.array([[np.dot(v1,v1), np.dot(v1,v2)],
                  [np.dot(v2,v1), np.dot(v2,v2)]])
    det = np.linalg.det(G)
    return 0.5 * np.sqrt(max(det, 0.0))

def S_regge_full(a, b, phi):
    V = make_vertices(a, b, phi)
    S = 0.0; breakdown = []; flat_count = 0
    for tri in triangles:
        delta = delta_for_triangle(V, tri)
        if delta is None: continue
        area = triangle_area(V, tri)
        contrib = delta * area
        S += contrib
        breakdown.append((tri, delta, area, contrib))
        if abs(delta) < 1e-6:
            flat_count += 1
    return S, breakdown, flat_count

def S_wrap(params):
    phi = params[:5]; a = params[5:10]; b = params[10:15]
    try:
        S, _, _ = S_regge_full(a, b, phi)
        if np.isnan(S) or np.isinf(S): return 1e10
        return S
    except:
        return 1e10

# =============================================================
print("=" * 78)
print("(D) REGGE EQUATIONS / STATIONARITY")
print("=" * 78)

# ---------- PART 1: baseline ----------
S0, bd0, fc0 = S_regge_full(a_base, b_base, phi_base)
print(f"\n[1] Baseline S_Regge = {S0:.6f}")
print(f"    flat triangles: {fc0}/40")

bd_sorted = sorted(bd0, key=lambda x: -abs(x[3]))
print(f"\n    Top 10 contributions:")
print(f"    {'triangle':26s} {'delta':>12s} {'area':>12s} {'contrib':>14s}")
for tri, delta, area, contrib in bd_sorted[:10]:
    print(f"    {str(tri):26s} {delta:+12.4f} {area:12.4f} {contrib:+14.4f}")

# ---------- PART 2: numerical gradient ----------
print("\n[2] Numerical gradient ∂S/∂p in 15-parameter space")
print("    (phi1..phi5, a1..a5, b1..b5)")

p0 = np.concatenate([phi_base, a_base, b_base])
eps = 1e-6
grad = np.zeros(15)
for i in range(15):
    p_plus = p0.copy(); p_plus[i] += eps
    p_minus = p0.copy(); p_minus[i] -= eps
    grad[i] = (S_wrap(p_plus) - S_wrap(p_minus)) / (2*eps)

names = [f'phi{i+1}' for i in range(5)] + [f'a{i+1}' for i in range(5)] + [f'b{i+1}' for i in range(5)]
print(f"\n    {'param':>8s} {'dS/dp':>15s}")
for name, g in zip(names, grad):
    print(f"    {name:>8s} {g:+15.4f}")

gnorm_phi = np.linalg.norm(grad[:5])
gnorm_ab = np.linalg.norm(grad[5:])
gnorm_all = np.linalg.norm(grad)
print(f"\n    ||grad_phi S||     = {gnorm_phi:.4f}")
print(f"    ||grad_(a,b) S||   = {gnorm_ab:.4f}")
print(f"    ||grad S||_total   = {gnorm_all:.4f}")

# ---------- PART 3: 5D optimization in phi ----------
print("\n[3] 5D optimization in phi-space (a, b fixed)")

def S_phi_only(phi):
    try:
        S, _, _ = S_regge_full(a_base, b_base, phi)
        if np.isnan(S) or np.isinf(S): return 1e10
        return S
    except:
        return 1e10

result_phi = minimize(S_phi_only, phi_base, method='Powell',
                       options={'xtol': 1e-8, 'ftol': 1e-8, 'maxiter': 5000})
S_opt_phi, bd_opt_phi, fc_opt_phi = S_regge_full(a_base, b_base, result_phi.x)

print(f"    S_initial = {S0:.6f}")
print(f"    S_min     = {result_phi.fun:.6f}")
print(f"    dS        = {S0 - result_phi.fun:+.6f}   ({100*(S0-result_phi.fun)/S0:+.2f}%)")
print(f"    success   = {result_phi.success}")
print(f"    nfev      = {result_phi.nfev}")
print(f"    phi_opt   = {np.array2string(result_phi.x, precision=4)}")
print(f"    flat count at optimum: {fc_opt_phi}/40  (baseline {fc0})")
print(f"    ||phi_opt - phi_base|| = {np.linalg.norm(result_phi.x - phi_base):.4f}")

# ---------- PART 4: 15D optimization ----------
print("\n[4] 15D full optimization  (phi, a, b all free)")

result_full = minimize(S_wrap, p0, method='Powell',
                        options={'xtol': 1e-8, 'ftol': 1e-8, 'maxiter': 10000})
S_opt_full, bd_opt_full, fc_opt_full = S_regge_full(
    result_full.x[5:10], result_full.x[10:15], result_full.x[:5])

print(f"    S_min   = {result_full.fun:.6f}")
print(f"    dS      = {S0 - result_full.fun:+.6f}   ({100*(S0-result_full.fun)/S0:+.2f}%)")
print(f"    success = {result_full.success}")
print(f"    nfev    = {result_full.nfev}")
print(f"    phi_opt = {np.array2string(result_full.x[:5], precision=4)}")
print(f"    a_opt   = {np.array2string(result_full.x[5:10], precision=4)}")
print(f"    b_opt   = {np.array2string(result_full.x[10:15], precision=4)}")
print(f"    flat count at optimum: {fc_opt_full}/40")

# check if (a, b) collapsed
norm_a_opt = np.linalg.norm(result_full.x[5:10])
norm_b_opt = np.linalg.norm(result_full.x[10:15])
norm_a_base = np.linalg.norm(a_base)
norm_b_base = np.linalg.norm(b_base)
print(f"\n    ||a_opt||/||a_base|| = {norm_a_opt/norm_a_base:.4f}")
print(f"    ||b_opt||/||b_base|| = {norm_b_opt/norm_b_base:.4f}")
if norm_a_opt/norm_a_base < 0.1 or norm_b_opt/norm_b_base < 0.1:
    print("    WARNING: (a, b) COLLAPSED -- minimum may be degenerate")

# ---------- PART 5: summary ----------
print("\n" + "=" * 78)
print("SUMMARY")
print("=" * 78)
print(f"  S_baseline            = {S0:.6f}   (flat={fc0}/40)")
print(f"  S_min (5D phi-opt)    = {result_phi.fun:.6f}   (flat={fc_opt_phi}/40)")
print(f"  S_min (15D full-opt)  = {result_full.fun:.6f}   (flat={fc_opt_full}/40)")
print(f"  ||grad_phi S||        = {gnorm_phi:.4f}")
print(f"  ||grad_(a,b) S||      = {gnorm_ab:.4f}")
print(f"  baseline stationary?  "
      f"{'YES (grad ~ 0)' if gnorm_all < 0.01 else 'NO (|grad| = ' + f'{gnorm_all:.3f})'}")
print("=" * 78)
```

## Fysikaalinen huomautus

Tässä on yksi tärkeä teoreettinen seikka, joka kannattaa pitää mielessä tuloksia tulkitessa:

**Regge-yhtälöt ilman kosmologista vakiota (Λ = 0)** ovat muotoa ∂S/∂ℓ_e = 0, ja ne vastaavat Einsteinin yhtälöitä tyhjiössä (R_μν = 0). Tunnetusti **S⁴:llä ei ole Ricci-flat-metriikkaa** (ainoa täysin Ricci-flat, yksinkertaisesti yhtenäinen 4-monisto on R⁴). Siksi:

- Jos optimointi löytää **S_min = 0** → se olisi "flat-ratkaisu", mutta se ei ole mahdollista S⁴-topologialla → todennäköisesti (a, b) on romahtanut degeneraattiin
- Jos optimointi löytää **S_min > 0 mutta << S_baseline** → löysimme ei-Einsteinin stationaaripisteen, mikä on edelleen kiinnostava rakennetulos
- Jos optimointi **ei pienennä S:ää merkittävästi** → perustasomme on lähellä paikallista minimiä, ja tämä on itsessään tulos

Tämä ei ole ongelma koodille — se on tulkintakehys, jota tarvitset kun luet tuloksia. Jos haluat myöhemmin etsiä "oikeita" Einsteinin yhtälöiden ratkaisuja, lisäämme kosmologisen vakion: S → S − 2Λ Σ_σ V_σ. Silloin pyöreä S⁴ on stationaaripiste, ja voimme verifioida, läheneekö optimointi sitä.

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja kerron, mitä ne kertovat Regge-stationaarisuudesta ja mitä seuraavaksi kannattaa tehdä.
