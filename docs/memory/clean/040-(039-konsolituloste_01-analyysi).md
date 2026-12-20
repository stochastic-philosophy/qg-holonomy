# 040-(039-konsolituloste_01-analyysi) — Analyysi 1: 8/40 flat-kolmiota ja S_Regge = 3214.83

Attachments: 039-konsolituloste_01.md
Notebook: https://github.com/stochastic-philosophy/qg-holonomy/blob/main/notebooks/ds_qg_001_regge_action_full_spectrum.ipynb

## Prompt
[039-konsolituloste_01.md]
Ajoin koodin ja liitteenä konsoliin tullut tuloste.

## Content
Koodi ajoi onnistuneesti. Tulos on selvä, ja se pakottaa korjaamaan aiemman käsin lasketun kuvan: flatteja kolmioita on 8, ei 3. Lisäksi niiden rakenne paljastaa uuden kuvion, jota en ollut nähnyt.

1. Kokonaistulos
[ \boxed{;S_{\rm Regge}=3214.83;} ]
Suuri ja positiivinen. Per simplikaatio (14 kpl): ~229.6.
2. Flattien kolmioiden lista (δ = 0 tai ~1e-16)
kolmio
δ
(A,B,O)=t
0
(A,B,P2)
0
(A,B,P3)
0
(O,P1,P3)
0
(O,P1,P5)
0
(O,P4,P5)
0
(A,O,P5)
0
(B,O,P5)
0

8/40 flat. Aiempi väite (3 kpl) perustui siihen, että laskin väärillä simplikaatioilla joillekin kolmioille. Koodi on nyt ainoa luotettava lähde.
3. Lähes-flatit (0 < |δ| < 0.1)
kolmio
δ
(A,B,P1)
−0.0115
(O,P1,P4)
+0.0380
(O,P3,P4)
+0.0440
(O,P2,P3)
+0.1004

Nämä neljä ovat selvästi lähellä nollaa mutta eivät eksaktisti. Ne muodostavat oman rakenteellisen luokkansa: P2:n, P3:n ja P4:n väliin jäävä vyöhyke on lähes flat, kun taas P5:n ja P1:n kanssa ollaan kaukana (paitsi jo mainituissa eksakteissa tapauksissa).
4. Suurimmat kontribuutiot (δA)
kolmio
δ
A
δA
(A,P1,P5), (B,P1,P5)
+5.22
107.5
+561.6 × 2
(A,P4,P5), (B,P4,P5)
+5.36
82.1
+440.2 × 2
(A,P3,P4), (B,P3,P4)
+5.47
43.2
+236.7 × 2
(P1,P4,P5)
+1.70
115.5
+196.7
(A,B,P5)
+1.02
124.5
+126.6

