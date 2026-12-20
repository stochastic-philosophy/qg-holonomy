# 048-koodi-konsolituloste-analyysi+049-koodi — Analyysi (C): Kompleksi verifioitu S⁴:ksi + Koodi (D): Regge-stationaarisuus

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_006_(C)_topology_verification.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_007_(D)_Regge-equations_and_stationarity.ipynb

## Content
Lauri Arvilommi:
[048-koodi-konsolituloste.md]
Liitteenä konsolituloste.

---

Deepseek:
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

---

Deepseek-ajattelu:
The user has run the topology verification and it passed all checks. The complex is verified as S^4. Now I should analyze the results and suggest the next step, which is (D) Regge equations / stationarity.

Let me think about what's interesting here:

All checks passed - the complex IS S^4

Interesting detail: vertex links are not all the same size:

A, B, O, P1: facets=11, f-vec=[7,18,22,11] - the "big" links

P2, P5: facets=5, f-vec=[5,10,10,5] - the "small" links - this is interesting, 5 facets = boundary of a 4-simplex? No wait, 5 vertices, 10 edges, 10 triangles, 5 tets = boundary of a 4-simplex! So the link is S^3 with 5 facets (the minimum possible, 5-cell)

P3, P4: facets=8, f-vec=[6,14,16,8] - intermediate

The link f-vectors tell us about local combinatorics:

P2, P5: 5-cell boundary (minimal S^3, 5 tetrahedra)

P3, P4: 8 tetrahedra

A, B, O, P1: 11 tetrahedra

This asymmetry reflects the different roles of the vertices in the construction.

Now, what's the next step? Option (D) - Regge equations / stationarity.

Let me think about (D) carefully:

Regge action in 4D:
S_Regge = Σ_t δ_t A_t

where the sum is over triangles t, A_t is the triangle area, and δ_t = 2π - Σ_σ θ(σ, t) is the deficit angle.

The variations ∂S/∂ℓ_e give the Regge equations. For a stationary point, all edge variations should vanish:
∂S/∂ℓ_e = 0 for all edges e

However, in 4D, we have constraints (Schläfli identity generalizes), so not all variations are independent.

The key question: is there a stationary point in the parameter space (a_j, b_j, φ_j) where the metric is varied?

Wait, but we already tested (a_j, b_j) variations (notebook 02) and found them invariant. So we know:

S_Regge is independent of (a_j, b_j)

S_Regge depends on φ_j

So the variations relevant for stationarity are ∂S/∂φ_j.

Actually let me think more carefully. The Regge action S = Σ_t δ_t A_t, and we vary over all edge lengths. But our parametrization is:

