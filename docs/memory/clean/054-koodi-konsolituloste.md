# 054-koodi-konsolituloste — Konsolituloste (I): Oikea Lagrangen Hessian (H_S − λH_V) ja 20D multi-start

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_012_(I)_proper_Lagrangian_Hessian_+_20D_generalization.ipynb

## Content
==============================================================================
(I) PROPER LAGRANGIAN HESSIAN + 20D GENERALIZATION
==============================================================================

[1] Proper Lagrangian Hessian (including λ H_V term)
    λ = (∇S · ∇V) / ||∇V||²
    H_L = H_S - λ H_V
    Project H_L onto tangent of {V = V_0}

  --- GLOBAL_MIN ---
  ||∇S|| = 1.0301e+02
  ||∇V|| = 2.6765e+00
  λ      = +3.8488e+01
  ||∇S - λ∇V|| = 1.4413e-03   (should be small if at critical point)
  Tangent eigs (14):  pos=14, neg=0, index=0
  Smallest 5 eigs: ['+2.42e-02', '+2.95e-01', '+8.61e-01', '+1.25e+00', '+6.20e+00']
  Largest 3 eigs:  ['+1.43e+02', '+1.85e+02', '+4.55e+02']
  → TRUE LOCAL MINIMUM (constrained)

  --- FLAT_RICH ---
  ||∇S|| = 3.2947e+01
  ||∇V|| = 7.5625e-01
  λ      = +4.3566e+01
  ||∇S - λ∇V|| = 2.7589e-03   (should be small if at critical point)
  Tangent eigs (14):  pos=13, neg=1, index=1
  Smallest 5 eigs: ['-3.73e-02', '+2.91e-01', '+3.02e-01', '+3.64e-01', '+2.64e+00']
  Largest 3 eigs:  ['+2.73e+02', '+2.93e+02', '+4.50e+02']
  → SADDLE (index 1)

==============================================================================
[2] 20D GENERALIZATION  (P_j = (x1,x2,x3,x4), NO unit circle constraint)
==============================================================================

[2a] Check: is 15D critical point also 20D critical?
  GLOBAL_MIN: ||∇S_20D - λ∇V_20D|| = 1.0024e+02   (gradient norm in 15D subspace: 1.0301e+02)
  FLAT_RICH: ||∇S_20D - λ∇V_20D|| = 5.5488e+01   (gradient norm in 15D subspace: 3.2947e+01)

[2b] 20D Lagrangian Hessian at 15D-converted points

  --- GLOBAL_MIN_20D ---
  ||∇S|| = 2.5758e+02
  ||∇V|| = 1.6720e+01
  λ      = +1.4191e+01
  ||∇S - λ∇V|| = 1.0024e+02   (should be small if at critical point)
  Tangent eigs (19):  pos=15, neg=4, index=4
  Smallest 5 eigs: ['-1.88e+01', '-8.84e-01', '-3.16e-01', '-9.31e-02', '+2.95e-01']
  Largest 3 eigs:  ['+1.41e+02', '+1.43e+02', '+1.96e+02']
  → HIGH-ORDER SADDLE (index 4)

  --- FLAT_RICH_20D ---
  ||∇S|| = 2.8305e+02
  ||∇V|| = 1.5916e+01
  λ      = +1.7439e+01
  ||∇S - λ∇V|| = 5.5488e+01   (should be small if at critical point)
  Tangent eigs (19):  pos=16, neg=3, index=3
  Smallest 5 eigs: ['-8.89e-01', '-3.36e-01', '-8.50e-02', '+3.61e-01', '+5.75e-01']
  Largest 3 eigs:  ['+1.55e+02', '+1.83e+02', '+2.05e+02']
  → HIGH-ORDER SADDLE (index 3)

==============================================================================
[3] 20D MULTI-START with trust-constr
==============================================================================
  V_target = 17.440541
  start  0: S=  334.2799, flat= 2, min4V=9.357e-02, success=False
  start  1: S=  332.8552, flat= 8, min4V=2.257e-01, success=False
  start  2: S=  342.0305, flat= 4, min4V=6.485e-02, success=False
  start  3: S=  335.4331, flat= 5, min4V=8.129e-02, success=False
  start  4: S=  333.1482, flat= 3, min4V=1.897e-01, success=False
  start  5: S= 2498.7567, flat= 4, min4V=6.490e-03, success=False
  start  6: S= 1607.2741, flat= 4, min4V=1.449e-02, success=False
  start  7: S= 1400.2618, flat= 2, min4V=1.126e-01, success=False
  start  8: S=  333.1331, flat= 3, min4V=2.185e-01, success=False
  start  9: S=  336.7726, flat=12, min4V=5.945e-02, success=False

  Best 20D: S=332.8552, flat=8

  [3b] Lagrangian Hessian at best 20D result

  --- BEST_20D ---
  ||∇S|| = 8.5109e+01
  ||∇V|| = 6.8776e+00
  λ      = +1.2375e+01
  ||∇S - λ∇V|| = 8.4095e-03   (should be small if at critical point)
  Tangent eigs (19):  pos=19, neg=0, index=0
  Smallest 5 eigs: ['+3.67e-04', '+2.59e-01', '+3.31e-01', '+2.36e+00', '+3.45e+00']
  Largest 3 eigs:  ['+2.02e+01', '+2.31e+01', '+2.52e+01']
  → TRUE LOCAL MINIMUM (constrained)
  Z2 symmetry check: max edge diff = 2.0103e-03

==============================================================================
DONE -- copy the full console output for analysis
==============================================================================

