# 057-koodi-konsolituloste — Konsolituloste (L): 21D multi-start ja skaalaus (S = 220.59, α = 0.5000, β = 0.2500)

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_015_(L)_scale-invariant_21D_parametrization.ipynb

## Content
==============================================================================
(L) SCALE-INVARIANT 21D PARAMETERIZATION
==============================================================================

[1] Initial verification
    V_4 = 17.440436
    S   = 332.853847
    flat = 8
    ell = 1.0000

[2] Multi-start at V_target = 17.440436
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_differentiable_functions.py:728: UserWarning: delta_grad == 0.0. Check if the approximated function is linear. If the function is linear better results can be obtained by defining the Hessian as zero instead of using quasi-Newton approximations.
  self.H.update(delta_x, delta_g)
    start 0: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 1: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 2: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 3: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 4: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 5: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 6: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True
    start 7: S=  220.5924, flat= 8, ell=  2.7729, min4V=9.230e-01, success=True

    Best: S=220.5924, flat=8, ell=2.7729

[3] V_4 scaling test (21D)
    Using best 21D as start; ell scales as V^(1/4)

 factor         V_4       S_min  flat        ell   ell/V^.25      Λ_eff     S/V^.5
--------------------------------------------------------------------------------------------
   0.25      4.3601    110.2962     8     1.9607      1.3569     6.3242    52.8217
   0.50      8.7202    155.9824     8     2.3317      1.3569     4.4719    52.8217
   1.00     17.4404    220.5924     8     2.7729      1.3569     3.1621    52.8217
   2.00     34.8809    311.9648     8     3.2975      1.3569     2.2359    52.8217
   4.00     69.7617    441.1849     8     3.9214      1.3569     1.5810    52.8217

==============================================================================
[4] SCALING ANALYSIS (21D)
==============================================================================

  S ~ c × V^α:
    α = 0.5000   (expect 0.5 for scale-invariance)
    → ✓ SELF-SIMILAR (α = 0.5)

  ell ~ V^β:
    β = 0.2500   (expect 0.25 for self-similar)
    → ✓ ell scales as V^(1/4)

  Λ_eff × √V_4:
    factor=0.25: Λ_eff × √V = 13.2054
    factor=0.50: Λ_eff × √V = 13.2054
    factor=1.00: Λ_eff × √V = 13.2054
    factor=2.00: Λ_eff × √V = 13.2054
    factor=4.00: Λ_eff × √V = 13.2054
    std/mean = 0.0000
    → ✓ CONSTANT — self-similar solution

  Flat structure consistency:
    factor=0.25: 8 flats, same as factor=1? YES
    factor=0.50: 8 flats, same as factor=1? YES
    factor=1.00: 8 flats, same as factor=1? YES
    factor=2.00: 8 flats, same as factor=1? YES
    factor=4.00: 8 flats, same as factor=1? YES

==============================================================================
[5] 20D vs 21D at V_base
==============================================================================
  20D (ell fixed=1): S = 332.8538
  21D (ell free):    S = 220.5924, ell = 2.7729
  ΔS = -112.2614
  → ell = 2.7729 ≠ 1 — different solution

==============================================================================
DONE -- copy the console output for analysis
==============================================================================