a_j, b_j: affect lengths (we showed they don't affect flatness but they DO affect S_Regge through A_t)

φ_j: affect angles and lengths

Wait, actually the (a_j, b_j) invariance test was about flatness, not about S_Regge. Let me reread...

From CURRENT_STATE:
"88/88 ajoa (100 %): Kaikki 8 flat-kolmiota säilyivät jokaisessa yhden koordinaatin perturbaatiossa... Johtopäätös: Flatness on täysin riippumaton (a_j, b_j)-koordinaateista; se riippuu vain kombinatoriikasta ja kulmista φ_j."

So flatness is independent of (a_j, b_j), but S_Regge itself (through areas) will depend on them.

Actually wait — for the Regge equations, we vary the actual edge lengths. But our parametrization via (a_j, b_j, φ_j) is one way to generate a family of geometries. The question is: are there stationary points of S_Regge in this family?

But hold on — we should think about this more carefully. The Regge equations in 4D are:
∂S/∂ℓ_e = 0

But S = Σ δ_t A_t, and δ_t depends on angles which depend on lengths. There's a known identity (Schläfli):
Σ_e ∂A_t/∂ℓ_e δℓ_e = 0 (for each triangle t, actually it's more subtle)

The key point: the Regge action is stationary for flat geometries (δ_t = 0). But with only 8/40 flat triangles, this isn't a flat geometry, so S is not at a minimum in the usual sense.

Actually, let me reconsider. What does "stationarity" mean here?

The Regge equations for the full 4-complex are:
G_e = Σ_t ∂A_t/∂ℓ_e δ_t = 0 (Regge equation)

This is the analogue of Einstein's equations. For a "flat" solution, all δ_t = 0, and the equations are trivially satisfied.

For our configuration, we have only 8/40 flat triangles, so G_e ≠ 0 in general. The question is: does varying the parameters (φ_1, ..., φ_5) minimize Σ_e G_e^2 or ||G||^2?

Hmm, but actually the variation must be over all independent edge lengths. In 4D, the number of edges is 25 (f_1 = 25). The number of simplices is 14 (f_4 = 14). In 4D, the number of constraints (Regge equations) is 25 (one per edge), but there's a redundancy (the Bianchi identity, or the fact that δ_t A_t has a specific structure).

Actually, in 4D Regge calculus:

Number of edges: E

Number of simplices: S_4

Number of constraints from Regge equations: E (one per edge)

Degrees of freedom: E - (something)

Wait, but the standard result is:

In 4D, a triangulation of a closed 4-manifold has (generically) E - 10 degrees of freedom (with 10 being the Killing vectors of Minkowski)

But actually, the Regge equations give E equations

For a proper treatment, we need to identify all edges and compute their lengths, then compute ∂S/∂ℓ_e.

OK, let me think about this practically. What the user can do:

Option D1: Compute the full Regge action S_Regge as a function of all independent edge lengths (or equivalently, all parameters a_j, b_j, φ_j), and compute numerical gradient ∂S/∂ℓ_e. Then check if there's a stationary point.

But we have 8 parameters that seem relevant: 5 × 2 = 10 for (a_j, b_j) plus 5 for φ_j = 15 parameters. But flatness is independent of (a_j, b_j), so 5 φ_j parameters govern flatness.

Wait — but the 4-simplex edge lengths depend on all (a_j, b_j, φ_j). Let me think again.

Actually, our construction has:

O, A, B: fixed coordinates

P_j = (a_j, b_j, cos φ_j, sin φ_j): 5 points, each with 4 coordinates = 20 parameters, but 5 are j=1..5 (indices), and a_j, b_j, φ_j are the free parameters

So 15 parameters total

But flatness is invariant under (a_j, b_j), so effectively 5 parameters φ_j.

For the Regge action:
S = Σ_t δ_t A_t

δ_t depends only on combinatorics and angles (through P_j directions), so on φ_j

A_t depends on edge lengths, so on all parameters

So ∂S/∂(a_j, b_j) ≠ 0 in general (through A_t), while ∂δ_t/∂(a_j, b_j) = 0.

Hmm, this is getting complex. Let me think about what's most useful to compute.

Actually, the Regge equations are usually written as:
∂S/∂ℓ_e = 0 for all edges e

In our parametrization:

We have 15 parameters: a_1..a_5, b_1..b_5, φ_1..φ_5

Actually more parameters than edges (25 edges), so there are constraints

We can't independently vary all 25 edge lengths

Alternatively, the more natural question is: given the family of geometries parameterized by (a_j, b_j, φ_j), is there a stationary point of S_Regge in this family?

Or more fundamentally: is our specific configuration a local extremum of S_Regge with respect to some natural parametrization?

Let me think about what would be informative:

Compute S_Regge at the current configuration (we have S ≈ 3214.83 from earlier)

Compute numerical gradient ∇S w.r.t. (φ_1, ..., φ_5) — 5 directions

Check if any of these can reduce S

Look for local minima

Actually, we already know S is dominated by large contributions from (A,P1,P5) and (B,P1,P5) with δ ≈ +5.22. So the current configuration is far from flat.

The natural question for stationarity is: does there exist a minimum of S in the parameter space? If yes, where? If the minimum is at S = 0 (all flat), great — but that would contradict 8/40 being flat.

Actually, a stationarity point doesn't require all δ_t = 0; it requires the Regge equations G_e = 0. This is different from S = 0.

Hmm. Let me think about what the user is really asking for. The user asked to write (D) Regge equations / stationarity code.

I'll write code that:

Computes S_Regge with detailed breakdown (per-triangle contribution)

Computes numerical gradient ∇S w.r.t. (φ_1, ..., φ_5) — 5 directions, since these govern flatness

Also computes ∇S w.r.t. (a_j, b_j) to confirm these DO affect S (unlike flatness)

Does a small optimization to find local minimum

Reports the path of steepest descent

Also, we should compute the "Regge equations" in a proper sense. Actually, the standard Regge equation for edge e is:

∂S/∂ℓ_e = -Σ_t ∂A_t/∂ℓ_e δ_t + Σ_t A_t ∂δ_t/∂ℓ_e

Wait, but actually using Schläfli identity:
Σ_e ∂A_t/∂ℓ_e δℓ_e = 0 for each triangle t (in the simplicial setting, this is the "Regge calculus version" of the Schläfli identity)

So the Regge equation simplifies to:
∂S/∂ℓ_e = Σ_t A_t ∂δ_t/∂ℓ_e

Hmm, actually there's a more subtle version. Let me think.

Standard Regge action in 4D:
S_R = Σ_t A_t δ_t

Variation w.r.t. edge length ℓ_e:
∂S_R/∂ℓ_e = Σ_t (∂A_t/∂ℓ_e) δ_t + Σ_t A_t (∂δ_t/∂ℓ_e)

By Schläfli identity (generalized to simplicial):
Σ_e ∂A_t/∂ℓ_e δℓ_e = 0

For a single triangle t, this says the "area derivative" sum over edges vanishes in a certain sense. More precisely, in 3D:
Σ_e (∂A_t/∂ℓ_e) δℓ_e = 0 for each tetrahedron

And in 4D there's an analogous identity.

Actually, I recall that in 4D the Schläfli identity reads:
∂/∂ℓ_e (Σ_t A_t δ_t) = Σ_t A_t ∂δ_t/∂ℓ_e (when using the identity, the first term vanishes due to a cancellation)

Hmm, that's not quite right either. Let me recall.

The Schläfli identity in 3D: for a tetrahedron τ with edge lengths ℓ and dihedral angles θ,
Σ_e ℓ_e dθ_e = 0 (for variations preserving... something)

Actually the classic Schläfli: Σ_t A_t dθ_t = 0 in 3D for a tetrahedron.

In 4D, the analogous identity is more complicated.

For our purposes, I think the most useful thing to compute is:

The full S_Regge with per-triangle breakdown

Numerical gradient ∇S w.r.t. all parameters (φ and a,b)

Small optimization to find local minimum

Report path

Let me also add: since flatness is invariant under (a_j, b_j), and since the 8 flat triangles have δ_t = 0, the contribution of these to S is 0. So the optimization will try to reduce δ_t on the non-flat triangles. But the flatness locus is a manifold in (φ_1, ..., φ_5) space, so moving off it will "unflatten" some triangles and "flatten" others.

Actually, we saw in the 2D scan that the flatness locus has structure. But the 5D case might reveal that there's an isolated point where more triangles are flat, or a manifold of "maximally flat" configurations.

Let me think about what code to write:

python
# Part 1: compute S_Regge with per-triangle breakdown
# Part 2: compute gradient w.r.t. all 15 parameters (a,b,φ)
# Part 3: do gradient descent / minimize_scalar to find local minimum
# Part 4: report findings
Also, we can compute the "Regge equation residual" G_e for each edge e. But that requires identifying edges and computing ∂S/∂ℓ_e. Since our parametrization is not one-to-one with edge lengths, we can instead compute ∂S/∂parameter and check if any parameter can reduce S.

Actually the cleanest approach:

Vary each of the 15 parameters individually

Compute numerical gradient ∂S/∂p for each parameter p

Report which parameters have significant gradient

Do a small optimization

Let me also think: since the flatness locus is 3D (5 φ parameters minus 2 universal boundaries?), we can find a point on the flatness locus where S is minimized. Or more directly: find a local minimum of S in the 5D φ-space.

Actually the cleanest: use scipy.optimize.minimize on S(φ) with 5D optimization.

But we need to be careful about numerical accuracy. Computing δ_t involves arccos, and near flatness the value is sensitive. But for minimizing S, we just need S value, which is stable.

Let me think about the implementation:

python
def S_regge(params):
    # params = [a1..a5, b1..b5, phi1..phi5]
    V = make_vertices(a, b, phi)
    S = 0
    for tri in triangles:
        delta = delta_for_triangle(V, tri)
        A = triangle_area(V, tri)
        if delta is not None:
            S += delta * A
    return S
For triangle_area:

python
def triangle_area(V, tri):
    p1, p2, p3 = V[tri[0]], V[tri[1]], V[tri[2]]
    # Heron-like formula using edge lengths
    a = norm(p2 - p3)
    b = norm(p1 - p3)
    c = norm(p1 - p2)
    s = (a + b + c) / 2
    area_sq = s * (s - a) * (s - b) * (s - c)
    return sqrt(max(area_sq, 0))
Wait, but our 4D simplex has 5 points. The triangle area is computed from the 3 vertices of the triangle in 4D space. That should work.

Actually let me check: our P_j = (a_j, b_j, cos φ_j, sin φ_j). So each is a 4D point. The triangle has 3 vertices in 4D space, so the triangle area (2D measure of the 2-simplex in 4D) can be computed... hmm, but we want the area of a triangle in 4D. There's a formula.

Actually, in Regge calculus, the triangle area is what appears in the action. In 4D triangulation, the triangle is a 2-simplex in 4D, and its "area" is the 2D volume measure.

The formula: for points p1, p2, p3 in R^n, the area is:
A = (1/2) sqrt(det([p2-p1, p3-p1]^T [p2-p1, p3-p1]))

which is the Gram matrix formula. Let me verify: if the three points are in a 2D plane, this gives the standard area. If they're in higher-dim space, it gives the 2D area of the triangle.

So:

python
def triangle_area(V, tri):
    p1, p2, p3 = V[tri[0]], V[tri[1]], V[tri[2]]
    v1 = p2 - p1
    v2 = p3 - p1
    G = np.array([[np.dot(v1,v1), np.dot(v1,v2)],
                  [np.dot(v2,v1), np.dot(v2,v2)]])
    det = np.linalg.det(G)
    return 0.5 * np.sqrt(max(det, 0))
This should be fine.

Now for optimization. Let me think:

Compute S at current configuration

Compute numerical gradient ∇S in φ-space (5 dims) and in (a,b,φ) space (15 dims)

Do optimization

Report

Let me also think about whether we should look at the Regge equations explicitly. The Regge equation for edge e is:
∂S/∂ℓ_e = 0

But in our parametrization, we can't independently vary all 25 edges. So we can only check if the gradient in some parametrization vanishes.

Actually, the proper test would be:

Compute ∂S/∂ℓ_e for all 25 edges

Check how many are non-zero

Find the parametrization that minimizes residuals

But this is complex. Let me focus on:

∇S w.r.t. (φ_1, ..., φ_5) — this tests if the flatness-locus is a minimum

∇S w.r.t. (a_j, b_j) — tests if varying lengths can reduce S

5D optimization

Hmm, actually, I realize that since flatness-locus involves specific φ values, moving in φ-space will leave flatness. So minimizing S w.r.t. φ will NOT stay on flatness locus.

Let me be more explicit about the structure:

S(φ, a, b) = Σ_t δ_t(φ) A_t(φ, a, b)

The flatness locus is a submanifold of φ-space where certain δ_t = 0

At our current configuration, 8/40 triangles are flat

So the question is: what's the global minimum of S in the parameter space?

Actually, let me think about it differently. Regge calculus normally treats edge lengths as the independent variables. In our setup:

The edge lengths of the 4-simplex are determined by (a_j, b_j, φ_j)

The current configuration has some edge lengths ℓ_e

We want to know if these ℓ_e satisfy the Regge equations

Since our parametrization has 15 parameters but 25 edges, there are constraints. The edges are not all independently variable.

However, the standard Regge equation is ∂S/∂ℓ_e = 0. If we only vary a subset (the 15-parameter family), then the "stationarity" we can check is:

For all variations δp in the 15-parameter space, ∂S/∂p · δp = 0

This is weaker than the full Regge equations but is still informative.

Actually, I think the cleanest presentation is:

Show S_Regge (already known: ~3214.83)

Show gradient ∇_φ S (5 components)

Show gradient ∇_{a,b} S (10 components)

Do a 5D optimization to find S_min in φ-space

Compare S_min to S_current

Also, since (a_j, b_j) can vary freely, we might minimize S over (a, b) for fixed φ — this is like minimizing over edge lengths while keeping angles fixed.

Let me think about what's most informative:

The simplest and most informative is:

Compute ∇S w.r.t. all 15 parameters

Report the largest gradients

Do a small optimization step in the direction of steepest descent

Report if S decreases significantly

Actually, I think the most useful is:

Report S at current config with per-triangle breakdown

Compute gradient in φ-space (5 params) — this is the "genuine" freedom

Compute gradient in (a,b)-space (10 params) — these affect S through areas

Do steepest descent

Find nearest local minimum

Check if it's a "good" minimum (is S much smaller?)

Also, for the "Regge equations" specifically, we could compute the "Regge residual" per triangle:
R_t = δ_t A_t

and its variation. But the standard Regge equation is per edge.

Let me also think about whether we can look for "flat configurations" — where more triangles are flat. The 2D scan already showed that flatness has structure. In 5D, we might be able to move to a configuration where more triangles are flat.

Actually, a very interesting question: what is the maximum number of flat triangles achievable? Can we find a configuration where 20/40 or 30/40 are flat?

But this requires optimization of a "flatness count" — which is non-smooth (discrete).

Let me focus on the Regge action minimization, which is smooth.

Final plan for the code:

python
# Part 1: Setup (same as before)
# Part 2: S_Regge with detailed breakdown
# Part 3: Numerical gradient in all 15 params
# Part 4: 5D optimization in φ-space
# Part 5: (a,b) optimization for fixed φ
# Part 6: Full 15D optimization
# Part 7: Compare S values, report findings
Also, I want to include the "Regge equation residual". For each edge e:
∂S/∂ℓ_e — but ℓ_e is not a free parameter in our setup.

Alternative: compute ∂S/∂ℓ_e numerically by perturbing each edge length independently, if we can reconstruct vertices from edge lengths. This is complex.

Let me instead use parameter-space gradients, which is simpler and still informative.

Actually, one thing I should do: check if S is minimized when δ_t = 0 for all triangles. Since S = Σ δ_t A_t and A_t > 0, if all δ_t = 0 then S = 0. But we can't have all δ_t = 0 (that would be a flat 4D space, which our construction can't achieve since it's not literally R^4 embedded).

Wait, actually, can we have all δ_t = 0? That would require the 4-complex to be flat (flat metric on S^4, which doesn't exist for a non-flat topology). So the minimum of S must be > 0.

Hmm, but the Regge action for a topological sphere shouldn't have a "flat" solution — the sphere has positive curvature. In fact, the round S^4 has constant positive curvature.

So the question is: what's the "ground state" of this discrete 4D gravity?

That's actually a much deeper question. Our 14-simplex triangulation of S^4 with 25 edges and 15 parameters — is there a configuration that minimizes S?

For the round S^4, the Regge action should be approximately:
S ≈ 8π²/3 × ... (some constant times)

Actually, the Regge action for a round 4-sphere with cosmological constant Λ is:
S = (something) × Λ V

But we're using S = Σ δ_t A_t without a cosmological constant, so it's like Λ = 0. In that case, the "on-shell" action for a round S^4 would be... hmm, complex.

Actually, in Regge calculus without Λ:

Euclidean de Sitter is NOT a solution

Round sphere isn't a solution

Flat space is a solution, but S^4 topology doesn't admit a flat metric

So the "minimum" of S might not be a physically meaningful Einstein solution.

But that's OK — we're doing exploratory work, and the question is more about: does the variational principle have stationary points?

OK, I'm overthinking this. Let me just write the code and let the numbers speak.

Let me structure it cleanly:

python
# Part 1: Setup (vertices, triangles, delta, area, S)
# Part 2: Baseline S breakdown
# Part 3: Gradients in φ-space and (a,b)-space
# Part 4: Optimization: 5D φ-opt, 15D full-opt
# Part 5: Report
For the gradient, I'll use central differences:
∇_i S = (S(p + εe_i) - S(p - εe_i)) / (2ε)

with ε = 1e-6.

For optimization, use scipy.optimize.minimize with Powell method (no need for gradients).

Let me code this up.

Actually, one important thing: we should also check if the current configuration is "stationary" in some sense. If ∇S ≈ 0, it's a stationary point. If not, we can descend.

Also, I want to compute the "Regge residual" for each triangle, i.e., δ_t A_t. This tells which triangles dominate S.

And also: what's the "flatness count" at the optimum? If optimization makes MORE triangles flat, that's interesting.

OK, let me write the code:

python
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# ... same setup as before

def S_regge_full(a, b, phi):
    """Returns S, breakdown, flat_count"""
    V = make_vertices(a, b, phi)
    S = 0
    breakdown = []
    flat_count = 0
    for tri in triangles:
        delta = delta_for_triangle(V, tri)
        if delta is None: continue
        area = triangle_area(V, tri)
        contribution = delta * area
        S += contribution
        breakdown.append((tri, delta, area, contribution))
        if abs(delta) < 1e-6:
            flat_count += 1
    return S, breakdown, flat_count

def S_from_params(params):
    """params = [phi1..phi5, a1..a5, b1..b5]"""
    phi = params[:5]
    a = params[5:10]
    b = params[10:15]
    S, _, _ = S_regge_full(a, b, phi)
    return S
For 5D optimization in φ only (with a, b fixed):

python
def S_phi_only(phi):
    return S_regge_full(a_base, b_base, phi)[0]

result = minimize(S_phi_only, phi_base, method='Powell', ...)
For full 15D:

python
result_full = minimize(S_from_params, np.concatenate([phi_base, a_base, b_base]), method='Powell')
OK let me write the full code now.

Actually, we should also add the explicit Regge equation residual computation. Here's an idea:

In our parametrization, we can compute:

∂S/∂φ_j for j=1..5

∂S/∂a_j for j=1..5

∂S/∂b_j for j=1..5

The Regge equation ∂S/∂ℓ_e = 0 implies, by chain rule, ∂S/∂p = 0 for any parameter p (if the parametrization is non-degenerate). Conversely, if ∂S/∂p ≠ 0, the Regge equations are not satisfied.

But because our parametrization has 15 params and 25 edges, the 25 Regge equations over-determine the 15 parameters. So the "best" we can do is minimize ||∇S||.

Actually wait. Let me reconsider. In standard Regge calculus:

The independent variables are the edge lengths

Number of Regge equations: E (one per edge)

Number of DOF: E - (gauge redundancies)

For S^4 topology with 14 simplices, we have E = 25 edges. Number of Regge equations = 25. But there's gauge freedom... hmm.

Actually the constraints come from the fact that the edge lengths aren't all independent. In a triangulation of a 4-manifold:

The 4-simplex has 10 edges

If we glue simplices, some edges are shared

Total edges E

The "shape" of each simplex is determined by its 10 edge lengths (Cayley-Menger)

The gluing consistency requires matching lengths on shared faces

For our 14-simplex complex:

Total edges E = 25

Each simplex has 10 edges

14 × 10 = 140 edge-in-simplex incidences

But there are only 25 distinct edges

Hmm. Actually, the point is: edge lengths are the "configurations" of the triangulation, and there are E = 25 of them. Each of these can be independently varied (subject to triangle inequalities and embedding constraints).

Wait, but our vertices are in R^4, so the edge lengths are determined by positions:

8 vertices × 4 coordinates = 32 coordinates

But we have 5 rotation/translation degrees of freedom

So 32 - 5 (actually 4+6=10, or 3 rotations in 4D + 4 translations + 1 dilation = 8, but for fixed "scale" we might use different counting)

Actually, 8 vertices × 4 = 32 coordinates, minus 10 (Poincaré group in 4D: 4 translations + 6 rotations) = 22 "shape" degrees of freedom

But we have 25 edges. So 25 > 22, meaning edge lengths are NOT all independent — there are 3 constraints (generalized triangle relations).

In our parametrization:

O, A, B are fixed (12 coordinates, but effectively O at origin = 0, A at (1,0,0,0), B at (0,1,0,0) = 8 fixed coordinates)

5 P_j points, each with (a_j, b_j, φ_j) = 3 parameters × 5 = 15 parameters

But note: P_j has 4 coordinates: (a_j, b_j, cos φ_j, sin φ_j) — so the "position" is determined by a_j, b_j, φ_j (3 params, 4 coords, with constraint c² + s² = 1)

So 15 parameters total

So we have 15 "shape" parameters for a complex that would need 22 for fully independent edge lengths. That means 15 < 22, so our parametrization is a "subfamily" of all possible 4-simplex configurations.

The question "does the Regge action have a stationary point" in full generality would be over 22 DOF, but in our 15-parameter subfamily we can only check stationarity within this subfamily.

OK, this is getting deep. For practical purposes:

Compute S_Regge at current config

Compute gradient in 15-parameter space

Do optimization within this family

Report

This is informative and doable. The Regge equations in the full 22-DOF space would require a more complex setup.

Let me write the code now:

python
import numpy as np
from itertools import combinations
from scipy.optimize import minimize

# Setup
a_base = np.array([1.0, 8.0, 27.0, 64.0, 125.0])
b_base = np.array([1.0, 8.0, 27.0, 64.0, 125.0])
phi_base = np.array([0.0, np.pi/2, np.pi, 4*np.pi/3, 5*np.pi/3])

simplices = [...]

triangles = sorted(set(...))

def make_vertices(a, b, phi): ...
def dihedral_angle(...): ...
def delta_for_triangle(V, tri): ...
def triangle_area(V, tri): ...

def S_regge_full(a, b, phi): ...

# Part 1: baseline
S0, bd0, fc0 = S_regge_full(a_base, b_base, phi_base)
print(f"Baseline S = {S0:.6f}, flat count = {fc0}")

# Top 10 contributions
bd_sorted = sorted(bd0, key=lambda x: -abs(x[3]))
print("Top 10 contributions:")
for tri, delta, area, contrib in bd_sorted[:10]:
    print(f"  {tri}: delta={delta:+.4f}, area={area:.4f}, contrib={contrib:+.4f}")

# Part 2: gradients
def S_15(params):
    phi = params[:5]
    a = params[5:10]
    b = params[10:15]
    return S_regge_full(a, b, phi)[0]

p0 = np.concatenate([phi_base, a_base, b_base])
eps = 1e-6
grad = np.zeros(15)
for i in range(15):
    p_plus = p0.copy(); p_plus[i] += eps
    p_minus = p0.copy(); p_minus[i] -= eps
    grad[i] = (S_15(p_plus) - S_15(p_minus)) / (2*eps)

names = [f'phi{i+1}' for i in range(5)] + [f'a{i+1}' for i in range(5)] + [f'b{i+1}' for i in range(5)]
print("\nGradient:")
for name, g in zip(names, grad):
    print(f"  dS/d{name} = {g:+.4f}")

print(f"\n||grad|| = {np.linalg.norm(grad):.4f}")

# Part 3: 5D optimization in phi
def S_phi_only(phi):
    return S_regge_full(a_base, b_base, phi)[0]

result_phi = minimize(S_phi_only, phi_base, method='Powell', options={'xtol': 1e-8, 'ftol': 1e-8, 'maxiter': 5000})
print(f"\n5D phi-only optimization:")
print(f"  S_min = {result_phi.fun:.6f}  (was {S0:.6f})")
print(f"  delta_S = {S0 - result_phi.fun:.6f}")
print(f"  phi_opt = {result_phi.x}")

S_opt, bd_opt, fc_opt = S_regge_full(a_base, b_base, result_phi.x)
print(f"  flat count = {fc_opt}")

# Part 4: 15D optimization
result_full = minimize(S_15, p0, method='Powell', options={'xtol': 1e-8, 'ftol': 1e-8, 'maxiter': 10000})
print(f"\n15D full optimization:")
print(f"  S_min = {result_full.fun:.6f}  (was {S0:.6f})")
print(f"  delta_S = {S0 - result_full.fun:.6f}")
print(f"  phi_opt = {result_full.x[:5]}")
print(f"  a_opt = {result_full.x[5:10]}")
print(f"  b_opt = {result_full.x[10:15]}")

S_opt15, bd_opt15, fc_opt15 = S_regge_full(result_full.x[5:10], result_full.x[10:15], result_full.x[:5])
print(f"  flat count = {fc_opt15}")

# Part 5: summary
print("\nSUMMARY:")
print(f"  S_current = {S0:.6f}")
print(f"  S_min (5D phi) = {result_phi.fun:.6f}")
print(f"  S_min (15D) = {result_full.fun:.6f}")
print(f"  Gradient norm = {np.linalg.norm(grad):.4f}")
Hmm, this is a reasonable plan. Let me refine it:

Actually, let me also think about whether the Powell optimization will actually find a meaningful minimum. S is a complicated function with many local minima. It might just find the nearest one.

Also, from the 2D scan, we know flatness has structure. So S has ridges where δ_t = 0. The minimum might be near a "maximally flat" configuration.

Let me also add: compute S at a few specific configurations from the 2D scan to see if S varies significantly:

φ₁ = -0.8, φ₃ = π (from Part A2 test point)

φ₁ = -0.3, φ₃ = π + 0.5 (some other point)

Actually these are just sanity checks. The main results are the gradients and optimization.

Hmm wait, I should reconsider one thing. If flatness is independent of (a_j, b_j), and 8 triangles are flat, then those 8 contribute 0 to S regardless of (a_j, b_j). The other 32 triangles contribute δ_t A_t. Now, if we vary (a_j, b_j) while keeping φ fixed:

δ_t stays the same (since flatness depends only on φ)

A_t changes (since areas depend on all parameters)

So S changes

So (a_j, b_j) do affect S through the areas. Therefore ∂S/∂(a,b) ≠ 0 in general.

Similarly, varying φ changes both δ_t AND A_t.

So the full 15D optimization will find a minimum that balances both effects.

OK let me finalize the code.

One more thing: we should probably also check if the optimization makes MORE triangles flat. If we end up at a configuration with 20/40 flat triangles, that would be interesting.

Also, I wonder if we can look at this differently. The "Regge action" here is S = Σ_t δ_t A_t. For flat space, S = 0. For a sphere, S > 0 (like our current 3214.83).

Actually, a proper discussion: in 4D Regge calculus with Λ=0, the equation of motion is δ_t A_t summed = 0, or more precisely the edge-based Regge equations. The "flat" solution has all δ_t = 0 and S = 0. Since S^4 topology doesn't admit flat metric, the minimum S must be > 0 for any configuration with this topology.

The question of interest: what's the actual minimum?

Also: the standard Einstein-Hilbert action for 4-sphere with Λ=0 is not well-defined (since S^4 doesn't have a zero-curvature metric). So this "minimize S" question is a bit academic.

Alternatively, we could look at the ratio S/V (action per volume) or compare to some reference value.

Hmm. Let me not overthink. The Regge equations are ∂S/∂ℓ_e = 0. If they're satisfied, that's the discrete Einstein equation. For S^4 without Λ, they might not be satisfied anywhere (since there's no "Einstein metric" on S^4 with Λ=0 in the smooth case).

But actually, without Λ, any Einstein manifold is Ricci-flat, and the only simply-connected Ricci-flat 4-manifold is R^4 (or quotients thereof). S^4 is NOT Ricci-flat, so there's no "Einstein metric" on S^4 with Λ=0.

Therefore, the Regge equations ∂S/∂ℓ_e = 0 will NOT have a solution on our triangulation. The best we can do is find a local minimum, which corresponds to some non-Einstein metric.

OR: the answer is that with Λ ≠ 0, the equations have solutions (round sphere). With Λ = 0, they don't.

Hmm, this suggests that maybe we should ADD a cosmological constant to the action:

S_R = Σ_t δ_t A_t - 2Λ Σ_σ V_σ

where V_σ is the 4-volume of each 4-simplex. For Λ > 0, the round sphere is a solution.

But this is getting into new territory. Let me focus on the user's question: implement (D) Regge equations / stationarity.

For the code, I'll:

Compute S_Regge (without Λ)

Compute gradients

Do optimizations

Report findings

And maybe mention that without Λ, the equations might not have a solution.

Actually, thinking more, let me include the volume and Λ option too, but keep it optional.

Actually, let me keep the code focused and simple:

S_Regge at current config

Gradient in all 15 params

5D optimization (φ only)

15D optimization

Report path

And add a comment about the physics interpretation.

OK let me write it out cleanly:

Actually, I realize there might be a subtlety. Let me think about the "gradient in a_j, b_j" issue again.

Since we found that the 8 flat triangles have δ_t = 0 regardless of (a_j, b_j), the contribution δ_t A_t = 0 × A_t = 0 for these triangles. So varying (a_j, b_j) doesn't change the flat-triangle contribution.

For the 32 non-flat triangles, δ_t depends only on φ, so ∂δ_t/∂(a_j, b_j) = 0. But ∂A_t/∂(a_j, b_j) ≠ 0.

So: ∂S/∂(a_j, b_j) = Σ_t δ_t × ∂A_t/∂(a_j, b_j)

This is a sum over triangles of δ_t × (area derivative).

Since many δ_t are large (like +5.22), the gradient could be large. Let me think about what this means physically.

Actually, in Regge calculus, the "natural" variables are edge lengths ℓ_e, and the Regge equation is:
∂S/∂ℓ_e = 0 for all e

This is equivalent to:
Σ_t (∂δ_t/∂ℓ_e) A_t + Σ_t δ_t (∂A_t/∂ℓ_e) = 0

The first sum is related to the "curvature flow" and the second to the "area variation". Using Schläfli identity, the first sum simplifies.

In our parametrization, we're varying (a_j, b_j, φ_j) which are combinations of edge length variations.

OK let me just write the code. I think it's time.

Let me write out the code carefully:

python
# =============================================================
# (D) REGGE EQUATIONS / STATIONARITY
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
    v1 = p2 - p1
    v2 = p3 - p1
    G = np.array([[np.dot(v1,v1), np.dot(v1,v2)],
                  [np.dot(v2,v1), np.dot(v2,v2)]])
    det = np.linalg.det(G)
    return 0.5 * np.sqrt(max(det, 0.0))

def S_regge_full(a, b, phi):
    V = make_vertices(a, b, phi)
    S = 0.0
    breakdown = []
    flat_count = 0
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

def S_wrap(params):
    phi = params[:5]
    a = params[5:10]
    b = params[10:15]
    S, _, _ = S_regge_full(a, b, phi)
    return S

p0 = np.concatenate([phi_base, a_base, b_base])
eps = 1e-6
grad = np.zeros(15)
for i in range(15):
    p_plus = p0.copy(); p_plus[i] += eps
    p_minus = p0.copy(); p_minus[i] -= eps
    grad[i] = (S_wrap(p_plus) - S_wrap(p_minus)) / (2*eps)

names = [f'phi{i+1}' for i in range(5)] + [f'a{i+1}' for i in range(5)] + [f'b{i+1}' for i in range(5)]
print(f"\n    {'param':>8s} {'∂S/∂p':>15s}")
for name, g in zip(names, grad):
    print(f"    {name:>8s} {g:+15.4f}")

gnorm_phi = np.linalg.norm(grad[:5])
gnorm_ab = np.linalg.norm(grad[5:])
gnorm_all = np.linalg.norm(grad)
print(f"\n    ||∇_φ S|| = {gnorm_phi:.4f}")
print(f"    ||∇_(a,b) S|| = {gnorm_ab:.4f}")
print(f"    ||∇ S||_total = {gnorm_all:.4f}")

# ---------- PART 3: 5D optimization in phi ----------
print("\n[3] 5D optimization in φ-space (a,b fixed)")

def S_phi_only(phi):
    S, _, _ = S_regge_full(a_base, b_base, phi)
    return S

result_phi = minimize(S_phi_only, phi_base, method='Powell',
                       options={'xtol': 1e-8, 'ftol': 1e-8, 'maxiter': 5000})
S_opt_phi, bd_opt_phi, fc_opt_phi = S_regge_full(a_base, b_base, result_phi.x)

print(f"    S_initial = {S0:.6f}")
print(f"    S_min     = {result_phi.fun:.6f}")
print(f"    ΔS        = {S0 - result_phi.fun:+.6f}")
print(f"    success   = {result_phi.success}")
print(f"    φ_opt     = {np.array2string(result_phi.x, precision=4)}")
print(f"    flat count at optimum: {fc_opt_phi}/40 (was {fc0})")
print(f"    ||φ_opt - φ_base|| = {np.linalg.norm(result_phi.x - phi_base):.4f}")

# ---------- PART 4: 15D optimization ----------
print("\n[4] 15D full optimization (φ, a, b all free)")

result_full = minimize(S_wrap, p0, method='Powell',
                        options={'xtol': 1e-8, 'ftol': 1e-8, 'maxiter': 10000})
S_opt_full, bd_opt_full, fc_opt_full = S_regge_full(
    result_full.x[5:10], result_full.x[10:15], result_full.x[:5])

print(f"    S_min  = {result_full.fun:.6f}")
print(f"    ΔS     = {S0 - result_full.fun:+.6f}")
print(f"    success = {result_full.success}")
print(f"    φ_opt  = {np.array2string(result_full.x[:5], precision=4)}")
print(f"    a_opt  = {np.array2string(result_full.x[5:10], precision=4)}")
print(f"    b_opt  = {np.array2string(result_full.x[10:15], precision=4)}")
print(f"    flat count at optimum: {fc_opt_full}/40")

# ---------- PART 5: summary ----------
print("\n" + "=" * 78)
print("SUMMARY")
print("=" * 78)
print(f"  S_baseline          = {S0:.6f}   (flat={fc0}/40)")
print(f"  S_min (5D φ)        = {result_phi.fun:.6f}   (flat={fc_opt_phi}/40)")
print(f"  S_min (15D)         = {result_full.fun:.6f}   (flat={fc_opt_full}/40)")
print(f"  ||∇_φ S||           = {gnorm_phi:.4f}")
print(f"  ||∇_(a,b) S||       = {gnorm_ab:.4f}")
print(f"  baseline is stationary?  "
      f"{'YES (grad≈0)' if gnorm_all < 0.01 else 'NO (|grad|='+f'{gnorm_all:.3f})'}")
print("=" * 78)
This is my plan. Let me clean it up and present it.

Actually one thing I want to check: the Powell method might get stuck in local minima. If S0 = 3214.83 and Powell finds e.g. S = 3000, that's only ~7% reduction. If it finds S = 100, that's a 97% reduction — much more interesting.

Also, since S is dominated by 2 triangles with δ ≈ 5.22 and area ~561 each... wait, but the area for the top contributions is probably not 561. Let me re-read:

"Suurimmat kontribuutiot: (A,P1,P5) ja (B,P1,P5) (δ ≈ +5.22, δA ≈ +561.6 kumpikin)."

So δA ≈ 561.6 for each of these two triangles. That's a big chunk of S0 = 3214.83. Together they contribute ~1123 out of 3214 (~35%).

So the "path of steepest descent" will likely try to reduce these δ values.

Actually, wait — δ = 5.22 radians is huge. That's like 300 degrees. That can't be physical for a "regular" configuration... but our construction is intentionally "spread out" to create flatness. So high δ is expected.

Let me also think: is there any chance that with a small adjustment to φ, we can make these triangles flat too? From the 2D scan, we saw that at φ₁ = -0.45, (O,P1,P3) becomes flat. But (A,P1,P5) and (B,P1,P5) are different triangles.

Hmm, this is getting complicated. Let me just run the code and see.

One more consideration: I should set a reasonable maxiter for Powell. Without limits, it could take a long time.

Also, the optimization might drift to a region where some δ_t is undefined (e.g., degenerate). The code should handle that gracefully.

Actually, a simpler and more robust approach: use L-BFGS-B with numerical gradients, which respects bounds and can be faster. But Powell is derivative-free, which is safer for our complex function.

Let me go with Powell but with reasonable maxiter.

Also — one more thought. Since S = Σ δ_t A_t and some δ_t are very large (5+), the gradient is dominated by those. The optimization will likely balance δ_t values, trying to reduce the biggest ones.

Let me also add: after optimization, recompute the flat count and see if it changed. If the optimizer found a config with MORE flat triangles, that's very interesting.

Also — maybe we should track the "path" of the optimization? Report S at each step? Powell doesn't return the path by default, but we can use a callback.

Let me add a callback that logs progress:

python
history = []
def callback(x):
    history.append((S_wrap(x), x.copy()))

result = minimize(S_wrap, p0, method='Powell', 
                  callback=callback, ...)
Actually, this might be overkill. Let me just report the final result.

OK, let me also think about whether we can use the 2D scan data to guide the optimization. We found that:

At φ₁ ∈ [-1, -0.45]: 10 flat triangles

At φ₁ ∈ [-0.45, +0.50]: 8 flat triangles (baseline)

At φ₁ ∈ [+0.505, +1]: 8 flat triangles ("AB-rich" state)

These are all with φ₃ = π. The 5D optimization might find a state with more flat triangles, or with lower S.

Hmm, one more thought: since the S_Regge depends strongly on area A_t, and A_t depends on (a_j, b_j), the 15D optimization might shrink the "scale" of (a_j, b_j) to reduce S. If a_j → 0 and b_j → 0, all P_j go to (0, 0, cos φ_j, sin φ_j) — they collapse to a circle in the (x³, x⁴) plane. This might give a "degenerate" minimum.

This is a concern. The 15D optimization might find a trivial "collapse" solution where all edges shrink.

To prevent this, we could either:

Fix the "scale" (e.g., ||P_j|| = 1 for some j)

Add a constraint

Just report what happens

I think option 3 is fine for exploratory work — we'll see the path and interpret.

Actually, more practically: if the optimizer collapses, we'll see S_opt << S0, but with a_opt → 0. That's still informative — it tells us that the "fully collapsed" state is lower in S. But it doesn't help with the "Regge equations" question.

Let me add a check: report if (a, b) shrank significantly.

Alternatively, constrain (a, b) to be similar to baseline. Or fix a_1 = 1 (which sets the scale).

Hmm, actually, let me add a "regularization" or just report the norm of (a, b) at the optimum.

Alright, let me finalize:

Baseline S

Gradient

5D φ-optimization

15D optimization

Report what happened (including whether (a, b) collapsed)

I think the code is ready. Let me finalize it now.

Actually, I realize I should also check: what if the 5D optimization fails completely? Let me set a maxiter and also add a fallback.

Also — a smarter approach might be to do the 5D optimization with multiple starting points (since S has local minima). But that's more expensive.

OK let me just write it and let's see.

Oh, one more thing: the optimization of 15D might take a long time. Let me estimate: each S_wrap call involves 40 triangles × ~2 simplices each = 80 dihedral computations × 4 dot products each. That's maybe ~500 floating point ops per triangle, ~20k ops per call. With 15 params × 2 = 30 evals per gradient, that's ~600k ops per gradient. Powell with 100 iterations might do ~1000 gradient evals = 600M ops. At modern CPU speeds, this is maybe 1-2 seconds. So a full Powell run might take 30-60 seconds. That's reasonable but not instant.

If we want faster, we could use L-BFGS-B with numerical gradients (fewer function evaluations). But Powell is more robust.

OK let me write it up.

Actually, one more concern: the 15D optimization might drift into a region where the area computation becomes NaN (degenerate triangle). Let me add a safeguard:

python
def S_wrap_safe(params):
    S = S_wrap(params)
    if np.isnan(S) or np.isinf(S):
        return 1e10
    return S
This way Powell will avoid the degenerate region.

Alright, let me write the final code.
