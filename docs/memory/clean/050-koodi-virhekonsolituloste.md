# 050-koodi-virhekonsolituloste — Konsolituloste (E): Overflow-virhe — Powell karkasi äärettömyyteen

Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_008_(E)_lambda-expanded_Regge-function.ipynb

## Content
[3] 15D full optimization  (phi, a, b free;  selected Lambda)

    --- r = 100.000, Lambda = 9.2165e+03 ---
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:3049: RuntimeWarning: overflow encountered in scalar multiply
  w = xb - ((xb - xc) * tmp2 - (xb - xa) * tmp1) / denom
/usr/local/lib/python3.13/dist-packages/numpy/linalg/_linalg.py:2407: RuntimeWarning: overflow encountered in det
  r = _umath_linalg.det(a, signature=signature)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2539: RuntimeWarning: overflow encountered in scalar multiply
  tmp1 = (x - w) * (fx - fv)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2540: RuntimeWarning: overflow encountered in scalar multiply
  tmp2 = (x - v) * (fx - fw)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2541: RuntimeWarning: invalid value encountered in scalar subtract
  p = (x - v) * tmp2 - (x - w) * tmp1
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2542: RuntimeWarning: invalid value encountered in scalar subtract
  tmp2 = 2.0 * (tmp2 - tmp1)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2541: RuntimeWarning: overflow encountered in scalar multiply
  p = (x - v) * tmp2 - (x - w) * tmp1
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2542: RuntimeWarning: overflow encountered in scalar subtract
  tmp2 = 2.0 * (tmp2 - tmp1)
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2549: RuntimeWarning: overflow encountered in scalar multiply
  if ((p > tmp2 * (a - x)) and (p < tmp2 * (b - x)) and
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:3606: RuntimeWarning: overflow encountered in scalar multiply
  t *= temp*temp
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:3608: RuntimeWarning: overflow encountered in scalar multiply
  t -= delta*temp*temp
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:3608: RuntimeWarning: invalid value encountered in scalar subtract
  t -= delta*temp*temp
      S_Lambda = -750768214050373244046169391995096517124981114325463322499028283553733785991665829346441787362992410562536943986495144647937599089029905882513340313597116416.0000
      S_regge  = 11414082932500315304932108664978691440223282775912227307425649761172163437251957779307312296019700577816783252498858563027388340396973084421457365809758208.0000
      V_4_tot  = 4.1349e+151
      2*Lam*V4 = 762182296982873577213889988948910150705386299756974986081544013566434598906820922189140244333879474804824989580447390432264718425024467861481167304240660480.0000
      flat     = 3/40
      min 4vol = 3.956e-04  (baseline 3.608e-02)
      min vdist= 1.000e+00
      phi_opt  = [1.93   0.3379 3.4999 3.5094 6.6221]
      a_opt    = [4.9005e-001 4.9618e+152 2.7393e+001 6.4000e+001 1.2500e+002]
      b_opt    = [  0.261    9.0133   0.2609  64.     125.    ]

    --- r = 30.000, Lambda = 2.7650e+03 ---
/usr/local/lib/python3.13/dist-packages/scipy/optimize/_optimize.py:2542: RuntimeWarning: overflow encountered in scalar multiply
