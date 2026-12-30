# DECISION TREE — qg-holonomy

**Coverage:** 009-056

Statuses: `chosen`, `unexplored` (open return point), `dead_end` (rejected/obstacle), `superseded` (falsified/replaced).

## [009] Research Program (6 directions) (`clean/009.md`)
- **[unexplored] 1:** Relational metrics and geometric phase (QRF)
- **[unexplored] 2:** Nonlinearity as relational composition
- **[unexplored] 3:** Quantum clock as a source of metrics (Page–Wootters + Zych–Brukner)
- **[unexplored] 4:** Constraint and subsystem time
- **[chosen] 5:** Phase compatibility and holonomy → curvature → `#010`
- **[unexplored] 6:** Qubit and Minkowski cone → signature problem

## [016] Q4f: Non-unitarity of projected holonomy (`clean/015.md`)
- **[dead_end] proj:** Naive projection P U_loop P (no non-trivial τ) → `#015` — *The only unitary solution τ = nπ is a trivial global phase*
- **[chosen] C:** Dressed holonomy (polar decomposition) → LQG analogy → `#016` — *Revealed the need for local gauge symmetry → Z₂ (018) → ISO(2,1) (019)*

## [019] 2+1D ISO(2,1) holonomy and exact Regge reduction (`clean/018.md`)
- **[unexplored] Q7a:** How is δ_v quantized in 2+1D (Turaev–Viro / quantum groups)?
- **[chosen] Q7b:** Transition to 3+1D (4-simplex, Ashtekar, EPRL) → `#019`
- **[unexplored] Q7c:** Bridge between ISO(2,1) holonomy and qubit model correlation distance

## [022] EPRL amplitude asymptotics (S = γ Σ j δ) (`clean/021.md`)
- **[unexplored] A (Q7b3′):** Calculation of prefactor N_σ and Hessian determinant for a regular 4-simplex
- **[dead_end] B (Q7b4′/Q7b5′):** Self-dual limit γ → i (does δ_t become exact?) → `#022` — *Breaks unitarity: exponential growth e^(±S_0), no Regge phase*
- **[chosen] Q7b10:** Is δ_t an operator kinematically vs. physically? → `#023`

## [028] (4,0)-book: first exact 4D flat triangle (`clean/027.md`)
- **[chosen] A (Q7b24):** Mixed case (2,3)-book (2 × π/2 + 3 × π/3 = 2π) → `#029`
- **[unexplored] B (Q7b25):** Two flat triangles: gluing two 4-simplex books together
- **[unexplored] Q7b26:** Fully flat 4D triangulation (Brewin–Gentle)
- **[unexplored] Q7b27:** Flat EPRL limit (all δ_t = 0)

## [030] Q7b24: Naive local correction degenerates in the 2-plane (`clean/030.md`)
- **[chosen] A:** P_j in 3D: (a_j, b_j) shift lifts degeneracy → 9 corrections → `#031`
- **[unexplored] B:** Entirely different construction: direct construction of a 4-sphere manifold triangulation
- **[unexplored] C:** Accept pseudomanifold as is

## [032] Closed 4-complex of 14 simplices (χ = 2) (`clean/032.md`)
- **[chosen] Q7b28/29:** Topology verification: Betti [1,0,0,0,1] and all 8 vertex links S³ (resolved 046) → `#049`
- **[chosen] Q7b30:** δ-values of the other 39 triangles (manual calculation 033–037 → Colab 038) → `#038` — *Manual calculation (033–036) refuted by Colab run (038): 8/40 flat, not 3/40*
- **[unexplored] Q7b31:** Is a smaller closed configuration (< 14 simplices) possible?

## [038] Colab run 1: 8/40 flat triangles and S_Regge = 3214.83 (`clean/038.md`)
- **[chosen] Q7b30⁸⁗:** (a_j, b_j) sensitivity test 88/88 (039) → φ-perturbations 72 runs (040) → `#040`
- **[unexplored] Q7b30⁸⁵:** Continuum limit scaling ℓ_e → 0

## [040] Colab run 3: Topological flatness and 2 new flat triangles (`clean/040.md`)
- **[chosen] A+B:** Identify new flats + 1D/2D scan (044–045) → 3 hierarchy levels → `#045`

## [046] Topology verification (C): Complex is exactly S⁴ (`clean/049.md`)
- **[dead_end] D (Λ=0):** Free Regge minimization (Λ = 0) → degeneracies (3D prism, P₄=P₅) → `#051` — *S⁴ has no Ricci-flat metric*
- **[dead_end] E (S_Λ):** Λ-extended S_Regge − 2ΛV₄ without volume constraint → runaway / saddle → `#052` — *Round S⁴ is a saddle of S_Λ due to the conformal mode*
- **[chosen] F (V₄ vakio):** Canonical fixed 4-volume minimization (15D) → `#055`

## [051] 15D Hessian and unit circle constraint (x₃² + x₄² = 1) (`clean/057.md`)
- **[superseded] 15D naive:** Projected Hessian without −λH_V term (erroneous saddle diagnosis) → `#057` — *Corrected with Lagrangian Hessian in 052*
- **[chosen] I–J (20D):** Lagrangian Hessian + 20D relaxation → S = 332.86 (−51%), Z₂ × Z₂, flat = 8 → `#058`

## [054] 20D V₄ scaling test (α = 0.6471 ≠ 0.5) — OAB anchoring (`clean/061.md`)
- **[superseded] 20D (ℓ=1):** Fixed |OA| = |OB| = 1 breaks scale invariance → `#061` — *Anchoring artifact corrected by releasing ℓ in 055*
- **[chosen] L–M (21D):** Scale-invariant 21D (free ℓ) → α = 0.5000, S = 220.59, index 0 minimum → `#062`

## [056] 21D global minimum verified (30× multi-start, Hessian 20 pos / 0 neg) (`clean/056.md`)
- **[unexplored] N1:** Complete analysis of 056 output (other local minima and 4-polytope comparison)
- **[unexplored] N2:** Release ∠AOB (22D) or move to full 25D edge-length formalism
- **[unexplored] N3:** Couple 21D minimum to EPRL amplitude phase (e^(iγS_Regge))
