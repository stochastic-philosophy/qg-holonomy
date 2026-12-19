# 042-(041-konsolituloste_01-analyysi) — Analyysi 2: (a_j, b_j)-invarianssi 88/88 + φ-koodi

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_002_ab_coordinate_sensitivity.ipynb
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_003_phi_angle_perturbations.ipynb

## Content
Lauri Arvilommi:
[040-konsolituloste_01.md]
Liiteenä koodiajon konsolituloste.

---

Deepseek:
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

---

Deepseek-ajattelu:
The result is striking: all 8 flats survive 100% across ALL perturbations, all power laws, all random symmetric and asymmetric perturbations. No new flats appear. This is a strong structural result.

The 8 flats are:

(A,B,O) = t

(A,B,P2), (A,B,P3) — j=2,3 of AB family

(A,O,P5), (B,O,P5)

(O,P1,P3), (O,P1,P5), (O,P4,P5)

Wait — why are (A,B,P2) and (A,B,P3) flat but not (A,B,P1), (A,B,P4), (A,B,P5)? And why is (O,P1,P3) flat but not (O,P1,P2)?

Actually the key insight: these 8 flats depend ONLY on the φ_j (which are fixed), not on (a_j, b_j). So the flatness is a purely combinatorial/angular property — the dihedral angles around these triangles depend only on the circular ordering of the P_j in the normal plane.

Let me think about why. For triangles containing only O, A, B, and P_j's — the dihedral angles only depend on the angular positions φ_j. The (a_j, b_j) coordinates don't enter because for these particular triangles, the projection onto the normal plane drops the (a_j, b_j) components.

Wait — but (O, P1, P2) wasn't flat (δ=0.3486 in base). Why would (O, P1, P3) be flat but (O, P1, P2) not? Because the φ values matter: φ1=0, φ2=π/2, φ3=π. For (O,P1,P3), the triangle contains P1 and P3 whose φ differ by π. For (O,P1,P2), φ differ by π/2.

Hmm, but that would suggest flatness depends on φ differences in the right way. Let me think again.

Actually the flatness of these triangles: the dihedral angles around such a triangle depend on the positions of the "other" vertices (which project onto the plane normal to the triangle). For triangle (O, P_i, P_j), the other vertices are A, B, and various P_k's.

Hmm, I think the real story is: flatness depends on the combinatorics AND on the φ ordering, but NOT on (a_j, b_j). This is because all these vertices lie in a 2D subspace {t = 0, (a_j, b_j) varying} — wait no, they don't all lie in a 2D subspace.

Actually let me think about the geometry. For triangle T = (O, P1, P3), the plane of T contains O, P1, P3. The normal 2-plane to T is determined by T's plane. If (a_j, b_j) change, the plane of T changes too.

But wait — the perturbation test shows flatness persists. So the dihedral angles sum to 2π regardless of (a_j, b_j). This must be because of some symmetry.

For (O, P1, P3): P1 and P3 differ in φ by π (φ1=0, φ3=π). The two points P1 and P3 with φ difference π means their (u,w) components are opposite. If we also have (a_j, b_j) equal (or symmetric), then P1 and P3 are "diametrically opposite" in some sense.

Hmm, but the test used asymmetric perturbations too. So it's not just φ1 and φ3 being opposite.

Let me think again. The dihedral angle around triangle T = (O, P1, P3) involves projections of other vertices onto T^⊥. The "other" vertices for T are those that appear with T in some simplex. Simplexes containing (O, P1, P3):

(O,A,B,P1,P2)? No — that has (O,A,B,P1,P2) which is 5 vertices, and (O,P1,P3) is 3 vertices. For T ⊂ simplex, need T's 3 vertices all in simplex. (O,P1,P3) needs O, P1, P3 all in simplex.

(O,A,P1,P2,P3)? Has O, P1, P3 — yes.

(O,A,P1,P3,P4)? Has O, P1, P3 — yes.

(O,B,P1,P2,P3)? Yes.

(O,B,P1,P3,P4)? Yes.

So 4 simplexes. Around T, the "other pairs" are:

