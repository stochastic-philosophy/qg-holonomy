# DECISION_TREE — Tutkimuspolku ja haarautumiskohdat

Lähde: `decision_tree.json`. Tila: `[VALITTU]`, `[TUTKIMATTA]`, `[UMPIKUJA]`, `[KUMOTTU]`.

## 009 (009-tone-setting.md) — Tutkimusohjelma (6 suuntaa)
  ├── [TUTKIMATTA] 1: Relationaalinen metriikka ja geometrinen vaihe (QRF)
  ├── [TUTKIMATTA] 2: Epälineaarisuus relationaalisena koostumuksena
  ├── [TUTKIMATTA] 3: Kvanttikello metriikan lähteenä (Page–Wootters + Zych–Brukner)
  ├── [TUTKIMATTA] 4: Constraint ja osasysteemien aika
  ├── [VALITTU → 010] 5: Vaiheiden yhteensopivuus ja holonomia → kaarevuus
  └── [TUTKIMATTA] 6: Kubitti ja Minkowskin kartio → signatuuriongelma

## 016 (016.md) — Q4f: Projisoidun holonomian epäunitäärisyys
  ├── [UMPIKUJA → 016] proj: Naivi projektio P U_loop P (ei ei-triviaalia τ:ta) (Ainoa unitaarinen ratkaisu τ = nπ on triviaali globaali faasi)
  └── [VALITTU → 017] C: Dressattu holonomia (polaarihajotelma) → LQG-analogia (Paljasti paikallisen gauge-symmetrian tarpeen → Z₂ (018) → ISO(2,1) (019))

## 019 (019.md) — 2+1D ISO(2,1)-holonomia ja eksakti Regge-reduktio
  ├── [TUTKIMATTA] Q7a: Miten δ_v kvantittuu 2+1D:ssä (Turaev–Viro / quantum groups)?
  ├── [VALITTU → 020] Q7b: Siirtymä 3+1D:hen (4-simplikaatio, Ashtekar, EPRL)
  └── [TUTKIMATTA] Q7c: Silta ISO(2,1)-holonomian ja kubittimallin korrelaatioetäisyyden välillä

## 022 (022.md) — EPRL-amplitudin asymptotiikka (S = γ Σ j δ)
  ├── [TUTKIMATTA] A (Q7b3′): Prefaktorin N_σ ja Hessian determinantin lasku säännölliselle 4-simplikaatiolle
  ├── [UMPIKUJA → 023] B (Q7b4′/Q7b5′): Itse-duaali raja γ → i (tuleeko δ_t:stä eksakti?) (Rikkoo unitaarisuuden: eksponentiaalinen kasvu e^(±S_0), ei Regge-vaihetta)
  └── [VALITTU → 024] Q7b10: Onko δ_t operaattori kinemaattisesti vs. fysikaalisesti?

## 028 (028.md) — (4,0)-kirja: ensimmäinen eksakti 4D flat-kolmio
  ├── [VALITTU → 029] A (Q7b24): Sekatapauksen (2,3)-kirja (2 × π/2 + 3 × π/3 = 2π)
  ├── [TUTKIMATTA] B (Q7b25): Kaksi flat-kolmiota: kahden 4-simplikaation kirjan liimaaminen yhteen
  ├── [TUTKIMATTA] Q7b26: Täysin flat 4D-triangulaatio (Brewin–Gentle)
  └── [TUTKIMATTA] Q7b27: Flat EPRL -raja (kaikki δ_t = 0)

## 030 (030.md) — Q7b24: Naivi paikallinen korjaus degeneroituu 2-tasossa
  ├── [VALITTU → 031] A: P_j:t 3D:ssä: (a_j, b_j)-siirto purkaa degeneraation → 9 korjausta
  ├── [TUTKIMATTA] B: Täysin eri konstruktio: rakenna suoraan 4-pallon monistotriangulaatio
  └── [TUTKIMATTA] C: Hyväksy pseudomonisto sellaisenaan

