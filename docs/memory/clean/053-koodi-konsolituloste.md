# 053-koodi-konsolituloste — Konsolituloste (H): 15D-Hessianin ominaisarvot ja Z₂-automorfismiryhmä

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_011_(H)_Hessian-analysis_+_complete_symmetry_group.ipynb

## Content
==============================================================================
(H) HESSIAN + FULL AUTOMORPHISM GROUP
==============================================================================

[1] Refine known minima
  GLOBAL_MIN: S=676.779943, flat=2, success=True
  FLAT_RICH: S=761.123870, flat=8, success=True

[2] HESSIAN (15x15, unconstrained)

  GLOBAL_MIN:  S=676.7799
    Positive: 10   Negative: 5   Zero/near-zero: 0
    Eigenvalues (sorted):
      λ 1 =  -9.8488e+01  [-]
      λ 2 =  -9.3459e+01  [-]
      λ 3 =  -5.0587e+01  [-]
      λ 4 =  -3.6455e+01  [-]
      λ 5 =  -2.9896e-01  [-]
      λ 6 =  +5.8612e-01  [+]
      λ 7 =  +1.1523e+00  [+]
      λ 8 =  +2.4143e+00  [+]
      λ 9 =  +2.9686e+00  [+]
      λ10 =  +9.2347e+00  [+]
      λ11 =  +1.1368e+01  [+]
      λ12 =  +5.7993e+01  [+]
      λ13 =  +6.2377e+01  [+]
      λ14 =  +1.2673e+02  [+]
      λ15 =  +1.4487e+02  [+]

  FLAT_RICH:  S=761.1239
    Positive: 9   Negative: 6   Zero/near-zero: 0
    Eigenvalues (sorted):
      λ 1 =  -9.5870e+01  [-]
      λ 2 =  -8.2020e+01  [-]
      λ 3 =  -6.7651e+00  [-]
      λ 4 =  -2.5676e+00  [-]
      λ 5 =  -1.1936e+00  [-]
      λ 6 =  -9.9132e-01  [-]
      λ 7 =  +1.7475e-01  [+]
      λ 8 =  +2.1009e-01  [+]
      λ 9 =  +4.7007e+00  [+]
      λ10 =  +7.3412e+00  [+]
      λ11 =  +9.7076e+00  [+]
      λ12 =  +8.5750e+01  [+]
      λ13 =  +8.6684e+01  [+]
      λ14 =  +1.2426e+02  [+]
      λ15 =  +1.4729e+02  [+]

[3] COMBINATORIAL AUTOMORPHISM GROUP
    (all permutations of {P1..P5} preserving the 14-simplex complex)
    Trivial: (1,2,3,4,5)
    Non-trivial: 1
    (1, 5, 4, 3, 2)   cycles: [(2, 5), (3, 4)]

[4] GEOMETRIC SYMMETRY (edge lengths preserved)
    tolerance: max edge diff < 0.01

  GLOBAL_MIN:  (mean edge length = 12.0062)
    (1, 5, 4, 3, 2): max_diff=4.2267e-05 (rel=3.5204e-06)  ✓ SYMMETRY
    → 1 genuine geometric symmetries

  FLAT_RICH:  (mean edge length = 13.3328)
    (1, 5, 4, 3, 2): max_diff=2.4763e-06 (rel=1.8573e-07)  ✓ SYMMETRY
    → 1 genuine geometric symmetries

[5] CONSTRAINED HESSIAN  (project onto tangent of ΣV_4 = V_base)

  GLOBAL_MIN:
    ||∇V|| = 2.6765e+00
    Tangent eigenvalues (14):
    Positive: 10, Negative: 4
      μ 1 =  -9.3931e+01  [-]
      μ 2 =  -5.0932e+01  [-]
      μ 3 =  -4.9015e+01  [-]
      μ 4 =  -1.6626e+00  [-]
      μ 5 =  +1.0281e-01  [+]
      μ 6 =  +6.2833e-01  [+]
      μ 7 =  +2.1891e+00  [+]
      μ 8 =  +2.6920e+00  [+]
      μ 9 =  +9.2064e+00  [+]
      μ10 =  +1.1365e+01  [+]
      μ11 =  +5.7993e+01  [+]
      μ12 =  +6.2376e+01  [+]
      μ13 =  +1.2673e+02  [+]
      μ14 =  +1.4487e+02  [+]
    → HIGHER-ORDER SADDLE (index 4)

  FLAT_RICH:
    ||∇V|| = 7.5622e-01
    Tangent eigenvalues (14):
    Positive: 8, Negative: 6
      μ 1 =  -9.5784e+01  [-]
      μ 2 =  -3.0387e+01  [-]
      μ 3 =  -3.3067e+00  [-]
      μ 4 =  -2.5171e+00  [-]
      μ 5 =  -1.1760e+00  [-]
      μ 6 =  -2.7432e-01  [-]
      μ 7 =  +2.0765e-01  [+]
      μ 8 =  +2.6424e+00  [+]
      μ 9 =  +5.9685e+00  [+]
      μ10 =  +9.6829e+00  [+]
      μ11 =  +8.5750e+01  [+]
      μ12 =  +8.6684e+01  [+]
      μ13 =  +1.2426e+02  [+]
      μ14 =  +1.4729e+02  [+]
    → HIGHER-ORDER SADDLE (index 6)

==============================================================================
DONE -- copy the full console output for analysis
==============================================================================

