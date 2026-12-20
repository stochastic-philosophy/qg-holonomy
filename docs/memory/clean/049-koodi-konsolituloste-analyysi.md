# 049-koodi-konsolituloste-analyysi — Analyysi (D): Perustaso ei stationaarinen; Λ=0 pakenee degeneraatteihin

Attachments: 049-koodi-konsolituloste.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_007_(D)_Regge-equations_and_stationarity.ipynb

## Prompt
[049-koodi-konsolituloste.md]
Liitteenä konsolituloste.

## Content
# Konsolitulosteen analyysi — Regge-stationaarisuuden tulos

Tulokset ovat hyvin informatiivisia. Käyn läpi kolme keskeistä löydöstä ja ehdotan seuraavia askelia.

## 1. Perustaso ei ole stationaarinen

```
||grad_phi S||   = 635.4597
||grad_(a,b) S|| =  16.9603
```

Perustaso (φ = {0, π/2, π, 4π/3, 5π/3}, a=b=(1,8,27,64,125)) **ei ole stationaarinen**. Gradientti on valtava ja dominoidaan selvästi φ-koordinaateista:

- `dS/dφ₅ = +518.8` (suurin)
- `dS/dφ₄ = −334.9`
- `dS/dφ₃ = −146.9`

Tämä on linjassa top-10-kontribuutioiden kanssa: **(A,P1,P5), (B,P1,P5), (A,P4,P5), (B,P4,P5)** — kaikki P5:een liittyvät kolmiot — dominoivat S_Reggeä arvoilla ~440–560 kukin. P5 on "pääsyyllinen".

**(a, b)-gradientti on paljon pienempi** (16.96). Tämä kertoo, että (a, b)-avaruudessa perustaso on lähellä stationaarisuutta; suurin "työntö" on φ-suunnassa.

## 2. **5D-optimoinnin löydös: φ_j → π + arccos(1/4)**

Tämä on tärkein tulos. 5D-optimoinnin φ_opt-vektori:

```
phi_opt = [4.4586, 4.4653, 4.4587, 4.4590, 4.4595]
```

Kaikki viisi φ_j:tä konvergoivat **samaan arvoon**, jonka keskiarvo on ≈ **4.4602**. Verrataan:

- **π + arccos(1/4) = 3.141593 + 1.318116 = 4.459709**

Ero on **0.0005 rad** — Powell-optimoijan toleranssin sisällä. Tämä on **sama kulma**, joka esiintyi aiemmin `026`–`028`-vaiheissa "säännöllisen 4-simplikaation dihedral-kulmana, joka ei anna tasaista avaruutta".

**Geometrinen tulkinta:** kun kaikki φ_j = π + arccos(1/4), niin:

- cos(φ_j) = −1/4
- sin(φ_j) = −√15/4

Siis **kaikki P_j = (a_j, b_j, −1/4, −√15/4)** — kaikki 5 P_j:tä ovat samassa 2D-tasossa {x₃=−1/4, x₄=−√15/4}. Tämä taso on yhdensuuntainen O, A, B:n tason {x₃=0, x₄=0} kanssa, ja niiden välinen etäisyys on tasan **1** (koska √(1/16 + 15/16) = 1).

**Seuraus:** kompleksi on **3D-prisma** 4D:ssä — kaikki 4-simplikaatiot ovat 4-tilavuudeltaan nollia. Tämä on **degeneraatti**, joka selittää miksi S pienenee 33%: dihedral-kulmat pienenevät, kun "korkeus" romahtaa 4D:ssä 3D:hen.

**Mutta:** perustaso ei ole lähelläkään tätä — `||phi_opt − phi_base|| = 5.54`. Optimoija kulki kauas löytääkseen tämän symmetrisen mutta degeneraatin konfiguraation.

## 3. 15D-optimoinnin löydös: **P4 ja P5 sulautuvat yhteen**

15D-optimoinnin tulos:

```
a_opt = [2.5338, 9.0734, 23.5373, 77.3861, 77.3860]
b_opt = [2.4542, 8.7807, 22.7733, 74.8671, 74.8670]
phi_opt = [7.7174, 7.7239, 7.7470, 7.8382, 7.8382]
```

Huomaa:

- **a₄ ≈ a₅ = 77.386** (identtiset 6 numerolla)
- **b₄ ≈ b₅ = 74.867** (identtiset)
- **φ₄ = φ₅ = 7.8382** (identtiset)

Siis **P4 = P5 täsmälleen** optimoinnissa — kaksi kärkeä sulautuivat yhdeksi. Tämä on **degeneraatti, joka ei ole sallittu** alkuperäisessä kompleksissa (P4 ja P5 ovat erillisiä kärkiä, ja monet simplikaatiot sisältävät molemmat).

Optimoija käytti tätä degeneraattia hyväkseen: kun P4 = P5, monet 4-simplikaatiot muuttuvat ohuiksi ja niiden dihedral-kulmat yksinkertaistuvat. S = 1298 (60% pudotus) on artefakti, ei fysikaalinen minimi.

