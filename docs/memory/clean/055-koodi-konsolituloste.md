# 055-koodi-konsolituloste — Konsolituloste (J): 20D-minimin KKT- ja Hessian-verifiointi (S = 332.86, flat = 8)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_013_(J)_20D_minimum_verification_+_characterization.ipynb

## Content
==============================================================================
(J) 20D MINIMUM VERIFICATION + CHARACTERIZATION
==============================================================================

[1] Tight re-optimization (V_target = 17.440541)
  from_15D_global: S=334.279890, flat=2, min4V=9.357e-02, success=True
  from_15D_flatrich: S=332.855154, flat=8, min4V=2.263e-01, success=True

[2] Multi-start tight (10 starts, seed=5555, trust-constr)
  start  0: S=  334.2799, flat= 2, min4V=9.357e-02, success=True
  start  1: S=  332.8552, flat= 8, min4V=2.263e-01, success=True
  start  2: S=  336.5299, flat=10, min4V=1.379e-01, success=False
  start  3: S=  333.2669, flat= 4, min4V=1.825e-01, success=False
  start  4: S=  335.4875, flat= 4, min4V=7.785e-02, success=False
  start  5: S=  333.2642, flat= 4, min4V=1.807e-01, success=False
  start  6: S=  333.2518, flat= 2, min4V=1.463e-01, success=False
  start  7: S=  338.4682, flat=10, min4V=6.971e-02, success=False
  start  8: S=  333.2643, flat= 4, min4V=1.819e-01, success=False
  start  9: S=  333.8218, flat= 8, min4V=2.306e-01, success=False

==============================================================================
[3] BEST 20D RESULT: S=332.855154, flat=8
==============================================================================

  Vertex coordinates and |(x3,x4)|, |(x1,x2)|:
    v         x1         x2         x3         x4  |(x3,x4)|  |(x1,x2)|
  P1     3.4512     3.4512     1.3533     2.5103     2.8519     4.8808
  P2     1.6331     1.6331    -1.4651     1.5058     2.1009     2.3095
  P3     2.7158     2.7158    -2.5321    -1.1050     2.7627     3.8407
  P4     2.7158     2.7158     0.4685    -2.7227     2.7627     3.8407
  P5     1.6331     1.6331     2.0632    -0.3963     2.1009     2.3095

  c_j = |(x3,x4)| for P_j: [2.8519, 2.1009, 2.7627, 2.7627, 2.1009]
  → c_j varies per vertex (genuinely 4D-irregular geometry)

  Edge lengths (25): min=1.0000, max=5.6529, mean=3.6562, max/min=5.65

  4-volumes (14): min=0.22632, max=3.61796, mean=1.24575, max/min=15.99
  sorted: [0.2263, 0.2263, 0.2381, 0.2381, 0.3088, 1.0971, 1.0971, 1.0971, 1.0971, 1.9323, 1.9323, 2.1659, 2.1659, 3.618]

  Flat triangles (8):
    ('A', 'B', 'O')
    ('A', 'B', 'P1')
    ('A', 'B', 'P2')
    ('A', 'B', 'P3')
    ('A', 'B', 'P4')
    ('A', 'B', 'P5')
    ('O', 'P1', 'P3')
    ('O', 'P1', 'P4')

  Z2 symmetry: max edge diff = 2.6204e-06 (rel to mean: 7.1669e-07)

  KKT: ||∇S − λ∇V|| = 9.5113e-06, λ = 12.3748

  Tangent Hessian (20D, projected):
    pos=19, neg=0
    smallest 5: ['+5.340e-15', '+9.340e-04', '+2.592e-01', '+3.325e-01', '+2.366e+00']
    largest 3:  ['+2.018e+01', '+2.307e+01', '+2.522e+01']
    → NEAR-ZERO mode (eig=5.340e-15) — soft direction

==============================================================================
[4] FLAT-RICH 20D RESULTS (flat >= 10)
==============================================================================

  #1: S=336.5299, flat=10, min4V=1.379e-01, success=False
      c_j = [5.1604, 2.8457, 3.5037, 3.4255, 2.8405]
      flat: ('A', 'B', 'P1')
      flat: ('A', 'O', 'P3')
      flat: ('A', 'O', 'P4')
      flat: ('B', 'O', 'P3')
      flat: ('B', 'O', 'P4')
      flat: ('O', 'P1', 'P3')
      flat: ('O', 'P1', 'P4')
      flat: ('O', 'P2', 'P3')
      flat: ('O', 'P3', 'P4')
      flat: ('O', 'P4', 'P5')

  #2: S=338.4682, flat=10, min4V=6.971e-02, success=False
      c_j = [4.4114, 2.9354, 4.3089, 4.2467, 1.5783]
      flat: ('A', 'B', 'P3')
      flat: ('A', 'O', 'P1')
      flat: ('A', 'O', 'P5')
      flat: ('B', 'O', 'P1')
      flat: ('B', 'O', 'P5')
      flat: ('O', 'P1', 'P2')
      flat: ('O', 'P1', 'P3')
      flat: ('O', 'P1', 'P4')
      flat: ('O', 'P1', 'P5')
      flat: ('O', 'P4', 'P5')

==============================================================================
[5] 15D GLOBAL_MIN vs 20D BEST — what changed
==============================================================================
  15D GLOBAL_MIN: S=676.7799, flat=2, min4V=3.800e-2
  20D BEST:       S=332.8552, flat=8, min4V=2.263e-01
  ΔS = -343.9247  (+50.82%)
  min4V ratio (20D/15D) = 5.96×

==============================================================================
DONE -- copy the full console output for analysis
==============================================================================

