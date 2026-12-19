# CURRENT_STATE — Kvanttigravitaatiotutkimus (001–043)

**Tarkoitus:** Tämä tiedosto on uuden keskustelun käynnistysmuisti. Se sisältää verifioidun tilannekuvan, aktiivisen 4D-geometrian tarkan määritelmän, kumotut väitteet sekä välittömät seuraavat askeleet.  
**Päivitetty:** Vaiheen `043` jälkeen  
**Koko arkiston hakemisto:** `[https://stochastic-philosophy.github.io/kvanttigravitaatio/llms.txt](https://stochastic-philosophy.github.io/kvanttigravitaatio/llms.txt)`

---

## 1. Työskentelyperiaatteet (jatka samalla linjalla)

1. **Erota aina kolme tasoa:** (i) standardi tunnettu fysiikka (GR, LQG, Regge, spin foam), (ii) tässä ketjussa eksplisiittisesti laskettu/verifioitu tulos, (iii) avoin kysymys.
2. **Ei käsinlaskua 40 kolmiolle:** Kaikki koko kompleksin kattavat $\delta_T$-, $S_{\rm Regge}$- ja topologiatarkistukset tehdään itsenäisellä Python-koodilla Google Colabissa.
3. **Säilytä falsifioiva ote:** Negatiiviset tulokset ovat arvokkaita rakennetuloksia, eivät virheitä joita pitäisi peitellä.

---

## 2. Teoreettinen kaari lyhyesti (001–028)

* **Lähtökohta (`001–009`):** Kahden vastakkaisiin suuntiin liikkuvan massattoman hiukkasen invariantti massa $M_{\rm sys} > 0$ on systeemin kollektiivinen, relationaalinen ominaisuus. Valittiin tutkimuslinjaksi **holonomia → kaarevuus** (Penrosen *"gravitize quantum mechanics"* -hengessä).
* **Kubittimalleista gauge-teorioihin (`010–019`):** 3–4 kubitin toy-malleissa projisoitu holonomia $P U_{\rm loop} P$ ei ollut unitaarinen eikä dressaus kanoninen ilman paikallista gauge-symmetriaa. Siirtymä $\mathbb{Z}_2$-hilagauge-teoriaan ja **2+1D $ISO(2,1)$-Chern–Simons-teoriaan** antoi eksaktin tuloksen: $U_v = R(\delta_v)$ ja $S_{\rm CS} = S_{\rm Regge}$.
* **Dimensiohierarkia (`020–025`):** 3+1D:ssä (EPRL spin foam) $\delta_t$ on kinemaattinen operaattori mutta ei fysikaalinen observaabeli (Hamiltonin constraint $H\vert{}\Psi\rangle=0$, ei diff-invariantti). EPRL-asymptotiikassa $S = \gamma \sum_f j_f \delta_f$ on vain semiclassical; raja $\gamma \to i$ rikkoo unitaarisuuden ($e^{\pm S_0}$). Ero 2+1D:n ja 3+1D:n välillä johtuu Hamiltonin constraintin olemassaolosta.
* **4D Regge -jatkuvuusraja ja ensimmäinen flat-kolmio (`026–028`):** Säännöllisillä 4-simplikaatioilla $\theta = \arccos(1/4)$ ei anna tasaista avaruutta ($2\pi/\theta \approx 4.767$). Ensimmäinen eksakti flat-kolmio saatiin 4 suorakulmaisella 4-simplikaatiolla $(4,0)$-kirjana kolmion $t$ ympäri ($\delta_t = 0$), mutta kaikki muut 24 kolmiota jäivät ei-flateiksi.

---

## 3. Aktiivinen 4D-kompleksi (029–043)

Rakennettiin $(2,3)$-sekakirja kolmion $t=(O,A,B)$ ympärille (`029`), siirrettiin $P_j$-kärjet pois normaalitasosta $(a_j, b_j)$-koordinaateilla degeneraation purkamiseksi (`030–031`) ja lisättiin 9 korjaussimplikaatiota (`032`).

### Kombinatoriikka
* **Luvut:** $V = 8$, $E = 25$, $F = 40$, $T = 35$, $S = 14 \implies \chi = 2$ ($S^4$-yhteensopiva).
* **Reuna:** Ei reunatetraedreja (suljettu 4-pseudomonisto; tarkistetut särmälinkit $S^2$, kärjen $O$ linkki $\chi=0$).
* **Kärjet (8 kpl):** `O=(0,0,0,0)`, `A=(1,0,0,0)`, `B=(0,1,0,0)` sekä $j=1\dots 5$:
  $$P_j = (a_j,\ b_j,\ \cos\varphi_j,\ \sin\varphi_j)$$
* **Perusparametrit:** $a_j = b_j = j^3 = (1, 8, 27, 64, 125)$ ja $\varphi = (0,\ \pi/2,\ \pi,\ 4\pi/3,\ 5\pi/3)$.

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

---

## 4. Colab-verifioidut tulokset (039–043)