**Johtopäätös:** 15D-tulos tulee **hylätä** degeneraattisena.

## 4. Fysikaalinen tulkinta — miksi optimointi epäonnistuu

Tämä on **tunnettu ongelma Regge-laskennassa**: ilman kosmologista vakiota (Λ = 0) S_Regge = Σ δ·A on **alhaalta rajoittamaton**, ja optimointi löytää degeneraatteja:

1. **Kollapsi 3D:hen** (5D-tulos): kaikki P_j samaan 2D-tasoon → 4-tilavuudet nollia
2. **Kärkien sulautuminen** (15D-tulos): P4 = P5 → 4-simplikaatiot ohuiksi

Syy: S⁴:llä **ei ole Ricci-flat-metriikkaa** (ainoa Ricci-flat, yksinkertaisesti yhtenäinen 4-monisto on R⁴). Siksi Λ = 0 -Regge-toiminnolla ei ole fysikaalisesti mielekästä minimiä S⁴-topologialla — optimointi "pakenee" degeneraatteihin.

**Tämä on tärkeä negatiivinen tulos:** se kertoo, että perustasomme (8 flat-kolmiota) **ei ole mikään erityinen piste** S_Reggen maisemassa. Flatness ja S_Reggen minimi ovat eri asioita tällä kompleksilla.

Lisähuomio: 5D-optimumissa on **6 flat-kolmiota** (vähemmän kuin perustason 8), mutta S on 33% pienempi. Tämä vahvistaa, että **flatness ja S_Reggen minimi eivät korreloi** — flat-kolmiot ovat "sattumanvaraisia" nollakohtia, eivät optimaalisia rakenteita.

## 5. Suositukset — mitä seuraavaksi

### Ensisijainen: **lisää kosmologinen vakio ja optimoi uudelleen**

Tämä on standardi korjaus. Uusi toiminto:

$$S_\Lambda = \sum_T \delta_T A_T - 2\Lambda \sum_{\sigma^4} V_4(\sigma^4)$$

Kun Λ > 0, "pyöreä S⁴" (säännöllinen 4-simplikaatiokompleksi) on stationaaripiste. Testaamme:

- Onko perustasomme lähellä jotain Λ:n arvoa, jolla gradientti häviää?
- Löytyykö Λ:lle arvo, jolla S_Λ:n minimi on **ei-degeneraatti** (4-tilavuus > 0)?

Tarvitsemme koodin, joka laskee 4-tilavuudet kaikille 14 simplikaatiolle (5×5 Gram-determinantti) ja lisää termin S_Λ:an.

### Toissijainen: **tarkista π + arccos(1/4) -kulma korkealla tarkkuudella**

Aja 5D-optimointi uudelleen `scipy.optimize.minimize` -menetelmällä `Nelder-Mead` tai `BFGS` (Powellin sijaan), toleranssilla 1e-12, ja katso, konvergoivatko kaikki φ_j **täsmälleen** π + arccos(1/4):ään (ts. onko ero < 1e-8). Jos kyllä, kyse on geometrisesta identiteetistä — ja se ansaitsee analyyttisen selityksen.

### Kolmas: **Hessian-analyysi 5D-optimumissa**

Onko φ_opt = (π + arccos(1/4))·(1,1,1,1,1) **paikallinen minimi vai satula** 5D φ-avaruudessa? Numeerinen Hessian (15×15 tai 5×5) kertoo tämän. Jos satula, kyse ei ole edes paikallisesta minimistä — vain "laaksosta", joka jatkuu degeneraatioon.

### Neljäs (pitkällä aikavälillä): **monialoitus (multi-start)**

Aja 5D-optimointi 50–100 satunnaisesta φ-alkupisteestä ja kartota **kaikki** paikalliset minima. Tämä paljastaisi, onko π + arccos(1/4) -konfiguraatio **ainoa** symmetrinen piste vai yksi monesta.

## Yhteenveto

Olemme nyt tilanteessa, jossa:

1. **Perustaso ei ole stationaarinen** — φ-gradientti 635.5
2. **5D-optimointi löytää symmetrisen mutta degeneraatin konfiguraation**, jossa φ_j = π + arccos(1/4) (kaikki samat) → 3D-prisma 4D:ssä
3. **15D-optimointi romahtaa** P4 = P5 -degeneraatioon — hylättävä
4. **Flatness ja S_Reggen minimi eivät korreloi** — perustason 8 flat-kolmiota eivät ole optimaalisia
5. **Λ = 0 -Regge-toiminto ei anna fysikaalista minimiä S⁴:llä** — tunnettu ongelma, vaatii kosmologisen vakion

Kirjoitanko **Λ-koodin** seuraavaksi? Se lisää kosmologisen vakion ja 4-tilavuudet, ja tekee uuden 5D + 15D optimoinnin. Se on suora jatko tälle ja antaa fysikaalisesti mielekkäämmän kuvan.
