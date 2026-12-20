# 039-koodi — Python-koodi (a_j, b_j)-herkkyystestille

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/qg_039_ab_coordinate_sensitivity.ipynb

## Prompt
Tehdään ehdottamasi koodimuutos. Voitko kirjoittaa kyseisen koodin, jossa ajetaan nuo tarvittavat eri (a_j, b_j) -valinnat?

## Content
Kirjoitan koodin, joka testaa herkkyyttä: perturboi yhtä (a_j, b_j) -koordinaattia kerrallaan, kokeilee eri potenssilakeja ja satunnaisia muunnelmia. Koodi kertoo, mitkä 8 flat-kolmiosta säilyvät ja mitkä katoavat.

```python
import numpy as np
from itertools import combinations
from collections import Counter

# === Fixed geometry (only φ_j stays fixed; (a_j, b_j) varies) ===
phi = np.array([0, np.pi/2, np.pi, 4*np.pi/3, 5*np.pi/3])

simplices = [
    ('O','A','B','P1','P2'), ('O','A','B','P2','P3'),
    ('O','A','B','P3','P4'), ('O','A','B','P4','P5'),
    ('O','A','B','P5','P1'),
    ('O','A','P1','P2','P3'), ('O','A','P1','P3','P4'),
    ('O','A','P1','P4','P5'),
    ('O','B','P1','P2','P3'), ('O','B','P1','P3','P4'),
    ('O','B','P1','P4','P5'),
    ('A','B','P1','P2','P3'), ('A','B','P1','P3','P4'),
    ('A','B','P1','P4','P5'),
]

# Original 8 flats from base run
ORIG_FLATS = sorted(tuple(sorted(t)) for t in [
    ('A','B','O'), ('A','B','P2'), ('A','B','P3'),
    ('O','P1','P3'), ('O','P1','P5'), ('O','P4','P5'),
    ('A','O','P5'), ('B','O','P5'),
])

def build_V(a_vals, b_vals):
    V = {'O': np.array([0.,0.,0.,0.]),
         'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for j in range(5):
        V[f'P{j+1}'] = np.array([a_vals[j], b_vals[j],
                                  np.cos(phi[j]), np.sin(phi[j])])
    return V

def dihedral(V, tri, extra):
    v1, v2, v3 = V[tri[0]], V[tri[1]], V[tri[2]]
    u, w = V[extra[0]], V[extra[1]]
    e1 = v2 - v1; e1 = e1 / np.linalg.norm(e1)
    t2p = (v3 - v1) - np.dot(v3 - v1, e1)*e1
    n2 = np.linalg.norm(t2p)
    if n2 < 1e-12: return None
    e2 = t2p / n2
    up = (u-v1) - np.dot(u-v1, e1)*e1 - np.dot(u-v1, e2)*e2
    wp = (w-v1) - np.dot(w-v1, e1)*e1 - np.dot(w-v1, e2)*e2
    nu, nw = np.linalg.norm(up), np.linalg.norm(wp)
    if nu < 1e-12 or nw < 1e-12: return None
    return np.arccos(np.clip(np.dot(up, wp)/(nu*nw), -1, 1))

def simplex_degenerate(V, s):
    M = np.array([V[si] - V[s[0]] for si in s[1:]])
    return abs(np.linalg.det(M)) < 1e-8

def delta_of(V, tl):
    thetas = []
    for s in simplices:
        if set(tl).issubset(s):
            extra = [v for v in s if v not in tl]
            th = dihedral(V, tl, extra)
            if th is None: return None
            thetas.append(th)
    return 2*np.pi - sum(thetas)

def all_flats(V, tol=1e-6):
    tris = set(frozenset(t) for s in simplices for t in combinations(s, 3))
    flats = {}
    for t in tris:
        tl = tuple(sorted(t))
        d = delta_of(V, tl)
        if d is not None and abs(d) < tol:
            flats[tl] = d
    return flats

log = []

def trial(label, a_vals, b_vals):
    V = build_V(a_vals, b_vals)
    degen = sum(1 for s in simplices if simplex_degenerate(V, s))
    flats = all_flats(V)
    orig_deltas = {tl: delta_of(V, tl) for tl in ORIG_FLATS}
    log.append((label, degen, set(flats.keys()), orig_deltas))

# === Base verification ===
base_a = np.array([1., 8., 27., 64., 125.])
base_b = np.array([1., 8., 27., 64., 125.])

print("="*80)
print("BASE (verification)")
print("="*80)
trial("BASE", base_a, base_b)
_, degen0, flats0, d0 = log[0]
print(f"Flat count: {len(flats0)} (expected 8)")
for tl in ORIG_FLATS:
    print(f"  {tl}: δ={d0[tl]:.3e}")

# === Single-coordinate perturbations ===
print("\n" + "="*80)
print("SINGLE-COORDINATE PERTURBATIONS")
print("="*80)

for i in range(5):
    for scale in [1.01, 1.05, 1.10, 0.99, 0.95, 0.90]:
        a_mod = base_a.copy(); a_mod[i] *= scale
        trial(f"P{i+1}_a×{scale}", a_mod, base_b)
    for scale in [1.01, 1.05, 1.10, 0.99, 0.95, 0.90]:
        b_mod = base_b.copy(); b_mod[i] *= scale
        trial(f"P{i+1}_b×{scale}", base_a, b_mod)

print(f"\n{'trial':<16}", end="")
for tl in ORIG_FLATS:
    print(f"{'/'.join(tl):<14}", end="")
print()

for label, _, _, deltas in log:
    if '×' in label:
        print(f"{label:<16}", end="")
        for tl in ORIG_FLATS:
            d = deltas[tl]
            if d is None:
                print(f"{'None':<14}", end="")
            elif abs(d) < 1e-10:
                print(f"{'~0':<14}", end="")
            elif abs(d) < 1e-6:
                print(f"{'<1e-6':<14}", end="")
            else:
                print(f"{d:+.2e}  ", end="")
        print()

# === Power law variations ===
print("\n" + "="*80)
print("POWER LAW VARIATIONS: a_j = b_j = j^p")
print("="*80)
for p in [1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 5.0]:
    a_vals = np.array([j**p for j in range(1, 6)])
    trial(f"j^{p}", a_vals, a_vals.copy())

for label, degen, flats, deltas in log:
    if label.startswith("j^"):
        print(f"\n{label}: degen={degen}, flats={len(flats)}")
        for tl in ORIG_FLATS:
            d = deltas[tl]
            if d is None:
                print(f"  {tl}: None (degenerate)")
            else:
                print(f"  {tl}: δ={d:+.3e}")

# === Random symmetric perturbations ===
print("\n" + "="*80)
print("RANDOM SYMMETRIC (a_j = b_j, both ×(1+ε_j))")
print("="*80)
rng = np.random.default_rng(42)
for k in range(10):
    eps = rng.uniform(-0.05, 0.05, size=5)
    trial(f"rand_sym{k+1}", base_a*(1+eps), base_b*(1+eps))

for label, degen, flats, deltas in log:
    if label.startswith("rand_sym"):
        print(f"{label}: degen={degen}, flats={len(flats)}")

# === Random asymmetric ===
print("\n" + "="*80)
print("RANDOM ASYMMETRIC (a_j ≠ b_j)")
print("="*80)
rng = np.random.default_rng(123)
for k in range(10):
    eps_a = rng.uniform(-0.05, 0.05, size=5)
    eps_b = rng.uniform(-0.05, 0.05, size=5)
    trial(f"rand_asym{k+1}", base_a*(1+eps_a), base_b*(1+eps_b))

for label, degen, flats, deltas in log:
    if label.startswith("rand_asym"):
        print(f"{label}: degen={degen}, flats={len(flats)}")

# === Summary ===
print("\n" + "="*80)
print("SUMMARY: how often each ORIGINAL flat survives (|δ| < 1e-6)")
print("="*80)
N = len(log)
count_orig = Counter()
for label, degen, flats, deltas in log:
    for tl in ORIG_FLATS:
        d = deltas[tl]
        if d is not None and abs(d) < 1e-6:
            count_orig[tl] += 1

for tl in ORIG_FLATS:
    print(f"  {tl}: {count_orig[tl]}/{N} = {100*count_orig[tl]/N:.1f}%")

print("\nNew flats appearing (not in original 8):")
new_counter = Counter()
for label, degen, flats, deltas in log:
    for tl in flats:
        if tl not in ORIG_FLATS:
            new_counter[tl] += 1
if new_counter:
    for tl, c in new_counter.most_common(15):
        print(f"  {tl}: {c}/{N}")
else:
    print("  (none)")
```

