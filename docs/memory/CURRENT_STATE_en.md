# CURRENT_STATE — Quantum Gravity Research (001–056)

**Purpose:** This file is a startup memory for a new discussion. It contains a verified snapshot, the precise definition of the active 4D complex, refuted claims, and immediate next steps.
**Updated:** After phase `056`
**Full archive index:** `https://stochastic-philosophy.github.io/qg-holonomy/llms.txt`
**Decision tree:** `https://stochastic-philosophy.github.io/qg-holonomy/memory/DECISION_TREE.md`

---

## 1. Working Principles (continue along the same line)

1. **Always distinguish three levels:** (i) standard known physics (GR, LQG, Regge, spin foam), (ii) results explicitly calculated/verified in this thread, (iii) open questions.
2. **All 40 triangle calculations and optimizations in Colab:** No manual calculation for the entire complex; code → console output → analysis.
3. **Maintain a falsifying approach:** Systematically expose and dismantle parameterization artifacts; negative results are valuable structural results.

---

## 2. Theoretical Arc in Brief (001–041)

* **Starting point and gauge transition (`001–019`):** Moved from the invariant mass of massless particles and qubit holonomy toy models to a local gauge structure ($\mathbb{Z}_2$ → 2+1D $ISO(2,1)$-Chern–Simons), where $U_v = R(\delta_v)$ and $S_{\rm CS} = S_{\rm Regge}$ hold exactly.
* **3+1D and EPRL (`020–028`):** In 3+1D, $\delta_t$ is a kinematic operator but not a physical observable (Hamiltonian constraint). In EPRL asymptotics, $S = \gamma\sum_f j_f\delta_f$ is semiclassical; $\gamma \to i$ violates unitarity. The first exact 4D flat triangle was obtained with the $(4,0)$ book (`028`).
* **Closed 14-simplex 4-complex (`029–041`):** $(2,3)$ mixed book + 3D shift $(a_j, b_j)$ + 9 correction simplices. Colab verification (`038–040`, workbooks `qg_038`–`qg_040`) showed with the base configuration $S_{\rm Regge} = 3214.83$ and **8/40 flat triangles**, whose flatness is completely independent of $(a_j, b_j)$ coordinates (88/88) and mostly topologically protected from $\varphi$ perturbations (72 runs).

---

## 3. Active 4D Complex — Exactly Verified $S^4$ (`046`)

* **f-vector and topology (`046`, notebook `qg_046`):** $V=8, E=25, F=40, T=35, S=14 \implies \chi = 2$.
* **Exact proofs:** $\partial_k \circ \partial_{k+1} = 0$, each of the 35 tetrahedra in exactly 2 simplices, Betti numbers **$[1, 0, 0, 0, 1]$**, Poincaré duality, connected, **all 8 vertex links $S^3$** and **all 40 triangle links $S^1$** $\implies$ **the complex is exactly $S^4$**.

### 14 pcs 4-simplices (exact list for code)
```python
simplices = [
    # 5 kirjasivua kolmion t=(O,A,B) ympärillä
    ('O','A','B','P1','P2'), ('O','A','B','P2','P3'),
    ('O','A','B','P3','P4'), ('O','A','B','P4','P5'),
    ('O','A','B','P5','P1'),
    # 9 korjaussimplikaatiota (3 per t:n särmä)
    ('O','A','P1','P2','P3'), ('O','A','P1','P3','P4'), ('O','A','P1','P4','P5'),
    ('O','B','P1','P2','P3'), ('O','B','P1','P3','P4'), ('O','B','P1','P4','P5'),
    ('A','B','P1','P2','P3'), ('A','B','P1','P3','P4'), ('A','B','P1','P4','P5'),
]
```

### Scale-invariant 21D parameterization (`055–056`)
* `O = (0, 0, 0, 0)`, `A = (ell, 0, 0, 0)`, `B = (0, ell, 0, 0)` (free scale parameter $\ell > 0$).
* `P1..P5` free 4D coordinates ($5 \times 4 = 20$ degrees of freedom) $\implies$ total **21 degrees of freedom** (of which 1 is a $SO(2)$ rotation gauge in the $(x_3, x_4)$ plane).

---

## 4. Colab-Verified Results (`044–056`)

1. **Flatness landscape in $(\varphi_1, \varphi_3)$ space (`044–045`, notebooks `qg_044`–`qg_045`):**
   * `phi1 - 0.5` and `phi3 + 0.5` activate exactly the same 4 new flats (`(A,O,P4)`, `(B,O,P4)`, `(O,P1,P4)`, `(O,P3,P4)`).
   * Two universal 1D boundaries (`-0.44919` and `+0.50174`) and 3 hierarchy levels of 2D flatness: 2 always flat, 15 2D regions/half-planes, 1D line `(P1,P3,P4)` and 3 tangent points.
