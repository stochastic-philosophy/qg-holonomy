# 056-koodi-konsolituloste — Konsolituloste (K): 20D V₄-skaalaus (α = 0.6471, flat = 8 säilyy)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_014_(K)_V_4-scaling_test.ipynb

## Content
==============================================================================
(K) V_4 SCALING TEST
==============================================================================

V_base = 17.440436
Start: S=332.8538, flat=8

  factor          V_4        S_min  flat       min4V      Λ_eff     Z2 rel    S/V^0.5
------------------------------------------------------------------------------------------
    0.25       4.3601     136.8807     8   9.225e-02     9.9043  1.765e-07    65.5531
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_differentiable_functions.py:728: UserWarning: delta_grad == 0.0. Check if the approximated function is linear. If the function is linear better results can be obtained by defining the Hessian as zero instead of using quasi-Newton approximations.
  self.H.update(delta_x, delta_g)
    0.50       8.7202     212.8200     8   1.444e-01     7.8296  4.138e-07    72.0690
    1.00      17.4404     332.8538     8   2.263e-01     6.1874  1.038e-06    79.7030
    2.00      34.8809     522.5930     8   3.553e-01     4.8910  2.860e-06    88.4851
    4.00      69.7617     822.6429     8   5.585e-01     3.8682  1.508e-06    98.4924

==============================================================================
SCALING ANALYSIS
==============================================================================

  Power law fit:  S ~ c × V_4^α
    α = 0.6471   (expect 0.5 for scale-invariance)
    c = 52.5552
    → DEVIATION: α = 0.6471, not 0.5

  Λ_eff × √V_4:
    factor=0.25: Λ_eff×√V = 20.6810
    factor=0.50: Λ_eff×√V = 23.1207
    factor=1.00: Λ_eff×√V = 25.8397
    factor=2.00: Λ_eff×√V = 28.8865
    factor=4.00: Λ_eff×√V = 32.3089
    → VARIES (std/mean = 0.157)
    → Shape changes with V_4 (not self-similar)

  Flat structure across V_4:
    factor=0.25: SAME 8 flats ✓
    factor=0.50: SAME 8 flats ✓
    factor=1.00: SAME 8 flats ✓
    factor=2.00: SAME 8 flats ✓
    factor=4.00: SAME 8 flats ✓

==============================================================================
DONE -- copy the console output for analysis
==============================================================================

