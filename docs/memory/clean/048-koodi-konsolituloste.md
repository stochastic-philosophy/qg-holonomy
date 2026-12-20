# 048-koodi-konsolituloste — Konsolituloste (C): Topologiaverifiointi — Betti [1,0,0,0,1], kaikki linkit S³ (S⁴ ✓)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_006_(C)_topology_verification.ipynb

## Content
==============================================================================
(C) TOPOLOGY VERIFICATION — 14-simplex 4-complex
==============================================================================

[1] f-vector and Euler characteristic
    f_0 = 8
    f_1 = 25
    f_2 = 40
    f_3 = 35
    f_4 = 14
    χ = 2   (S^4: 2)   ✓

[2] Chain complex condition  (∂_k ∘ ∂_{k+1} = 0)
    ∂_1∘∂_2: max|entry| = 0.00e+00   ✓
    ∂_2∘∂_3: max|entry| = 0.00e+00   ✓
    ∂_3∘∂_4: max|entry| = 0.00e+00   ✓

[3] Pseudomanifold condition (every tetrahedron in exactly 2 simplices)
    Total tetrahedra: 35
    Not in exactly 2: 0
    → ✓ closed pseudomanifold

[4] Homology of the 4-complex
    rank(∂_1) = 7
    rank(∂_2) = 18
    rank(∂_3) = 22
    rank(∂_4) = 13
    Betti: b_0=1, b_1=0, b_2=0, b_3=0, b_4=1
    S^4 expects: [1, 0, 0, 0, 1]
    → ✓ MATCHES S^4
    Poincaré duality: b_0=b_4? True, b_1=b_3? True   ✓

[5] Connectedness
    Reachable: 8/8   → ✓ connected

[6] Vertex links — each should be S^3  (b=[1,0,0,1], χ=0)
    A: facets=11, f-vec=[7, 18, 22, 11], Betti=[1, 0, 0, 1], χ=0   ✓
    B: facets=11, f-vec=[7, 18, 22, 11], Betti=[1, 0, 0, 1], χ=0   ✓
    O: facets=11, f-vec=[7, 18, 22, 11], Betti=[1, 0, 0, 1], χ=0   ✓
    P1: facets=11, f-vec=[7, 18, 22, 11], Betti=[1, 0, 0, 1], χ=0   ✓
    P2: facets= 5, f-vec=[5, 10, 10, 5], Betti=[1, 0, 0, 1], χ=0   ✓
    P3: facets= 8, f-vec=[6, 14, 16, 8], Betti=[1, 0, 0, 1], χ=0   ✓
    P4: facets= 8, f-vec=[6, 14, 16, 8], Betti=[1, 0, 0, 1], χ=0   ✓
    P5: facets= 5, f-vec=[5, 10, 10, 5], Betti=[1, 0, 0, 1], χ=0   ✓

    → ✓ ALL vertex links are S^3

[7] Triangle links — each should be a circle (S^1)
    All 40 triangle links are circles ✓

==============================================================================
FINAL VERDICT
==============================================================================
  [✓] χ = 2 (Euler characteristic)
  [✓] ∂∘∂ = 0 (chain complex)
  [✓] pseudomanifold (tet in 2 simplices)
  [✓] homology = S^4  (b=[1,0,0,0,1])
  [✓] Poincaré duality
  [✓] connected
  [✓] all vertex links are S^3
  [✓] all triangle links are circles

  → Complex is S^4 ✓✓✓
==============================================================================