2. **Regge stationarity and canonical volume constraint (`047–052`, notebooks `qg_047`–`qg_052`):**
   * $\Lambda = 0$ escapes to degenerates ($S^4$ does not have a Ricci-flat metric).
   * Unbounded $S_\Lambda = S_{\rm Regge} - 2\Lambda V_4$ escapes to infinity (round $S^4$ is a saddle of $S_\Lambda$).
   * In the fixed 4-volume formulation ($\min S_{\rm Regge}$ given $\sum V_4 = V_{\rm target}$), the 15D unit circle constraint ($x_3^2+x_4^2=1$) was an artifact; releasing to **20D** dropped $S$ to $-51\%$ ($676.78 \to 332.86$) and revealed emergent $Z_2 \times Z_2$ symmetry.
3. **BREAKTHROUGH — 21D scale-invariant global minimum (`055–056`, notebooks `qg_055`–`qg_056`):**
   * By releasing the anchoring of the OAB triangle (making $\ell$ free), **perfect 4D self-similarity** was achieved to five-digit precision:
     * $S_{\rm Regge} \propto V_4^{\alpha}$, **$\alpha = 0.5000$** ($S/\sqrt{V_4} = 52.821652$)
     * $\ell \propto V_4^{\beta}$, **$\beta = 0.2500$** ($\ell/V_4^{1/4} = 1.356874$)
     * **$\Lambda_{\rm eff}\sqrt{V_4} = 13.205413$** (constant for all $V_4$, $\text{std/mean} = 0.0000$; approximately $1.98\times$ of the smooth $S^4$'s $3\pi/\sqrt{2} \approx 6.664$)
   * **30× multi-start and Lagrangian Hessian (`056`):** 15/30 starts converged to the global minimum ($V_4 = 17.440436$):
     * **$S_{\rm Regge} = 220.592452$**, **$\ell = 2.772865$**, $\Lambda_{\rm eff} = 3.162083$
     * **KKT residual:** $\|\nabla S - \lambda\nabla V\| = 3.8555 \times 10^{-6}$
     * **Tangent Hessian:** **20 pos / 0 neg** (+ 1 $SO(2)$ zero mode $-4.84 \times 10^{-15}$) $\implies$ **GENUINE LOCAL MINIMUM (index 0)**.
   * **Geometry:** 12 unique edge lengths (`min = 2.2950`, `max = 3.9214`, `max/min = 1.7087`), emergent **$Z_2 \times Z_2$** symmetry ($P_2 \leftrightarrow P_5$, $P_3 \leftrightarrow P_4$ and $x_1 = x_2 \Rightarrow A \leftrightarrow B$).
   * **Persistent `flat = 8` structure:** all 6/6 $AB$-edge triangles `(A,B,O), (A,B,P1..P5)` + `(O,P1,P3), (O,P1,P4)`.

---

## 5. Refuted and Corrected Claims (DO NOT return to these)

* **REFUTED (`034–036` → `038`):** Manual calculation claimed 3/40 flat triangles. The correct value for the base configuration is **8/40**.
* **CORRECTED (`051` → `052`):** The 15D Hessian saddle diagnosis was due to a missing $-\lambda H_V$ term; the correct Lagrangian Hessian is $H_L = H_S - \lambda H_V$.
* **CORRECTED (`052–054` → `055`):** The 20D scaling deviation ($\alpha = 0.6471$) and higher action ($S = 332.86$) were artifacts of fixed $|OA|=|OB|=1$ anchoring. 21D yields $\alpha = 0.5000$ and $S = 220.5925$.

---

## 6. Immediate Next Steps (continue from here)

* **(N1) Analyze `056` console output:** Review other local minima from the 30× multi-start ($S = 220.65 \dots 231.84$), the 12-edge-length geometry, and the 4-polytope comparison.
* **(N2) Release remaining embedding constraints (22D / full 25D edge-length formalism):** Test whether the 21D global minimum ($S/\sqrt{V_4} = 52.8217$, `flat = 8`) remains a minimum even when the angle ($\angle AOB = 90^\circ$) between $A$ and $B$ is released or when moving directly to 25 edge lengths (without the $\mathbb{R}^4$ embedding constraint).
* **(N3) Connection to quantum amplitude (EPRL):** Evaluate what the $S_{\rm Regge}$ and `flat = 8` structure of the 21D minimum implies for the phase of the EPRL amplitude ($e^{i\gamma S_{\rm Regge}}$) and semiclassical dominance.