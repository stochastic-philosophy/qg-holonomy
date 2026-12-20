# CURRENT_STATE — Kvanttigravitaatiotutkimus (001–056)

**Tarkoitus:** Tämä tiedosto on uuden keskustelun käynnistysmuisti. Se sisältää verifioidun tilannekuvan, aktiivisen 4D-kompleksin tarkan määritelmän, kumotut väitteet sekä välittömät seuraavat askeleet.
**Päivitetty:** Vaiheen `056` jälkeen
**Koko arkiston hakemisto:** `https://stochastic-philosophy.github.io/qg-holonomy/llms.txt`
**Päätöspuu:** `https://stochastic-philosophy.github.io/qg-holonomy/memory/DECISION_TREE.md`

---

## 1. Työskentelyperiaatteet (jatka samalla linjalla)

1. **Erota aina kolme tasoa:** (i) standardi tunnettu fysiikka (GR, LQG, Regge, spin foam), (ii) tässä ketjussa eksplisiittisesti laskettu/verifioitu tulos, (iii) avoin kysymys.
2. **Kaikki 40 kolmion laskut ja optimoinnit Colabissa:** Ei käsinlaskua koko kompleksille; koodi → konsolituloste → analyysi.
3. **Säilytä falsifioiva ote:** Paljasta ja pura parametrisointiartefaktit systemaattisesti; negatiiviset tulokset ovat arvokkaita rakennetuloksia.

---

## 2. Teoreettinen kaari lyhyesti (001–041)

* **Lähtökohta ja gauge-siirtymä (`001–019`):** Massattomien hiukkasten invariantista massasta ja kubittien holonomia-toymalleista siirryttiin paikalliseen gauge-rakenteeseen ($\mathbb{Z}_2$ → 2+1D $ISO(2,1)$-Chern–Simons), jossa $U_v = R(\delta_v)$ ja $S_{\rm CS} = S_{\rm Regge}$ eksaktisti.
* **3+1D ja EPRL (`020–028`):** 3+1D:ssä $\delta_t$ on kinemaattinen operaattori mutta ei fysikaalinen observaabeli (Hamiltonin constraint). EPRL-asymptotiikassa $S = \gamma\sum_f j_f\delta_f$ on semiclassical; $\gamma \to i$ rikkoo unitaarisuuden. Ensimmäinen eksakti 4D flat-kolmio saatiin $(4,0)$-kirjalla (`028`).
* **Suljettu 14 simplikaation 4-kompleksi (`029–041`):** $(2,3)$-sekakirja + 3D-siirto $(a_j, b_j)$ + 9 korjaussimplikaatiota. Colab-verifiointi (`038–040`, työkirjat `qg_038`–`qg_040`) osoitti peruskonfiguraatiolla $S_{\rm Regge} = 3214.83$ ja **8/40 flat-kolmiota**, joiden flatness on täysin riippumaton $(a_j, b_j)$-koordinaateista (88/88) ja pääosin topologisesti suojattu $\varphi$-perturbaatioilta (72 ajoa).

---

## 3. Aktiivinen 4D-kompleksi — Eksaktisti verifioitu $S^4$ (`046`)

* **f-vektori ja topologia (`046`, notebook `qg_046`):** $V=8, E=25, F=40, T=35, S=14 \implies \chi = 2$.
* **Eksaktit todistukset:** $\partial_k \circ \partial_{k+1} = 0$, jokainen 35 tetraedrista tasan 2 simplikaatiossa, Betti-luvut **$[1, 0, 0, 0, 1]$**, Poincarén duaalisuus, yhtenäinen, **kaikki 8 kärkilinkkiä $S^3$** ja **kaikki 40 kolmiolinkkiä $S^1$** $\implies$ **kompleksi on eksaktisti $S^4$**.

### 14 kpl 4-simplikaatioita (eksakti lista koodia varten)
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

### Skaalainvariantti 21D-parametrisaatio (`055–056`)
* `O = (0, 0, 0, 0)`, `A = (ell, 0, 0, 0)`, `B = (0, ell, 0, 0)` (vapaa skaalaparametri $\ell > 0$).
* `P1..P5` vapaat 4D-koordinaatit ($5 \times 4 = 20$ vapausastetta) $\implies$ yhteensä **21 vapausastetta** (joista 1 on $SO(2)$-kiertogauge $(x_3, x_4)$-tasossa).

---

## 4. Colab-verifioidut tulokset (`044–056`)

1. **Flatness-maisema $(\varphi_1, \varphi_3)$-avaruudessa (`044–045`, notebooks `qg_044`–`qg_045`):**
   * `phi1 - 0.5` ja `phi3 + 0.5` aktivoivat täsmälleen samat 4 uutta flatia (`(A,O,P4)`, `(B,O,P4)`, `(O,P1,P4)`, `(O,P3,P4)`).
   * Kaksi universaalia 1D-rajaa (`-0.44919` ja `+0.50174`) ja 2D-flatnessin 3 hierarkiatasoa: 2 aina flat, 15 2D-aluetta/puolitasoa, 1D-viiva `(P1,P3,P4)` ja 3 tangenssipistettä.