## 032 (032.md) — Suljettu 14 simplikaation 4-kompleksi (χ = 2)
  ├── [VALITTU → 048] Q7b28/29: Topologiaverifiointi: Betti [1,0,0,0,1] ja kaikki 8 kärkilinkkiä S³ (ratkaistu 048)
  ├── [VALITTU → 038] Q7b30: Muiden 39 kolmion δ-arvot (käsinlasku 033–037 → Colab 038–040) (Käsinlasku (033–036) kumottiin Colab-ajolla (039–040): 8/40 flat, ei 3/40)
  └── [TUTKIMATTA] Q7b31: Onko pienempi suljettu konfiguraatio (< 14 simplikaatiota) mahdollinen?

## 040 (040-(039-konsolituloste_01-analyysi).md) — Colab-ajo 1: 8/40 flat-kolmiota ja S_Regge = 3214.83
  ├── [VALITTU → 041] Q7b30⁸⁗: (a_j, b_j)-herkkyystesti 88/88 → φ-perturbaatiot 72 ajoa (041–043)
  └── [TUTKIMATTA] Q7b30⁸⁵: Kontinuontirajan skaalaus ℓ_e → 0

## 043 (043-(042-konsolituloste_01-analyysi).md) — Colab-ajo 3: Topologinen flatness ja 2 uutta flat-kolmiota
  └── [VALITTU → 046] A+B: Tunnista uudet flatit + 1D/2D-skannaus (046–047) → 3 hierarkiatasoa

## 048 (048-koodi-konsolituloste-analyysi+049-koodi.md) — Topologiaverifiointi (C): Kompleksi on eksaktisti S⁴
  ├── [UMPIKUJA → 049] D (Λ=0): Vapaa Regge-minimointi (Λ = 0) → degeneraatiot (3D-prisma, P₄=P₅) (S⁴:llä ei ole Ricci-flat-metriikkaa)
  ├── [UMPIKUJA → 050] E (S_Λ): Λ-laajennettu S_Regge − 2ΛV₄ ilman tilavuusrajoitetta → karkaa / satula (Pyöreä S⁴ on S_Λ:n satula konformimoodin takia)
  └── [VALITTU → 051] F (V₄ vakio): Kanoninen kiinteän 4-tilavuuden minimointi (15D)

## 053 (053-koodi-konsolituloste-analyysi+054-koodi.md) — 15D-Hessian ja yksikköympyrärajoite (x₃² + x₄² = 1)
  ├── [KUMOTTU → 053] 15D naive: Projisoitu Hessian ilman −λH_V-termiä (virheellinen satuladiagnoosi) (Korjattu Lagrangen Hessianilla kohdassa 054)
  └── [VALITTU → 054] I–J (20D): Lagrangen Hessian + 20D-vapautus → S = 332.86 (−51 %), Z₂ × Z₂, flat = 8

## 056 (056-koodi-konsolituloste-analyysi+057-koodi.md) — 20D V₄-skaalaustesti (α = 0.6471 ≠ 0.5) — OAB-ankkurointi
  ├── [KUMOTTU → 056] 20D (ℓ=1): Kiinteä |OA| = |OB| = 1 rikkoo skaalainvarianssin (Ankkurointiartefakti korjattiin vapauttamalla ℓ kohdassa 057)
  └── [VALITTU → 057] L–M (21D): Skaalainvariantti 21D (vapaa ℓ) → α = 0.5000, S = 220.59, index 0 minimi

## 058 (058-koodi-konsolituloste.md) — 21D globaali minimi verifioitu (30× multi-start, Hessian 20 pos / 0 neg)
  ├── [TUTKIMATTA] N1: Analysoi 058-tuloste loppuun (muut lokaalit minimit ja 4-polytooppivertailu)
  ├── [TUTKIMATTA] N2: Vapauta ∠AOB (22D) tai siirry täyteen 25D särmäpituusformalismiin
  └── [TUTKIMATTA] N3: Kytke 21D-minimi EPRL-amplitudin vaiheeseen (e^(iγS_Regge))
