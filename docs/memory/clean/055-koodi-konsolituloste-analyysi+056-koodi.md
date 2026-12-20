# 055-koodi-konsolituloste-analyysi+056-koodi — Analyysi (J): Aito 20D-minimi ja emergentti Z₂×Z₂-symmetria + Koodi (K): V₄-skaalaustesti

Attachments: 055-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_013_(J)_20D_minimum_verification_+_characterization.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_014_(K)_V_4-scaling_test.ipynb

## Prompt
[055-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — 20D-minimi on aito, symmetria paljastui täydelliseksi

Tämä on tutkimusohjelman kannalta ratkaiseva tulos. Käyn läpi löydökset ja ehdotan seuraavaa askelta.

## 1. 20D-minimi on aito kriittinen piste

| Mittari | Arvo | Tulkinta |
|---|---|---|
| KKT `‖∇S − λ∇V‖` | **9.5e-6** | Erittäin pieni → aito kriittinen piste |
| Tangentti-Hessian | 19 pos / 0 neg | Positiivisesti definiitti |
| Pienin eigenarvo | **5.34e-15** | Numeerisesti nolla = SO(2)-gauge-moodi |
| `λ = 2Λ_eff` | 12.3748 | → **Λ_eff = 6.19** |

Viimeinen eigenarvo on SO(2)-gauge (kierto (x₃,x₄)-tasossa, joka kiinnittää O, A, B:n), joten 18 fyysistä suuntaa ovat kaikki positiivisia. **20D-minimi on todellinen lokaaliminimi rajoitetussa ongelmassa.**

## 2. Piilotettu symmetria: Z₂ × Z₂

Kombinatorinen automaattiryhmä on Z₂ (P₂↔P₅, P₃↔P₄), mutta 20D-minimi realisoi **suuremman ryhmän** geometrisesti:

**Havainto 1:** Jokaisella P_j:llä on `x₁ = x₂` tarkalleen:

| | x₁ | x₂ |
|---|---|---|
| P₁ | 3.4512 | 3.4512 |
| P₂ | 1.6331 | 1.6331 |
| P₃ | 2.7158 | 2.7158 |
| P₄ | 2.7158 | 2.7158 |
| P₅ | 1.6331 | 1.6331 |

Tämä tarkoittaa, että **kaikki viisi P_j:tä ovat diagonaalitasolla x₁ = x₂**. Tämä taso on invariantti isometrian `x₁↔x₂` alla, joka puolestaan vaihtaa A↔B (A=(1,0,0,0) → (0,1,0,0)=B). Ja (A↔B) **on** kompleksin kombinatorinen automaatti (tarkistin: jokainen (O,A,P,...) -simplex vastaa (O,B,P,...) -simplexia).

**Seuraus:** 20D-minimi realisoi **koko kombinatorisen automaattiryhmän Z₂ × Z₂** (P₂↔P₅, P₃↔P₄ JA A↔B). Tämä on "maksimaalisesti symmetrinen" konfiguraatio tälle kompleksille.

Huomaa ero 15D:hen: 15D-parametrisaatiossa `P_j = (a_j, b_j, cos φ_j, sin φ_j)` oli a_j ≈ b_j mutta ei tarkalleen (ero ~1e-4). 20D:ssä rajoite poistui, ja `a_j = b_j` tarkentui ~1e-6:een. **A↔B-symmetria on emergentti 20D:ssä.**

## 3. Flat-rakenne on pysyvä ja rakenteellinen

20D-minimin flat-kolmiot:

```
(A,B,O), (A,B,P1), (A,B,P2), (A,B,P3), (A,B,P4), (A,B,P5)   ← kaikki 6 AB-kolmiota!
(O,P1,P3), (O,P1,P4)                                         ← 2 lisää
```

**Sama 8:n joukko kuin 15D flat-rich -ratkaisussa (052/053).** Tämä on vahva todiste siitä, että flatness on geometrinen rakenne eikä sattuma — se säilyi 51 %:n pudotuksessa S:ssä ja parametrisaation vaihdoksessa.

Erityisen kiinnostavaa: **kaikki kuusi AB-särmän kolmiota ovat flat.** Tämä tarkoittaa, että AB-särmän "kupu" on paikallisesti tasainen — jokaisessa (A,B,P_j)-kolmiossa dihedral-kulmien summa on täsmälleen 2π.

## 4. Λ_eff vs. Λ_round

| | Λ |
|---|---|
| 20D-minimi | **6.19** |
| Pyöreä S⁴ samalla V₄:llä | **3.69** |
| Suhde | **1.68×** |

14-simplikaation kompleksi on **olennaisesti "piikikkäämpi"** kuin pyöreä S⁴ — sen efektiivinen kosmologinen vakio on 68 % korkeampi. Tämä on linjassa sen kanssa, että flat-rakenteen "kupolit" keräävät kaarevuutta reunoille.

## 5. Mitä tämä tarkoittaa tutkimusohjelmalle

Olemme nyt vahvistaneet, että:

1. **14-simplikaation kompleksilla on aito 20D-lokaaliminimi** S⁴-topologialla, kiinteällä V₄:llä, Lagrangen kertoimella Λ_eff = 6.19
2. **Ratkaisu kunnioittaa koko Z₂ × Z₂-symmetriaryhmää** — se on symmetrisin mahdollinen konfiguraatio
3. **Flat=8 on rakenteellinen ominaisuus**, ei artefakti
4. **Ratkaisu ei ole lähellä pyöreää S⁴:tä** — Λ_eff/Λ_round = 1.68

## Seuraava askel: (K) V₄-skaalaustesti

Ennen kuin siirrymme eteenpäin (esim. Regge-yhtälöt suoraan tai 25D formalismi), tarvitsemme vastauksen yhteen kysymykseen: **onko flat=8-minimi universaali rakenne, joka skaalautuu V₄:n mukana, vai faasi, joka valitaan tietyllä V₄:llä?**

Testi: optimoi uudelleen V₄ = {0.25, 0.5, 1, 2, 4} × V_base ja tarkista:
- Säilyykö flat=8-rakenne?
- Skaalautuuko S ∝ V₄^α? Dimensionaalisesti odotetaan α = 1/2
- Onko Λ_eff × √V₄ vakio (kuten teoriassa pitäisi)?

```python
# =============================================================
# (K) V_4 SCALING TEST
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

def vertices_20d(p):
    V = {'O': np.array([0.,0.,0.,0.]), 'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for i in range(5):
        V[f'P{i+1}'] = np.array([p[4*i], p[4*i+1], p[4*i+2], p[4*i+3]])
    return V

def S_20d(p):
    try:
        V = vertices_20d(p); S = 0.0
        for tri in triangles:
            d = delta_for_triangle(V, tri)
            if d is None: continue
            S += d * triangle_area(V, tri)
        return S if np.isfinite(S) else 1e10
    except: return 1e10

def V_20d(p):
    try: return simplex_4volumes(vertices_20d(p)).sum()
    except: return 0.0

def S_and_flat_20d(p):
    V = vertices_20d(p); S = 0.0; fc = 0; flats = []
    for tri in triangles:
        d = delta_for_triangle(V, tri)
        if d is None: continue
        S += d * triangle_area(V, tri)
        if abs(d) < 1e-6: fc += 1; flats.append(tri)
    return S, fc, flats

def num_grad(f, p, eps=1e-5):
    g = np.zeros(len(p))
    for i in range(len(p)):
        pp = p.copy(); pp[i] += eps; pm = p.copy(); pm[i] -= eps
        g[i] = (f(pp) - f(pm)) / (2*eps)
    return g

# Best 20D flat=8 minimum from 055
x_flat8 = np.array([
    3.4512, 3.4512, 1.3533, 2.5103,
    1.6331, 1.6331, -1.4651, 1.5058,
    2.7158, 2.7158, -2.5321, -1.1050,
    2.7158, 2.7158, 0.4685, -2.7227,
    1.6331, 1.6331, 2.0632, -0.3963,
])
V_base = V_20d(x_flat8)

bounds_20d = []
for i in range(5):
    bounds_20d += [(-500, 500), (-500, 500), (-500, 500), (-500, 500)]

print("="*78)
print("(K) V_4 SCALING TEST")
print("="*78)
print(f"\nV_base = {V_base:.6f}")
Sr_check, fc_check, _ = S_and_flat_20d(x_flat8)
print(f"Start: S={Sr_check:.4f}, flat={fc_check}")

factors = [0.25, 0.5, 1.0, 2.0, 4.0]
results = []

print(f"\n{'factor':>8s} {'V_4':>12s} {'S_min':>12s} {'flat':>5s} "
      f"{'min4V':>11s} {'Λ_eff':>10s} {'Z2 rel':>10s} {'S/V^0.5':>10s}")
print("-"*90)

for factor in factors:
    V_target = factor * V_base
    # Scale start to preserve shape
    x0 = x_flat8 * (factor ** 0.25)
    cons = {'type': 'eq', 'fun': lambda x, Vt=V_target: V_20d(x) - Vt}
    try:
        res = minimize(S_20d, x0, method='trust-constr', bounds=bounds_20d,
                       constraints=cons,
                       options={'maxiter': 3000, 'gtol': 1e-10, 'xtol': 1e-10})
        Sr, fc, flats = S_and_flat_20d(res.x)
        V4s = simplex_4volumes(vertices_20d(res.x))
        V_ach = V4s.sum()

        # Λ_eff from KKT
        gS = num_grad(S_20d, res.x); gV = num_grad(V_20d, res.x)
        nV2 = np.dot(gV, gV)
        lam = np.dot(gS, gV) / nV2 if nV2 > 0 else np.nan
        Lam_eff = lam / 2 if np.isfinite(lam) else np.nan

        # Z2 symmetry
        V = vertices_20d(res.x)
        edge_set = set()
        for s in simplices:
            for e in combinations(s, 2):
                edge_set.add(tuple(sorted(e)))
        perm = {1:1, 2:5, 3:4, 4:3, 5:2}
        def remap(v):
            if v in ['O','A','B']: return v
            return f'P{perm[int(v[1:])]}'
        max_diff = max(abs(np.linalg.norm(V[e[0]]-V[e[1]]) -
                           np.linalg.norm(V[remap(e[0])]-V[remap(e[1])]))
                       for e in edge_set)
        mean_len = np.mean([np.linalg.norm(V[e[0]]-V[e[1]]) for e in edge_set])
        z2_rel = max_diff / mean_len

        ratio = Sr / np.sqrt(V_ach) if V_ach > 0 else np.nan

        print(f"{factor:8.2f} {V_ach:12.4f} {Sr:12.4f} {fc:5d} "
              f"{V4s.min():11.3e} {Lam_eff:10.4f} {z2_rel:10.3e} {ratio:10.4f}")

        results.append({
            'factor': factor, 'V_4': V_ach, 'S': Sr, 'flat': fc,
            'min4V': V4s.min(), 'Lam_eff': Lam_eff, 'z2_rel': z2_rel,
            'flats': set(flats), 'success': res.success
        })
    except Exception as e:
        print(f"{factor:8.2f}  FAILED: {type(e).__name__}: {str(e)[:50]}")

# ---------- Analysis ----------
print("\n" + "="*78)
print("SCALING ANALYSIS")
print("="*78)

if len(results) >= 3:
    V_arr = np.array([r['V_4'] for r in results])
    S_arr = np.array([r['S'] for r in results])
    Lam_arr = np.array([r['Lam_eff'] for r in results])

    # Log-log fit S ~ V^α
    log_V = np.log(V_arr)
    log_S = np.log(S_arr)
    alpha, log_c = np.polyfit(log_V, log_S, 1)
    print(f"\n  Power law fit:  S ~ c × V_4^α")
    print(f"    α = {alpha:.4f}   (expect 0.5 for scale-invariance)")
    print(f"    c = {np.exp(log_c):.4f}")

    if abs(alpha - 0.5) < 0.05:
        print(f"    → CONSISTENT with scale-invariance (α ≈ 0.5)")
    else:
        print(f"    → DEVIATION: α = {alpha:.4f}, not 0.5")

    # Λ_eff × √V_4 should be constant for scale-invariant
    product = Lam_arr * np.sqrt(V_arr)
    print(f"\n  Λ_eff × √V_4:")
    for r, p in zip(results, product):
        print(f"    factor={r['factor']:.2f}: Λ_eff×√V = {p:.4f}")
    if np.std(product) / np.mean(product) < 0.05:
        print(f"    → CONSTANT (std/mean = {np.std(product)/np.mean(product):.3f})")
        print(f"    → Consistent with scale-invariant solution")
    else:
        print(f"    → VARIES (std/mean = {np.std(product)/np.mean(product):.3f})")
        print(f"    → Shape changes with V_4 (not self-similar)")

# ---------- Flat structure comparison ----------
print("\n  Flat structure across V_4:")
ref_flats = None
for r in results:
    if r['factor'] == 1.0:
        ref_flats = r['flats']; break

if ref_flats is not None:
    for r in results:
        if r['flats'] == ref_flats:
            print(f"    factor={r['factor']:.2f}: SAME 8 flats ✓")
        else:
            added = r['flats'] - ref_flats
            removed = ref_flats - r['flats']
            print(f"    factor={r['factor']:.2f}: DIFFERENT "
                  f"(+{len(added)} / -{len(removed)})")
            for f in sorted(added)[:3]:
                print(f"      + {f}")
            for f in sorted(removed)[:3]:
                print(f"      - {f}")
else:
    print("    (no factor=1.0 reference found)")

print("\n" + "="*78)
print("DONE -- copy the console output for analysis")
print("="*78)
```

## Mitä tuloksista katsoa

**Taulukon `S/V^0.5`-sarake**: jos pysyy vakiona (~79.7 kaikilla V₄-arvoilla), se on vahva todiste **itsesimilaarista** ratkaisusta (S⁴:n skaalainvarianssi 4D:ssä).

**`Λ_eff`-sarake**: jos `Λ_eff × √V₄` on vakio, ratkaisu on aidosti itsesimilaari. Jos se vaihtelee, geometria muuttuu V₄:n mukana.

**`flat`-sarake**: jos pysyy 8:ssa kaikilla V₄-arvoilla, flat=8-rakenne on universaali. Jos jokin V₄ antaa eri määrän, löysimme **vaihesiirtymän**.

**`Z2 rel`-sarake**: jos pysyy ~1e-7, symmetria on eksakti kaikilla V₄-arvoilla. Jos kasvaa, symmetria rikkoutuu jossakin pisteessä.

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tulokset ja ehdotan seuraavaa askelta (esim. Regge-yhtälöt suoraan, 25D edge-length formalismi tai vertailu tunnettuihin S⁴-triangulaatioihin).
