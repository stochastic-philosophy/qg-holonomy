# 042-(041-konsolituloste_01-analyysi) — Analyysi 2: (a_j, b_j)-invarianssi 88/88 + φ-koodi

Attachments: 040-konsolituloste_01.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_002_ab_coordinate_sensitivity.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_003_phi_angle_perturbations.ipynb

## Prompt
[040-konsolituloste_01.md]
Liiteenä koodiajon konsolituloste.

## Content
Tulos on **vahva ja rakenteellisesti selkeä**: kaikki 8 flat-kolmiota säilyvät 100 % kaikissa 88 ajossa — yksittäisissä koordinaattimuutoksissa, potenssilaeissa, symmetrisissä ja epäsymmetrisissä satunnaismuutoksissa. **Uusia flatteja ei ilmesty.**

---

## 1. Mitä tulos tarkoittaa

**Flatness ei riipu lainkaan (a_j, b_j) -koordinaateista.** Se riippuu vain kahdesta asiasta:

1. **Kombinatoriikasta:** mitkä kärjet muodostavat kolmion ja mitkä 4-simplikaatiot sen sisältävät.
2. **Kulmista φ_j:** P_j:den suunnat t:n normaali 2-tasossa.

Tämä on geometrinen rakennetulos: **flatness on "topologinen/angulaarinen" ominaisuus**, ei riipu särmäpituuksista tai radiaalisista etäisyyksistä.

## 2. Miksi tämä on tärkeää

Aiemmat epäilyt — "ehkä flatness on (j³, j³) -valinnan sattumaa" — on nyt suljettu pois. Flatness on **aidosti rakenteellista**, ja se johtuu φ-jonon erityisrakenteesta:

\[
\varphi = (0,\ \pi/2,\ \pi,\ 4\pi/3,\ 5\pi/3)
\]

Kulmaerot: \(\pi/2, \pi/2, \pi/3, \pi/3, \pi/3\). Nämä ovat täsmälleen (2,3)-kirjan dihedral-kulmat, ja summa on \(2\pi\).

## 3. 8 flat-kolmion rakenne

| kolmio | n (simplikaatioita) | rooli |
|---|---|---|
| \((A,B,O) = t\) | 5 | (2,3)-kirjan keskus |
| \((A,B,P_2)\) | 3 | \(AB\)-särmän sisar |
| \((A,B,P_3)\) | 4 | \(AB\)-särmän sisar |
| \((A,O,P_5)\) | 3 | \(P_5\)-perhe |
| \((B,O,P_5)\) | 3 | \(P_5\)-perhe |
| \((O,P_1,P_3)\) | 4 | \(P_1\)-\(P_3\) pari |
| \((O,P_1,P_5)\) | 3 | \(P_1\)-\(P_5\) pari |
| \((O,P_4,P_5)\) | 3 | \(P_4\)-\(P_5\) pari |

**Kolme rakennetta:**

- **\(AB\)-perhe** (3 kpl): \(t\) ja kaksi sen "sisarta" \(P_2\):n ja \(P_3\):n kohdalla.
- **\(P_5\)-perhe** (3 kpl): \((A,O,P_5)\), \((B,O,P_5)\), \((O,P_4,P_5)\).
- **\(P_1\)-parit** (2 kpl): \((O,P_1,P_3)\), \((O,P_1,P_5)\).

**Huomattavaa:** \(P_5\) esiintyy 4/8 flatissa. \(P_1\) esiintyy 2/8. \(P_2, P_4\) vain 1/8. Tämä heijastaa \(\varphi\)-jonon epäsymmetriaa: \(P_5\) on "viimeinen" ennen paluuta \(P_1\):een (60° väli), ja \(P_1\) on "ensimmäinen" (0°).

## 4. Mitä tämä jättää auki: ovatko φ_j:t erityisiä?

Nyt kun tiedämme, että flatness riippuu φ:stä eikä (a_j, b_j):stä, luonnollinen kysymys on: **ovatko φ_j:n arvot itse erityisiä?**

