# 058-koodi-konsolituloste — Konsolituloste (M): 21D globaali minimi (S = 220.59, ℓ = 2.7729, 12 särmäpituutta)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_016_(M)_21D_solution_characterization_+_broad_multi-start.ipynb

## Content
==============================================================================
(M) 21D SOLUTION CHARACTERIZATION + BROAD MULTI-START
==============================================================================

[1] Broad multi-start (30 starts, seed=9999)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_differentiable_functions.py:376: UserWarning: delta_grad == 0.0. Check if the approximated function is linear. If the function is linear better results can be obtained by defining the Hessian as zero instead of using quasi-Newton approximations.
  self.H.update(self.x - self.x_prev, self.g - self.g_prev)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_differentiable_functions.py:728: UserWarning: delta_grad == 0.0. Check if the approximated function is linear. If the function is linear better results can be obtained by defining the Hessian as zero instead of using quasi-Newton approximations.
  self.H.update(delta_x, delta_g)

    30 starts; unique S values: 10
    S =   220.5925   (15 starts)
    S =   220.6472   ( 3 starts)
    S =   221.4266   ( 3 starts)
    S =   223.9252   ( 2 starts)
    S =   224.5436   ( 1 starts)
    S =   226.4092   ( 2 starts)
    S =   226.9639   ( 1 starts)
    S =   227.3301   ( 1 starts)
    S =   227.8887   ( 1 starts)
    S =   231.8412   ( 1 starts)

    Global minimum: S = 220.592452
    ell = 2.772865
    flat = 8

==============================================================================
[2] GEOMETRY AT GLOBAL MINIMUM
==============================================================================

  S_Regge = 220.592452
  V_4     = 17.440436
  ell     = 2.772865
  flat    = 8

  Dimensionless ratios:
    S / √V_4     = 52.821652
    ell / V^(1/4) = 1.356874
    Λ_eff × √V_4  = 13.205413  (since Λ_eff = S/(4V_4))

  Vertices:
    O  = [  +0.00000   +0.00000   +0.00000   +0.00000]
    A  = [  +2.77286   +0.00000   +0.00000   +0.00000]
    B  = [  +0.00000   +2.77286   +0.00000   +0.00000]
    P1 = [  +2.41258   +2.41258   +0.69890   +1.73942]
    P2 = [  +1.27236   +1.27236   -1.21513   +1.09799]
    P3 = [  +2.02392   +2.02392   -1.67745   -0.88277]
    P4 = [  +2.02392   +2.02392   +0.60032   -1.79798]
    P5 = [  +1.27236   +1.27236   +1.63701   -0.04801]

==============================================================================
[3] EDGE LENGTHS AND PATTERNS
==============================================================================

  All 25 edge lengths:
    ('A', 'B')              L = 3.921423
    ('A', 'O')              L = 2.772865
    ('A', 'P1')             L = 3.076425
    ('A', 'P2')             L = 2.559790
    ('A', 'P3')             L = 2.872333
    ('A', 'P4')             L = 2.872333
    ('A', 'P5')             L = 2.559790
    ('B', 'O')              L = 2.772865
    ('B', 'P1')             L = 3.076425
    ('B', 'P2')             L = 2.559790
    ('B', 'P3')             L = 2.872333
    ('B', 'P4')             L = 2.872333
    ('B', 'P5')             L = 2.559790
    ('O', 'P1')             L = 3.892958
    ('O', 'P2')             L = 2.433090
    ('O', 'P3')             L = 3.433021
    ('O', 'P4')             L = 3.433021
    ('O', 'P5')             L = 2.433089
    ('P1', 'P2')            L = 2.583626
    ('P1', 'P3')            L = 3.581206
    ('P1', 'P4')            L = 3.581206
    ('P1', 'P5')            L = 2.583626
    ('P2', 'P3')            L = 2.294955
    ('P3', 'P4')            L = 2.454765
    ('P4', 'P5')            L = 2.294955

  Statistics:
    min  = 2.294955
    max  = 3.921423
    mean = 2.893920
    max/min = 1.7087

  Unique edge length values (12):
    2.295000  ( 2×)   ratio to min = 1.0000
    2.433100  ( 2×)   ratio to min = 1.0602
    2.454800  ( 1×)   ratio to min = 1.0696
    2.559800  ( 4×)   ratio to min = 1.1154
    2.583600  ( 2×)   ratio to min = 1.1258
    2.772900  ( 2×)   ratio to min = 1.2082
    2.872300  ( 4×)   ratio to min = 1.2515
    3.076400  ( 2×)   ratio to min = 1.3405
    3.433000  ( 2×)   ratio to min = 1.4959
    3.581200  ( 2×)   ratio to min = 1.5604
    3.893000  ( 1×)   ratio to min = 1.6963
    3.921400  ( 1×)   ratio to min = 1.7087

  Try ratio-to-min against simple values:
    1.0602 ~ √2 (1.4142, diff=25.03%)
    1.0696 ~ √2 (1.4142, diff=24.37%)
    1.1154 ~ √2 (1.4142, diff=21.13%)
    1.1258 ~ √2 (1.4142, diff=20.40%)
    1.2082 ~ √2 (1.4142, diff=14.56%)
    1.2515 ~ √2 (1.4142, diff=11.50%)
    1.3405 ~ √2 (1.4142, diff=5.21%)
    1.4959 ~ √2 (1.4142, diff=5.77%)
    1.5604 ~ φ (1.6180, diff=3.56%)
    1.6963 ~ √3 (1.7321, diff=2.06%)
    1.7087 ~ √3 (1.7321, diff=1.35%)