## Mitä tuloksista kannattaa katsoa

**1. Säilyykö \(t=(A,B,O)\) aina?**  
Sen dihedral-kulmat riippuvat vain \(\varphi_j\):stä (normaalin 2-tason kulmista), ei lainkaan \((a_j,b_j)\):stä. Jos \(t\) katoaa jossain trialissa, koodissa on bugi. Jos se säilyy kaikissa, se on **rakenteellinen**.

**2. Muut 7 flat-kolmiota:**
- Jos \(\delta\) pysyy \(<10^{-6}\):ssa kaikissa perturbaatioissa → **rakenteellinen/symmetrinen** (esim. johtuu \(A\leftrightarrow B\) -symmetriasta)
- Jos \(\delta\) kasvaa heti ensimmäisestä perturbaatiosta → **sattumanvarainen** (oli flat vain valinnalla \(j^3\))
- Jos \(\delta\) pysyy \(<10^{-3}\):ssa mutta kasvaa lineaarisesti perturbaation mukana → **flat monistolla** (1-ulotteinen ratkaisuperhe)

**3. Potenssilakien \(j^p\) vertailu:**
- Jos flat-kolmiot säilyvät usealla \(p\):llä → riippumattomia \(j^3\)-valinnasta
- Jos vain \(p=3\):lla → valinta \(j^3\) on erityinen

**4. Uudet flat-kolmiot:**
- Jos niitä ilmestyy → flat-konfiguraatiot ovat tiheässä
- Jos ei → flat-konfiguraatiot ovat eristettyjä pisteitä

**5. Huomaa erityisesti \(P_1\) ja \(P_5\):**  
Ne olivat epäsymmetrisiä jo base-ajossa. Jos niiden perturbaatiot tuhoavat eniten flat-kolmiota, se vahvistaa että \(P_1\)/\(P_5\):n erityisasema on geometrinen eikä kombinatorinen.

Aja koodi ja palaa tulosten kanssa — sitten voidaan lukea, mitkä 8 flat-kolmiosta ovat aidosti rakenteellisia ja mitkä \(j^3\)-valinnan sattumaa.