Suurin yksittäinen kontribuuttipari on (A,P1,P5)+(B,P1,P5)+1123. Nämä ovat kolmioita, joissa δ on lähes 2 – toisin sanoen niiden dihedral-kulmasumma on vain ~1.06 rad (≈61°), vaikka kolmiolla on 3 simplikaatiota. Geometria on "piikikäs": kolme kulmaa summautuvat paljon alle 2:n.
5. Rakenteellinen kuvio: kaksi flat-perhettä
Flatit kolmiot jakautuvat kahteen selvästi erottuvaan perheeseen:
(a) AB-perhe: (A,B,O), (A,B,P2), (A,B,P3).
Kolmioita, joilla on särmä (A,B) ja kolmas kärki O, P2 tai P3. Aiemmat eksaktit todistukset (P2, P3) ja t=(A,B,O) vahvistuvat.
(b) P5- ja P1-perhe: (O,P1,P3), (O,P1,P5), (O,P4,P5), (A,O,P5), (B,O,P5).
Kolmioita, joilla on O ja joko P5 tai P1. P5 esiintyy 4/5 näistä.
Huomattavaa: P5:n erityisasema näkyy nyt selvästi. P5 on geometrisesti "äärimmäinen" (a5=b5=125, 5=5/3 eli -60°). Sen sisältävät kolmiot ovat joko eksaktisti flatteja tai suuria positiivisia kontribuutioita (δ~5), mutta harvoin väliltä.
6. Vertailu referenssiin
Säännöllinen 4-simplikaatio (yksi): S=fjff, 10 kolmiota, =2-(1/4)4.965, joten S49.65 yhdelle simplikaatiolle (jos j=1, =1).
Meidän kompleksimme (14 simplikaatiota): S=3214.83, eli ~229.6 per simplikaatio.
Suhde: ~4.6× suurempi per simplikaatio kuin säännöllinen. Tämä johtuu siitä, että monilla kolmioillamme on suuri pinta-ala ja suuri δ yhtä aikaa (erityisesti P5-kolmiot). Säännöllisessä 4-simplikaatiossa jokainen A on samaa luokkaa, mutta meillä jakauma on hyvin leveä.
7. Mitä tämä kertoo
Konfiguraatio on kaukana klassisesta ratkaisusta. S on suuri ja positiivinen. Regge-laskun liikeyhtälöt (\(\partial S/\partial\ell_e=0\)) eivät toteudu: 32/40 kolmiota on ei-flatteja, ja monilla on suuria δ-ARVOJA.
Flatness on harvinaista mutta ei satunnaista. 8/40 (20%) on paljon suurempi osuus kuin satunnainen geometria antaisi. Flatit kolmiot muodostavat kaksi perhettä, jotka liittyvät AB-särmään ja P5:een/P1:een.
P1 ja P5 ovat epäsymmetrisiä. P1 esiintyy kaikissa 9 korjauksessa (Q7b24′), ja P5 tuottaa sekä flatteja että suuria positiivisia kontribuutioita. Tämä johtuu valinnasta aj=bj=j3: arvot kasvavat nopeasti, ja P1 vs. P5 ovat kaukana toisistaan geometrisesti.
Koodi paljasti virheen, jota käsin laskeminen ei ollut paljastanut. Tämä on tärkeä opetus: 40 kolmion systemaattinen lasku vaatii koodin, ja käsin lasketut välitulokset (Q7b24′–Q7b30⁗) olisi tarkistettava koodilla jälkikäteen.
8. Uudet avoimet kysymykset
(Q7b30⁸″) Onko \(S_{\rm Regge}\) stationaarinen jossakin suunnassa?
Regge-yhtälöt: \(\partial S/\partial\ell_e=0\) jokaiselle 25 särmälle. Meidän konfiguraatiomme ei ole stationaarinen (muuten δ:t olisivat nollia), mutta gradientin suunta ja suuruus kertoisivat, kuinka kaukana stationaarisuudesta ollaan. Konkreettinen: numeerinen gradientti Colabissa.
(Q7b30⁸‴) Mikä on \(S_{\rm Regge}\):n minimi (a_j, b_j) -avaruudessa?
Optimointi 10 muuttujassa: minimoi S. Jos minimi on lähellä nollaa ja flat-kolmioiden määrä kasvaa, se olisi merkki siitä, että flatness ja stationaarisuus liittyvät toisiinsa. Jos minimi on kaukana nollasta, se kertoo, että tämä triangulaatio ei voi olla "lähellä flat" -rajaa millään (a_j, b_j) -valinnalla.
(Q7b30⁸⁗) Onko 8 flat kolmiota rakenteellinen vai (j³, j³) -valinnan sattumaa?
Testi: muuta (a_j, b_j) hieman ja katso, säilyvätkö flatit kolmiot. Jos ne säilyvät, kyse on kombinatorisesta rakenteesta. Jos ne katoavat, kyse on geometrisesta sattumasta.
(Q7b30⁸⁵) Miten \(S_{\rm Regge}\) skaalautuu, jos \(\ell_e\to0\) (kontinuontiraja)?
Aiemmin todettiin, että t ei skaalaa \(\ell\):n mukana 4D:ssä. Siksi \(S\sim\ell^2\), ei \(\ell^4\). Tämä on 4D Regge-laskun skaalausongelma. Konkreettinen: skaalaa kaikki pituudet kertoimella  ja katso, miten S muuttuu.
9. Seuraava askel
Suosittelen (Q7b30⁸⁗): testaa, säilyvätkö 8 flat kolmiota, kun (a_j, b_j) -valintaa muutetaan hieman. Tämä on nopea lasku Colabissa (muuta yksi a_j tai b_j kerrallaan, aja koodi uudelleen) ja se antaa suoraan vastauksen siihen, onko flatness rakenteellista vai sattumaa.
Vaihtoehtoisesti (Q7b30⁸‴) on kiinnostava, jos haluaa optimoida — mutta se vaatii scipy.optimize -ajon ja on epäselvää, löytyykö globaalia minimiä.
Kumpi — (⁗) herkkyystesti vai (‴) optimointi?
