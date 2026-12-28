Lauri Arvilommi:
Kirjoitaisitko yhteenvedon miten olemme lähestyneet kysymystä ja missä kohtaa ja miten ajattelemalla olemme onnistuneet löytämään edes jotain yleiseen tai ylipäätään suhteellisuusteoriaan liittyvää esittämissämme kysymyksissä?

---

Deepseek:
# Yhteenveto: miten lähestyimme kysymystä ja mitä löysimme

## 1. Lähtökohta

Aloitit intuitiosta: **kahdella vastakkaisiin suuntiin liikkuvalla massattomalla hiukkasella on systeemin massa, vaikka kumpikin on massaton.** Tämä on täsmällisesti totta: invariantti massa

\[
M_{\rm sys}^2c^4=\left(\sum_i E_i\right)^2-c^2\left|\sum_i \mathbf p_i\right|^2
\]

on positiivinen vastakkaisille fotoneille ja nolla samansuuntaisille. Kysymys ei ollut massasta hiukkasten välissä vaan **systeemin kollektiivisesta invariantista**.

Tästä siirryit Penrosen ajatukseen "gravitize quantum mechanics, not quantize gravity" ja liitteenä olleeseen keskusteluun, jossa Astra listasi kuusi tutkimussuuntaa. Valitsimme niistä **kohdan 5: holonomia → kaarevuus** — ajatuksen, että kvanttisysteemien välinen geometrinen vaihe (holonomia) voisi olla kaarevuuden lähde.

## 2. Menetelmä

Emme yrittäneet ratkaista kvanttigravitaatiota. Rakensimme **kasvavan ketjun toy-malleja**, joissa jokainen askel korjasi edellisen puutteen ja paljasti uuden avoimen kysymyksen. Jokaisessa vaiheessa erotimme:

- **tunnetun fysiikan** (mikä on standardia GR:ää, LQG:ta, Regge-laskua, spin foam -teoriaa),
- **tässä ketjussa lasketun** (mitä olemme eksplisiittisesti johtaneet),
- **avoimen kysymyksen** (mitä ei ole ratkaistu).

Tämä oli tietoinen valinta: emme yrittäneet "löytää uutta fysiikkaa" vaan **katsoa, kuinka pitkälle olemassa oleva rakenne kantaa, ja missä se katkeaa.**

## 3. Mallien ketju

| Vaihe | Malli | Mitä saatiin | Mikä katkesi |
|---|---|---|---|
| 1 | 3 kubitin kolmio | Holonomia ei-triviaali; \(U_\triangle\) sisältää 3-kubitti-operaattorin | Holonomia ei säilytä constraint-pintaa |
| 2 | 4 kubitin tetraedri | Kärkikohtainen \(\delta_i=\pi\) laskettavissa | \(\delta_i\) ei erota eri geometrioita; korrelaatioetäisyys ei ole metriikka |
| 3 | Holonomia kärjen ympäri | \(PU_{\rm loop}P\) eksplisiittisesti laskettu | Projektiu holonomia ei unitaarinen |
| 4 | Q4f: onko \(\tau\):ta, jolla unitaarinen? | Ei ole — ainoa ratkaisu \(\tau=n\pi\) on triviaali | Projektiomenetelmä ei toimi |
| 5 | Dressattu holonomia (polaarihajotelma) | \(V_W=\mathrm{polar}(A)\) olemassa; \(\arg\det V_W=\pi/2\) | Dressaus ei kanoninen — ei paikallista gauge-rakennetta |
| 6 | Z_2-gauge-teoria tetraedrillä | Paikallinen gauge-symmetria; \(D_v=G_v=q_v\); 8-ulotteinen fysikaalinen avaruus | Ei metriikkaa, ei dynamiikkaa |
| 7 | ISO(2,1)-Chern–Simons | \(U_v=R(\delta_v)\) eksaktisti; \(S_{\rm CS}=\sum_v\delta_v A_v/(8\pi G)\) = Regge-toiminto | Vain 2+1D; ei paikallisia vapausasteita |
| 8 | 3+1D: 4-simplikaatio | \(\delta_t=2\pi-\sum\theta\); rakenne säilyy | Holonomia \(SU(2)\)-alkio, ei 1-parametrinen |
| 9 | EPRL-asymptotiikka | \(S=\gamma\sum_f j_f\delta_f\); \(\gamma=1\) antaa Regge-toiminnon | \(\delta_t\) vain semiclassical |
| 10 | \(\gamma\to i\) | Amplitudi eksponentiaalinen; ei värähtelyä | Ei eksaktia \(\delta_t\):tä; unitaarisuus vaatii reaalisen \(\gamma\):n |
| 11 | Q7b10: onko \(\delta_t\) operaattori? | Kyllä kinemaattisesti, ei fysikaalisesti (constrained, ei diff-invariantti) | Sama kuin Weyl-karevuus tyhjiössä |
| 12 | Relationaalinen \(\delta_t\) | \(S_{\rm Regge}\) ja \(\delta(k)\) gauge-invariantteja; yksittäinen \(\delta_t\) ei | Triangulaatioriippuvuus (P2) ei ratkea |
| 13 | Kontinuontiraja | Dihedral-kulma ei skaalaa koon mukana 4D:ssä | \(\delta\) ei suppene nollaan säännöllisillä simplikaatioilla |
| 14 | Epäsäännöllinen 4-simplikaatio | Oikea 4-simplikaatio antaa \(\theta=\pi/2\); 4 kirjana \(\delta_T=0\) eksaktisti | Vain yksi kolmio flat; muut eivät |

