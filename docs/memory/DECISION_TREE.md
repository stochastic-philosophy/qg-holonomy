# DECISION TREE — qg-holonomy

**Kattavuus:** 009-056

Tilat: `chosen` (valittu), `unexplored` (avoin paluupiste), `dead_end` (hylätty/este), `superseded` (kumottu/korvattu).

## [009] Tutkimusohjelma (6 suuntaa) (`clean/009.md`)
- **[unexplored] 1:** Relationaalinen metriikka ja geometrinen vaihe (QRF)
- **[unexplored] 2:** Epälineaarisuus relationaalisena koostumuksena
- **[unexplored] 3:** Kvanttikello metriikan lähteenä (Page–Wootters + Zych–Brukner)
- **[unexplored] 4:** Constraint ja osasysteemien aika
- **[chosen] 5:** Vaiheiden yhteensopivuus ja holonomia → kaarevuus → `#010`
- **[unexplored] 6:** Kubitti ja Minkowskin kartio → signatuuriongelma

## [016] Q4f: Projisoidun holonomian epäunitäärisyys (`clean/015.md`)
- **[dead_end] proj:** Naivi projektio P U_loop P (ei ei-triviaalia τ:ta) → `#015` — *Ainoa unitaarinen ratkaisu τ = nπ on triviaali globaali faasi*
- **[chosen] C:** Dressattu holonomia (polaarihajotelma) → LQG-analogia → `#016` — *Paljasti paikallisen gauge-symmetrian tarpeen → Z₂ (018) → ISO(2,1) (019)*

## [019] 2+1D ISO(2,1)-holonomia ja eksakti Regge-reduktio (`clean/018.md`)
- **[unexplored] Q7a:** Miten δ_v kvantittuu 2+1D:ssä (Turaev–Viro / quantum groups)?
- **[chosen] Q7b:** Siirtymä 3+1D:hen (4-simplikaatio, Ashtekar, EPRL) → `#019`
- **[unexplored] Q7c:** Silta ISO(2,1)-holonomian ja kubittimallin korrelaatioetäisyyden välillä

## [022] EPRL-amplitudin asymptotiikka (S = γ Σ j δ) (`clean/021.md`)
- **[unexplored] A (Q7b3′):** Prefaktorin N_σ ja Hessian determinantin lasku säännölliselle 4-simplikaatiolle
- **[dead_end] B (Q7b4′/Q7b5′):** Itse-duaali raja γ → i (tuleeko δ_t:stä eksakti?) → `#022` — *Rikkoo unitaarisuuden: eksponentiaalinen kasvu e^(±S_0), ei Regge-vaihetta*
- **[chosen] Q7b10:** Onko δ_t operaattori kinemaattisesti vs. fysikaalisesti? → `#023`

## [028] (4,0)-kirja: ensimmäinen eksakti 4D flat-kolmio (`clean/027.md`)
- **[chosen] A (Q7b24):** Sekatapauksen (2,3)-kirja (2 × π/2 + 3 × π/3 = 2π) → `#029`
- **[unexplored] B (Q7b25):** Kaksi flat-kolmiota: kahden 4-simplikaation kirjan liimaaminen yhteen
- **[unexplored] Q7b26:** Täysin flat 4D-triangulaatio (Brewin–Gentle)
- **[unexplored] Q7b27:** Flat EPRL -raja (kaikki δ_t = 0)

## [030] Q7b24: Naivi paikallinen korjaus degeneroituu 2-tasossa (`clean/030.md`)
- **[chosen] A:** P_j:t 3D:ssä: (a_j, b_j)-siirto purkaa degeneraation → 9 korjausta → `#031`
- **[unexplored] B:** Täysin eri konstruktio: rakenna suoraan 4-pallon monistotriangulaatio
- **[unexplored] C:** Hyväksy pseudomonisto sellaisenaan

## [032] Suljettu 14 simplikaation 4-kompleksi (χ = 2) (`clean/032.md`)
- **[chosen] Q7b28/29:** Topologiaverifiointi: Betti [1,0,0,0,1] ja kaikki 8 kärkilinkkiä S³ (ratkaistu 046) → `#049`
- **[chosen] Q7b30:** Muiden 39 kolmion δ-arvot (käsinlasku 033–037 → Colab 038) → `#038` — *Käsinlasku (033–036) kumottiin Colab-ajolla (038): 8/40 flat, ei 3/40*
- **[unexplored] Q7b31:** Onko pienempi suljettu konfiguraatio (< 14 simplikaatiota) mahdollinen?

## [038] Colab-ajo 1: 8/40 flat-kolmiota ja S_Regge = 3214.83 (`clean/038.md`)
- **[chosen] Q7b30⁸⁗:** (a_j, b_j)-herkkyystesti 88/88 (039) → φ-perturbaatiot 72 ajoa (040) → `#040`
- **[unexplored] Q7b30⁸⁵:** Kontinuontirajan skaalaus ℓ_e → 0

## [040] Colab-ajo 3: Topologinen flatness ja 2 uutta flat-kolmiota (`clean/040.md`)
- **[chosen] A+B:** Tunnista uudet flatit + 1D/2D-skannaus (044–045) → 3 hierarkiatasoa → `#045`

## [046] Topologiaverifiointi (C): Kompleksi on eksaktisti S⁴ (`clean/049.md`)
- **[dead_end] D (Λ=0):** Vapaa Regge-minimointi (Λ = 0) → degeneraatiot (3D-prisma, P₄=P₅) → `#051` — *S⁴:llä ei ole Ricci-flat-metriikkaa*
- **[dead_end] E (S_Λ):** Λ-laajennettu S_Regge − 2ΛV₄ ilman tilavuusrajoitetta → karkaa / satula → `#052` — *Pyöreä S⁴ on S_Λ:n satula konformimoodin takia*
- **[chosen] F (V₄ vakio):** Kanoninen kiinteän 4-tilavuuden minimointi (15D) → `#055`

## [051] 15D-Hessian ja yksikköympyrärajoite (x₃² + x₄² = 1) (`clean/057.md`)
- **[superseded] 15D naive:** Projisoitu Hessian ilman −λH_V-termiä (virheellinen satuladiagnoosi) → `#057` — *Korjattu Lagrangen Hessianilla kohdassa 052*
- **[chosen] I–J (20D):** Lagrangen Hessian + 20D-vapautus → S = 332.86 (−51 %), Z₂ × Z₂, flat = 8 → `#058`

## [054] 20D V₄-skaalaustesti (α = 0.6471 ≠ 0.5) — OAB-ankkurointi (`clean/061.md`)
- **[superseded] 20D (ℓ=1):** Kiinteä |OA| = |OB| = 1 rikkoo skaalainvarianssin → `#061` — *Ankkurointiartefakti korjattiin vapauttamalla ℓ kohdassa 055*
- **[chosen] L–M (21D):** Skaalainvariantti 21D (vapaa ℓ) → α = 0.5000, S = 220.59, index 0 minimi → `#062`

## [056] 21D globaali minimi verifioitu (30× multi-start, Hessian 20 pos / 0 neg) (`clean/056.md`)
- **[unexplored] N1:** Analysoi 056-tuloste loppuun (muut lokaalit minimit ja 4-polytooppivertailu)
- **[unexplored] N2:** Vapauta ∠AOB (22D) tai siirry täyteen 25D särmäpituusformalismiin
- **[unexplored] N3:** Kytke 21D-minimi EPRL-amplitudin vaiheeseen (e^(iγS_Regge))