(O,A,P1,P2,P3) → extra pair (A, P2)

(O,A,P1,P3,P4) → extra pair (A, P4)

(O,B,P1,P2,P3) → extra pair (B, P2)

(O,B,P1,P3,P4) → extra pair (B, P4)

Dihedral angles: θ(A,P2), θ(A,P4), θ(B,P2), θ(B,P4).

For flatness, need θ(A,P2) + θ(A,P4) + θ(B,P2) + θ(B,P4) = 2π.

By A↔B symmetry, θ(A,P2) = θ(B,P2) and θ(A,P4) = θ(B,P4). So need 2[θ(A,P2) + θ(A,P4)] = 2π, i.e., θ(A,P2) + θ(A,P4) = π.

Now θ(A,P2) in the normal plane of T=(O,P1,P3): the projection of A and P2. And θ(A,P4): projection of A and P4.

Why would these sum to π? If P2 and P4 are positioned symmetrically about the projection of A... Hmm.

Actually the key might be that in the (u,w)-plane, φ2 = π/2 and φ4 = 4π/3 = 240°. But φ1 = 0, φ3 = π. So T's normal plane orientation depends on P1 and P3.

Hmm, this is getting complex. The important empirical fact is: flatness survives 100% of perturbations, so it's a structural property. Let me focus on interpreting this.

The 8 flats fall into two groups:
Group 1 (AB-family): (A,B,O), (A,B,P2), (A,B,P3) — triangles containing the (A,B) edge.
Group 2 (O-based, with P5): (A,O,P5), (B,O,P5), (O,P4,P5) — triangles containing the (O,P5) edge (or its analogs).
Group 3: (O,P1,P3), (O,P1,P5) — triangles containing O and pairs (P1,P3) or (P1,P5).

Hmm, let me reconsider. Actually let me look at what all 8 have in common:

(A,B,O): A, B, O

(A,B,P2): A, B, P2

(A,B,P3): A, B, P3

(A,O,P5): A, O, P5

(B,O,P5): B, O, P5

(O,P1,P3): O, P1, P3

(O,P1,P5): O, P1, P5

(O,P4,P5): O, P4, P5

Common vertex: O appears in 6 of 8. A appears in 4. B appears in 4. P1 appears in 2, P2 in 1, P3 in 2, P4 in 1, P5 in 4.

Actually there might be a cleaner interpretation. Let me look at the "angular positions" of the P_j in the normal plane. φ = [0, π/2, π, 4π/3, 5π/3].

Hmm, let me try to see if there's a pattern based on φ differences.

For (A,B,P_j) to be flat, we need... let me recall. Around (A,B,P_j), the simplexes are S_i (which contain 0, A, B, P_j and one more P). For (A,B,P2): S_1 = (O,A,B,P1,P2) and S_2 = (O,A,B,P2,P3). Also correction simplexes. Hmm.

Actually wait — this is complex. Let me just note the key structural insight and consider what to do next.

Key findings:

All 8 flats are "structural" — they persist across ALL perturbations (single-coordinate, power-law, symmetric, asymmetric).

No new flats appear.

The flats depend only on φ_j and combinatorics, not on (a_j, b_j).

So flatness is determined by the combinatorial structure of the triangulation + the angular positions φ_j. But changing φ_j isn't tested here — that would be another test.

Wait — actually we should test that too. What if we change φ_j? Then flatness would change. So the question is whether the φ_j are "special" in some way.

Let me think about the φ values:
φ = [0, π/2, π, 4π/3, 5π/3]

Sum of differences around the circle: 0→π/2 (π/2), π/2→π (π/2), π→4π/3 (π/3), 4π/3→5π/3 (π/3), 5π/3→0 (π/3).

So there are 2 gaps of π/2 and 3 gaps of π/3. Sum = π + π = 2π. ✓

So the φ's are designed so that the "book" closes: 5 sides with angles π/2, π/2, π/3, π/3, π/3 summing to 2π.

The (2,3)-book has 2 sides with π/2 and 3 sides with π/3. So the (A,B,O) = t is flat because 2+3 gaps sum to 2π.