2. **Regge-stationaarisuus ja kanoninen volyymirajoite (`047–052`, notebooks `qg_047`–`qg_052`):**
   * $\Lambda = 0$ pakenee degeneraatteihin ($S^4$:llä ei ole Ricci-flat-metriikkaa).
   * Rajaamaton $S_\Lambda = S_{\rm Regge} - 2\Lambda V_4$ pakenee äärettömyyteen (pyöreä $S^4$ on $S_\Lambda$:n satula).
   * Kiinteän 4-tilavuuden formulaatiossa ($\min S_{\rm Regge}$ ehdolla $\sum V_4 = V_{\rm target}$) 15D-yksikköympyrärajoite ($x_3^2+x_4^2=1$) oli artefakti; vapauttaminen **20D:hen** pudotti $S$:n $-51\%$ ($676.78 \to 332.86$) ja paljasti emergentti $Z_2 \times Z_2$-symmetrian.
3. **LÄPIMURTO — 21D skaalainvariantti globaali minimi (`055–056`, notebooks `qg_055`–`qg_056`):**
   * Vapauttamalla OAB-kolmion ankkurointi ($\ell$ vapaaksi) saavutettiin **täydellinen 4D-itsesimilaarisuus** viiden numeron tarkkuudella:
     * $S_{\rm Regge} \propto V_4^{\alpha}$, **$\alpha = 0.5000$** ($S/\sqrt{V_4} = 52.821652$)
     * $\ell \propto V_4^{\beta}$, **$\beta = 0.2500$** ($\ell/V_4^{1/4} = 1.356874$)
     * **$\Lambda_{\rm eff}\sqrt{V_4} = 13.205413$** (vakio kaikilla $V_4$:llä, $\text{std/mean} = 0.0000$; noin $1.98\times$ sileän $S^4$:n $3\pi/\sqrt{2} \approx 6.664$)
   * **30× multi-start ja Lagrangen Hessian (`056`):** 15/30 starttia konvergoi globaaliin minimiin ($V_4 = 17.440436$):
     * **$S_{\rm Regge} = 220.592452$**, **$\ell = 2.772865$**, $\Lambda_{\rm eff} = 3.162083$
     * **KKT-residuaali:** $\|\nabla S - \lambda\nabla V\| = 3.8555 \times 10^{-6}$
     * **Tangentti-Hessian:** **20 pos / 0 neg** (+ 1 $SO(2)$-nollamoodi $-4.84 \times 10^{-15}$) $\implies$ **AITO LOKAALIMINIMI (index 0)**.
   * **Geometria:** 12 uniikkia särmäpituutta (`min = 2.2950`, `max = 3.9214`, `max/min = 1.7087`), emergentti **$Z_2 \times Z_2$**-symmetria ($P_2 \leftrightarrow P_5$, $P_3 \leftrightarrow P_4$ sekä $x_1 = x_2 \Rightarrow A \leftrightarrow B$).
   * **Pysyvä `flat = 8` -rakenne:** kaikki 6/6 $AB$-särmän kolmiota `(A,B,O), (A,B,P1..P5)` + `(O,P1,P3), (O,P1,P4)`.

---

## 5. Kumotut ja korjatut väitteet (ÄLÄ palaa näihin)

* **KUMOTTU (`034–036` → `038`):** Käsinlasku väitti flat-kolmioita olevan 3/40. Oikea arvo peruskonfiguraatiolla on **8/40**.
* **KORJATTU (`051` → `052`):** 15D-Hessianin satuladiagnoosi johtui puuttuvasta $-\lambda H_V$-termistä; oikea Lagrangen Hessian on $H_L = H_S - \lambda H_V$.
* **KORJATTU (`052–054` → `055`):** 20D-skaalauspoikkeama ($\alpha = 0.6471$) ja korkeampi toiminto ($S = 332.86$) olivat kiinteän $|OA|=|OB|=1$-ankkuroinnin artefakteja. 21D antaa $\alpha = 0.5000$ ja $S = 220.5925$.

---

## 6. Välittömät seuraavat askeleet (jatka tästä)

* **(N1) Analysoi `056`-konsolituloste:** Käy läpi 30× multi-startin muut lokaalit minimit ($S = 220.65 \dots 231.84$), 12 särmäpituuden geometria sekä 4-polytooppivertailu.
* **(N2) Vapauta loput upotusrajoitteet (22D / täysi 25D särmäpituusformalismi):** Testaa, pysyykö 21D-globaaliminimi ($S/\sqrt{V_4} = 52.8217$, `flat = 8`) minimina myös silloin, kun $A$:n ja $B$:n välinen kulma ($\angle AOB = 90^\circ$) vapautetaan tai siirrytään suoraan 25 särmäpituuteen (ilman $\mathbb{R}^4$-upotusrajoitetta).
* **(N3) Yhteys kvanttiamplitudiin (EPRL):** Arvioi, mitä 21D-minimin $S_{\rm Regge}$- ja `flat = 8` -rakenne merkitsee EPRL-amplitudin vaiheen ($e^{i\gamma S_{\rm Regge}}$) ja semiclassical-dominanssin kannalta.