1. **Täysi 40 kolmion spektri (`039–040`, notebook `01`):**
   * $S_{\rm Regge} = \sum_T \delta_T A_T = 3214.8268$ ($\approx 229.6$ per simplikaatio).
   * **Eksaktisti flateja kolmioita ($\delta_T = 0$) on 8/40 (20 %):**
     * $AB$-perhe: `(A,B,O)=t`, `(A,B,P2)`, `(A,B,P3)`
     * $P_5/P_1$-perhe: `(A,O,P5)`, `(B,O,P5)`, `(O,P1,P3)`, `(O,P1,P5)`, `(O,P4,P5)`
   * **Lähes-flateja ($0 < |\delta_T| < 0.1$):** `(A,B,P1)` ($-0.0115$), `(O,P1,P4)` ($+0.0380$), `(O,P3,P4)` ($+0.0440$), `(O,P2,P3)` ($+0.1004$).
   * **Suurimmat kontribuutiot:** `(A,P1,P5)` ja `(B,P1,P5)` ($\delta \approx +5.22$, $\delta A \approx +561.6$ kumpikin).

2. **$(a_j, b_j)$-koordinaatti-invarianssi (`041–042`, notebook `02`):**
   * **88/88 ajoa (100 %):** Kaikki 8 flat-kolmiota säilyivät jokaisessa yhden koordinaatin perturbaatiossa ($\pm 1\%, \pm 5\%, \pm 10\%$), potenssilaeissa $j^{1.5}\dots j^5$ ja satunnaismuutoksissa. Uusia flatteja ei syntynyt.
   * **Johtopäätös:** Flatness on täysin riippumaton $(a_j, b_j)$-koordinaateista; se riippuu vain kombinatoriikasta ja kulmista $\varphi_j$.

3. **$\varphi_j$-perturbaatiotesti (`042–043`, notebook `03`):**
   * **72 ajoa** (yksittäiset $\varphi$-muutokset $\pm 0.001 \dots \pm 0.5$, gap-uudelleenjaot, 10 satunnaista $\varphi$-jonoa):
   * **Identtisesti flat (72/72):** `(A,B,O)` (koska $\sum \Delta\varphi_i = 2\pi$).
   * **Topologisesti suojatut (72/72):** `(A,B,P2)`, `(A,O,P5)`, `(B,O,P5)`, `(O,P1,P5)`, `(O,P4,P5)` — kolme normaali-2-tasoon projisoitua vektoria ympäröi origon, joten kulmamuutokset kumoavat toisensa.
   * **Numeerisesti/geometrisesti sidotut (70/72 = 97.2 %):** `(A,B,P3)` ja `(O,P1,P3)` — pettävät suurissa perturbaatioissa `phi1 - 0.5` ja `phi3 + 0.5`, koska vain yksi kolmesta kulmasta muuttuu.
   * **Uusi löydös:** Samoissa kohdissa (`phi1 - 0.5` ja `phi3 + 0.5`) ilmestyy **2 uutta flat-kolmiota** (kokonaismäärä nousee 8 → 10), mikä viittaa siihen, että flatness-lokus $\varphi$-avaruudessa on monisto eikä eristetty piste.

---

## 5. Kumotut ja korjatut väitteet (ÄLÄ palaa näihin)

* **KUMOTTU (`034–036`):** Käsinlasku väitti flat-kolmioita olevan vain 3/40. **Oikea arvo on 8/40** (`040`, Colab-verifioitu).
* **KORJATTU (`022` → `027`):** 4D Regge -laskussa kukin kolmion sisältävä 4-simplikaatio antaa **yhden** dihedral-kulman $\theta$ (ei kahta): $\delta_t = 2\pi - \sum_{\sigma^4 \supset t} \theta(\sigma^4, t)$.
* **KORJATTU (`022` → `024`):** $\delta_t$ **on** operaattori kinemaattisella tasolla (intertwiner-funktio), mutta ei fysikaalinen observaabeli (ei kanoninen, ei kommutoi Hamiltonin constraintin kanssa, ei diff-invariantti).

---

## 6. Välittömät seuraavat askeleet (jatka tästä)

* **(A) Tunnista 2 uutta flat-kolmiota** kohdissa `phi1 - 0.5` ja `phi3 + 0.5` vertaamalla `flats.keys()`-joukkoa `ORIG_FLATS`-listaan.
* **(B) Skannaa $\varphi_1 \in [-1, +1]$** tiheällä hilalla: missä täsmällisessä pisteessä `(A,B,P3)` ja `(O,P1,P3)` pettävät ja uudet flatit syntyvät (onko flatness-lokus jatkuva käyrä/monisto)?
* **(C) Verifioi kompleksin topologia koodilla:** Laske kaikkien 8 kärjen linkit ($S^3$?) ja kompleksin homologia / Betti-luvut ($b_1, b_2, b_3$), jotta varmistuu, onko 14 simplikaation kompleksi aidosti $S^4$.
* **(D) Regge-yhtälöt / stationaarisuus:** Laske numeerinen gradientti $\partial S_{\rm Regge}/\partial \ell_e$ ja tutki, onko $S_{\rm Regge}$:lla minimiä tai stationaarista pistettä parametriavaruudessa.