For (A,B,P_j) to be flat — these are the "sibling" triangles that share edge (A,B). Their flatness depends on:

The combinatorics of simplexes containing (A,B,P_j)

The φ values of the other P_k's

Hmm, this is getting complex. Let me just report the key result and suggest next steps.

Actually one more thing to consider: the fact that 8 flats survive asymmetric perturbations is significant. It means the flatness doesn't require a_j = b_j. So it's genuinely structural — depends on φ only.

But we should test: does changing φ_j break flatness? That would confirm the φ-dependence and tell us if the (2,3)-structure is essential.

So next step could be: perturb φ_j and see which flats survive. That would tell us:

Are the φ_j values "special" (do flats require specific φ)?

Or does flatness survive any φ perturbation (would be even more surprising)?

Let me structure my response:

Summarize the striking result — all 8 flats are 100% structural

Interpret: flatness depends only on φ and combinatorics, not (a_j, b_j)

Note that no new flats appear — flatness is a discrete/rare property

Suggest next test: perturb φ_j to see if the φ values are themselves "special"

Also note: the (2,3)-structure of the book determines (A,B,O) flatness, but the other 7 flats need explanation

Let me also mention that the 8 flats likely fall into a few combinatorially-distinguishable families and identify what these families are.

Let me try to understand the 8 flats better.

Flats list:

(A,B,O) — the original t

(A,B,P2) — sibling of t (shares edge AB)

(A,B,P3) — sibling of t

(A,O,P5)

(B,O,P5)

(O,P1,P3)

(O,P1,P5)

(O,P4,P5)

Hmm. Let me think about combinatorics of each.

Actually maybe there's a pattern based on cyclic ordering of φ. Let me sort φ:

P1: 0°

P2: 90°

P3: 180°

P4: 240°

P5: 300°

Deltas: 90°, 90°, 60°, 60°, 60°.

Now let me look at the "span" of each flat triangle in terms of φ:

(A,B,O): no P's

(A,B,P2): P2 at 90°, span from 0° to 90°? No, only one P

(A,B,P3): P3 at 180°

(A,O,P5): P5 at 300°

(B,O,P5): P5 at 300°

(O,P1,P3): P1 at 0°, P3 at 180°, span 180°

(O,P1,P5): P1 at 0°, P5 at 300°, span 60° (or 300°)

(O,P4,P5): P4 at 240°, P5 at 300°, span 60°

Hmm, this doesn't immediately give a clean pattern. Let me think differently.

Actually the flats seem to have an interesting pattern. Let me try grouping by which vertices they contain:

3 triangles with A and B: (A,B,O), (A,B,P2), (A,B,P3)

2 triangles with O and P5, and A or B: (A,O,P5), (B,O,P5)

1 triangle with O, P1, P3

1 triangle with O, P1, P5

1 triangle with O, P4, P5

Alternative grouping by "special roles":

P1 appears in (O,P1,P3), (O,P1,P5)

P5 appears in (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5)

P2, P3, P4 appear less often

Hmm, P5 appears in 4/8, P1 in 2/8, P2 in 1/8, P3 in 2/8, P4 in 1/8, O in 6/8, A in 4/8, B in 4/8.

Maybe the pattern is about "adjacent pairs in φ ordering": P1-P2 adjacent (90°), P2-P3 adjacent (90°), P3-P4 adjacent (60°), P4-P5 adjacent (60°), P5-P1 adjacent (60°).

Flats containing adjacent pairs:

(O,P4,P5): P4,P5 adjacent ✓

(O,P1,P5): P1,P5 adjacent (60°) ✓

(A,O,P5), (B,O,P5): P5 alone, but P5 adjacent to P1 and P4

(O,P1,P3): P1,P3 NOT adjacent (180° apart)

Hmm, not clean.

Maybe: some flats involve "antipodal" pairs?

(O,P1,P3): P1 at 0°, P3 at 180° — antipodal! ✓

(A,B,P2): P2 at 90°... no clear antipodal