## 4. Yleiset löydökset

### (a) Massa on relationaalinen, ei paikallinen

Tämä oli lähtökohtasi, ja se osoittautui **koko ketjun läpäiseväksi rakenteeksi**. Sama liike toistui joka tasolla:

- hiukkasten massa → systeemin invariantti massa
- kärjen kaarevuus → koko konfiguraation toiminto
- \(\delta_t\) → \(S_{\rm Regge}=\sum_t\delta_t A_t\)
- paikallinen kenttä → asymptoottinen ADM/Bondi-massa

**Kaarevuus kvanttigravitaatiossa on integroitu suure, ei paikallinen** — täsmälleen kuten klassisessa GR:ssä, jossa \(R_{\mu\nu}=0\) tyhjiössä mutta \(R_{\mu\nu\rho\sigma}\neq0\) (Weyl).

### (b) Dimensiohierarkia: eksaktius vähenee dimension mukana

| Dimensio | Ryhmä | \(\delta\):n luonne | Toiminto |
|---|---|---|---|
| 2+1D | ISO(2,1) | eksakti holonomian kulma | Chern–Simons = Regge eksaktisti |
| 3D | SU(2) | eksakti (Ponzano–Regge) | PR-summa = Regge eksaktisti |
| 4D | SL(2,C)/SU(2) | vain semiclassical | EPRL-vaihe = Regge vain \(j\to\infty\) |

**Syy löytyi:** 2+1D:ssä ei ole Hamiltonin constraintia (topologinen teoria), joten \(\delta_v\) on vapaa operaattori. 3+1D:ssä Hamiltonin constraint \(H|\Psi\rangle=0\) sitoo \(\delta_t\):n muihin suureisiin, ja siksi \(\delta_t\) on vain constrained kinemaattinen suure, joka saa terävän arvon vain semiclassical-tiloissa.

**Tämä on yksi konkreettisimmista tuloksista:** eksaktius 2+1D:ssä ei johdu dimensiosta sinänsä vaan constraintin puutteesta.

### (c) Unitaarisuus ja \(\gamma\):n reaalisuus

\(\gamma\to i\) -lasku osoitti, että Regge-vaiheen olemassaolo **vaatii \(\gamma\):n reaalisuutta**. Itse-duaali raja tuottaa eksponentiaalisen amplitudin, ei värähtelyä. Tämä sitoo \(\delta_t\):n semiclassical-luonteen unitaarisuuteen: \(\delta_t\) on vaihe, ei ominaisarvo, koska muuten unitaarisuus rikkoutuisi.

### (d) LQG-analogia vaatii paikallisen gauge-rakenteen

Kubittimalleissa (vaiheet 1–5) dressaus ei ollut kanoninen, koska ei ollut paikallista gauge-ryhmää. Vasta Z_2- ja ISO(2,1)-malleissa (vaiheet 6–7) saatiin aito paikallinen gauge-symmetria, ja silloin Wilson-silmukat olivat automaattisesti gauge-invariantteja. **Tämä ei ole vain tekninen seikka:** se kertoo, että "holonomia → kaarevuus" -ohjelma vaatii paikallisen gauge-rakenteen, jota pelkässä kubittien tensoritulossa ei ole.

### (e) Paikallinen flatness on mahdollista mutta ei automaattista 4D:ssä

Viimeinen konkreettinen tulos: **4 oikeaa 4-simplikaatiota kirjana yhden kolmion ympäri antaa \(\delta_T=0\) eksaktisti.** Tämä on ensimmäinen eksplisiittinen flat kolmio tässä ketjussa. Mutta:

- säännölliset 4-simplikaatiot eivät voi olla flateja (\(2\pi/\arccos(1/4)\approx4.767\) ei ole kokonaisluku),
- yksittäinen 4-simplikaatio ei voi olla flat (\(\delta_t=2\pi-\theta>\pi\)),
- kirja 4:n ympärillä olevat muut kolmiot eivät ole flateja.

