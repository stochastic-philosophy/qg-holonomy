# 051-koodi-konsolituloste — Konsolituloste (F): Kiinteän V₄:n minimointi ja 10× multi-start

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_009_(F)_volume-constrained_minimization.ipynb

## Content
==============================================================================
(F) FIXED-VOLUME MINIMIZATION  (canonical Regge)
==============================================================================

Baseline: S_Regge = 3214.826798, V_4 = 1.744054e+01, flat = 8/40

 V0/V_base     V_target        S_min  flat       min4V    minDist        Λ_eff  #bt
--------------------------------------------------------------------------------------------------
      0.25   4.3601e+00     176.2075     2   3.785e-02  1.000e+00          nan    0
      0.50   8.7203e+00     341.7881     2   3.792e-02  1.000e+00          nan    0
      1.00   1.7441e+01     676.7799     2   3.800e-02  1.000e+00      19.1344    0
      2.00   3.4881e+01    1348.6561     2   3.804e-02  1.000e+00      19.2438    0
      4.00   6.9762e+01    2693.3367     2   3.807e-02  1.000e+00      19.2708    0
      8.00   1.3952e+02    5383.1913     2   3.807e-02  1.000e+00      19.2776    0
     16.00   2.7905e+02   10763.7009     2   3.804e-02  1.000e+00      19.2807    0
     32.00   5.5810e+02   21624.9661     2   3.875e-02  1.000e+00      19.4014    0

==============================================================================
MULTI-START at V_target = V_base  (10 random initializations)
==============================================================================
  start  0: S=  939.7223, V=1.744e+01, flat= 9, min4V=2.831e-10, n_bound= 0, success=True
  start  1: S=  676.7799, V=1.744e+01, flat= 2, min4V=3.800e-02, n_bound= 0, success=True
  start  2: S=  718.4844, V=1.744e+01, flat= 4, min4V=3.335e-02, n_bound= 0, success=True
  start  3: S=  676.7799, V=1.744e+01, flat= 2, min4V=3.800e-02, n_bound= 0, success=True
  start  4: S=  713.6445, V=1.744e+01, flat= 4, min4V=3.767e-02, n_bound= 0, success=True
  start  5: S=  676.7799, V=1.744e+01, flat= 2, min4V=3.800e-02, n_bound= 0, success=True
  start  6: S= 1252.9158, V=1.744e+01, flat= 6, min4V=4.377e-16, n_bound= 2, success=True
  start  7: S=  676.7799, V=1.744e+01, flat= 2, min4V=3.800e-02, n_bound= 0, success=True
  start  8: S=  845.9929, V=1.744e+01, flat= 8, min4V=5.616e-04, n_bound= 0, success=True
  start  9: S=  676.7799, V=1.744e+01, flat= 2, min4V=3.800e-02, n_bound= 0, success=True

Best: S=676.7799, flat=2/40, n_bound=0
  phi_opt = [ 1.8901 -2.3994 12.1383 10.4915 -0.1036]

==============================================================================
DONE -- copy the console output for analysis
==============================================================================

