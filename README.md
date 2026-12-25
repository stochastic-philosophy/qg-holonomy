# qg-holonomy

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Tutkimusarkisto-6ea8fe)](https://stochastic-philosophy.github.io/qg-holonomy/)
[![Code License: MIT](https://img.shields.io/badge/Code%20License-MIT-yellow.svg)](LICENSE)
[![Content License: CC BY 4.0](https://img.shields.io/badge/Content%20License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

**Kvanttigravitaation tutkimusarkisto ja AI-muisti: holonomia → kaarevuus → 4D Regge -lasku.**

Tämä repositorio kokoaa yhteen iteratiivisen, tekoälyavusteisen (DeepSeek + Gemini) ja numeerisesti Google Colabissa verifioidun tutkimusketjun. Lähtökohtana on Penrosen ajatus *"gravitize quantum mechanics, not quantize gravity"* ja erityisesti kysymys siitä, kuinka pitkälle kvanttisysteemien välinen geometrinen vaihe (holonomia) kantaa kohti yleisen suhteellisuusteorian kaarevuutta.

## Pikalinkit (GitHub Pages)

- **Tutkimusarkisto (ihmiselle):** [https://stochastic-philosophy.github.io/qg-holonomy/](https://stochastic-philosophy.github.io/qg-holonomy/)
- **Päätöspuu ja avoimet paluupisteet:** [`tree.html`](https://stochastic-philosophy.github.io/qg-holonomy/tree.html) | [`DECISION_TREE.md`](https://stochastic-philosophy.github.io/qg-holonomy/memory/DECISION_TREE.md)
- **Tilannekuva uudelle AI-keskustelulle:** [`CURRENT_STATE.md`](https://stochastic-philosophy.github.io/qg-holonomy/memory/CURRENT_STATE.md)
- **Koneluettava hakemisto (LLM):** [`llms.txt`](https://stochastic-philosophy.github.io/qg-holonomy/llms.txt) | [`index.json`](https://stochastic-philosophy.github.io/qg-holonomy/memory/index.json)

## Tutkimuksen kaari ja verifioidut löydökset (001–056)

1. **Osa I–II (`001–019`) — Kubiteista gauge-teorioihin:** Massattomien hiukkasten invariantista massasta ja 3–4 kubitin holonomia-toymalleista siirryttiin paikalliseen gauge-rakenteeseen ($\mathbb{Z}_2$ → 2+1D $ISO(2,1)$-Chern–Simons), jossa holonomia $U_v = R(\delta_v)$ ja $S_{\rm CS} = S_{\rm Regge}$ toimivat eksaktisti.
2. **Osa III (`020–028`) — Dimensiohierarkia ja 3+1D:** EPRL-asymptotiikassa ja 4D Regge -laskussa $\delta_t$ on kinemaattinen operaattori mutta ei fysikaalinen observaabeli (Hamiltonin constraint). Rakennettiin ensimmäinen eksakti 4D flat-kolmio $(4,0)$-kirjalla.
3. **Osa IV–V (`029–041`) — Suljettu 14 simplikaation kompleksi ja Colab-verifiointi:**
   - Suljettu 4-kompleksi ($V=8, E=25, F=40, T=35, S=14, \chi=2$) $(2,3)$-sekakirjan ja 9 korjaussimplikaation avulla.
   - **Colab-ajot (`qg_038–qg_040`):** Peruskonfiguraatiolla $S_{\rm Regge} = 3214.83$ ja **8/40 eksaktisti flat-kolmiota** (kumosi aiemman käsinlaskun 3/40). Flatness osoittautui täysin riippumattomaksi $(a_j, b_j)$-koordinaateista (88/88 ajoa) ja pääosin topologisesti suojatuksi $\varphi$-perturbaatioissa (72 ajoa).
4. **Osa VI (`042–056`) — $S^4$-verifiointi, 15D/20D-optimoinnit ja 21D-itsesimilaarisuus:**
   - **2D-flatness-maisema (`044–045`):** Löydettiin kaksi universaalia 1D-rajaa ($-0.44919$, $+0.50174$) ja kolme flatnessin hierarkiatasoa $(\varphi_1, \varphi_3)$-avaruudessa.
   - **Eksakti $S^4$-topologiaverifiointi (`046`):** Betti-luvut $[1,0,0,0,1]$, $\partial\circ\partial=0$, kaikki 8 kärkilinkkiä $S^3$ ja 40 kolmiolinkkiä $S^1$ $\implies$ **kompleksi on eksaktisti $S^4$**.
   - **Kanoninen kiinteän $V_4$:n optimointi (`047–054`):** $\Lambda=0$ ja rajoittamaton $S_\Lambda$ johtivat degeneraatioihin; kiinteän 4-tilavuuden formulaatiossa 15D-yksikköympyrärajoitteen ($x_3^2+x_4^2=1$) purku 20D:hen pudotti $S$:n $-51\%$ ($676.78 \to 332.86$) ja paljasti emergentti $Z_2 \times Z_2$-symmetrian.
   - **21D-läpimurto (`055–056`):** OAB-ankkuroinnin ($\ell=1$) vapauttaminen palautti **täydellisen 4D-itsesimilaarisuuden** viiden numeron tarkkuudella ($\alpha = 0.5000$, $\beta = 0.2500$, $\Lambda_{\rm eff}\sqrt{V_4} = 13.2054$). 30× multi-start ja 21D Lagrangen Hessian (20 pos / 0 neg, index 0) vahvistivat ainutlaatuisen globaalin minimin ($S = 220.5925$, $\ell = 2.7729$, `max/min`-särmäsuhde $1.71$, pysyvä `flat = 8` eli kaikki 6/6 AB-kolmiota).

## Repositorion rakenne

```text
.
├── docs/                  # GitHub Pages -julkaisu (generoituu automaattisesti Colabista)
│   ├── index.html         # Etusivu ja kuusiosainen sisällysluettelo
│   ├── tree.html          # Klikattava Mermaid-päätöspuu ja avoimet paluupisteet
│   ├── llms.txt           # Tekoälyn sisääntuloportti
│   ├── assets/            # CSS-tyylit ja favicon
│   ├── entries/           # Staattiset HTML-sivut (MathJax + highlight.js)
│   └── memory/            # CURRENT_STATE.md, DECISION_TREE.md, index.json ja clean/*.md
├── notebooks/             # Google Colab -työkirjat (qg_038 – qg_056, 1:1 merkintänumerointi)
├── LICENSE                # MIT-lisenssi ohjelmistokoodille
└── README.md
```

## Menetelmä

Jokaisessa vaiheessa erotetaan eksplisiittisesti (1) standardi tunnettu fysiikka, (2) tässä ketjussa johdettu tai numeerisesti verifioitu tulos sekä (3) avoimet kysymykset. Virheelliset käsinlaskut ja parametrisointiartefaktit säilytetään arkistossa läpinäkyvyyden vuoksi ja merkitään kumotuiksi tai korjatuiksi myöhempien Colab-ajojen perusteella.

## Viittaaminen (Citation)

Jos hyödynnät tämän repositorion tekstiä, analyysejä, päätöspuuta tai Colab-työkirjoja, viittaa lähteeseen esimerkiksi seuraavasti:

> Arvilommi, L. (2026). *qg-holonomy — Kvanttigravitaation tutkimusarkisto ja AI-muisti*. GitHub. https://github.com/stochastic-philosophy/qg-holonomy

## Lisenssit (Dual Licensing)

Tämä repositorio käyttää kaksoislisensointia, jotta sekä lähdekoodin että tieteellisen sisällön avoin jatkokäyttö olisi yksiselitteistä ja juridisesti selkeää:

### 1. Ohjelmistokoodi ja työkirjat — MIT License
Kaikki repositorion ohjelmistokoodi — mukaan lukien skriptit, sivustogeneraattori, HTML/CSS/JavaScript-pohjat sekä Python- ja Google Colab -työkirjat (`notebooks/`, `docs/assets/`, `*.py`, `*.ipynb`) — on lisensoitu **MIT-lisenssillä**. Katso tarkemmat ehdot tiedostosta [`LICENSE`](LICENSE).

### 2. Tieteellinen sisältö, teksti ja kaaviot — CC BY 4.0
Kaikki repositorion alkuperäinen tekstisisältö, tutkimusmerkinnät, analyysit, yhteenvedot, tilannekuvat, päätöspuut ja dokumentaatio (`README.md`, `docs/memory/*`, `docs/entries/*`, `docs/tree.html`, `docs/llms.txt`) on lisensoitu kansainvälisellä **[Creative Commons Nimeä 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)** -lisenssillä.

[![CC BY 4.0](https://licensebuttons.net/l/by/4.0/88x31.png)](https://creativecommons.org/licenses/by/4.0/)

Voit vapaasti:
- **Jakaa** — kopioida ja levittää aineistoa missä tahansa välineessä ja muodossa.
- **Muunnella** — remiksata, muokata ja luoda uutta aineiston pohjalta missä tahansa tarkoituksessa, myös kaupallisesti.

Seuraavin ehdoin:
- **Nimeä (Attribution)** — Sinun on mainittava tekijä (*Lauri Arvilommi*), lisättävä linkki lisenssiin ja ilmoitettava, jos olet tehnyt muutoksia.
