# 048-koodi — Python-koodi (C): 14-simplikaation 4-kompleksin topologiaverifiointi

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_006_(C)_topology_verification.ipynb

## Prompt
Kirjoita (C) topologiaverifiointi -koodi.

## Content
# Colab-koodi: (C) topologiaverifiointi

Alla oleva koodi on **yksi solu**. Se suorittaa kahdeksan itsenäistä tarkistusta ja tulostaa lopuksi yhteenvedon. Kaikki laskenta on eksaktia (ei numeerisia approksimaatioita homologiassa — matriisit ovat pieniä ja kokonaislukukertoimisia).

```python
# =============================================================
# (C) TOPOLOGY VERIFICATION — 14-simplex 4-complex
# =============================================================
import numpy as np
from itertools import combinations
from collections import defaultdict

# ---------- combinatorics ----------
simplices = [
    ('O','A','B','P1','P2'), ('O','A','B','P2','P3'),
    ('O','A','B','P3','P4'), ('O','A','B','P4','P5'),
    ('O','A','B','P5','P1'),
    ('O','A','P1','P2','P3'), ('O','A','P1','P3','P4'), ('O','A','P1','P4','P5'),
    ('O','B','P1','P2','P3'), ('O','B','P1','P3','P4'), ('O','B','P1','P4','P5'),
    ('A','B','P1','P2','P3'), ('A','B','P1','P3','P4'), ('A','B','P1','P4','P5'),
]
vertices = sorted(set(v for s in simplices for v in s))

# ---------- helpers ----------
def build_faces(simplices, max_dim=4):
    faces = {d: set() for d in range(max_dim + 1)}
    for s in simplices:
        for d in range(1, len(s) + 1):
            for sub in combinations(s, d):
                faces[d-1].add(tuple(sorted(sub)))
    return faces

def boundary_matrix(faces, dim):
    """Return (M, upper, lower): M[i,j] = coefficient of lower_i in ∂(upper_j)"""
    upper = sorted(faces.get(dim, set()))
    lower = sorted(faces.get(dim-1, set()))
    if not upper or not lower: return None, [], []
    idx_l = {f: i for i, f in enumerate(lower)}
    M = np.zeros((len(lower), len(upper)))
    for j, simplex in enumerate(upper):
        for i in range(len(simplex)):
            face = simplex[:i] + simplex[i+1:]
            M[idx_l[face], j] = (-1)**i
    return M, upper, lower

def boundary_rank(faces, dim, tol=1e-9):
    if dim == 0: return 0
    M, _, _ = boundary_matrix(faces, dim)
    if M is None or M.size == 0: return 0
    return int(np.linalg.matrix_rank(M, tol=tol))

def betti(faces, max_dim, tol=1e-9):
    ranks = {d: boundary_rank(faces, d, tol) for d in range(1, max_dim + 1)}
    b = []
    for d in range(max_dim + 1):
        n_d = len(faces.get(d, set()))
        b.append(n_d - ranks.get(d, 0) - ranks.get(d+1, 0))
    return b, ranks

def euler(faces):
    return sum(((-1)**d) * len(f) for d, f in faces.items())

# =============================================================
# MAIN
# =============================================================
faces = build_faces(simplices, 4)
print("=" * 78)
print("(C) TOPOLOGY VERIFICATION — 14-simplex 4-complex")
print("=" * 78)

# [1] f-vector & Euler
print("\n[1] f-vector and Euler characteristic")
for d in range(5):
    print(f"    f_{d} = {len(faces.get(d, set()))}")
chi = euler(faces)
print(f"    χ = {chi}   (S^4: 2)   {'✓' if chi == 2 else '✗'}")

# [2] Chain complex condition ∂∘∂ = 0
print("\n[2] Chain complex condition  (∂_k ∘ ∂_{k+1} = 0)")
dd_ok = True
for k in range(1, 4):
    Mk, _, _ = boundary_matrix(faces, k)
    Mk1, _, _ = boundary_matrix(faces, k+1)
    if Mk is None or Mk1 is None: continue
    prod = Mk @ Mk1
    mx = float(np.max(np.abs(prod))) if prod.size else 0.0
    ok = mx < 1e-9
    dd_ok &= ok
    print(f"    ∂_{k}∘∂_{k+1}: max|entry| = {mx:.2e}   {'✓' if ok else '✗'}")

# [3] Pseudomanifold condition
print("\n[3] Pseudomanifold condition (every tetrahedron in exactly 2 simplices)")
tetra_count = defaultdict(int)
for s in simplices:
    for tet in combinations(s, 4):
        tetra_count[tuple(sorted(tet))] += 1
bad = {t: c for t, c in tetra_count.items() if c != 2}
print(f"    Total tetrahedra: {len(tetra_count)}")
print(f"    Not in exactly 2: {len(bad)}")
for t, c in list(bad.items())[:5]:
    print(f"      {t}: {c}")
pseudo_ok = (len(bad) == 0)
print(f"    → {'✓ closed pseudomanifold' if pseudo_ok else '✗ NOT closed'}")

# [4] Homology of the 4-complex
print("\n[4] Homology of the 4-complex")
betti_full, ranks_full = betti(faces, 4)
for d in range(1, 5):
    print(f"    rank(∂_{d}) = {ranks_full[d]}")
print(f"    Betti: b_0={betti_full[0]}, b_1={betti_full[1]}, "
      f"b_2={betti_full[2]}, b_3={betti_full[3]}, b_4={betti_full[4]}")
print(f"    S^4 expects: [1, 0, 0, 0, 1]")
hom_ok = (betti_full == [1, 0, 0, 0, 1])
print(f"    → {'✓ MATCHES S^4' if hom_ok else '✗ MISMATCH'}")
pd_ok = (betti_full[0] == betti_full[4]) and (betti_full[1] == betti_full[3])
print(f"    Poincaré duality: b_0=b_4? {betti_full[0]==betti_full[4]}, "
      f"b_1=b_3? {betti_full[1]==betti_full[3]}   {'✓' if pd_ok else '✗'}")

# [5] Connectedness
print("\n[5] Connectedness")
adj = defaultdict(set)
for e in faces[1]:
    u, v = e
    adj[u].add(v); adj[v].add(u)
visited = {vertices[0]}
queue = [vertices[0]]
while queue:
    u = queue.pop()
    for v in adj[u]:
        if v not in visited:
            visited.add(v); queue.append(v)
conn_ok = (len(visited) == len(vertices))
print(f"    Reachable: {len(visited)}/{len(vertices)}   "
      f"→ {'✓ connected' if conn_ok else '✗ disconnected'}")

# [6] Vertex links — should all be S^3
print("\n[6] Vertex links — each should be S^3  (b=[1,0,0,1], χ=0)")
all_links_S3 = True
for v in vertices:
    facets = set()
    for s in simplices:
        if v in s:
            f = tuple(sorted(set(s) - {v}))
            if f: facets.add(f)
    link_faces = defaultdict(set)
    for f in facets:
        for d in range(1, len(f) + 1):
            for sub in combinations(f, d):
                link_faces[d-1].add(tuple(sorted(sub)))
    link_faces = dict(link_faces)

    if not link_faces:
        print(f"    {v}: EMPTY link")
        all_links_S3 = False
        continue

    max_d = max(link_faces.keys())
    link_betti, link_ranks = betti(link_faces, max_d)
    link_chi = euler(link_faces)
    fv = [len(link_faces.get(d, set())) for d in range(max_d+1)]

    b4 = list(link_betti) + [0] * max(0, 4 - len(link_betti))
    is_S3 = (b4[:4] == [1, 0, 0, 1]) and (link_chi == 0)
    if not is_S3:
        all_links_S3 = False

    print(f"    {v}: facets={len(facets):2d}, f-vec={fv}, "
          f"Betti={b4[:4]}, χ={link_chi}   {'✓' if is_S3 else '✗'}")
    # closed 3-manifold check: every triangle of link in exactly 2 link-tets
    if max_d >= 3:
        tri_cnt = defaultdict(int)
        for s3 in link_faces.get(3, set()):
            for tri in combinations(s3, 3):
                tri_cnt[tuple(sorted(tri))] += 1
        nc = [t for t, c in tri_cnt.items() if c != 2]
        if nc:
            print(f"        ⚠ link not closed: {len(nc)} triangles not in 2 tets")

print(f"\n    → {'✓ ALL vertex links are S^3' if all_links_S3 else '✗ some links NOT S^3'}")

# [7] Triangle links — should all be circles (S^1) for local flatness
print("\n[7] Triangle links — each should be a circle (S^1)")
all_circles = True
worst = []
for tri in sorted(faces[2]):
    tri_set = set(tri)
    link_vertices = set()
    link_edges = set()
    for s in simplices:
        if tri_set.issubset(set(s)):
            extras = sorted(set(s) - tri_set)
            for e in extras:
                link_vertices.add(e)
            if len(extras) == 2:
                link_edges.add(tuple(sorted(extras)))

    if not link_vertices:
        continue

    degree = defaultdict(int)
    for e in link_edges:
        degree[e[0]] += 1
        degree[e[1]] += 1

    degrees_ok = all(degree.get(v, 0) == 2 for v in link_vertices)

    # connectedness of the link graph
    adj = defaultdict(set)
    for e in link_edges:
        adj[e[0]].add(e[1]); adj[e[1]].add(e[0])
    if link_edges:
        start = next(iter(link_vertices))
        vis = {start}; q = [start]
        while q:
            u = q.pop()
            for w in adj[u]:
                if w not in vis:
                    vis.add(w); q.append(w)
        connected = (vis == link_vertices)
    else:
        connected = False

    is_circle = degrees_ok and connected
    if not is_circle:
        all_circles = False
        worst.append((tri, dict(degree), connected))

if all_circles:
    print(f"    All {len(faces[2])} triangle links are circles ✓")
else:
    print(f"    ⚠ {len(worst)}/{len(faces[2])} triangle links NOT circles:")
    for tri, deg, conn in worst[:10]:
        print(f"      {tri}: degrees={deg}, connected={conn}")

# [8] FINAL VERDICT
print("\n" + "=" * 78)
print("FINAL VERDICT")
print("=" * 78)
checks = {
    'χ = 2 (Euler characteristic)': chi == 2,
    '∂∘∂ = 0 (chain complex)': dd_ok,
    'pseudomanifold (tet in 2 simplices)': pseudo_ok,
    'homology = S^4  (b=[1,0,0,0,1])': hom_ok,
    'Poincaré duality': pd_ok,
    'connected': conn_ok,
    'all vertex links are S^3': all_links_S3,
    'all triangle links are circles': all_circles,
}
for name, ok in checks.items():
    print(f"  [{'✓' if ok else '✗'}] {name}")
all_ok = all(checks.values())
print(f"\n  → Complex is {'S^4 ✓✓✓' if all_ok else 'NOT verified as S^4'}")
print("=" * 78)
```