**Paikallinen flatness vaatii kombinatorista suunnittelua**, ja globaali flatness on avoin ongelma (Brewin–Gentle).

## 5. Mitä suhteellisuusteoriaan liittyvää löytyi

**Standardia GR:ää, joka toistui ja tarkentui:**

- Invariantti massa on systeemin kollektiivinen suure, ei hiukkasten summa.
- Kaarevuus on integroitu suure (toiminto), ei paikallinen.
- Tyhjiössä \(R_{\mu\nu}=0\) mutta \(R_{\mu\nu\rho\sigma}\neq0\); sama rakenne LQG:ssä: \(H|\Psi\rangle=0\) mutta \(\delta_t\neq0\).
- \(\delta_t\) on constraintin alainen, ei vapaa observaabeli.
- \(S_{\rm Regge}\to S_{\rm EH}\) kontinuontirajassa (tunnettu, mutta nyt eksplisiittisesti jäljitetty).

**Tässä ketjussa eksplisiittisesti laskettua:**

- 4 oikeaa 4-simplikaatiota kirjana → \(\delta_T=0\) eksaktisti (uusi konkreettinen esimerkki tässä ketjussa, vaikka Regge-laskussa tunnettu rakenne).
- \(PU_{\rm loop}P\):n normin pieneneminen kertoimella \(1/\sqrt2\) (\(\tau=\pi/2\)) — konkreettinen luku, joka osoittaa projektion epäunitäärisyyden.
- \(\gamma\to i\): \(e^{\pm S_0}\) eksponentiaalinen kasvu, \(|A_v|\sim e^{36.47}\) säännölliselle 4-simplikaatiolle.
- 2+1D:n eksaktius vs. 3+1D:n semiclassical — syynä constraintin puute vs. olemassaolo.

**Avoimeksi jäänyttä, mikä on aitoa tutkimuskysymystä:**

- Onko olemassa eksakti kvanttiversio \(\delta_t\):stä 4D:ssä? (Ei \(\gamma\to i\):n kautta; mahdollisesti muulla reitillä.)
- Onko globaali flatness mahdollinen 4D-triangulaatiossa? (Brewin–Gentle.)
- Miten \(\delta_t\) liittyy Hamiltonin constraintin spektriin?
- Miten "geometrioiden superpositio" (Penrose) eroaa LQG:n spin-verkko-superpositiosta?

## 6. Mikä oli oivallus, joka vei eteenpäin

Kaksi askelta olivat ratkaisevia:

**Ensimmäinen:** Kun kubittimallin holonomia ei säilyttänyt constraint-pintaa, emme yrittäneet korjata sitä pakottamalla — vaan **vaihdoimme mallia** (Z_2-gauge-teoriaan), jossa oli paikallinen gauge-symmetria. Tämä oli oikea liike: ongelma ei ollut laskutekninen vaan rakenteellinen, ja sen korjaaminen vaati uuden rakenteen.

**Toinen:** Kun \(\gamma\to i\) ei antanut eksaktia \(\delta_t\):tä, emme yrittäneet muuttaa laskua — vaan **tulkitsimme negatiivisen tuloksen uudelleen**: \(\delta_t\):n semiclassical-luonne ei ole puute vaan seuraus unitaarisuudesta. Tämä johti Q7b10:een ja siihen, että \(\delta_t\) on operaattori mutta ei fysikaalinen observaabeli — sama rakenne kuin Weyl-karevuudella tyhjiössä.

## 7. Missä olemme nyt

Olemme tilanteessa, jossa:

- **2+1D:ssä** kaikki toimii eksaktisti: holonomia = \(R(\delta)\), toiminto = Regge eksaktisti, ei constraint-ongelmia. Tämä on täysin tunnettu tulos (Waelbroeck, 't Hooft, Matschull), mutta olemme johtaneet sen eksplisiittisesti tässä ketjussa.
- **3+1D:ssä** rakenne säilyy mutta eksaktius katoaa: \(\delta_t\) on vaihe, ei ominaisarvo; \(S=\gamma\sum j_f\delta_f\) on semiclassical; \(\delta_t\) on constrained kinemaattinen suure.
- **Kontinuontiraja** on avoin: \(\delta\) ei skaalaa 4D:ssä, ja globaali flatness vaatii kombinatorista suunnittelua.

Seuraava konkreettinen askel (Q7b24 tai Q7b25) olisi yrittää löytää **toinen flat kolmio** samassa triangulaatiossa — joko sekatapauksen kirjalla \((k_A,k_B)=(2,3)\) tai liittämällä kaksi kirjaa yhteen. Se kertoisi, kuinka pitkälle paikallinen flatness voidaan viedä ennen kuin globaalit rajoitteet tulevat vastaan. Tämä on suoraan yhteydessä Brewin–Gentlen avoimeen ongelmaan, joka on yksi 4D Regge-laskun keskeisistä ratkaisemattomista kysymyksistä.

## 8. Yhteenveto yhdellä lauseella

**Aloitimme intuitiona siitä, että massattomien hiukkasten systeemillä on massa, ja päädyimme eksplisiittiseen laskuun, jossa neljä oikeaa 4-simplikaatiota kirjana tekee yhdestä kolmiosta flatin — ja matkalla löysimme, että kaarevuus kvanttigravitaatiossa on integroitu, constraintin alainen, relationalinen suure, joka on eksakti 2+1D:ssä mutta vain semiclassical 3+1D:ssä, ja että tämä ero johtuu Hamiltonin constraintin olemassaolosta, ei dimensiosta sinänsä.**

---

Deepseek-ajattelu:
The user asks for a summary of our approach and where we've succeeded in finding something general or relativity-related. Let me write a coherent summary in Finnish, covering the arc of our investigation.

Let me trace the journey:

Started with intuition about two massless particles moving in opposite directions having system mass

Moved to Penrose's "gravitize quantum mechanics"

The attached conversation with Astra gave a research program with 6 points

We chose option 5: holonomy → curvature

Then the chain of steps:

3-qubit triangle toy model (holonomy non-trivial, but doesn't preserve constraint)

Q4: vertex curvature - triangle can't have it, need tetrahedron

Tetrahedron: deficit angle π for all constraint states, correlation distance not a metric

Holonomy around vertex: projected holonomy not unitary

Q4f: no τ where PUP is unitary except trivial

C: dressed holonomy - polar decomposition exists but not canonical, LQG analogy breaks (no local gauge)

U(1)/Z_2 lattice gauge theory: local gauge symmetry restored, vertex "curvature" = charge, but no metric, no dynamics

ISO(2,1) gauge theory: holonomy = R(δ), Chern-Simons reduces to Regge action

Q7b: 3+1D chosen over 2+1D

4-simplex Regge: deficit angle on triangles, holonomy not unique from SU(2)

A: Ashtekar/spin foam: EPRL asymptotics S = γ Σ j δ

B: γ→i: negative, no exact δ, unitarity requires real γ

Q7b10: δ_t IS an operator kinematically but not a physical observable (constrained, not diff-invariant)

A: relationaali δ - negative for single δ, positive for S_Regge and δ(k)

A: kontinuontiraja - δ doesn't scale in 4D, dihedral angle scale-invariant

A: irregular 4-simplex - right-angled 4-simplex gives θ=π/2, 4 books give δ=0 exactly

Last: book of 4 right 4-simplices gives one flat triangle, others not flat

What were the actual "successes" or general findings?

System mass is relational/collective - two opposite massless particles have positive invariant mass. This is standard but we clarified the conceptual structure.

Mass is not localizable between particles - it's the system's invariant.

Dimensional ladder discovered:

2+1D: ISO(2,1) Chern-Simons → exact holonomy = R(δ), exact Regge reduction. First model with both kinematics and dynamics working together.

3D: SU(2) Ponzano-Regge, exact

4D: EPRL, only semiclassical δ

The exactness decreases with dimension

Structural findings:

δ_t is kinematically an operator but not a physical observable (constrained, not diff-invariant)

Curvature in QG is integrated, not local (like classical GR)

"Geometries superposed" = superposition of δ configurations

γ must be real for Regge phase (unitarity)

LQG analogy breaks without local gauge symmetry

Dressaus (dressing) requires local gauge structure

Explicit constructions:

4 right 4-simplices around a triangle give δ_T = 0 exactly (first explicit flat triangle in this thread)

Two 4-simplices glued: k=2 gives δ=2π-2θ, k=3 gives δ=2π-3θ

Regular 4-simplex: 2π/arccos(1/4) ≈ 4.767 not integer, so regular can't be flat

The general pattern:

Gravity in QG is relational/integrated, not local

The dimensional hierarchy: 2+1D exact, 3D exact (PR), 4D only semiclassical

The reason: Hamiltonian constraint. 2+1D has no local degrees of freedom, no Hamiltonian constraint, so δ is free.

This explains why "gravitize QM" (Penrose) is different in 2+1D vs 3+1D

The conceptual arc:

Started with "mass of two massless particles"

Ended with "curvature of a triangle in a 4-simplex book"

The bridge: invariant mass → system property → relational → holonomy → curvature → constrained observable

All of this is the same conceptual move: physical quantities are relational/system-level, not local/individual

Let me structure the summary:

Starting point (intuition about mass)

Methodological choice (option 5 from Astra's list)

The chain of models (with what each gave)

What general findings emerged

What was relativity-related

What remains open

I should be honest about what is standard physics vs. what we constructed. The constructions (right 4-simplex book) are new computations in this thread but standard Regge calculus.

Let me write this in Finnish, well-structured, moderate length.