(A,B,P3): P3 at 180°...

Hmm.

Let me try yet another angle: maybe the flats are related to the "2,3" book structure.

The (2,3)-book for t=(A,B,O) has 5 sides: 2 with π/2 dihedral angle (S1, S2) and 3 with π/3 (S3, S4, S5). The π/2 sides are (O,A,B,P1,P2) and (O,A,B,P2,P3). The π/3 sides are (O,A,B,P3,P4), (O,A,B,P4,P5), (O,A,B,P5,P1).

For (A,B,P2) to be flat: it needs to be "surrounded by" simplexes whose dihedral angles around it sum to 2π. Its surrounding simplexes: S1, S2, C1 (the correction). Let me check:

S1 = (O,A,B,P1,P2): contains (A,B,P2) with extra pair (O,P1). Angle depends on φ1-φ2 (90°) and... hmm.

S2 = (O,A,B,P2,P3): extra pair (O,P3), depends on φ2-φ3 (90°)

C1 = (A,B,P1,P2,P3): extra pair (P1,P3), depends on φ1-φ3 (180°)

So (A,B,P2) is surrounded by S1, S2, C1. Their dihedral angles around it: θ_1 (from S1), θ_2 (from S2), θ_3 (from C1). Sum should be 2π for flat.

By symmetry (φ2 is midpoint of φ1 and φ3), maybe θ_1 = θ_2 and θ_3 = 2π - 2θ_1. So flatness requires symmetry.

But perturbing (a_j, b_j) doesn't change φ, so the φ-angles stay the same. The dihedral angles might change if (a_j, b_j) changes... but the test shows they don't. Why?

Because for triangles like (A,B,P2), the dihedral angles only depend on φ (the angular position), not on the radial position (a_j, b_j) in the normal plane? Hmm, that doesn't seem right in general.

Wait — actually maybe the dihedral angle depends on more than φ, but the SUM of angles around (A,B,P2) depends only on φ. That would explain flatness stability.

Actually for a simplex (O,A,B,P_j,P_k), the dihedral angle around triangle (A,B,P_j) — the "extra pair" is (O, P_k). The projection of O and P_k onto the normal 2-plane of (A,B,P_j) — the angle between their projections.

Hmm, this is getting complex. The key empirical finding is clear: 8 flats, all structural, all depend only on φ.

Let me also consider: are the 8 flats related to the (2,3) book in some meaningful way?

The (2,3) book determines (A,B,O) flat. The other 7 flats are "descendants" of the book: sibling triangles sharing AB, or triangles involving O and P's.

Actually there might be a general principle: "flatness propagates along shared edges in certain configurations". Let me check:

(A,B,O) flat → (A,B,P2) and (A,B,P3) flat (sharing edge AB) but not (A,B,P1), (A,B,P4), (A,B,P5)

(O,P1,P3) flat → (O,P1,P5) flat? (sharing edge OP1)

(O,P4,P5) flat → (A,O,P5), (B,O,P5) flat? (sharing OP5)

Hmm, not clean.

Let me think about this another way. The 8 flats:

3 with A,B: at positions φ = none, 90°, 180°

3 with O,P5: (A,O,P5), (B,O,P5), (O,P4,P5) — but (O,P4,P5) is different from (A,O,P5)

2 with O,P1: (O,P1,P3), (O,P1,P5)

Hmm. Maybe categorize by "which P_j appears":

P1: (O,P1,P3), (O,P1,P5) — 2 flats

P2: (A,B,P2) — 1 flat

P3: (A,B,P3), (O,P1,P3) — 2 flats

P4: (O,P4,P5) — 1 flat

P5: (A,O,P5), (B,O,P5), (O,P1,P5), (O,P4,P5) — 4 flats

none: (A,B,O) — 1 flat

That's still not giving a clean pattern. Let me just accept the empirical result.

Actually, I wonder if there's a deeper pattern: all 8 flats are "cycles" in the dual graph of some sort. Or all 8 flats have a specific combinatorial property (e.g., they're on the "boundary" or "interior" in some sense).

Let me look at the number of simplexes n per flat:

(A,B,O): n=5 (5 book sides)

(A,B,P2): n=3

(A,B,P3): n=4

(A,O,P5): n=3

(B,O,P5): n=3

(O,P1,P3): n=4

(O,P1,P5): n=3

(O,P4,P5): n=3

So flats have n ∈ {3,4,5}. Most (6/8) have n=3. Two have n=4, one has n=5.

For comparison, non-flats:

(A,B,P1): n=5, δ=-0.0115 (nearly flat!)

(A,B,P4): n=4, δ=-1.0104

(A,B,P5): n=3, δ=+1.0170

So (A,B,P1) has n=5 but is nearly flat (δ=-0.0115), while (A,B,O) with n=5 is flat. And (A,B,P5) has n=3 but is far from flat (δ=+1.017), while (A,B,P2) and (A,B,P3) with n=3 are flat.

So n alone doesn't determine flatness. It's a combination of n and geometry (φ values).

OK. Let me focus on the key finding: all 8 flats survive all perturbations. This tells us:

Flatness depends on φ_j (angular positions) and combinatorics, not on (a_j, b_j) radial positions

No new flats appear — flatness is discrete/rare in this space

The 8 flats are "protected" by the φ configuration

Next natural test: perturb φ_j. That would tell us:

If φ's are "special" (do flats survive only at exactly φ=0,π/2,π,4π/3,5π/3?)