## Mitä tarkistukset tekevät ja miksi

| # | Tarkistus | Merkitys |
|---|---|---|
| [1] | f-vector + χ | Perusrakenne: pitäisi palauttaa 8, 25, 40, 35, 14 ja χ=2 |
| [2] | ∂∘∂ = 0 | Ketjukompleksin ehto — välttämätön, että homologia on määritelty (pitäisi olla automaattinen, mutta hyvä sanity check) |
| [3] | Pseudomanifold | Jokainen tetraedri täsmälleen 2 simplikaatiossa → kompleksi on "suljettu" |
| [4] | **Betti-luvut** | **Ratkaiseva testi**: S⁴:lle b₀=1, b₁=b₂=b₃=0, b₄=1 |
| [5] | Yhtenäisyys | 1-skeleton yhtenäinen (seuraa b₀=1:stä, mutta eksplisiittinen tarkistus) |
| [6] | **Kärkien linkit** | Jokaisen 8 kärjen linkki on S³ → kompleksi on lokaalisti 4-monisto |
| [7] | Kolmioiden linkit | Jokaisen kolmion linkki on ympyrä → lokaali tasaisuus reunojen yli |
| [8] | Yhteenveto | Kaikki ✓ → kompleksi on aidosti S⁴ (homologia + lokaali rakenne) |

