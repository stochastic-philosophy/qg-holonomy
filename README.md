# qg-holonomy

**Kvanttigravitaation tutkimusarkisto ja AI-muisti: holonomia → kaarevuus → 4D Regge -lasku.**

Tämä repositorio kokoaa yhteen iteratiivisen, tekoälyavusteisen (DeepSeek + Gemini) ja numeerisesti Google Colabissa verifioidun tutkimusketjun. Lähtökohtana on Penrosen ajatus *"gravitize quantum mechanics, not quantize gravity"* ja erityisesti kysymys siitä, kuinka pitkälle kvanttisysteemien välinen geometrinen vaihe (holonomia) kantaa kohti yleisen suhteellisuusteorian kaarevuutta.

## Pikalinkit (GitHub Pages)

* **Tutkimusarkisto (ihmiselle):** [https://stochastic-philosophy.github.io/qg-holonomy/](https://stochastic-philosophy.github.io/qg-holonomy/)
* **Tilannekuva uudelle AI-keskustelulle:** [`CURRENT_STATE.md`](https://stochastic-philosophy.github.io/qg-holonomy/memory/CURRENT_STATE.md)
* **Koneluettava hakemisto (LLM):** [`llms.txt`](https://stochastic-philosophy.github.io/qg-holonomy/llms.txt) | [`index.json`](https://stochastic-philosophy.github.io/qg-holonomy/memory/index.json)

## Tutkimuksen kaari ja verifioidut löydökset (001–043)

1. **Osa I–II (`001–019`) — Kubiteista gauge-teorioihin:** Massattomien hiukkasten invariantista massasta ja 3–4 kubitin holonomia-toymalleista siirryttiin paikalliseen gauge-rakenteeseen ($\mathbb{Z}_2$ → 2+1D $ISO(2,1)$-Chern–Simons), jossa holonomia $U_v = R(\delta_v)$ ja $S_{\rm CS} = S_{\rm Regge}$ toimivat eksaktisti.
2. **Osa III (`020–028`) — Dimensiohierarkia ja 3+1D:** EPRL-asymptotiikassa ja 4D Regge -laskussa $\delta_t$ on kinemaattinen operaattori mutta ei fysikaalinen observaabeli (Hamiltonin constraint). Rakennettiin ensimmäinen eksakti 4D flat-kolmio $(4,0)$-kirjalla.
3. **Osa IV–V (`029–043`) — Suljettu 14 simplikaation kompleksi ja Colab-verifiointi:**
   * Suljettu 4-kompleksi ($V=8, E=25, F=40, T=35, S=14, \chi=2$) $(2,3)$-sekakirjan ja 9 korjaussimplikaation avulla.
   * **Colab-ajo 1:** $S_{\rm Regge} = 3214.83$ ja **8/40 eksaktisti flat-kolmiota** (kumosi aiemman käsinlaskun 3/40).
   * **Colab-ajo 2:** Kaikki 8 flat-kolmiota säilyivät **88/88** ajossa $(a_j, b_j)$-koordinaattimuutoksissa → flatness on täysin riippumaton $(a_j, b_j)$:stä.
   * **Colab-ajo 3:** $\varphi$-perturbaatioissa (72 ajoa) 6/8 flat-kolmiota säilyi **100 %** (topologinen suojaus) ja 2/8 säilyi **97.2 %**; suurissa muutoksissa ($\varphi_1 - 0.5$, $\varphi_3 + 0.5$) syntyi **2 uutta flat-kolmiota** (kokonaismäärä 8 → 10).

## Repositorion rakenne

```text
├── docs/                  # GitHub Pages -julkaisu (generoituu automaattisesti Colabista)
│   ├── index.html         # Etusivu ja viisiosainen sisällysluettelo
│   ├── llms.txt           # Tekoälyn sisääntuloportti
│   ├── entries/           # Staattiset HTML-sivut (MathJax + highlight.js)
│   └── memory/            # CURRENT_STATE.md, index.json ja siivotut clean/*.md -tiedostot
└── notebooks/             # Google Colab -työkirjat (.ipynb) numeerisiin verifiointeihin
```

## Menetelmä

Jokaisessa vaiheessa erotetaan eksplisiittisesti (1) standardi tunnettu fysiikka, (2) tässä ketjussa johdettu tai numeerisesti verifioitu tulos sekä (3) avoimet kysymykset. Virheelliset käsinlaskut säilytetään arkistossa läpinäkyvyyden vuoksi ja merkitään kumotuiksi myöhempien Colab-ajojen perusteella.

## Lisenssi
Koodi ja Colab-työkirjat on lisensoitu MIT-lisenssillä; tutkimusmuistiinpanot ja tekstit on lisensoitu CC BY 4.0 -lisenssillä.
