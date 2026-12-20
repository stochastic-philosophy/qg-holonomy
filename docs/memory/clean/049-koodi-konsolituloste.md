# 049-koodi-konsolituloste — Konsolituloste (D): Numeerinen gradientti, 5D φ- ja 15D-optimointi

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_007_(D)_Regge-equations_and_stationarity.ipynb

## Content
==============================================================================
(D) REGGE EQUATIONS / STATIONARITY
==============================================================================

[1] Baseline S_Regge = 3214.826798
    flat triangles: 8/40

    Top 10 contributions:
    triangle                          delta         area        contrib
    ('A', 'P1', 'P5')               +5.2226     107.5334      +561.6081
    ('B', 'P1', 'P5')               +5.2226     107.5334      +561.6081
    ('A', 'P4', 'P5')               +5.3607      82.1215      +440.2259
    ('B', 'P4', 'P5')               +5.3607      82.1215      +440.2259
    ('A', 'P3', 'P4')               +5.4747      43.2254      +236.6482
    ('B', 'P3', 'P4')               +5.4747      43.2254      +236.6482
    ('P1', 'P4', 'P5')              +1.7040     115.4586      +196.7439
    ('A', 'B', 'P5')                +1.0170     124.5020      +126.6221
    ('P1', 'P3', 'P4')              +1.4102      63.5512       +89.6230
    ('A', 'P2', 'P3')               +4.0330      21.6795       +87.4324

[2] Numerical gradient ∂S/∂p in 15-parameter space
    (phi1..phi5, a1..a5, b1..b5)

       param           dS/dp
        phi1        -29.6847
        phi2         -7.3215
        phi3       -146.9268
        phi4       -334.8655
        phi5       +518.7985
          a1         -3.5495
          a2         +2.2680
          a3         +2.8893
          a4         +4.0220
          a5        +10.0776
          b1         -3.5495
          b2         +2.2680
          b3         +2.8893
          b4         +4.0220
          b5        +10.0776

    ||grad_phi S||     = 635.4597
    ||grad_(a,b) S||   = 16.9603
    ||grad S||_total   = 635.6860

[3] 5D optimization in phi-space (a, b fixed)
    S_initial = 3214.826798
    S_min     = 2144.237607
    dS        = +1070.589191   (+33.30%)
    success   = True
    nfev      = 2376
    phi_opt   = [4.4586 4.4653 4.4587 4.459  4.4595]
    flat count at optimum: 6/40  (baseline 8)
    ||phi_opt - phi_base|| = 5.5379

[4] 15D full optimization  (phi, a, b all free)
    S_min   = 1298.272044
    dS      = +1916.554754   (+59.62%)
    success = True
    nfev    = 19057
    phi_opt = [7.7174 7.7239 7.747  7.8382 7.8382]
    a_opt   = [ 2.5338  9.0734 23.5373 77.3861 77.386 ]
    b_opt   = [ 2.4542  8.7807 22.7733 74.8671 74.867 ]
    flat count at optimum: 12/40

    ||a_opt||/||a_base|| = 0.7843
    ||b_opt||/||b_base|| = 0.7588

==============================================================================
SUMMARY
==============================================================================
  S_baseline            = 3214.826798   (flat=8/40)
  S_min (5D phi-opt)    = 2144.237607   (flat=6/40)
  S_min (15D full-opt)  = 1298.272044   (flat=12/40)
  ||grad_phi S||        = 635.4597
  ||grad_(a,b) S||      = 16.9603
  baseline stationary?  NO (|grad| = 635.686)
==============================================================================