## Mitä tulosten perusteella päätellään

- Jos **kaikki [1]–[7] menevät läpi** → kompleksi on triangulaatio S⁴:stä (homologia + lokaali S³-linkki + pseudomanifold). Tämä on metodologinen vihreä valo siirtyä (D):hen eli Regge-toiminnon stationaarisuuteen.
- Jos **[4] antaa jotain muuta kuin [1,0,0,0,1]** → kompleksi on jokin muu 4-monisto (esim. CP² tai S²×S², joilla on eri Betti-luvut). Tämä olisi tärkeä negatiivinen tulos — se kertoisi, että 14-simplikaation kompleksi ei ole S⁴, ja Regge-analyysi pitäisi tehdä eri kontekstissa.
- Jos **[6] antaa jonkin linkin, joka ei ole S³** → kompleksi ei ole 4-monisto lainkaan (vaan pseudomanifold, jolla on singulariteetteja). Tämä olisi vakava ongelma.
- Jos **[7] antaa kolmiolinkin, joka ei ole ympyrä** → lokaali rakenne on rikki jossakin kolmiossa (edge-degeneraatio).

## Huomio rajoituksista

Nämä tarkistukset varmistavat, että kompleksi on **homologia-S⁴** ja **lokaalisti 4-monisto**. Tämä on käytännössä riittävä ehto sille, että kyseessä on "S⁴:n triangulaatio" — mutta teknisesti Freedmanin lause (topologinen) ja PL-kategorian erot ovat hienovaraisia. Käytännössä pienellä 14-simplikaation kompleksilla ei ole muita vaihtoehtoja: jos homologia on S⁴:n ja lokaali rakenne on S³-linkki, kompleksi on S⁴.

Kun olet ajanut tämän, kopioi konsolituloste takaisin — analysoin tuloksen ja kerron, voidaanko siirtyä (D):hen vai tarvitaanko ensin korjauksia kompleksiin.