Or do flats survive any φ (impossible, since then (A,B,O) wouldn't be the only flat with n=5 book — actually let me check: if all φ are equal, no flatness)

So φ perturbation is the natural next test. Let me write that code.

Actually wait — let me think about what would be interesting. If perturbing φ destroys the flats, then the φ values are "special" — they need to satisfy specific sum conditions (2π for the book). If perturbing φ keeps the flats, then flatness is even more structural (would be very surprising).

I expect: perturbing φ_j breaks the flats because the dihedral angles depend on φ_j directly (θ(A,B,O) sum is determined by φ gaps).

But other flats like (A,B,P2) — their flatness might survive small perturbations if it's related to the combinatorial structure.

Let me suggest φ perturbation as next step and also consider what the 8-flat result means.

Actually let me think more carefully. The fact that flatness is preserved by (a_j, b_j) perturbations tells us that the dihedral angles SUM around each flat triangle is independent of (a_j, b_j). This is a strong geometric constraint.

Why? For a triangle T = (A,B,P_j), the normal plane T^⊥ depends on A, B, P_j. If P_j moves in (a_j, b_j), then T^⊥ moves. The projections of other vertices onto T^⊥ also change. But the SUM of the angles around T turns out to be constant.

This suggests that the sum of dihedral angles around T is determined by the "topological" data (which vertices appear, in which order around T), not by the detailed geometry.

Specifically, if the "other vertices" (the extra pairs in simplexes) form a sequence of points whose projections onto T^⊥ have certain angular relationships, the sum might be topological.

For (A,B,O) = t: the extra pairs are (P1,P2), (P2,P3), (P3,P4), (P4,P5), (P5,P1). The projections onto t^⊥ are just the P_j in the (u,w) plane (since t = (A,B,O) and t^⊥ is perpendicular to A, B, O which span the (t1,t2) subspace). So the projections are (cos φ_j, sin φ_j).

Angles around t: θ_j = φ_{j+1} - φ_j. Sum = 2π. So flatness of t is purely determined by φ.

For (A,B,P_j): the extra pairs are (O, P_{j±1}) and possibly more. The projections onto T^⊥ are more complex.

Hmm. Actually let me just focus the response:

Key points:

All 8 flats are 100% structural — depends only on φ_j and combinatorics, not (a_j, b_j)

No new flats — flatness is discrete in this space

This confirms flatness is a "topological/angular" property

Next step: perturb φ_j to see if the specific φ values are essential

Let me write the φ perturbation code. The φ is only used for the (u,w) components of P_j. If I perturb φ, then (u,w) change but (a_j, b_j) stay the same.

Actually looking at the code structure: φ is fixed globally (numpy array). If I want to perturb it, I need to modify the V dict to change the (u,w) of each P_j.

Let me write this:

python
def build_V_with_phi(a_vals, b_vals, phi_vals):
    V = {'O': np.array([0.,0.,0.,0.]),
         'A': np.array([1.,0.,0.,0.]),
         'B': np.array([0.,1.,0.,0.])}
    for j in range(5):
        V[f'P{j+1}'] = np.array([a_vals[j], b_vals[j],
                                  np.cos(phi_vals[j]), np.sin(phi_vals[j])])
    return V
And then test with perturbed φ values.

Wait — but there's a subtlety. For the book to close (flat t), we need sum of φ gaps to be 2π. If I perturb φ1 alone, the sum changes, and t would no longer be flat.

So it makes sense to test:

Perturb φ1 alone — t should break, but do the other 7 flats survive?

Perturb all φ_j randomly — do any flats survive?

Perturb φ_j keeping sum of gaps = 2π — do the "structural" flats survive?

Let me write code for these.

Actually a cleaner test: keep the "book closure" constraint (sum of gaps = 2π) but redistribute the gaps. E.g., change (π/2, π/2, π/3, π/3, π/3) to (π/2 + ε, π/2 - ε, π/3, π/3, π/3) or similar.

Actually let me first do the simple test: perturb φ1 by a small amount and see what breaks.

Let me write the code:

python
def perturb_phi_test():
    """Perturb φ_j and see which flats survive."""
    base_a = np.array([1., 8., 27., 64., 125.])
    base_b = np.array([1., 8., 27., 64., 125.])
    base_phi = np.array([0, np.pi/2, np.pi, 4*np.pi/3, 5*np.pi/3])
    
    # Trial types:
    # (a) single-phi perturbation
    # (b) redistribute gaps (keep sum = 2π)
    # (c) random φ perturbation
    
    results = []
    
    for i in range(5):
        for eps in [0.01, 0.05, 0.1]:
            phi_mod = base_phi.copy()
            phi_mod[i] += eps
            trial_phi(f"phi{i+1}+{eps}", base_a, base_b, phi_mod)
            phi_mod = base_phi.copy()
            phi_mod[i] -= eps
            trial_phi(f"phi{i+1}-{eps}", base_a, base_b, phi_mod)
    
    # Redistribute gaps
    for eps in [0.01, 0.05, 0.1]:
        phi_mod = base_phi.copy()
        phi_mod[1] += eps   # move P2
        phi_mod[3] -= eps   # move P4 to compensate? 
        # Actually just try to keep sum of gaps = 2π
        # gap1 = phi2 - phi1, gap2 = phi3 - phi2, etc.
        # Move phi2 up by eps, move phi1 down by eps? 
        # Simpler: shift phi2 by +eps, phi3 by -eps → gap(1,2) increases, gap(2,3) decreases
        # sum unchanged
        phi_mod = base_phi.copy()
        phi_mod[1] += eps
        phi_mod[2] -= eps
        trial_phi(f"redistrib1+{eps}", base_a, base_b, phi_mod)
    
    ...
Let me just write the full code and let the user run it.

Also, I should think about what results would mean:

If perturbing φ breaks ALL flats: φ is essential, "flatness is the (2,3) book"

If perturbing φ breaks only t but others survive: other flats are more robust

If perturbing φ preserves some flats: those are even more structural

Let me write the code and interpret the possibilities.

Actually one more thing — the user has just shown me the result. Let me focus on interpreting that result and suggesting next steps.

Key findings from the run:

All 8 flats survive 100% of perturbations across 88 trials

No new flats appear

This includes asymmetric perturbations (a_j ≠ b_j)

This is very strong evidence that flatness depends only on:

Which vertices appear in each triangle (combinatorics)

The φ_j angular positions

Not on (a_j, b_j).

So the natural next question is: are the specific φ_j values essential?

Let me structure the response:

Summarize the result (8/8 = 100% survival)

Interpret what it means

Suggest φ perturbation as next step

Write the code

Let me be concise but thorough.