Kaksi mahdollisuutta:

**(a) φ_j:t ovat erityisiä.** Jos perturboimme φ_j:tä, flat-kolmiot katoavat. Silloin flatness vaatii täsmälleen (2,3)-kirjan kulmat — ja \(\delta_t=0\) on "kirjan sulkeutumisen" suora seuraus, mutta muut 7 flat-kolmiota vaativat lisää ehtoja.

**(b) φ_j:t eivät ole erityisiä.** Jos perturboimme φ_j:tä ja flat-kolmiot säilyvät, flatness on vieläkin rakenteellisempaa — se ei riipu edes φ:stä, vaan pelkästä kombinatoriikasta. Tämä olisi yllättävää, koska \((A,B,O)\):n flatness selvästi riippuu φ:stä (summa \(\sum\Delta\varphi_j = 2\pi\)).

Odotus: **(a)** on todennäköisempi. Mutta on kiinnostavaa nähdä, **mitkä 8 flatista säilyvät, jos φ_j:tä perturboidaan eri tavoin** — erityisesti, jos "kirjan sulkeutuminen" säilytetään (summa = 2π) mutta kulmien jakauma muuttuu.

## 5. Koodi φ-perturbaatioon

```python
import numpy as np
from itertools import combinations
from collections import Counter

# === Simplexes (unchanged) ===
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

# Base (a_j, b_j) - fixed
base_a = np.array([1., 8., 27., 64., 125.])
base_b = np.array([1., 8., 27., 64., 125.])

# Base φ (the (2,3) book angles)
base_phi = np.array([0, np.pi/2, np.pi, 4*np.pi/3, 5*np.pi/3])

ORIG_FLATS = sorted(tuple(sorted(t)) for t in [
    ('A','B','O'), ('A','B','P2'), ('A','B','P3'),
    ('A','O','P5'), ('B','O','P5'), ('O','P1','P3'),
    ('O','P1','P5'), ('O','P4','P5'),
])

def build_V(a_vals, b_vals, phi_vals):
    V = {'O': np.array([0.,0.,0.,0.]),
         'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for j in range(5):
        V[f'P{j+1}'] = np.array([a_vals[j], b_vals[j],
                                  np.cos(phi_vals[j]), np.sin(phi_vals[j])])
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

def trial_phi(label, phi_vals):
    V = build_V(base_a, base_b, phi_vals)
    flats = all_flats(V)
    orig_deltas = {tl: delta_of(V, tl) for tl in ORIG_FLATS}
    log.append((label, set(flats.keys()), orig_deltas))

# === BASE ===
trial_phi("BASE", base_phi)
print(f"BASE flats: {len(log[0][1])}")

# === (1) Single-φ perturbations ===
print("\n=== Single-φ perturbations ===")
for i in range(5):
    for eps in [0.001, 0.01, 0.05, 0.1, 0.5]:
        phi_mod = base_phi.copy(); phi_mod[i] += eps
        trial_phi(f"phi{i+1}+{eps}", phi_mod)
        phi_mod = base_phi.copy(); phi_mod[i] -= eps
        trial_phi(f"phi{i+1}-{eps}", phi_mod)

# === (2) Gap redistributions (sum preserved = 2π) ===
print("\n=== Gap redistributions (2,3)-structure preserved ===")
# Swap gap sizes: e.g., make one π/2 into π/3 + π/6, adjust another
# Move φ2 up by eps, φ1 down by eps → gap(1,2) unchanged? No:
# gap1 = φ2-φ1, gap2 = φ3-φ2. If φ2 → φ2+ε and φ1 → φ1-ε, then gap1 → gap1+2ε (too much).
# Simpler: redistribute within same total.
# Move φ2 up by ε and φ3 down by ε: gap1 = φ2-φ1 → +ε, gap2 = φ3-φ2 → -2ε? No, φ3 is fixed as π.
# Let me use explicit "gap redistribution": new gaps g1' = g1+ε, g2' = g2-ε, rest unchanged.
for eps in [0.001, 0.01, 0.05, 0.1]:
    # Redistribute gap1 (P1→P2, base π/2) with gap2 (P2→P3, base π/2)
    gaps = np.diff(np.append(base_phi, 2*np.pi))
    gaps_mod = gaps.copy()
    gaps_mod[0] += eps; gaps_mod[1] -= eps
    phi_mod = np.cumsum(np.concatenate([[0], gaps_mod[:-1]]))
    trial_phi(f"gap_12+{eps}", phi_mod)
    
    # Redistribute gaps 3 and 4 (both π/3)
    gaps_mod = gaps.copy()
    gaps_mod[2] += eps; gaps_mod[3] -= eps
    phi_mod = np.cumsum(np.concatenate([[0], gaps_mod[:-1]]))
    trial_phi(f"gap_34+{eps}", phi_mod)
    
    # Redistribute gap1 (π/2) with gap3 (π/3)
    gaps_mod = gaps.copy()
    gaps_mod[0] += eps; gaps_mod[2] -= eps
    phi_mod = np.cumsum(np.concatenate([[0], gaps_mod[:-1]]))
    trial_phi(f"gap_13+{eps}", phi_mod)

# === (3) Random φ (sum NOT preserved) ===
print("\n=== Random φ (sum not preserved) ===")
rng = np.random.default_rng(7)
for k in range(10):
    phi_mod = base_phi + rng.uniform(-0.1, 0.1, size=5)
    trial_phi(f"rand_phi{k+1}", phi_mod)

# === REPORT ===
print("\n=== SURVIVAL OF ORIGINAL 8 FLATS ===")
print(f"{'trial':<18}", end="")
for tl in ORIG_FLATS:
    print(f"{''.join(tl):<10}", end="")
print()

for label, flats, deltas in log:
    if label == "BASE": continue
    print(f"{label:<18}", end="")
    for tl in ORIG_FLATS:
        d = deltas[tl]
        if d is None:
            print(f"{'None':<10}", end="")
        elif abs(d) < 1e-10:
            print(f"{'~0':<10}", end="")
        elif abs(d) < 1e-6:
            print(f"{'<1e-6':<10}", end="")
        elif abs(d) < 0.1:
            print(f"{d:+.2e} ", end="")
        else:
            print(f"{d:+.2f}  ", end="")
    print()

# === Summary ===
print("\n=== SUMMARY: survival rate ===")
N = len(log) - 1  # exclude BASE
for tl in ORIG_FLATS:
    count = sum(1 for label, flats, deltas in log[1:]
                if deltas[tl] is not None and abs(deltas[tl]) < 1e-6)
    print(f"  {tl}: {count}/{N} = {100*count/N:.1f}%")

print("\n=== Count of flats per trial ===")
for label, flats, deltas in log:
    print(f"  {label}: {len(flats)} flats")
```

## 6. Mitä tuloksista kannattaa katsoa

**1. Yksittäiset φ-perturbaatiot:** jos \(\varphi_1\):tä siirretään pienellä \(\epsilon\), \((A,B,O)=t\) ei ole enää flat (koska \(\sum\Delta\varphi_j \ne 2\pi\)). Mutta mitä muille 7 flatille käy? Jos ne säilyvät, ne ovat "kombinatorisesti suojattuja". Jos nekin katoavat, flatness vaatii φ:n tarkkaa arvoa.

**2. Gap-redistribuutiot (summa = 2π):** t pysyy flatina (koska summa on 2π), mutta muut 7 — säilyvätkö ne? Jos ei, niiden flatness vaatii **täsmälleen (2,3)-jakauman**, ei pelkkää summaa.

**3. Random φ:** jos random-perturbaatiot tuhoavat kaikki flatit, se vahvistaa, että φ-jono on aidosti erityinen.

**4. Uusien flat-kolmioiden ilmaantuminen:** jos random-φ tuottaa uusia flatteja, flatness on "tiheämpää" kuin luulimme.

Koodi on valmis ajettavaksi.