==============================================================================
[4] FLAT TRIANGLE SET
==============================================================================

  New 21D flats (8):
    ('A', 'B', 'O')
    ('A', 'B', 'P1')
    ('A', 'B', 'P2')
    ('A', 'B', 'P3')
    ('A', 'B', 'P4')
    ('A', 'B', 'P5')
    ('O', 'P1', 'P3')
    ('O', 'P1', 'P4')

  Comparison to 15D baseline (8):
    Same set? False
    Shared: 4
    Different: 8
    Added: [('A', 'B', 'P1'), ('A', 'B', 'P4'), ('A', 'B', 'P5'), ('O', 'P1', 'P4')]
    Removed: [('A', 'O', 'P5'), ('B', 'O', 'P5'), ('O', 'P1', 'P5'), ('O', 'P4', 'P5')]

==============================================================================
[5] 21D LAGRANGIAN HESSIAN VERIFICATION
==============================================================================
  ||∇S|| = 7.260835e+01
  ||∇V|| = 1.148109e+01
  λ      = 6.324167   →  Λ_eff = 3.162083
  KKT: ||∇S − λ∇V|| = 3.8555e-06

  Tangent Hessian (20 physical directions + 1 zero mode):
    Smallest 5: ['-4.840e-15', '+9.012e-04', '+1.199e+00', '+1.379e+00', '+3.380e+00']
    Largest 3:  ['+2.025e+01', '+2.313e+01', '+2.820e+01']
    pos=20, neg=0
    → ✓ TRUE LOCAL MINIMUM (index 0)

==============================================================================
[6] ANALYTIC FORMULA SEARCH for dimensionless constants
==============================================================================

  Targets:
    Λ_eff × √V_4 = 13.205413
    ell / V^(1/4) = 1.356874
    S / √V_4 = 52.821652

  Search for Λ_eff × √V_4 = 13.205413:
    2·3π/√2         = 13.328649   rel = -0.925%

  Search for ell / V^(1/4) = 1.356874:
    √2              = 1.414214   rel = -4.055%
    4/3             = 1.333333   rel = +1.766%
    e^(1/3)         = 1.395612   rel = -2.776%

==============================================================================
[7] COMPARISON TO KNOWN 4-POLYTOPES
==============================================================================

  P_j pairwise distances:
    P1-P2:  2.583626
    P1-P3:  3.581206
    P1-P4:  3.581206
    P1-P5:  2.583626
    P2-P3:  2.294955
    P2-P4:  3.579409
    P2-P5:  3.073758
    P3-P4:  2.454765
    P3-P5:  3.579409
    P4-P5:  2.294955

  Statistics of P_j-P_j distances:
    min=2.294955, max=3.581206, max/min=1.5605
    Unique values: [2.295, 2.455, 2.584, 3.074, 3.579, 3.581]

==============================================================================
DONE -- copy the full console output for analysis
==============================================================================

