# 048-koodi_v2-konsolituloste-analyysi+049-koodi — Analyysi (E-fix): Pyöreä S⁴ on S_Λ:n satula + Koodi (F): Volyymirajoitettu minimointi

Attachments: 048-koodi_v2-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/qg_048_v2_lambda_expanded_regge_action.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/qg_049_volume_constrained_minimization.ipynb

## Prompt
[048-koodi_v2-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — 15D-pako on fysikaalista, ei bugi

Tämä tulos on itse asiassa **hyvä uutinen**: se vahvistaa teorian ennusteen. Käyn läpi löydökset ja ehdotan seuraavaa askelta.

## 1. Mitä 15D-tuloksissa tapahtui

Kaikki neljä testattua r-arvoa (3, 10, 30, 100) antoivat tuloksen, joka joko:

- **osuu rajoihin**: r=100: `a₂=b₂=a₄=a₅=500`; r=30: `a₂=b₂=a₅=500`; r=3: `a₃=a₅=500`
- **osittainen romahdus**: r=10: `P₂` kutistui ~3 %:iin (`a_opt/a_base = 0.029`), vaikka ei osukaan rajaan

Kukaan ei siis anna "puhdasta sisäpisteminimiä". Tämä on **odotettua**, ei virhe.

## 2. Miksi tämä on fysikaalista

Kirjoitin aiemmin (D)-analyysissäsi, että Λ = 0 -Regge-toiminnolla ei ole S⁴:llä minimiä. Nyt sama pätee Λ > 0:lle ilman tilavuusrajoitetta:

**Pyöreä S⁴ on S_Λ-toiminnon SATULA, ei minimi.** Voidaan osoittaa analyyttisesti: kirjoita S(r) = A·r^{n−2} − B·r^n (jossa A, B > 0 ovat positiivisia kertoimia, jotka tulevat R:stä ja Λ:sta). Kriittinen piste r* = √((n−2)A/(nB)) on **maksimi**, koska d²S/dr² < 0 siinä pisteessä.

**Seuraus:** minimointialgoritmi ei voi löytää pyöreää S⁴:tä — se pakenee aina joko äärettömyyteen tai romahdukseen. Juuri tämä näkyy tuloksissa: Powell-optimoija etsii pienintä S_Λ:aa, ja se löytyy aina degeneraatin kautta.

## 3. Mitä 5D-skannaus paljastaa

Taulukko [2] on silti kiinnostava. **Vaihesiirtymä tapahtuu r ∈ [0.1, 1.0]** välillä:

| r | S_regge | S_Λ | 2ΛV/Sr | min 4V |
|---|---|---|---|---|
| 0.03 | 2143.8 | 2143.8 | 0.000 | 1.3e-6 (degeneroitu) |
| 0.1 | 2331.0 | 2126.1 | 0.088 | 9.1e-5 (osittain) |
| 0.3 | 4032.0 | 1173.6 | **0.709** | 3.4e-3 (paras) |
| 1.0 | 4076.2 | −5568.1 | **2.37** | 6.8e-4 (jälleen romahtaa) |

**r ≈ 0.3 on "kultainen piste"**, jossa `min4V` on suurimmillaan (~10 % baseline-arvosta) ja `2ΛV/Sr ≈ 0.71` — siis Λ-termi ja Regge-termi ovat lähes tasapainossa. Tämä on se kohta, jossa Λ:n vaikutus alkaa hallita. Mutta sekään ei ole puhdas minimi — yksi simplikaatti on kutistunut 10× pienemmäksi.

## 4. Oikea korjaus: **volyymirajoite**

Standardi Regge-kaanoninen formulaatio ratkaisee tämän ongelman **kiinnittämällä V₄:n** ja minimoimalla S_Regge sen alaisuudessa. Silloin:

- Λ:sta tulee **Lagrangen kerroin**, ei vapaa parametri
- S⁴:n pyöreä konfiguraatio on aidosti minimi (tai satula, mutta löydettävissä)
- Saadaan kartoitettua "muoto vs. tilavuus" -käyrä

Fysikaalinen tulkinta: kiinnitämme tilavuuden V₀ (esim. baseline), etsimme muodon, joka minimoi S_Reggen kyseisellä tilavuudella, ja luemme efektiivisen Λ:n: `Λ_eff = (1/2) ∂S_Regge/∂V₄`.

## 5. Seuraava koodi: (F) volyymirajoitettu minimointi

```python
# =============================================================
# (F) FIXED-VOLUME MINIMIZATION (canonical Regge formulation)
# Minimize S_Regge(p)  subject to  V_4(p) = V_target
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

def S_regge_only(phi, a, b):
    V = make_vertices(a, b, phi)
    S = 0.0; flat_count = 0
    for tri in triangles:
        delta = delta_for_triangle(V, tri)
        if delta is None: continue
        S += delta * triangle_area(V, tri)
        if abs(delta) < 1e-6: flat_count += 1
    return S, flat_count

def V_4_only(phi, a, b):
    V = make_vertices(a, b, phi)
    return simplex_4volumes(V).sum()

def diagnostics(a, b, phi):
    V = make_vertices(a, b, phi)
    V4s = simplex_4volumes(V)
    keys = ['O','A','B','P1','P2','P3','P4','P5']
    vlist = [V[k] for k in keys]
    md = min(np.linalg.norm(vlist[i]-vlist[j])
             for i in range(8) for j in range(i+1, 8))
    return V4s, md

# Bounds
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
        try:
            return V_4_only(x[:5], x[5:10], x[10:15]) - V_target
        except: return 1e5
    return f

# =============================================================
print("="*78)
print("(F) FIXED-VOLUME MINIMIZATION  (canonical Regge)")
print("="*78)

# Baseline reference
Sr0, fc0 = S_regge_only(phi_base, a_base, b_base)
V4s0, md0 = diagnostics(a_base, b_base, phi_base)
V4_base = V4s0.sum()
print(f"\nBaseline: S_Regge = {Sr0:.6f}, V_4 = {V4_base:.6e}, flat = {fc0}/40")

# Volume targets (normalized to baseline)
V_targets = [0.25, 0.5, 1.0, 2.0, 4.0, 8.0, 16.0, 32.0]

print(f"\n{'V0/V_base':>10s} {'V_target':>12s} {'S_min':>12s} {'flat':>5s} "
      f"{'min4V':>11s} {'minDist':>10s} {'Λ_eff':>12s} {'#bt':>4s}")
print("-"*98)

p0_prev = np.concatenate([phi_base, a_base, b_base])
V_list = []  # for lambda_eff estimation

for ratio in V_targets:
    V_target = ratio * V4_base
    cons = {'type': 'eq', 'fun': V_constraint(V_target)}
    try:
        res = minimize(S_wrap, p0_prev, method='SLSQP', bounds=bounds,
                       constraints=cons,
                       options={'maxiter': 300, 'ftol': 1e-8, 'disp': False})
        phi_opt = res.x[:5]; a_opt = res.x[5:10]; b_opt = res.x[10:15]
        Sr, fc = S_regge_only(phi_opt, a_opt, b_opt)
        V_ach = V_4_only(phi_opt, a_opt, b_opt)
        V4s, md = diagnostics(a_opt, b_opt, phi_opt)

        # bound hit check
        n_at_bound = 0
        for i in range(5):
            if abs(a_opt[i] - 0.1) < 1e-3 or abs(a_opt[i] - 500) < 1e-2: n_at_bound += 1
            if abs(b_opt[i] - 0.1) < 1e-3 or abs(b_opt[i] - 500) < 1e-2: n_at_bound += 1
            if abs(phi_opt[i] + 2*np.pi) < 1e-2 or abs(phi_opt[i] - 4*np.pi) < 1e-2: n_at_bound += 1

        V_list.append((V_ach, Sr))
        # Λ_eff estimate (from central differences if enough points)
        lambda_eff = float('nan')
        if len(V_list) >= 3:
            V_prev, S_prev = V_list[-3]
            V_curr, S_curr = V_list[-2]
            V_next, S_next = V_list[-1]
            # ∂S/∂V ≈ (S_next - S_prev) / (V_next - V_prev)
            dSdV = (S_next - S_prev) / (V_next - V_prev) if (V_next - V_prev) != 0 else float('nan')
            lambda_eff = 0.5 * dSdV

        print(f"{ratio:10.2f} {V_target:12.4e} {Sr:12.4f} {fc:5d} "
              f"{V4s.min():11.3e} {md:10.3e} {lambda_eff:12.4f} {n_at_bound:4d}")

        # warm-start next run
        p0_prev = res.x
    except Exception as e:
        print(f"{ratio:10.2f} {V_target:12.4e}  FAILED: {type(e).__name__}: {str(e)[:50]}")

# ---------- Multi-start at V_target = baseline ----------
print(f"\n{'='*78}")
print("MULTI-START at V_target = V_base  (10 random initializations)")
print("="*78)

def S_constrained_multistart(n_starts=10, V_target=V4_base, seed=42):
    rng = np.random.default_rng(seed)
    best = None
    results = []
    cons = {'type': 'eq', 'fun': V_constraint(V_target)}

    for k in range(n_starts):
        if k == 0:
            x0 = np.concatenate([phi_base, a_base, b_base])
        else:
            # random perturbation of baseline
            dphi = rng.uniform(-0.5, 0.5, 5)
            dlog = rng.uniform(-0.3, 0.3, 10)
            phi0 = phi_base + dphi
            a0 = a_base * np.exp(dlog[:5])
            b0 = b_base * np.exp(dlog[5:])
            x0 = np.concatenate([phi0, a0, b0])

        # ensure x0 is feasible-ish
        try:
            V_check = V_4_only(x0[:5], x0[5:10], x0[10:15])
            scale = (V_target / V_check)**0.25
            x0[5:10] *= scale
            x0[10:15] *= scale
        except:
            pass

        try:
            res = minimize(S_wrap, x0, method='SLSQP', bounds=bounds,
                           constraints=cons,
                           options={'maxiter': 300, 'ftol': 1e-8})
            phi_opt = res.x[:5]; a_opt = res.x[5:10]; b_opt = res.x[10:15]
            Sr, fc = S_regge_only(phi_opt, a_opt, b_opt)
            V_ach = V_4_only(phi_opt, a_opt, b_opt)
            V4s, md = diagnostics(a_opt, b_opt, phi_opt)

            # bound hit
            n_b = sum(1 for i in range(5)
                      if abs(a_opt[i] - 0.1) < 1e-3 or abs(a_opt[i] - 500) < 1e-2)
            n_b += sum(1 for i in range(5)
                       if abs(b_opt[i] - 0.1) < 1e-3 or abs(b_opt[i] - 500) < 1e-2)

            results.append({
                'start': k, 'S': Sr, 'V': V_ach, 'flat': fc,
                'min4V': V4s.min(), 'minDist': md, 'n_bound': n_b,
                'phi_opt': phi_opt.copy()
            })
            if best is None or Sr < best['S']:
                best = results[-1]
            print(f"  start {k:2d}: S={Sr:10.4f}, V={V_ach:.3e}, "
                  f"flat={fc:2d}, min4V={V4s.min():.3e}, "
                  f"n_bound={n_b:2d}, success={res.success}")
        except Exception as e:
            print(f"  start {k:2d}: FAILED ({type(e).__name__})")

    return results, best

results, best = S_constrained_multistart(n_starts=10)

if best is not None:
    print(f"\nBest: S={best['S']:.4f}, flat={best['flat']}/40, "
          f"n_bound={best['n_bound']}")
    print(f"  phi_opt = {np.array2string(best['phi_opt'], precision=4)}")

print("\n" + "="*78)
print("DONE -- copy the console output for analysis")
print("="*78)
```

## Mitä tuloksista kannattaa katsoa

**Taulukko [F]**: Kullakin V₀:lla minimoitu S_Regge. Kiinnostavia asioita:

- **Onko S_min monotoninen V₀:n suhteen?** Jos kyllä, saamme puhtaan "shape vs volume" -relaation, ja Λ_eff on hyvin määritelty
- **Missä V₀:ssa `n_at_bound` on 0** (ei rajoja kiinni) — siellä on "aito" sisäpisteminimi
- **`Λ_eff`-sarake**: kuinka efektiivinen kosmologinen vakio käyttäytyy V₀:n funktiona. Jos Λ_eff lähestyy jotain vakioarvoa suurilla V₀:illa, se on de Sitter -skenaario
- **`min4V` ja `minDist`**: hylkää rivit, joissa `minDist` on pieni (kärjet törmäävät) tai `min4V` romahtaa (yksi simplikaatti kutistuu)

**Multi-start [G]**: 10 satunnaisesta alkupisteestä V₀ = baseline. Tavoite:

- Jos **kaikki 10 päätyvät samaan S-arvoon** → löysimme aidon globaalin minimin
- Jos **eri tuloksia** → maisema on monimutkainen, ja parhaan valinta on kiinnostava
- Jos **moni osuu rajoihin** → kertoo, ettei V₀ = baseline ole "helppo" tilavuus

## Mitä seuraavaksi, jos tämä ei tuota puhdasta minimiä

Jos tämäkin ajo osoittaa, ettei puhdasta sisäpisteminimiä löydy, vaihtoehdot ovat:

1. **Edge-length -formulaatio (25 parametria)** — standardi Regge-kaanoninen muoto. Meidän (a, b, φ) on 15D osajoukko. Täysi 25D saattaa sisältää ratkaisuja, joita 15D ei tavoita.
2. **Newton-menetelmä Hessianin kanssa** — minimointi löytää minimejä; S⁴:n pyöreä konfiguraatio on satula. Newton voi löytää sen.
3. **Hylkää minimointi, käytä suoraan Regge-yhtälöitä** — ∂S/∂ℓ_e = 0 kaikille 25 särmälle, ratkaise 25 yhtälöä.

Nämä ovat kuitenkin askelia, jotka kannattaa ottaa vasta kun F-ajo on analysoitu. Kopioi konsolituloste takaisin.
