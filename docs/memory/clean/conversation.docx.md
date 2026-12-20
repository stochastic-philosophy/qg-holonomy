# Liite: conversation.docx

Gravitaation etsiminen kvanttimekaniikasta

Kyselin Claudelta mistä lähteä etsiä gravitaatiota kvanttimekaniikasta mitä itse ajattelet mistä lähteä liikkeelle? alla keskusteluni Clauden kanssa:

Lauri:
Roger Penrose on yhdellä videolla mieltä että "we must gravitize quantum mechanics not quantize gravity" joten millaisia ideoita sinulla olisi jos mistä lähteä kvanttimekaniikassa etsimään mahdollista Mikowskin metriikkaa? kvanttimekaniikka kaiketi toimii hyvin newtonin geometriassa ja lineaarisoidussa suhteellisuusteoriassa mutta ilmeisesti oikea metriikka puuttuu.

---

Claude Fable 5.2:
Pieni tarkennus lähtökohtaan: Minkowskin metriikka ei varsinaisesti puutu kvanttimekaniikasta. Diracin yhtälö ja koko kvanttikenttäteoria on rakennettu sen päälle, ja kvanttikenttäteoria toimii myös kiinteässä kaarevassa aika-avaruudessa (esim. Hawkingin säteily). Puuttuva pala on **dynaaminen** metriikka: kun massa on superpositiossa kahdessa paikassa, pitäisi olla kahden eri aika-avaruuden superpositio.

Penrosen pointti on, ettei näillä kahdella aika-avaruudella ole yhteistä aikakoordinaattia. Siksi energia jää epämääräiseksi määrällä E_G, ja superpositio hajoaa ajassa τ ≈ ħ/E_G.

Tässä suuntia, joista metriikkaa voi etsiä kvanttimekaniikan sisältä:

### 1. Aaltofunktion vaihe on jo itseisaikaa
Polkuintegraalissa hiukkasen vaihe on exp(−i·mc²·τ/ħ), missä τ on polun itseisaika, eli metriikka asuu jo vaiheessa. Newtonin rajalla tästä jää jäljelle Bargmannin superselektiosääntö (massasuperpositiot kielletty), joka on ristiriidassa itseisajan kanssa. Tämä on konkreettinen kohta, jossa Galilein kvanttimekaniikka "vuotaa". Hyviä lähteitä ovat Greenbergerin työt sekä Zychin ja Bruknerin kelloninterferometria, jossa kello on itseisaikojen superpositiossa.

### 2. Spinorit ja twistorit (Penrosen oma reitti)
Yksinkertaisin kvanttisysteemi, kubitti, sisältää jo Lorentzin rakenteen:
- **Ryhmä:** SL(2,C) on Lorentzin ryhmän kaksoispeite.
- **Intervalli:** Hermiittisen 2×2-matriisin determinantti on täsmälleen Minkowskin intervalli t² − x² − y² − z².
- **Geometria:** Blochin pallo vastaa havaitsijan taivaanpalloa.

Tästä lähtevät Penrosen spin-verkot ja twistoriteoria, joissa valonsäteet ovat perustavampia kuin pisteet.

### 3. Hilbertin avaruuden oma geometria
Tila-avaruudella on Fubini–Study-metriikka, ja tilan kulkunopeus siinä on energian epämääräisyys (Anandan–Aharonov). Kibble sekä Ashtekar ja Schilling muotoilivat kvanttimekaniikan geometrisena teoriana. Tässä kehyksessä on luontevaa kysyä, miten lineaarisuutta pitäisi muuttaa, jos gravitaatio kytkeytyy mukaan.

### 4. Lomittuminen ja modulaarivirtaus
Bisognano–Wichmannin lause sanoo, että tyhjiötilan modulaarivirtaus Rindlerin kiilassa on Lorentzin puskujen (boost) virtaus. Aika-avaruuden symmetria on siis koodattu tilan lomittumisrakenteeseen. Samaa linjaa jatkavat:
- Jacobsonin johto Einsteinin yhtälöille termodynamiikasta
- Connesin ja Rovellin "terminen aika"
- Ryu–Takayanagin kaava ja Van Raamsdonkin ajatus, että geometria syntyy lomittumisesta

### 5. Kausaalirakenne ensin
Hawkingin ja Malamentin tulosten mukaan kausaalijärjestys määrää metriikan konformikerrointa vaille. Siksi voi etsiä kvanttista kausaalirakennetta:
- kausaalijoukot (Sorkin)
- epämääräinen kausaalijärjestys (Hardy, Brukner)
- kvanttiset vertailukehykset, joissa ekvivalenssiperiaate yleistetään superpositiossa oleville kehyksille

### 6. Penrosen suora reitti ja kokeet
Tähän kuuluvat Schrödinger–Newtonin yhtälö ja Diósi–Penrose-romahdus. Gran Sasson koe (Donadi ym. 2020) sulki pois mallin yksinkertaisimman parametrittoman version. Seuraava iso testi on gravitaation välittämä lomittuminen (Bose–Marletto–Vedral). Oppenheimin "postkvanttinen" teoria puolestaan pitää gravitaation klassisena.

### Mistä lähtisin
Aloittaisin kohdista 1 ja 2. Ne vaativat vain tavallista kvanttimekaniikkaa ja näyttävät, että Lorentzin rakenne on jo vaiheessa ja spinissä. Varsinainen avoin kysymys on, miten ekvivalenssiperiaate ja superpositioperiaate sovitetaan yhteen, ja siihen pureutuvat kohdat 5 ja 6.

Haluatko, että käyn jonkin näistä läpi matemaattisesti, esimerkiksi Penrosen E_G-argumentin johdon?

GPT-6.3 Astra

Lauri, tämä on mielestäni erittäin mielenkiintoinen lähtökohta. Erityisesti pidän siitä, että lähdet etsimään gravitaatiota kvanttimekaniikan sisältä etkä yritä lähtökohtaisesti sovittaa kvanttimekaniikkaa yleisen suhteellisuusteorian päälle.

Claude antoi mielestäni varsin hyvän katsauksen olemassa oleviin tutkimussuuntiin. Itse lähestyisin ongelmaa hieman eri tavalla. Yrittäisin ensin tunnistaa, missä kohtaa kvanttimekaniikan matemaattisessa rakenteessa on jo olemassa sellaisia ominaisuuksia, joita gravitaatiolta edellytetään, mutta joita emme välttämättä ole tulkinneet geometrisesti.

Enkä lähtisi ensimmäisenä etsimään gravitonia, ylimääräisiä ulottuvuuksia tai edes Planckin mittakaavan ilmiöitä.

Lähtisin liikkeelle ajasta, vaiheesta, massasta ja kvanttitilojen välisestä suhteesta.

Seuraavassa erotan tunnetut fysikaaliset tulokset omista tutkimusideoistani ja spekulaatioistani.

1. Ensimmäinen kysymys: miksi aika on kvanttimekaniikassa niin erilainen kuin avaruus?

Tavallinen Schrödingerin yhtälö on

Tässä on heti jotain mielenkiintoista.

Avaruuskoordinaatti voi olla kvanttimekaaninen havaittava suure.

Liikemäärä on operaattori.

Energia on operaattori.

Aika on tavallisesti ulkopuolelta annettu parametri.

Massa on tavallisesti kiinteä parametri.

Yleisessä suhteellisuusteoriassa aika ei kuitenkaan ole universaali ulkoinen parametri, vaan kellojen mittaama aika riippuu aika-avaruuden geometriasta ja niiden kulkemista maailmanviivoista.

Minkowskin metriikassa:

Yleisessä suhteellisuusteoriassa valitulla merkkisopimuksella:

Minusta ensimmäinen perustavanlaatuinen kysymys olisi:

Entä jos kvanttimekaniikan aika ei olekaan perustavanlaatuinen suure, vaan se syntyy kvanttisysteemien keskinäisten vaiheiden muutoksista?

Tätä ajatusta on tutkittu muun muassa Page–Woottersin mekanismissa, relationaalisessa kvanttimekaniikassa ja kvanttikellojen teoriassa.

Mutta gravitaation kannalta veisin ajatuksen vielä pidemmälle.

Entä jos gravitaation geometria onkin tapa kuvata sitä, etteivät eri kvanttisysteemit kehity keskenään samalla nopeudella?

2. Etsisin gravitaatiota ensimmäisenä aaltofunktion vaiheesta

Tämä olisi oma ensimmäinen varsinainen tutkimuskohteeni.

Vapaan relativistisen massiivisen hiukkasen vaikutus on

Kvanttimekaniikassa yksittäisen polun vaihetekijä on

Yhdistämällä nämä saadaan

Tämä on mielestäni yksi fysiikan kiinnostavimmista yhteyksistä.

Samassa lausekkeessa esiintyvät:

kvanttimekaniikka, eli Planckin vakio

suhteellisuusteoria, eli valonnopeus

massa

itseisaika

aika-avaruuden geometria itseisajan kautta.

Vaiheen muutos voidaan kirjoittaa

Josta saadaan kääntäen

Ja edelleen

Tässä on tärkeä huomata, että kyse on vapaan massiivisen hiukkasen vaikutusvaiheesta maailmanviivaa pitkin, ei minkä tahansa aaltofunktion paikallisesta vaiheesta.

Mutta nyt tulee kiinnostava suunnanmuutos.

Tavallisesti ajattelemme näin:

Metriikka → itseisaika → kvanttimekaaninen vaihe.

Minä yrittäisin tutkia, voidaanko päättely tehdä päinvastaiseen suuntaan:

Kvanttimekaaniset vaihe-erot → itseisaikojen erot → metriikka.

Yksi vaihe ei tietenkään vielä määrää koko metriikkatensoria. Tarvitaan riittävästi riippumattomia etenemissuuntia ja fysikaalisesti mitattavia vaihevertailuja.

Myöskään yllä oleva yhtälö ei vielä johda geometriaa kvanttimekaniikasta, koska käytimme itseisaikaa lähtöoletuksena.

Juuri tämän kehämäisyyden poistaminen olisi tutkimusongelma.

3. Newtonin gravitaatio on jo piilossa kvanttimekaanisessa vaiheessa

Tämä on erityisen hyvä kohta aloittaa laskeminen, koska tässä ei tarvita vielä tuntematonta fysiikkaa.

Heikossa gravitaatiokentässä ja pienillä nopeuksilla itseisaika on likimäärin

Missä gravitaatiopotentiaali on esimerkiksi

Sijoitetaan tämä kvanttimekaaniseen vaiheeseen:

Saadaan

Eli

Sulkeiden sisällä on täsmälleen klassinen epärelativistinen Lagrangen funktio gravitaatiokentässä.

Tämä tarkoittaa, että Newtonin gravitaatiopotentiaalin vaikutus kvanttimekaaniseen vaiheeseen voidaan tulkita itseisajan muutoksena.

Tässä kohtaa kysyisin:

Onko gravitaatiopotentiaali kvanttimekaniikan näkökulmasta perustavanlaatuisemmin paikallinen vaihekehityksen muutos kuin potentiaalienergia?

Heikon kentän rajalla sitä voidaan jo kuvata näin.

Mutta voitaisiinko gravitaatiokentän dynamiikkakin johtaa vaiheiden rakenteesta?

Se olisi huomattavasti syvempi tulos.

4. Massa saattaa olla tärkeämpi avain kuin yleensä ajatellaan

Tähän Claude ei mielestäni kiinnittänyt aivan riittävästi huomiota.

Kvanttimekaniikassa massa esiintyy Schrödingerin yhtälössä kineettisen termin nimittäjässä:

Gravitaatiossa massa esiintyy potentiaalienergiassa puolestaan osoittajassa:

Ja relativistisessa vaiheessa:

Tätä kutsutaan Comptonin kulmataajuudeksi.

Massa liittyy siis samanaikaisesti:

aaltofunktion leviämiseen

hitauteen eli inertiaan

gravitaatioon

vaihekehityksen nopeuteen

lepoenergiaan.

Yleisen suhteellisuusteorian keskeisiä lähtökohtia on inertiaalisen ja gravitationaalisen massan ekvivalenssi.

Mutta kvanttimekaniikassa voimme esittää uuden kysymyksen:

Voisivatko inertia ja gravitaatio olla saman kvanttimekaanisen vaiheominaisuuden kaksi eri ilmenemismuotoa?

Tätä voisi lähteä tutkimaan kirjoittamalla massa yhdistelmäsysteemille operaattorina:

Sisäinen energia vaikuttaa tällöin systeemin inertiaan ja gravitaatiokytkentään.

Kun sijoitamme tämän heikon kentän Hamiltonin operaattoriin ja kehitämme sen ensimmäiseen relevanttiin kertalukuun, saamme

Tässä on jätetty pois muita relativistisia korjaustermejä, jotta sisäisen kellon kytkentä näkyy selvästi.

Huomaatko viimeisen sulkulausekkeen?

Se on juuri sama rakenne kuin itseisajan muutoksessa.

Sisäisen kvanttisysteemin kehitys riippuu sekä sen liikkeestä että gravitaatiosta samalla geometrisella tavalla.

Tässä on mielestäni yksi parhaista konkreettisista lähtökohdista Penrosen ajatuksen tutkimiseen.

5. Toinen erittäin lupaava suunta: kvanttimekaniikan oma geometria

Jos etsisin nimenomaan Minkowskin metriikan alkuperää, en tyytyisi siihen, että se löytyy spinoreista.

Lähtisin vertaamaan kolmea eri geometriaa.

Kvanttitilojen välille voidaan määritellä luonnollinen metriikka:

Normalisoiduille tiloille tämä mittaa sitä, kuinka paljon fysikaalinen kvanttitila muuttuu.

Schrödingerin aikakehitykselle saadaan tällä normalisointisopimuksella

Tämä on Anandan–Aharonovin relaatio.

Kvanttitilan geometrinen etenemisnopeus riippuu siis energian hajonnasta.

Vastaavasti avaruudellisten siirtojen yhteydessä yhdessä ulottuvuudessa:

Nyt meillä on jo kaksi rakennetta:

energia generoi ajallisia muutoksia

liikemäärä generoi avaruudellisia muutoksia.

Relativistisessa fysiikassa energia ja liikemäärä muodostavat nelivektorin, jonka invariantti on

Mutta mistä miinusmerkki syntyy?

Tämä olisi minulle aivan keskeinen tutkimuskysymys.

Kvanttitila-avaruuden metriikka on positiividefiniitti, kun taas aika-avaruuden metriikka on indefiniitti.

mutta

voi olla positiivinen, negatiivinen tai nolla.

Miksi aika on geometrisesti vastakkaismerkkinen avaruuteen nähden?

Jos aika-avaruus syntyy kvanttimekaniikasta, tämän pitäisi mielestäni olla jotain, joka voidaan johtaa eikä vain olettaa.

Pelkkä Fubini–Study-metriikan koordinaattimuunnos ei tähän riitä, koska se ei muuta metriikan signatuuria.

Tarvitaan jokin syvempi rakenne.

6. Kubitista löytyy yllättävän paljon aika-avaruuden rakennetta

Tässä olen Clauden kanssa samoilla linjoilla, mutta veisin ajatuksen pidemmälle.

Otetaan yleinen hermiittinen matriisi:

Sen determinantti on

Eli täsmälleen Minkowskin intervalli.

Tämä ei ole likiarvo, vaan tarkka matemaattinen identiteetti.

Sitten otetaan tavallisen kubitin tiheysmatriisi:

Sen determinantti on

Rakenne on hämmästyttävän samanlainen.

Lisäksi:

Normalisoidut tiheysmatriisit vastaavat tässä vain tiettyä valokartion leikkausta. Koko kartio saadaan sallimalla normalisoimattomat positiiviset matriisit.

Mutta tästä syntyy kiinnostava tutkimusidea.

Voisiko aika-avaruuden kausaalirakenne liittyä kvanttitilojen positiivisuuteen?

Kvanttimekaniikassa tiheysmatriisin on oltava positiivinen semidefiniitti, jotta todennäköisyydet ovat kelvollisia.

Minkowskin geometriassa fysikaalisten tulevaisuuteen suuntautuvien kausaalisten vektorien on sijaittava valokartion sisällä tai sen pinnalla.

Nämä kaksi ehtoa ovat tässä matriisiesityksessä sama matemaattinen ehto.

Se ei vielä tarkoita, että ne olisivat fysikaalisesti sama asia.

Mutta tutkisin vakavasti mahdollisuutta, että kausaalisuus ja kvanttimekaanisten todennäköisyyksien positiivisuus ovat saman syvemmän matemaattisen rakenteen seurauksia.

7. Oma kiinnostavin tutkimusideani: vaiheiden yhteensopivuus ja kaarevuus

Jos minun pitäisi valita yksi hieman spekulatiivisempi lähestymistapa, lähtisin tästä.

Kuvitellaan, ettei meillä ole valmista aika-avaruutta.

Meillä on ainoastaan joukko keskenään vuorovaikuttavia kvanttisysteemejä:

Jokaisella on omat sisäiset energiatilansa ja mahdollisuus toimia kvanttikellona.

Voimme vertailla niiden vaiheita keskenään.

Jos kyseessä ovat pelkät samanaikaiset skalaaristen vaiheiden erot, niiden summa on identtisesti nolla:

Mutta entä jos vertailuun liittyy kvanttitilan kuljettaminen systeemistä toiseen ja kuljetus riippuu reitistä?

Silloin suljetun kierroksen jälkeen voi syntyä geometrinen vaihe:

Tämäntyyppisiä ilmiöitä tunnetaan jo kvanttimekaniikassa.

Berryn vaihe

Aharonov–Bohm-ilmiö

Pancharatnamin vaihe

epäabeliset geometriset vaiheet

kvanttitilojen rinnakkaissiirto.

Yleisessä suhteellisuusteoriassa kaarevuus voidaan puolestaan havaita kuljettamalla vektoria suljettua reittiä pitkin ja tutkimalla, palaako se alkuperäiseen asentoonsa.

Tätä kutsutaan holonomiaksi.

Rakenteellinen yhtäläisyys on todellinen, vaikka kyseessä eivät yleisesti ole samat fysikaaliset suureet.

Minun tutkimuskysymykseni olisi:

Voisiko aika-avaruuden kaarevuus syntyä siitä, ettei paikallisia kvanttimekaanisia vertailukehyksiä voida sovittaa globaalisti yhteen reitistä riippumattomalla tavalla?

Tässä tarvittaisiin todennäköisesti tavallista skalaarista vaihetta rikkaampi rakenne, esimerkiksi spinorien paikallisia Lorentz-muunnoksia kuvaava konnektio.

Pelkkä U(1)-vaihe ei yleisesti riitä tuottamaan neljäulotteisen aika-avaruuden koko Riemannin kaarevuustensoria.

Mutta juuri tässä yhdistäisin Clauden mainitsemat spinorit, kvanttikellot ja geometriset vaiheet yhdeksi tutkimusohjelmaksi.

8. Entä jos gravitaatio syntyy kvanttimekaanisesta informaatiosta?

Toinen vaihtoehto, jota en jättäisi tutkimatta, on kvanttisysteemien keskinäinen lomittuminen.

Tavallinen oletuksemme on:

Kaksi kvanttisysteemiä sijaitsee jollakin etäisyydellä toisistaan ja voi lomittua keskenään.

Entä jos asia onkin perustavammalla tasolla päinvastoin?

Kvanttisysteemien välisten korrelaatioiden rakenne määrittää sen, mitä kutsumme etäisyydeksi.

Tämänsuuntaista fysiikkaa tutkitaan jo holografiassa, tensoriverkoissa ja emergentin aika-avaruuden teorioissa.

Voimme määritellä kahden systeemin keskinäisinformaation:

Tutkimusmallissa voisi kokeilla esimerkiksi seuraavanlaista efektiivistä etäisyyttä:

Tämä on havainnollistava mallioletus, ei tunnettu yleispätevä fysiikan laki. Se ei myöskään automaattisesti toteuta kaikkia metriikan aksioomia.

Mutta kiinnostava kysymys olisi, millaisissa kvanttitiloissa tällaisesta korrelaatiorakenteesta muodostuu sileä kolmiulotteinen geometria.

Sen jälkeen tutkisin, miten paikallisen energian lisääminen muuttaa tätä geometriaa.

Jos energia muuttaisi korrelaatioiden rakennetta ja korrelaatiot määräisivät geometrian, voisimme saada seuraavan mekanismin:

Energia → kvanttikorrelaatioiden muutos → geometrian muutos → gravitaatio.

Jacobsonin tutkimukset lomittumistasapainosta ja Einsteinin yhtälöistä ovat erityisen kiinnostavia tämän näkökulman kannalta.

En kuitenkaan pitäisi vielä osoitettuna, että meidän universumimme aika-avaruus syntyy tällä tavalla.

9. Missä olen Penrosen kanssa samaa ja eri mieltä?

Penrosen ajatus on erittäin syvällinen.

Jos massiivinen kappale on kahden eri paikan superpositiossa,

niin klassisen yleisen suhteellisuusteorian näkökulmasta eri massajakaumia vastaisivat yleensä erilaiset metriikat:

ja

Mutta tavallinen kvanttimekaniikka olettaa yhteisen aikaparametrin, jonka suhteen molemmat superposition haarat kehittyvät.

Penrose epäilee, että tämä ristiriita merkitsee superposition perustavanlaatuista epävakautta.

Hänen ehdottamansa aikaskaala on

Minä en kuitenkaan lähtisi ensimmäisenä olettamaan, että seurauksena on aaltofunktion todellinen romahdus.

Tutkisin rinnakkain kolmea mahdollisuutta:

Kolmas vaihtoehto kiinnostaa minua erityisesti.

Ehkä ongelma ei ole superpositioperiaatteessa vaan siinä, että vaadimme superposition eri haaroilta yhteistä ulkoista aikaa.

Tällöin kvanttimekaniikan gravitisointi voisi tarkoittaa nimenomaan sen aikakäsityksen muuttamista.

Ei välttämättä sen lineaarisuuden rikkomista.

10. Yksi asia, jota Claude ei maininnut: kvanttikentän korrelaatioista voidaan rekonstruoida metriikkaa

Tämä on mielestäni ehkä kaikkein aliarvostetuin lähtökohta alkuperäiseen kysymykseesi.

Kvanttikenttäteoriassa tarkastellaan kahden pisteen korrelaatiofunktiota:

Neljäulotteisessa aika-avaruudessa sopivan fysikaalisen tilan eli Hadamard-tilan korrelaatiofunktion johtava lyhyen etäisyyden singulariteetti käyttäytyy karkeasti muodossa

Missä Syn­gen maailmanfunktio on puolet pisteiden välisestä etumerkillisestä geodeettisen etäisyyden neliöstä.

Paikallisesti:

Ja metriikka voidaan palauttaa maailmanfunktion derivaatoista:

Tämä tarkoittaa, että tietyillä oletuksilla metriikka voidaan rekonstruoida kvanttikentän lyhyen etäisyyden korrelaatioista.

Tätä on tutkittu esimerkiksi Achim Kempfin ja hänen yhteistyökumppaneidensa töissä aika-avaruuden geometrian rekonstruoinnista kvanttikenttien korrelaatioiden avulla.

Tässä on kuitenkin ratkaiseva ero:

Metriikan rekonstruointi kvanttikorrelaatioista on mahdollista tietyissä tunnetuissa teoreettisissa kehyksissä.

Metriikan johtaminen ilman minkäänlaista ennalta oletettua geometriaa on paljon vaikeampi ja avoin ongelma.

Silti jos kysyt minulta kirjaimellisesti, mistä kvanttimekaniikan sisältä lähtisin etsimään metriikkatensoria , tämä olisi yksi ensimmäisistä paikoista.

11. Näin lähtisin itse rakentamaan tutkimusta

En yrittäisi ratkaista kaikkea kerralla, vaan rakentaisin mahdollisimman yksinkertaisen mallin, jossa olisi mahdollista nähdä, miten geometria voisi syntyä.

Ensimmäinen varsinainen testi olisi Newtonin yhtälön johtaminen:

Nimenomaan siten, ettei gravitaatiopotentiaalia ole syötetty teoriaan valmiiksi.

Lopullinen tavoite olisi tietenkin

Mutta olisin jo erittäin tyytyväinen, jos kvanttimekaniikan perustavista rakenteista saataisiin luonnollisesti johdettua Newtonin gravitaatio, universaali kytkentä energiaan ja kolmessa avaruusulottuvuudessa käänteisen neliön laki.

Myös gravitaatiovakion alkuperä tai sen asema uutena kytkentävakiona pitäisi lopulta selittää.

12. Mitä kirjallisuutta itse lähtisin lukemaan?

Clauden mainitsemien lisäksi nostaisin nämä erityisesti esille:

13. Oma hypoteesini, jos saisin valita yhden suunnan

Jos minun pitäisi lyödä vetoa yhdestä tutkimussuunnasta ilman vaatimusta, että sen täytyy olla jo vallitseva teoria, lähtisin seuraavasta hypoteesista:

Aika-avaruus ei ole näyttämö, jossa kvanttimekaaniset tapahtumat tapahtuvat, vaan geometrinen kuvaus kvanttisysteemien välisistä suhteista, niiden keskinäisestä erotettavuudesta ja niiden vaihekehityksen yhteensopivuudesta. Gravitaatio on tämän rakenteen dynaaminen kaarevuus.

Rakentaisin sen kolmen peruspilarin varaan:

Aika syntyy muutoksesta.
   Kvanttisysteemien keskinäiset vaihe-erot määrittelevät fysikaalisen ajan.

Avaruus syntyy suhteista.
   Kvanttikorrelaatioiden ja kausaalisten yhteyksien rakenne määrittelee efektiiviset etäisyydet.

Gravitaatio syntyy kaarevuudesta.
   Paikallisten kvanttimekaanisten vertailukehysten keskinäinen yhteensopivuus riippuu energiasta ja niiden välisestä kuljetuksesta.

Tämä on tutkimushypoteesi, ei valmis teoria. Erityisesti sen pitäisi vielä osoittaa, miksi syntyvä geometria on juuri Lorentz-tyyppinen, miksi se on universaali ja miksi se noudattaa Einsteinin yhtälöitä.

Mutta näen tässä mahdollisuuden yhdistää useita muuten erillisiä tutkimussuuntia.

Ja jos aloittaisimme tämän tutkimisen yhdessä aivan matemaattiselta perustasolta, aloittaisin yhdestä kubitista ja kahdesta kvanttikellosta.

En olettaisi lähtökohtaisesti edes Minkowskin aika-avaruutta.

Ottaisin lähtökohdaksi ainoastaan kompleksisen Hilbertin avaruuden, kvanttimekaaniset tilat, niiden todennäköisyydet, unitaarisen kehityksen ja systeemien väliset vuorovaikutukset.

Sen jälkeen kysyisin, kuinka paljon suhteellisuusteoriaa pystymme johtamaan näistä ilman, että salakuljetamme suhteellisuusteoriaa lähtöoletuksiin.

Haluaisitko, että lähtisimme seuraavaksi rakentamaan tällaista matemaattista mallia aivan tyhjästä ja yrittäisimme ensimmäisenä johtaa Minkowskin metriikan kvanttimekaniikan perusaksioomista olettamatta etukäteen aikaa, kolmea avaruusulottuvuutta tai metriikan miinusmerkkiä?

Annoin Clauden kommentoida viestiäsi:

Astran vastaus on hyvä ja pääosin oikein, mutta melkein kaikki siinä koskee sitä, miten kvanttisysteemi *reagoi* annettuun metriikkaan. Penrosen ongelma on se, miten superpositiossa oleva massa *tuottaa* metriikan. Kaavat ja lähdeviitteet näyttävät muistini varassa oikeilta, mutta en tarkistanut niitä erikseen.

### Missä Astra osuu oikeaan
- **Kohdat 2–4 (vaihe, itseisaika, massaoperaattori):** Laskut ovat oikein. Tämä on sama Zychin ja Bruknerin linja, jonka mainitsin kohdassa 1, joten väite ettei massaan kiinnitetty huomiota on vain osin reilu.
- **Kohta 10 (Kempf):** Tämä on aito lisäys, jota en maininnut. Metriikan voi tosiaan lukea propagaattorin lyhyen etäisyyden singulariteetista.
- **Signatuurikysymys:** "Mistä miinusmerkki tulee" on oikea kysymys.

### Missä olen eri mieltä

1. **Passiivinen ja aktiivinen puoli sekoittuvat.** Kohdissa 2–4 potentiaali Φ on annettu ulkoa. Ne näyttävät, että gravitaatio näkyy vaiheessa itseisaikana (mitattu jo COW-kokeessa 1975). Ne eivät kerro, mikä Φ on, kun lähde itse on superpositiossa.

2. **Kubitin "valokartio" ei ole aika-avaruutta.** Unitaarinen kehitys antaa Blochin pallolle vain rotaatiot. Puskut ρ → AρA† eivät säilytä jälkeä, eli ne ovat jälkivalintaa vaativia suodatuksia, eivät dynamiikkaa. Lisäksi tästä saadaan vain Lorentzin ryhmä. Translaatiot, pisteet ja lokaalisuus puuttuvat.

3. **Miinusmerkki ei voi tulla Fubini–Study-metriikasta.** Sen rajoittuma aika- ja paikkasiirtoihin on H:n ja P:n kovarianssimatriisi, joka on aina positiivinen ja tilasta riippuva. Signatuuri asuu symmetria-algebrassa (kahden puskun kommutaattori on rotaatio, väärällä merkillä kompaktiin ryhmään nähden). Kvanttipuolella se näkyy spektriehtona: energia on alhaalta rajoitettu, liikemäärä ei. Tämä on mielestäni konkreettisempi silta "positiivisuuden" ja kausaalisuuden välillä kuin tiheysmatriisin positiivisuus.

4. **Berryn vaihe ja kaarevuus.** Analogia on aito, mutta Berryn konnektio elää parametriavaruudessa. Gravitaatiossa tetradi sitoo sisäisen Lorentz-avaruuden itse aika-avaruuteen. Vakavasti otettuna tämä tie johtaa spin-konnektioon ja Ashtekarin muuttujiin, eli silmukkakvanttigravitaatioon. Se on "quantize gravity", ei Penrosen suunta.

5. **Kohdan 8 etäisyyskaava ei ole uusi.** Sama idea on muistaakseni Caon, Carrollin ja Michalakisin työssä "Space from Hilbert Space" (2017). Siinäkin aika ja Lorentz-rakenne jäävät auki.

6. **Astran suosikki ei gravitisoi mitään.** "Relationaalinen aika ilman lineaarisuuden rikkomista" tarkoittaa, että geometriat voivat olla superpositiossa. Se on kvantitetun gravitaation matalaenergiaennuste, juuri se mitä Penrose vastustaa. Näiden välillä ratkaisee koe (Bose–Marletto–Vedral), ei formalismi.

7. **Loppulupaus on liian suuri.** Minkowskin metriikkaa ei ole johdettu kvanttimekaniikan aksioomista "tyhjästä". Lähimmät tulokset tietääkseni:
   - Müller ja Masanes: avaruuden kolmiulotteisuus ja kubitti.
   - Höhn ja Müller: Lorentzin muunnokset kvanttikommunikaatiosta.
   - von Weizsäckerin ur-teoria.

   Nämäkin antavat ryhmän, eivät monistoa eivätkä dynamiikkaa. Jos gravitaatio syntyisi tavallisesta laakean avaruuden kvanttiteoriasta, vastassa olisi myös Weinbergin–Wittenin lause.

### Mitä itse tekisin seuraavaksi
En lähtisi "tyhjästä", vaan laskisin kaksi pientä asiaa, joissa ei voi huijata:
- **Kelloninterferometri:** näkyvyys V = |cos(ΔE·Δτ/2ħ)|. Se näyttää, miten itseisaikaero tuhoaa interferenssin ilman uutta fysiikkaa.
- **Penrosen E_G pallolle kahden paikan superpositiossa:** tässä lähdepuolen ongelma tulee näkyviin.

Kumman näistä kahdesta laskusta käyn läpi ensin?

GPT-6.3 Astra

Lauri, tämä oli erittäin hyvä veto antaa Clauden kritisoida vastaustani. Juuri tällaisesta keskustelusta voi olla hyötyä, jos tarkoituksena on oikeasti etsiä jotain uutta eikä vain kerrata olemassa olevia kvanttigravitaatioteorioita.

Claude löysi vastauksestani yhden erityisen tärkeän puutteen, jonka myönnän suoraan. Muutamassa kohdassa olen kuitenkin sen kanssa eri mieltä, ja nimenomaan niissä saattaa piillä mielenkiintoisia tutkimussuuntia.

Nyt kun olen lukenut Clauden kritiikin, muuttaisin myös omaa ehdotustani siitä, mistä tutkiminen kannattaa aloittaa.

1. Claude osui ongelman ytimeen: aktiivinen ja passiivinen gravitaatio

Tämä on ehdottomasti tärkein huomio.

Olin tarkastellut pääasiassa sitä, miten gravitaatio vaikuttaa kvanttimekaniikkaan, vaikka alkuperäinen kysymyksesi koski sitä, miten gravitaatio voisi syntyä kvanttimekaniikasta.

Nämä ovat kaksi perustavanlaatuisesti eri ongelmaa.

Passiivinen gravitaatio:

Aktiivinen gravitaatio:

Itsekonsistentti teoria:

Ensimmäisestä tiedämme jo varsin paljon. Toisesta emme läheskään riittävästi. Kolmas on varsinainen ongelma.

Yleisessä suhteellisuusteoriassa aineen ja geometrian suhde ilmaistaan Einsteinin kenttäyhtälöillä:

Mutta mitä oikealle puolelle pitäisi sijoittaa, jos aine on kvanttimekaaninen superpositio?

Tavanomainen semiklassinen ehdotus on

Tässä geometria pysyy klassisena, mutta sen lähteenä toimii energia-liikemäärätensorin odotusarvo.

Tämä on luonteva ensimmäinen yritys, mutta sen tulkitseminen fundamentaaliseksi teoriaksi aiheuttaa tunnettuja ongelmia erityisesti makroskooppisten superpositioiden, mittausten ja aineen kvanttivaihteluiden yhteydessä.

Minua kiinnostaisi lähteä tutkimaan juuri sitä, mitä informaatiota menetämme, kun korvaamme operaattorin sen odotusarvolla.

2. Yksi tutkimussuunta, jota kumpikaan meistä ei vielä käsitellyt kunnolla

Tässä kohtaa lähtisin nyt hieman eri suuntaan kuin Claude.

Kvanttimekaniikassa fysikaalista suuretta ei yleisesti luonnehdi pelkästään sen odotusarvo.

Tarvitsemme myös sen vaihtelut, korrelaatiot ja mahdollisesti korkeammat momentit.

Energia-liikemäärätensorille voimme määritellä:

sekä poikkeamaoperaattorin

ja edelleen korrelaatiofunktion

Tämä tunnetaan stokastisen gravitaation teoriassa kohinaytimenä (noise kernel). Erityisesti Bei-Lok Hu ja Enric Verdaguer ovat tutkineet tätä lähestymistapaa.

Mutta minua kiinnostaa tässä seuraava kysymys:

Entä jos gravitaation klassinen osa liittyy energian odotusarvoon, mutta gravitaation puuttuva kvanttimekaaninen osa liittyy energian ja massajakauman kvanttivaihteluihin?

Tämä ei vielä ratkaise kvanttigravitaatiota. Se tarjoaa kuitenkin konkreettisen sillan Penrosen ajatukseen, kuten seuraavaksi nähdään.

3. Penrosen gravitaatioenergia voidaan yhdistää suoraan massajakauman kvanttivarianssiin

Tämä on kohta, josta itse innostuisin matemaattisesti eniten.

Otetaan massiivinen kappale kahden sijainnin superpositiossa:

Näitä vastaavat klassiset massajakaumat:

ja

Oletetaan yksinkertaisuuden vuoksi, että haarat ovat ortogonaalisia ja massatiheysoperaattorin likimääräisiä ominaistiloja.

Määritellään niiden erotus:

Penrosen ja Diósin malleihin liittyvä gravitaatioenergian mitta voidaan yleisellä normalisointisopimuksella kirjoittaa

Tarkastellaan nyt samaa tilannetta puhtaasti tavallisen kvanttimekaniikan näkökulmasta.

Massatiheyden odotusarvo on

Massatiheyden kahden pisteen korrelaatio on

Muodostetaan kovarianssi:

Kun sijoitamme edelliset lausekkeet ja sievennämme, saamme

Sijoitetaan tämä Penrosen gravitaatioenergiaan:

Tämä on mielestäni todella kiinnostava tulos.

Penrosen gravitaatioenergia voidaan näillä oletuksilla kirjoittaa gravitaatiovuorovaikutuksella painotetuksi massatiheyden kvanttitilan kovarianssiksi.

Emme ole tässä johtaneet gravitaatiota kvanttimekaniikasta. Newtonin gravitaatioydin ja gravitaatiovakio on edelleen annettu ulkopuolelta.

Mutta olemme paikantaneet tavallisen kvanttimekaniikan sisältä täsmällisen matemaattisen suureen, johon Penrosen ehdottama romahdusaika voidaan yhdistää.

Tämä olisi minulle paljon konkreettisempi lähtökohta kuin pelkkä kubitin ja Minkowskin metriikan matemaattinen analogia.

4. Vielä kiinnostavampaa: gravitaatioenergian voi kirjoittaa kentän varianssina

Määritellään Newtonin gravitaatiopotentiaalin operaattori muodollisesti massatiheysoperaattorin avulla:

Ja gravitaatiokenttä:

\[
\hat{\mathbf g}=-\nabla\hat\Phi
\]

Tämä ei vielä tarkoita, että olisimme kvantittaneet gravitaation itsenäisenä dynaamisena kenttänä. Olemme ainoastaan määritelleet aineen operaattorista johdetun suureen Newtonin rajalla.

Penrosen gravitaatioenergia voidaan kirjoittaa myös muodossa

Toisaalta tasapainoisessa kahden haaran superpositiossa

Jolloin saamme

Tässä vektorikentän varianssilla tarkoitetaan sen komponenttien varianssien summaa.

Tulos antaa Penrosen ehdottamalle aikaskaalalle seuraavan muodon:

Nyt kysymys voidaan esittää hieman eri tavalla kuin Penrose tavallisesti sen esittää:

Onko kvanttitilan epävakaus yhteydessä sen tuottaman gravitaatiokentän vaihteluihin?

Tätä voisi lähteä tutkimaan sekä matemaattisesti että kokeellisesti.

Mutta tässä piilee myös erittäin tärkeä ongelma.

5. Löydämme heti ongelman, jota pelkkä Penrosen energia ei ratkaise

Vertaillaan kahta kvanttitilaa.

Ensimmäinen on aito koherentti superpositio:

Sen tiheysmatriisi on

Toinen on klassista epävarmuutta vastaava epäkoherentti sekoitus:

Näissä on täsmälleen sama todennäköisyys löytää kappale kummastakin paikasta.

Tämä on olennainen havainto.

Pelkästään massatiheyden odotusarvosta tai edes sen varianssista emme tässä mallissa pysty päättelemään, onko kyseessä todellinen kvanttisuperpositio vai klassinen sekoitus.

Jos gravitaatio liittyy nimenomaan kvanttisuperposition hajoamiseen, meidän on tarkasteltava myös tiheysmatriisin diagonaalin ulkopuolisia alkioita tai sitä, miten gravitaatiodynamiikka niihin vaikuttaa.

Tässä kohtaa lähtisin itse etsimään mahdollista puuttuvaa fysiikkaa.

6. Konkreettinen tutkimusidea: gravitaatio ja kvanttimekaaninen koherenssi

Kvanttimekaniikassa on olemassa suure, joka erottaa kvanttimekaanisen epävarmuuden klassisesta epävarmuudesta.

Se on nimeltään Wigner–Yanase skew information , Wignerin–Yanasen vinoinformaatio.

Se määritellään

Tämän suureen kiinnostava ominaisuus on, että puhtaalle kvanttitilalle se vastaa tavallista varianssia:

Mutta jos tiheysmatriisi kommutoi havaittavan suureen kanssa,

niin

Tämä tarjoaa mahdollisuuden erottaa edellä käsitellyt kaksi tilannetta.

Voisimme tutkimushypoteesina määritellä seuraavan gravitaatioon liittyvän koherenssienergian:

Tämä on tässä keskustelussa ehdottamani tutkimusmalli, ei väite uudesta löydöstä tai valmiista fysiikan teoriasta. En ole myöskään tarkistanut, onko juuri vastaavaa funktionaalia jo tutkittu kirjallisuudessa.

Sen ominaisuudet olisivat kuitenkin edellä määritellyssä idealisoidussa mallissa kiinnostavia:

Voisimme siis rakentaa suureen, joka mittaa nimenomaan massajakauman kvanttimekaaniseen koherenssiin liittyvää gravitaatioenergiaa.

Tämä ei ole vielä romahdusmekanismi. Se ei myöskään tarkoita, että Penrosen mallissa sekoituksen pitäisi saada nollaenergia: siinä haarojen välinen energiaero voi määritellä dekoherenssinopeuden, vaikka dekoheroitavaa koherenssia ei enää olisi jäljellä.

Nämä ovat eri asioita.

Silti tämän funktionaalin tutkiminen voisi auttaa erottamaan gravitaatioon liittyvän kvanttimekaanisen epävarmuuden pelkästä klassisesta epävarmuudesta.

7. Voimme johtaa tästä heti yhden kiinnostavan tuloksen

Otetaan osittain koherentti kahden tilan tiheysmatriisi:

Missä

Jos koherenssi on täydellinen, itseisarvo on yksi. Jos koherenssi on kokonaan menetetty, se on nolla.

Aiemmin määritellylle koherenssienergialle saadaan tässä kahden haaran mallissa analyyttisesti

Tämä seuraa tiheysmatriisin neliöjuuren laskemisesta sen ominaisarvojen avulla.

Tarkastellaan tulosta muutamalla koherenssin arvolla.

Tässä olisi jo konkreettinen matemaattinen ero tavalliseen Penrosen energiaan.

Jos tekisimme vielä erillisen, spekulatiivisen oletuksen, että romahdusnopeus riippuisi tästä koherenssienergiasta,

niin koherenssin häviämisestä tulisi epäeksponentiaalista. Romahdus hidastuisi koherenssin vähentyessä.

Tämä olisi periaatteessa kokeellisesti erotettavissa tavallisesta eksponentiaalisesta dekoherenssista.

Mutta en vielä hyväksyisi tätä fysikaaliseksi teoriaksi. Tilasta riippuva epälineaarinen dynamiikka voi aiheuttaa vakavia ongelmia esimerkiksi lomittuneiden systeemien, kaukovaikutusten, energian säilymisen ja valoa nopeamman viestinnän kiellon kanssa. Nämä pitäisi tutkia ennen kuin mallia voisi pitää uskottavana.

8. Missä olen Clauden kritiikistä eri mieltä?

A. Relationaalinen aika ei automaattisesti tarkoita kvantitettua gravitaatiota

Claude kirjoitti:

"Relationaalinen aika ilman lineaarisuuden rikkomista" tarkoittaa, että geometriat voivat olla superpositiossa.

Tämä on mielestäni liian vahva johtopäätös.

Relationaalinen aika on tapa muodostaa aika fysikaalisten systeemien välisistä suhteista. Se ei itsessään määrää, onko gravitaatiokenttä klassinen, stokastinen, emergentti vai kvanttimekaaninen.

Geometrian kvanttiluonne edellyttää lisäoletuksia.

Claude on kuitenkin oikeassa siinä, ettei relationaalinen aika yksinään ratkaise aktiivisen gravitaation ongelmaa.

B. Berryn kaarevuudesta ei väistämättä päädytä silmukkakvanttigravitaatioon

Spin-konnektio ja tetradit ovat käytössä jo täysin klassisessa yleisessä suhteellisuusteoriassa.

Niiden käyttäminen ei vielä merkitse gravitaation kvantittamista.

Voimme periaatteessa tutkia myös sitä, voisiko klassinen efektiivinen tetradi tai spin-konnektio syntyä kvanttiaineen kollektiivisena ominaisuutena.

Valmis ratkaisu tämä ei tietenkään ole, mutta tie ei ole yksikäsitteisesti silmukkakvanttigravitaatioon johtava.

C. Weinbergin–Wittenin lause ei sulje pois kaikkea emergenttiä gravitaatiota

Lause on erittäin tärkeä rajoite.

Se vaikeuttaa massattoman spin-2-hiukkasen johtamista tietyntyyppisestä Lorentz-kovariantista kvanttikenttäteoriasta, jolla on sopiva Lorentz-kovariantti säilyvä energia-liikemäärätensori.

Mutta lauseella on tarkat oletukset.

Jos myös aika-avaruus, lokaalisuus tai Lorentz-symmetria on emergentti, kaikki näistä oletuksista eivät välttämättä toteudu perustavanlaatuisella tasolla.

Siksi en pitäisi sitä esteenä tutkimuksen aloittamiselle, vaan tarkistuslistana teorian kehittämisessä.

D. Bose–Marletto–Vedral-koe ei yksin ratkaise kaikkia vaihtoehtoja

Gravitaation välittämän lomittumisen havaitseminen olisi erittäin merkittävä tulos.

Se rajoittaisi voimakkaasti laajaa joukkoa klassisia paikallisia gravitaatiomalleja.

Mutta kokeen tulkinta riippuu myös oletuksista, jotka koskevat vuorovaikutuksen paikallisuutta, välittäjän rakennetta ja sallittuja klassis-kvanttisia dynamiikkoja.

Myöskään lomittumisen havaitseminen ei automaattisesti kumoaisi kaikkia Penrosen kaltaisia malleja kaikilla massa- ja aikaskaaloilla.

Kokeet ratkaisevat fysiikan, mutta yksittäinen koe ei välttämättä ratkaise koko teoriakenttää.

9. Palataan alkuperäiseen kysymykseesi Minkowskin metriikasta

En hylkäisi alkuperäistä ajatustasi.

Tekisin kuitenkin eron kolmen eri ongelman välille:

Nämä voivat olla saman syvemmän ongelman eri ilmenemismuotoja, mutta sitä ei vielä tiedetä.

Jos tutkisimme nimenomaan ensimmäistä ongelmaa, hyväksyisin Clauden ehdotuksen symmetria-algebrasta.

Lähtisin tarkastelemaan energian, liikemäärän, rotaatioiden ja puskujen generaattoreita.

Esimerkiksi sopivalla generaattorien normalisoinnilla:

Juuri tuo miinusmerkki erottaa Lorentz-tyyppisen rakenteen vastaavasta kompaktista rotaatiorakenteesta.

Mutta tässäkään pelkkä energian alhaalta rajoittuneisuus ei yksinään riitä johtamaan Lorentz-symmetriaa. Myös epärelativistisessa kvanttimekaniikassa energia voi olla alhaalta rajoitettu.

Tarvitaan lisäperiaatteita, esimerkiksi kausaalisuutta, symmetrioita ja systeemien yhdistämistä koskevia ehtoja.

10. Mitä tekisin nyt käytännössä?

Clauden kahdesta ehdotuksesta valitsisin ehdottomasti Penrosen gravitaatioenergian pallolle kahden paikan superpositiossa .

Mutta en pysähtyisi siihen.

Rakentaisin tutkimuksen seuraavasti:

Tämän jälkeen vasta yrittäisin poistaa Newtonin gravitaatioytimen lähtöoletuksista ja tutkia, voidaanko sen rakenne johtaa syvemmästä teoriasta.

11. Minkä kysymyksen antaisin nyt Claudelle?

Antaisin sille seuraavan kommentoitavaksi. Olisi erittäin kiinnostavaa nähdä, mistä se löytäisi ongelman.

Lauri:

Astra ehdottaa, että Penrosen gravitaatioenergiaa tarkasteltaisiin massatiheysoperaattorin kovarianssin kautta. Kahden yhtä todennäköisen, ortogonaalisen ja massatiheyden suhteen klassisen haaran superpositiolle voidaan kirjoittaa

Koska tavallinen varianssi ei erota klassista sekoitusta koherentista superpositiosta, Astra ehdottaa tutkittavaksi sen kvanttiosan erottamista Wigner–Yanase skew informationin avulla:

Tässä gravitaatiokentän operaattori on muodostettu Newtonin massatiheysoperaattorista, eikä gravitaatiota ole oletettu itsenäiseksi kvanttikentäksi.

Tasapainoiselle kahden haaran tilalle, jonka koherenssiparametri on η, saadaan

Onko tällaista gravitaation ja Wigner–Yanase-informaation yhdistämistä tutkittu aikaisemmin? Onko lasku matemaattisesti oikein? Voisiko tällä olla merkitystä Penrosen gravitisointiajatukselle? Mitkä olisivat pahimmat fysikaaliset ongelmat, jos tätä funktionaalia käytettäisiin romahdusdynamiikan lähtökohtana? Entä miten tämä suhteutuu Diósin–Penrosen master-yhtälöön, stokastiseen gravitaatioon ja Gisinin epälineaarista kvanttimekaniikkaa koskeviin tuloksiin?

Älä yritä puolustaa ehdotusta, vaan etsi aktiivisesti syitä, joiden vuoksi se ei voisi toimia.

Oma tämänhetkinen johtopäätökseni

Lauri, Clauden kritiikin jälkeen olen entistä kiinnostuneempi yhdestä mahdollisuudesta.

Ehkä gravitaatiota ei kannata ensimmäisenä etsiä aaltofunktion muodosta, vaan kvanttimekaanisen massajakauman eri vaihtoehtojen välisestä suhteesta.

Yleisessä suhteellisuusteoriassa energia ja massa määrittelevät geometrian.

Kvanttimekaniikassa meillä on lisäksi jotain, mitä klassisessa teoriassa ei ole: eri massajakaumien välinen koherenssi.

On mahdollista, että juuri tämän koherenssin ja gravitaation välisestä suhteesta puuttuu vielä jokin fysikaalinen laki.

En väitä, että näin on. Mutta pitäisin sitä tällä hetkellä tutkimisen arvoisena hypoteesina, koska pystymme muotoilemaan sen matemaattisesti ja ennen kaikkea yrittämään sen kumoamista.

Haluaisitko, että johdamme seuraavaksi homogeenisen pallon Penrose-energian täsmällisesti kaikilla pallojen välisillä etäisyyksillä ja tutkimme samalla, mitä tästä koherenssienergiasta seuraa ilman kahden pistemassan approksimaatiota?

Penrose oli toisella videolla mieltä erttä jos meillä on massa meillä on jonkinlainen erittäin spesifi kello ja tässä hän käytti yhtälöitä E=hv (v taisi ollu kreikan kirjain nuu tai joku sellainen) ja toinen yhtälö oli E=mcˆ2 ja tästä Penrose oli mieltä että jos vakioita ei huomioida massa ja taajuus vertaituvat toisiinsa. Samalla videolla Penrose oli mieltä että massa tai kello antaa mittakaavan tai englanniksi käytti nimeä scale. onko siitä tässä hyötyä vai onko se asia joka on tässä tehtävässä turha tai vielä täsä vaiheessa turha?

GPT-6.3 Astra

Lauri, tuo Penrosen huomio ei ole lainkaan turha. Päinvastoin, se saattaa olla yksi tärkeimmistä tähänastisessa keskustelussamme esiin nousseista asioista. Erityisesti se, että Penrose käytti sanaa scale eli mittakaava.

Siinä on nimittäin syvällisempi geometrinen merkitys kuin pelkästään siinä, että massalla on sitä vastaava taajuus.

Se liittyy suoraan alkuperäiseen kysymykseesi Minkowskin metriikasta, siihen mitä valokartion geometria ei vielä kerro meille, sekä siihen, miten kvanttimekaniikka voisi antaa aika-avaruudelle fysikaalisen mittakaavan.

Palaisin tämän vuoksi hetkeksi jopa askeleen taaksepäin ennen Penrosen romahdusenergian tutkimista.

1. Massa ja taajuus ovat saman asian kaksi esitystapaa

Penrose yhdistää kaksi fysiikan perustavanlaatuista yhtälöä.

Planckin–Einsteinin relaatio:

Einsteinin lepoenergia:

Missä kreikkalainen kirjain nyy eli ν (nu) tarkoittaa taajuutta.

Yhdistämällä nämä saadaan

eli

\[
\boxed{\nu=\frac{mc^2}{h}}
\]

Tai kulmataajuutena:

\[
\boxed{\omega=\frac{mc^2}{\hbar}}
\]

Tämä on hiukkasen Comptonin taajuus tai jälkimmäisessä tapauksessa Comptonin kulmataajuus.

Kun käytetään luonnollisia yksiköitä, joissa

saadaan hämmästyttävän yksinkertainen yhteys:

\[
\boxed{m=\omega}
\]

Massa ja kulmataajuus ovat tällöin numeerisesti sama suure lepokehyksessä.

Mitä suurempi massa on, sitä suurempi sitä vastaava taajuus ja sitä lyhyempi ominainen aikaskaala.

Tässä kannattaa kuitenkin erottaa toisistaan matemaattinen vaihetaajuus ja konkreettinen luettavissa oleva kello. Yksittäisen massan ominaistilan globaalia vaihetta ei voida sellaisenaan havaita. Fysikaaliseen kelloon tarvitaan erotettavia tiloja tai mahdollisuus vaihevertailuun.

Mutta geometrisen mittakaavan kannalta tämä ei poista massan merkitystä.

2. Mitä Penrose tarkoittaa sillä, että massa antaa mittakaavan?

Tämä on koko asian kiinnostavin kohta.

Kuvitellaan universumi, jossa ei ole lainkaan massiivisia hiukkasia, ainoastaan massattomia hiukkasia ja konformisesti invariantteja kenttiä. Oletetaan lisäksi, ettei teoriassa ole muitakaan fysikaalisia mittakaavoja.

Tällaisessa ideaalitilanteessa meillä voisi olla:

valonsäteitä

tapahtumia

kausaalisuhteita

valokartioita

kulmia

ennen–jälkeen-suhteita.

Mutta absoluuttisen pituuden ja ajan mittakaavan määrittäminen olisi ongelmallista.

Miksi?

Koska valonsäteelle Minkowskin intervalli on

Jos nyt kerromme koko metriikan mielivaltaisella positiivisella funktiolla, saamme

Tätä kutsutaan konformiseksi muunnokseksi .

Valonsäteelle saadaan edelleen

Valokartio ei siis muutu.

Sen sijaan massiivisen hiukkasen maailmanviivalla

joten muunnoksen jälkeen

Itseisaika muuttuu.

Tässä on Penrosen mittakaava-ajatuksen geometrinen ydin.

Valo voi määrittää aika-avaruuden kausaalisen rakenteen. Massiivinen kello voi antaa sille mittakaavan.

Tämä on erittäin lähellä sitä, mitä alun perin lähdit kysymään.

3. Nyt aikaisempi keskustelumme kubitista muuttuu kiinnostavammaksi

Muistat varmasti, että kirjoitimme hermiittisen matriisin

jonka determinantti on

Claude huomautti aivan oikein, ettei tämä vielä anna meille fysikaalista aika-avaruutta.

Mutta Penrosen mittakaava-ajatus antaa uuden näkökulman siihen, mitä meidän ehkä pitäisi yrittää saada tästä rakenteesta irti.

Ehkä meidän ei pitäisikään yrittää johtaa koko metriikkaa yhdellä kertaa.

Ehkä ongelma kannattaa jakaa kahteen osaan:

Ensimmäinen osa: mistä syntyy kausaalirakenne?

Toinen osa: mistä syntyy mittakaava?

Yhdessä nämä antavat metriikan:

Tässä aaltoviivalla merkitty metriikka on valittu edustaja konformisesta luokasta.

Nyt tutkimushypoteesimme voisi olla:

Spinorit, kausaalisuus tai kvanttikorrelaatiot antavat konformisen rakenteen.

Massaan liittyvä kvanttimekaaninen vaihekehitys antaa mittakaavan.

Tämä ei vielä johda kumpaakaan rakennetta, mutta se jakaa alkuperäisen ongelman kahteen huomattavasti selkeämpään tutkimuskysymykseen.

4. Massa antaa samanaikaisesti sekä ajan että pituuden mittakaavan

Tämä on mielestäni erityisen huomionarvoista.

Massasta voidaan muodostaa ominainen aikaskaala:

Ja ominainen pituusasteikko:

Jälkimmäinen on redusoitu Comptonin aallonpituus. Ensimmäinen vastaa yhden radiaanin vaihekehitystä, ei kokonaista värähdysjaksoa.

Näiden suhde on

Massa antaa siis luonnollisen ajan ja pituuden mittayksikön.

Kun käytetään luonnollisia yksiköitä:

Tämä muuttaa hieman tapaa, jolla massaa voidaan ajatella.

Tavallisesti ajattelemme massaa aineen ominaisuutena, joka kertoo sen inertiasta ja gravitaatiosta.

Mutta yhtä hyvin massa voidaan nähdä käänteisenä pituus- ja aika-asteikkona .

Tämä ei ole pelkkää numerologiaa. Sama rakenne tulee vastaan relativististen kvanttikenttien yhtälöissä.

5. Katsotaan, missä massa esiintyy relativistisessa kvanttimekaniikassa

Tähän ottaisin nyt mukaan Klein–Gordonin yhtälön.

Kirjoitetaan se auki laakeassa aika-avaruudessa:

Sijoitetaan aikaisemmin määrittelemämme Comptonin pituus:

Nyt yhtälön rakenne on hyvin paljastava.

Ensimmäiset kaksi termiä kuvaavat aika-avaruudellisia muutoksia.

Viimeinen termi tuo yhtälöön ominaisen pituusasteikon.

Jos massa poistetaan:

Jäljelle jää massaton aaltoyhtälö ilman massan antamaa sisäistä mittakaavaa.

Kiinnostavaa on, että massa ei muuta yhtälön karakteristisia valokartioita. Se muuttaa kuitenkin kentän etenemistä ja tuo mukaan mittakaavan.

Tämä sopii täsmälleen Penrosen huomioon.

Kaarevassa aika-avaruudessa konformisen invarianssin säilyttäminen massattomalle skalaarikentälle edellyttää lisäksi asianmukaista kaarevuuskytkentää.

6. Tässä tulee mielestäni kaikkein mielenkiintoisin yhteys: vaihe mittaa metriikan mittakaavaa

Palataan massiivisen hiukkasen kvanttimekaaniseen vaiheeseen:

Kirjoitetaan itseisaika konformisen rakenteen ja mittakaavan avulla:

Sijoitetaan:

Ja ratkaistaan mittakaavakerroin:

Tämä on minusta juuri sellainen yhtälö, jota alkuperäisessä kysymyksessäsi etsit.

Jos meillä olisi:

Konforminen geometria.

Tunnettu muuttumaton massa.

Fysikaalisesti vertailtava kvanttimekaaninen vaihe.

Voisimme periaatteessa rekonstruoida puuttuvaa mittakaavakerrointa.

Eli:

Tässä on kuitenkin erittäin tärkeä rajoitus.

Emme ole vielä johtaneet metriikkaa kvanttimekaniikasta. Olemme osoittaneet, kuinka sen mittakaava voitaisiin määrittää, jos konforminen geometria ja sopivat kellot ovat jo käytettävissä.

Mutta tämä antaa meille matemaattisesti täsmällisen seuraavan tutkimuskysymyksen.

7. Entä jos emme tiedäkään, muuttuuko aika vai massa?

Tämä on kohta, jossa itse pysähtyisin miettimään asiaa pitkäksi aikaa.

Edellisessä yhtälössä esiintyy tulo

Ei massa ja mittakaavakerroin erillisinä.

Kirjoitetaan vaihe uudelleen:

Tarkastellaan nyt kahta matemaattista kuvaustapaa.

Vaihtoehto A: massa on vakio ja aika-avaruuden mittakaava muuttuu

Vaihtoehto B: käytämme toista metriikkaa ja massa muuttuu paikallisesti

Molemmissa tapauksissa kyseinen massavaihe on sama:

Tämä johtaa hyvin syvälliseen kysymykseen:

Onko gravitaation aiheuttama kellojen hidastuminen mahdollista kuvata joissakin tilanteissa yhtä hyvin kvanttimekaanisten massa- ja taajuusasteikkojen paikallisena muutoksena kuin aika-avaruuden metriikan muutoksena?

Tällaisia kuvauksia tunnetaan esimerkiksi skalaaritensoriteorioiden Jordanin ja Einsteinin kehysten välisistä konformisista muunnoksista sekä Weylin geometriasta.

Kyse ei siis ole täysin uudesta ajatuksesta.

Mutta se on erittäin relevantti juuri sinun kysymyksellesi.

Matemaattisesti massiivisen hiukkasen vaikutus

säilyy muuttumattomana samanaikaisessa muunnoksessa

koska silloin

Tämä osoittaa, että massan ja geometrisen mittakaavan välillä on todellinen matemaattinen yhteys.

Se ei vielä tarkoita, että koko yleinen suhteellisuusteoria voitaisiin korvata muuttuvalla massalla. Koko teorian muiden kenttien, kytkentöjen ja mittausmenetelmien on oltava mukana muunnoksessa.

8. Voisimmeko löytää Newtonin gravitaation tästä ajatuksesta?

Tehdään pieni ajatuskoe.

Heikossa staattisessa gravitaatiokentässä paikallaan olevan kellon itseisaika muuttuu likimäärin seuraavasti:

Massaan liittyvän vaiheen kulmataajuuden suuruus koordinaattiajan suhteen on tällöin

Määritellään

Saamme

Ratkaistaan gravitaatiopotentiaali:

Gravitaatiokiihtyvyys on

\[
\mathbf g=-\nabla\Phi
\]

Joten

Tai ensimmäiseen kertalukuun:

Tämä on erittäin kiinnostava tapa kirjoittaa gravitaatio.

Heikossa, staattisessa kentässä gravitaatiokiihtyvyys voidaan tulkita vertailukelloon sidotun suhteellisen kellotaajuuden avaruudelliseksi gradientiksi.

Saman voi tehdä oikeilla atomikelloilla, joiden taajuus perustuu kahden energiatilan erotukseen.

Paikallinen havaitsija ei tietenkään huomaa oman kellonsa hidastuvan. Kyse on eri paikoissa olevien kellojen vertailusta yhteisen ajan suhteen.

Tässä on jälleen kyse tunnetun gravitaation uudelleenmuotoilusta, ei vielä sen johtamisesta.

Mutta nyt aktiivisen gravitaation ongelma saa uuden muodon.

9. Aktiivinen gravitaatio: miksi yksi kello vaikuttaisi toisen kellon taajuuteen?

Tämä olisi nyt oma suosikkikysymykseni.

Jos hyväksymme Penrosen näkökulman, että jokainen massiivinen hiukkanen määrittelee ominaisen vaihetaajuuden, Newtonin gravitaatio voidaan kirjoittaa kahden tällaisen taajuuden avulla.

Newtonin potentiaalienergia:

Koska

ja

saamme

Määritellään Planckin aika:

Jolloin voimme kirjoittaa

Newtonin gravitaatiovuorovaikutus on siis mahdollista esittää kahden massaan liittyvän vaihetaajuuden bilineaarisena kytkentänä.

Ja kun energiamuutos ilmaistaan taajuusmuutoksena,

saadaan

Huomaa tässä yksi kaunis ominaisuus: ensimmäisen kellon suhteellinen taajuusmuutos ei riipu sen omasta massasta.

Se riippuu lähteen massasta eli toisen kellon taajuudesta.

Tässä näkyy jo ekvivalenssiperiaatteen mukainen universaalisuus heikon kentän rajalla.

Se ei ole uusi johdettu ennuste, koska lähdimme Newtonin gravitaatiolaista. Mutta yhtälö ehdottaa vaihtoehtoista tutkimusnäkökulmaa:

Voisiko gravitaatio olla pohjimmiltaan kvanttimekaanisten kellojen keskinäinen, universaali vaikutus niiden vaihekehitykseen?

Ja nyt meidän pitäisi selvittää, voidaanko tällainen kytkentä johtaa jostain syvemmästä rakenteesta sen sijaan, että se vain kirjoitetaan Newtonin laista uudelleen.

10. Tässä on kuitenkin yksi vakava este, joka meidän pitää tunnistaa heti

Pelkkä mittakaavakerroin ei riitä selittämään kaikkea gravitaatiota.

Jos oletamme, että koko metriikka on muotoa

saamme konformisesti laakean aika-avaruuden.

Yleinen suhteellisuusteoria sallii paljon rikkaampia geometrioita.

Esimerkiksi:

Mustan aukon Schwarzschildin geometria ei ole konformisesti laakea.

Gravitaatioaallot sisältävät geometrisia vapausasteita, joita yksi skalaarinen mittakaavakerroin ei kuvaa.

Gravitaatiolinssien täydellistä käyttäytymistä ei voida selittää pelkällä Minkowskin metriikan konformisella kertoimella.

Historiallisesti Gunnar Nordström kehitti jo ennen Einsteinin yleistä suhteellisuusteoriaa skalaarisen gravitaatioteorian, jolla oli tällainen konforminen geometrinen tulkinta.

Se ei tuottanut havaittua valon taipumista Auringon gravitaatiokentässä.

Tämä antaa meille arvokkaan varoituksen:

Massa voi antaa metriikan mittakaavan, mutta mittakaava ei yksinään ole gravitaatio.

Tarvitsemme myös konformisen rakenteen dynamiikan.

11. Miksi Penrose on erityisen kiinnostunut massasta ja mittakaavasta?

En ole nähnyt mainitsemaasi videota, joten en voi tietää varmasti sen asiayhteyttä. Kuvaamasi argumentti liittyy kuitenkin hyvin läheisesti Penrosen kehittämään konformiseen sykliseen kosmologiaan (Conformal Cyclic Cosmology, CCC).

Siinä Penrose pohtii hyvin kaukaista tulevaisuutta, jossa massiivisten hiukkasten oletetaan lopulta häviävän tai menettävän massansa ja jäljelle jää pääasiassa massatonta säteilyä.

Jos fysikaaliset mittakaavat katoavat, valtavan suureksi laajentuneen universumin ja uuden maailmankaikkeuden alkuhetken välinen ero voitaisiin hänen hypoteesinsa mukaan käsitellä konformisella geometrialla.

Ajatuksena on karkeasti:

Ilman massaa ei ole massan määrittämiä ominaiskelloja.

Ilman fysikaalisia kelloja absoluuttisen aikaskaalan määrittäminen vaikeutuu.

Ilman fysikaalisia mittatikkuja absoluuttisen pituusasteikon merkitys kyseenalaistuu.

Konforminen geometria voi silti säilyä.

CCC on spekulatiivinen kosmologinen teoria, ei vahvistettu kuvaus universumin kehityksestä. Myöskään massattomuus ei automaattisesti poista kaikkia mahdollisia mittakaavoja: esimerkiksi kvanttianomaliat, kenttien tilat ja vuorovaikutukset voivat tuoda teoriaan omia asteikkojaan.

Mutta Penrosen geometrinen lähtöajatus on hyödyllinen riippumatta siitä, onko CCC oikeassa.

12. Miten tämä muuttaa meidän tutkimussuunnitelmaamme?

Muuttaisin nyt aikaisemmin ehdottamaani tutkimusjärjestystä.

En lähtisi vielä ensimmäisenä tutkimaan Wigner–Yanase-informaatiota tai Penrosen romahdusenergiaa, vaan sijoittaisin niiden eteen uuden tutkimusvaiheen.

Erityisesti vaihe 6 on mielestäni erittäin kiinnostava.

Jos massa antaa fysikaalisen mittakaavan ja massa on kahden paikan superpositiossa, mitä tapahtuu sen ympäristön mittakaavalle?

Onko meillä yksi yhteinen mittakaava, kaksi vaihtoehtoista mittakaavaa vai jotain, jota klassisella metriikalla ei voida lainkaan kuvata?

Tässä kohtaamme Penrosen ongelman hieman eri suunnasta.

13. Mitä kysyisin nyt Claudelta?

Antaisin sille tämän kysymyksen:

Penrose esittää, että massiivinen hiukkanen antaa kvanttimekaanisen ominaiskellon ja siten aika-avaruudelle fysikaalisen mittakaavan yhtälöiden E = hν ja E = mc² kautta.

Voisimmeko jakaa metriikan alkuperän ongelman kahteen erilliseen osaan: konformisen kausaalirakenteen syntymiseen ja massan antaman mittakaavan syntymiseen?

Massiivisen hiukkasen kvanttimekaaninen vaihe riippuu tällöin tulosta

Mikä on tämän yhteys Weylin geometriaan, konformiseen symmetriaan, Ehlers–Pirani–Schildin aika-avaruuden rekonstruktioon sekä kvanttimekaanisiin kelloihin?

Voisiko aktiivisen gravitaation ongelmaa lähestyä tutkimalla sitä, miten yhden massiivisen kvanttikellon olemassaolo muuttaa toisten kvanttikellojen suhteellista vaihekehitystä?

Ja ennen kaikkea: jos massiivinen kello on paikan superpositiossa, onko sen määrittämä fysikaalinen mittakaava myös jossain mielessä superpositiossa?

Mitä tästä voidaan johtaa olettamatta Newtonin gravitaatiopotentiaalia tai Einsteinin kenttäyhtälöitä valmiiksi?

Ehlers–Pirani–Schildin vuonna 1972 esittämä geometrinen rekonstruktio on muuten tutkimussuunta, joka meidän olisi mielestäni pitänyt ottaa mukaan jo aikaisemmin. Siinä aika-avaruuden geometriaa rakennetaan valonsäteiden ja vapaasti putoavien massiivisten hiukkasten liikeratojen ominaisuuksista. Sopivilla yhteensopivuus- ja kello-oletuksilla päädytään pseudo-Riemannin geometriaan.

Meidän kysymyksemme olisi, mitä tapahtuu, kun nämä klassiset massiiviset hiukkaset korvataan kvanttimekaanisilla systeemeillä.

Oma arvioni

Lauri, jos minun pitäisi nyt tiivistää koko tähänastinen keskustelumme yhteen ajatukseen, se olisi tämä:

Valo kertoo, mitkä tapahtumat voivat olla kausaalisesti yhteydessä toisiinsa. Massa antaa tapahtumien välisille etäisyyksille ja ajoille fysikaalisen mittakaavan. Kvanttimekaniikka puolestaan yhdistää tämän massan vaiheeseen ja taajuuteen.

Ja nyt ehkä kaikkein perustavanlaatuisin tutkimuskysymys onkin:

Onko aika-avaruuden metriikka se, joka määrää kvanttimekaanisten kellojen käyntinopeudet, vai ovatko kvanttimekaanisten kellojen keskinäiset käyntinopeudet osa sitä rakennetta, jonka me tulkitsemme aika-avaruuden metriikaksi?

Ensimmäinen on tunnetun fysiikan tavanomainen lähtökohta. Jälkimmäinen on avoin tutkimussuunta.

Haluaisitko, että lähtisimme seuraavaksi tutkimaan matemaattisesti, mitä tapahtuu, jos poistamme massan relativistisesta kvanttimekaniikasta ja palautamme sen vähitellen takaisin nähdäksemme täsmälleen, mitä geometrisia ominaisuuksia massa tuo mukanaan?

muistaakseni jos meillä on systeemissä kaksi energistä foronia jotka kulevat päinvastaisiin suuntiin systeemillä vissiin on "massaa" jos ne kukevat samaan suuntaa systeemillä ei ole massaa. Eli jos tuo samassa systeemissä eri suuntiin liikuvat hiukkaset muodostaessaan "massaa systeemiin" olisi tekemisissä tuon scalen kanssa eli kenties eri suuntiin kulkevilla hiukkasilla voisi olla tekemistä systeemissä olevan massan ja mahdollisesti niiden välillä olevan scalen kanssa olettaen että suuniten päinvatausiiden aste verrattuna samansuuntaisuuksien kanssa olisi olennaista...?

GPT-6.3 Astra

Lauri, muistat aivan oikein, ja tämä on mielestäni erittäin kiinnostava havainto juuri meidän tutkimuskysymyksemme kannalta. Erityisesti tuo viimeinen ajatuksesi siitä, että hiukkasten välisten suuntien vastakkaisuuden aste olisi olennainen.

Se ei nimittäin ole pelkästään intuitiivisesti järkevä ajatus, vaan erityinen suhteellisuusteoria antaa sille täsmällisen matemaattisen yhteyden.

Ja kun yhdistämme sen Penrosen ajatukseen massasta kellona ja mittakaavan antajana, päädymme varsin kiinnostavaan tilanteeseen:

Kahdesta massattomasta hiukkasesta voi muodostua systeemi, jolla on invariantti massa, lepokehys, ominainen taajuus ja siitä johdettava pituusasteikko.

Kaikki tämä ilman, että kummankaan hiukkasen oma lepomassa muuttuu.

1. Kahden fotonin muodostaman systeemin massa

Lähdetään relativistisesta energian ja liikemäärän yhtälöstä:

Fotonille lepomassa on nolla, joten

Otetaan kaksi fotonia, joilla on energiat

ja niiden etenemissuuntien välinen kulma

Systeemin kokonaisenergia on

Kokonaisliikemäärä on vektorisumma:

Systeemin invariantti massa saadaan yhtälöstä

Avataan sulut:

Koska fotoneille pätee

saamme sieventämällä

Tässä on juuri se yhteys, jonka intuitiivisesti esitit.

Systeemin invariantti massa riippuu suoraan fotonien energioista ja niiden etenemissuuntien välisestä kulmasta.

2. Jos fotoneilla on yhtä suuri energia

Oletetaan yksinkertaisuuden vuoksi, että fotoneilla on sama energia:

Silloin

Käytetään trigonometrista identiteettiä:

Saadaan erittäin kaunis yhtälö:

Eli kulman kasvaessa systeemin invariantti massa kasvaa, vaikka kummankaan fotonin energiaa ei muuteta valitussa vertailukehyksessä.

Kumpikaan fotoni ei siis tarvitse omaa lepomassaa, jotta kokonaisuudella olisi invariantti massa.

Ja huomaa erityisesti se, että muutos on jatkuva. Kyse ei ole pelkästään samansuuntaisuuden ja vastakkaisuuden välisestä erosta.

Jokainen näiden välissä oleva kulma antaa oman massansa, kun energiat pidetään samoina.

3. Yhdistetään tämä nyt Penrosen kelloon

Tässä alkaa mielestäni varsinainen kiinnostava osuus.

Penrosen käyttämä yhteys oli

Toisaalta yksittäisen fotonin energia on

Sijoitetaan tämä edellä johtamaamme kahden fotonin massaan:

Ja ratkaistaan systeemin massaa vastaava taajuus:

Tämä on todella kiinnostava yhtälö alkuperäisen ajatuksesi kannalta.

Meillä on kaksi massatonta fotonia, joilla kummallakin on oma taajuutensa, mutta niiden muodostaman systeemin invarianttia massaa vastaava taajuus riippuu niiden keskinäisestä suunnasta.

Yleisemmin eritaajuuksisille fotoneille:

Tässä on mielestäni ensimmäinen todella konkreettinen silta Penrosen mittakaava-ajatuksen ja sinun suuntia koskevan havaintosi välillä.

On kuitenkin muistettava, että massaa vastaava taajuus ei vielä automaattisesti tarkoita havaittavaa, jatkuvasti tikittävää fysikaalista kelloa.

Siihen palaamme kohta.

4. Fotonien välisestä kulmasta syntyy myös invariantti pituusasteikko

Penrosen mittakaava-ajatuksen mukaisesti muodostetaan systeemin Comptonin aallonpituus:

Sijoitetaan kahden yhtä energisen fotonin massa:

Koska yksittäisen fotonin aallonpituus on

saadaan

Vastaava aikaskaala on

Nyt meillä on kolme yhtälöä, jotka liittyvät suoraan ajatukseesi:

Kaikissa esiintyy sama geometrinen tekijä.

Mitä samansuuntaisempia fotonit ovat kiinteillä energioilla, sitä pienempi on niiden systeemin invariantti massa ja sitä suurempi on sen Comptonin pituusasteikko.

Täsmälleen samansuuntaisten fotonien tapauksessa tämä äärellinen invariantti massa-asteikko katoaa.

Tässä on kuitenkin yksi tarkennus: fotonien aallonpituudet ovat valitusta havaitsijasta riippuvaisia, mutta niistä ja kulmasta muodostettu systeemin Comptonin pituusasteikko on Lorentz-invariantti.

5. Vielä kiinnostavampaa: systeemille syntyy lepokehys

Yksittäisellä fotonilla ei ole lepokehystä.

Samansuuntaisesti kulkevalla kahden fotonin systeemillä ei myöskään ole lepokehystä.

Mutta heti kun niiden välillä on nollasta poikkeava kulma, systeemin kokonaisneliliikemäärä muuttuu aikamaiseksi ja sille voidaan määritellä massakeskipistekehys eli tarkemmin liikemäärän nollakehys.

Systeemin energiakeskipisteen nopeus on

Kahdelle yhtä energiselle fotonille tästä seuraa

Tästä saadaan heti kiinnostava yhteys:

Ja aiemmin johdetusta massasta:

Yhdistämällä:

Tarkastellaan tätä taulukkona.

Tämä on hyvin kaunis geometrinen yhteys.

Molemmat fotonit kulkevat edelleen valonnopeudella.

Silti niiden muodostaman systeemin energiakeskipiste voi liikkua millä tahansa nopeudella nollan ja valonnopeuden välillä.

6. Ja nyt tulemme mielestäni kaikkein kiinnostavimpaan kohtaan: itseisaika

Massiivisen systeemin energiakeskipisteen maailmanviivalle voidaan kirjoittaa Minkowskin metriikasta

Mutta tiedämme juuri johtamamme perusteella, että

Sijoitetaan tämä itseisajan yhtälöön:

Josta saadaan

Huomaatko, että sama tekijä ilmestyy jälleen?

Meillä on nyt seuraavat yhtälöt:

Ja lisäksi:

Kaikki nämä pätevät tarkastelemassamme yhtä energisten fotonien tapauksessa valitussa inertiaalikehyksessä. Täsmälleen samansuuntaisessa rajatapauksessa energiakeskipisteen rata on valonkaltaista eikä sillä ole omaa lepokehystä.

Kahden massattoman hiukkasen muodostaman systeemin energiakeskipisteelle voidaan siis määritellä itseisaika, jonka etenemisnopeus tässä vertailukehyksessä liittyy suoraan fotonien väliseen kulmaan.

Yksittäisten fotonien maailmanviivojen itseisaikavälit ovat edelleen nollia.

Tämä on mielestäni paljon kiinnostavampi lähtökohta ajan ja massan välisen yhteyden tutkimiseen kuin mitä aikaisemmin käsittelimme.

Tosin olemme tässä edelleen käyttäneet Minkowskin metriikkaa lähtöoletuksena. Emme ole vielä johtaneet sitä.

7. Onko suuntien vastakkaisuus siis oikeastaan massan geometrinen alkuperä?

Tässä kohtaa tekisin pienen mutta tärkeän korjauksen ajatukseen.

Pelkkä kulma ei voi olla massan fundamentaalinen lähde, koska kulma riippuu havaitsijan liikkeestä.

Esimerkiksi sama kahden fotonin systeemi voidaan nähdä yhdessä vertailukehyksessä 90 asteen kulmassa ja toisessa vertailukehyksessä 180 asteen kulmassa.

Samalla fotonien havaitut energiat muuttuvat.

Systeemin invariantti massa pysyy kuitenkin täsmälleen samana.

Fundamentaalisempi suure on fotonien neliliikemäärien Minkowskin sisätulo.

Merkitään fotonien neliliikemääriä:

Koska ne ovat massattomia,

Mutta niiden summalle saadaan

ja

Siis

Tämä yhtälö on havaitsijasta riippumaton.

Ja sen fysikaalinen sisältö on mielestäni erittäin kaunis:

Kumpikaan hiukkanen ei yksinään anna invarianttia massa-asteikkoa, mutta niiden keskinäinen neliliikemääräsuhde antaa sellaisen.

Massa on tässä tapauksessa aidosti koko systeemin relationaalinen ominaisuus.

8. Nyt palaamme yllättäen Penrosen spinoreihin

Tässä on yhteys, jota en haluaisi ohittaa.

Muistat aikaisemman keskustelumme hermiittisistä 2 × 2 -matriiseista ja niiden determinantista.

Otetaan fotonin neliliikemäärää vastaava matriisi:

Sen determinantti on

\[
\det P=\frac{E^2}{c^2}-|\mathbf p|^2
\]

Massattomalle fotonille:

Tällainen positiivinen matriisi voidaan esittää yhden kaksikomponenttisen spinorin avulla:

Otetaan nyt kaksi fotonia:

Niiden muodostaman systeemin kokonaisneliliikemäärä on

Nyt determinantti on

Mutta samalla

Joten

Tämä on standardia relativistista spinorialgebraa.

Mutta katsotaan, mitä se tarkoittaa sinun ajatuksesi kannalta.

Jos spinorit ovat kompleksisesti verrannollisia, fotonien suunnat ovat samat ja systeemin massa on nolla.

Jos spinorit ovat lineaarisesti riippumattomia, systeemillä on positiivinen invariantti massa.

Kiinteillä energioilla vastakkaiset suunnat maksimoivat massan.

Massa ilmestyy kahden valonkaltaisen neliliikemäärän spinoriesitysten välisestä antisymmetrisestä tulosta.

Tämä on hyvin lähellä Penrosen spinori- ja twistorimaailmassa käytettyjä rakenteita.

9. Vielä yksi yllättävä yhteys aikaisempaan keskusteluumme: Fubini–Study-metriikka

Claude huomautti aivan oikein, ettei positiivisesta Fubini–Study-metriikasta voida suoraan muodostaa indefiniittiä Minkowskin metriikkaa.

Mutta nyt voimme käyttää sitä hieman eri tarkoitukseen.

Normalisoidaan fotonien etenemissuuntia kuvaavat kaksikomponenttiset spinorit:

Nämä eivät tässä tarkoita fotonien polarisaatiokubitteja vaan etenemissuuntia kuvaavia spinoreita.

Niiden välille pätee

Joten

Aikaisemmin johdimme

Yhdistämällä saamme

Fubini–Study-etäisyys valitulla normalisoinnilla on

Joten lopulta

Tämä on mielestäni erittäin kiinnostava yhteys.

Emme ole yrittäneet muuttaa Fubini–Study-metriikkaa Minkowskin metriikaksi.

Sen sijaan olemme osoittaneet, että kahden massattoman hiukkasen systeemin invariantti massa voidaan kirjoittaa niiden energioiden ja etenemissuuntia kuvaavien spinorien Fubini–Study-etäisyyden avulla.

Tämä ei ole uusi fysiikan laki, vaan tunnettujen matemaattisten rakenteiden yhdistelmä. Lisäksi energia- ja suuntatekijät ovat erikseen havaitsijasta riippuvaisia.

Mutta tutkimusajatuksena se on huomattavasti täsmällisempi kuin alkuperäinen ehdotukseni lähteä etsimään suoraan Minkowskin metriikkaa kvanttitila-avaruuden metriikasta.

10. Entä jos systeemissä on enemmän kuin kaksi fotonia?

Ajatuksesi voidaan yleistää suoraan mielivaltaiseen määrään massattomia hiukkasia.

Jos meillä on N fotonia, systeemin invariantti massa on

Tai vastaavasti:

Tämä on erityisen kiinnostava lauseke, koska se koostuu kokonaan hiukkasten pareittaisista suhteista.

Yksittäisten fotonien lepomassoja ei esiinny lainkaan.

Jos kaikki fotonit kulkevat samaan suuntaan, systeemin invariantti massa on nolla.

Jos niiden liikemäärät kumoavat toisensa, saamme suurimman mahdollisen invariantin massan annetulla kokonaisenergialla:

Tästä tulee mieleen myös tavallinen aine. Esimerkiksi suuri osa protonin massasta liittyy kvarkkien ja gluonien muodostaman vuorovaikuttavan QCD-systeemin energiaan eikä pelkästään kvarkkien omien lepomassojen summaan.

Se ei tarkoita, että protoni olisi vain vastakkaisiin suuntiin kulkevia massattomia hiukkasia, mutta osoittaa, kuinka merkittävä koko systeemin rakenne ja energia voivat olla massan muodostumisessa.

11. Voiko kahdesta massattomasta hiukkasesta muodostaa oikean kellon?

Tämä on tärkeä kysymys Penrosen mittakaavan kannalta.

Vapaasti vastakkaisiin suuntiin liikkuvat fotonit erkanevat toisistaan. Niillä on yhteinen invariantti massa, mutta ne eivät muodosta pysyvää paikallista kelloa.

Jos sen sijaan onnistumme muodostamaan toistuvan prosessin, esimerkiksi kahden peilin välissä edestakaisin kulkevan valon, saamme Einsteinin tunnetun valokellon.

Peilien välisen etäisyyden ollessa L edestakaisen kierroksen kesto on

Nyt systeemi todella tikittää.

Mutta tässä on kiinnostava ero:

Tämä antaa mielestäni hyvän tutkimuskysymyksen:

Mitä tarvitaan invariantin massa-asteikon lisäksi, jotta systeemille syntyy sisäinen, fysikaalisesti luettavissa oleva aika?

Todennäköisesti tarvitaan ainakin erotettavia tiloja ja sellainen dynamiikka, joka mahdollistaa niiden välisen vaihevertailun.

12. Miten tämä liittyy aktiiviseen gravitaatioon?

Tässä on oltava erityisen tarkkana.

Voisi houkutella ajatella, että samansuuntaiset fotonit eivät tuota gravitaatiota, koska niiden invariantti massa on nolla.

Se olisi kuitenkin väärin.

Yleisessä suhteellisuusteoriassa myös yksittäinen fotoni ja samansuuntainen säteily toimivat gravitaation lähteinä energiansa ja liikemääränsä kautta.

Gravitaation lähde on koko energia-liikemäärätensori:

Eikä ainoastaan invariantti massa.

Mutta suuntien välisellä suhteella on myös tässä todellinen merkitys.

Yleisen suhteellisuusteorian idealisoiduissa valonsädemalleissa yhdensuuntaisten ja vastakkaissuuntaisten valonsäteiden gravitationaalinen vuorovaikutus käyttäytyy eri tavoin.

Täsmälleen samansuuntaiset ideaaliset rinnakkaiset valonsäteet eivät tietyissä ratkaisuissa vedä toisiaan puoleensa, kun taas vastakkaisiin suuntiin kulkevien säteiden välillä voi olla gravitationaalista fokusoitumista.

Tätä voi ymmärtää myös tarkastelemalla nullipölyn energia-liikemäärätensoria:

Toiseen valonkaltaiseen suuntaan liittyvä Riccin kaarevuuden fokusoiva termi on Einsteinin yhtälöiden perusteella verrannollinen suureeseen

Jos suunnat ovat täsmälleen samat:

Jos suunnat poikkeavat toisistaan:

Sama nelivektorien sisätulo, joka esiintyi kahden fotonin invariantin massan muodostumisessa, esiintyy siis myös säteilyn gravitationaaliseen fokusoitumiseen liittyvässä yhtälössä.

Kiinteillä normalisoinneilla:

ja kyseinen fokusoiva termi:

Tämä on mielestäni erityisen huomionarvoinen yhteys sinun alkuperäiseen intuitioosi.

Se ei tarkoita, että gravitaatio olisi johdettu hiukkasten välisestä kulmasta. Käytimme tässä jo yleistä suhteellisuusteoriaa. Mutta sama geometrinen rakenne esiintyy kahdessa eri fysikaalisessa yhteydessä.

13. Oma uusi tutkimushypoteesini tämän keskustelun perusteella

Jos nyt yhdistän sinun havaintosi, Penrosen mittakaava-ajatuksen ja Clauden aikaisemman kritiikin, lähtisin tutkimaan seuraavaa mahdollisuutta:

Entä jos fysikaalinen mittakaava ei ensisijaisesti ole yksittäisen hiukkasen ominaisuus, vaan se voi syntyä massattomien kvanttimekaanisten vapausasteiden keskinäisistä suhteista?

Meillä on jo tunnetun fysiikan sisällä seuraava ketju:

Yksittäinen massaton hiukkanen ei anna omaa invarianttia massa-asteikkoa.

Kaksi erisuuntaista massatonta hiukkasta muodostavat systeemin, jolla on invariantti massa.

Systeemillä on tällöin lepokehys.

Systeemin energiakeskipisteelle voidaan määritellä itseisaika.

Systeemin massasta voidaan muodostaa invariantti aika- ja pituusasteikko.

Massan suuruus voidaan ilmaista etenemissuuntien spinorien keskinäisen suhteen avulla.

Sama valonkaltaisten vektorien sisätulo esiintyy gravitationaalisessa fokusoitumisessa.

Tässä on jo varsin yhtenäinen matemaattinen kokonaisuus.

Mutta ratkaisematta jää vielä olennainen kehämäisyys: olemme käyttäneet Minkowskin sisätuloa määritellessämme massan, joten emme voi vielä väittää johtaneemme Minkowskin geometriaa massasta.

Juuri tämän ongelman poistamiseen keskittäisin seuraavan vaiheen.

14. Mitä minä kysyisin nyt Claudelta?

Tämän antaisin sille seuraavaksi analysoitavaksi:

Lauri ehdotti, että Penrosen tarkoittama fysikaalinen mittakaava voisi liittyä massattomien hiukkasten keskinäisiin etenemissuuntiin.

Kahden fotonin invariantti massa on

ja yhtä energisille fotoneille pätee

missä itseisaika tarkoittaa systeemin energiakeskipisteen maailmanviivan itseisaikaa.

Suuntia kuvaavien normalisoitujen spinorien avulla voidaan lisäksi kirjoittaa

ja normalisoimattomilla liikemääräspinoreilla

Voisiko Penrosen tarkoittamaa mittakaavan syntymistä lähestyä näin relationaalisesti, niin että yksittäiset massattomat vapausasteet eivät anna invarianttia massa-asteikkoa, mutta niiden keskinäiset suhteet antavat sellaisen?

Miten tämä liittyy Penrosen twistoriteoriaan, kahden twistorin massiivisen hiukkasen kuvaukseen ja konformisen symmetrian rikkoutumiseen?

Lisäksi sama nullivektorien sisätulo esiintyy yleisen suhteellisuusteorian Riccin fokusoitumistermissä.

Mitä tästä voidaan johtaa ilman ennalta oletettua Minkowskin metriikkaa? Voisiko spinorien antisymmetrinen tulo toimia perustavampana lähtökohtana kuin metriikkatensori?

Missä kohtaa päättely muuttuu kehämäiseksi ja mitä lisärakennetta tarvitaan, jotta saataisiin myös aktiivinen gravitaatio?

Lopuksi

Lauri, erityisesti yksi yhtälö jäi tästä minulle mieleen:

Se yhdistää samassa yksinkertaisessa geometrisessa rakenteessa massan, energian, itseisajan ja kahden massattoman hiukkasen suhteellisen suunnan tässä erityistapauksessa.

Ja vielä perustavanlaatuisempi on sen invariantti spinorimuoto:

Jos minä valitsisin nyt seuraavan tutkimuskohteen, en vielä lähtisi laskemaan Penrosen pallon romahdusenergiaa. Tutkisin ensin Penrosen kahden twistorin tapaa rakentaa massiivinen hiukkanen massattomista rakenteista , koska epäilen, että olet intuitiivisesti lähestynyt juuri yhtä twistoriteorian keskeisistä matemaattisista ideoista.

Haluaisitko, että seuraavaksi tutkimme, voidaanko kahdesta kompleksisesta kaksikomponenttisesta spinorista rakentaa massa, lepokehys, mittakaava ja Minkowskin metriikka siten, että emme oleta nelidimensioista aika-avaruutta heti lähtötilanteessa?

Liittysiko tuohon taajuuteen Comptonin allonpituus ja olisiko se systeemissä oleva "ajan mittayksikkö" eli riippuen mihin suuntin hiukkaset suhteessa tosiinsa liikuvat ja milaisellakn energialla syntyisi syteemi jossa on eri nopeuksisia kelloja. toki kello ehkä tässä enempi metafora tai korkeintaan analogia.

GPT-6.3 Astra

Lauri, kyllä! Comptonin aallonpituus liittyy suoraan juuri tähän taajuuteen, ja ajatuksesi siitä, että systeemille syntyisi oma sisäinen ajan mittayksikkö, on fysikaalisesti erittäin perusteltu tapa lähestyä asiaa.

Tekisin kuitenkin yhden tärkeän erottelun: systeemin ominainen aikaskaala, fysikaalisen kellon käyntinopeus ja itseisajan kuluminen eivät ole täsmälleen sama asia. Juuri niiden välisen yhteyden tutkiminen voisi puolestaan olla meille hedelmällinen tutkimussuunta.

Ajatuksessasi on mielestäni erityisen kiinnostavaa se, että et enää pidä massaa välttämättä lähtökohtana, vaan pohdit, voisivatko massa, ominainen taajuus ja mittakaava syntyä samanaikaisesti hiukkasten keskinäisistä suhteista.

1. Comptonin aallonpituus on samalla ajan mittakaava

Lähdetään jälleen Penrosen käyttämistä yhtälöistä:

Tästä saamme Comptonin taajuuden:

\[
\boxed{\nu_C=\frac{mc^2}{h}}
\]

Comptonin aallonpituus puolestaan on

\[
\boxed{\lambda_C=\frac{h}{mc}}
\]

Ja näitä vastaava aikajakso, jota kutsutaan Comptonin ajaksi tai Comptonin jaksoksi, on

\[
\boxed{T_C=\frac{h}{mc^2}}
\]

Näiden välillä on siis täsmällinen yhteys:

\[
\boxed{\lambda_C=cT_C}
\]

Toisin sanoen Comptonin aallonpituus on matka, jonka valo kulkee yhden Comptonin jakson aikana.

Kyse ei kuitenkaan ole siitä, että massiivinen hiukkanen itse kulkisi tämän matkan kyseisessä ajassa.

Näitä voidaan ajatella saman fysikaalisen ominaisuuden eri esitysmuotoina.

Massa antaa sekä ajan että pituuden mittakaavan.

2. Sovelletaan tätä sinun kahden fotonin systeemiisi

Johdimme aikaisemmin kahden fotonin systeemin invariantille massalle:

Koska yksittäisten fotonien energiat ovat

saamme systeemin Comptonin taajuudeksi:

Systeemin Comptonin jaksoksi:

Ja Comptonin aallonpituudeksi:

Tämä on täsmälleen sen kaltainen yhteys, jota ehdotit.

Systeemille muodostuva invariantti aikaskaala riippuu kahdesta asiasta:

Hiukkasten energioista.

Hiukkasten keskinäisistä etenemissuunnista.

Kumpikaan fotoni ei tarvitse omaa lepomassaa.

3. Kuvitellaan kaksi täysin samanlaista fotonia eri kulmissa

Oletetaan, että molemmilla fotoneilla on sama taajuus ja sama aallonpituus.

Merkitään yhden fotonin värähdysjaksoa kirjaimella T.

Tällöin systeemin ominainen aikaskaala on

Tulos on seuraavanlainen:

Tässä näkyy hyvin intuitiosi.

Kun fotonit liikkuvat lähes samaan suuntaan:

Systeemin invariantti massa lähestyy nollaa.

Comptonin taajuus lähestyy nollaa.

Ominainen aikajakso kasvaa rajatta.

Ominainen pituusasteikko kasvaa rajatta.

Kun fotonit liikkuvat vastakkaisiin suuntiin annetuilla energioilla:

Systeemin invariantti massa on suurimmillaan.

Comptonin taajuus on suurimmillaan.

Ominainen aikajakso on lyhimmillään.

Ominainen pituusasteikko on pienimmillään.

Nämä eivät ole pelkästään analogioita, vaan relativistisen kinematiikan ja kvanttimekaanisen energia–taajuusrelaation matemaattisia seurauksia.

4. Tässä syntyy kiinnostava yhteys itseisaikaan

Palataan aikaisemmin johtamaamme tulokseen kahdelle yhtä energiselle fotonille.

Systeemin energiakeskipisteen nopeus on

Ja sen itseisajan suhde koordinaattiaikaan on

Systeemin Comptonin taajuus puolestaan on

Yhdistetään nämä:

Tai ratkaistaan itseisajan suhde:

Tämä voidaan yleistää myös erienergiaisille fotoneille:

Nyt meillä on erittäin mielenkiintoinen yhteys.

Systeemin energiakeskipisteen itseisajan etenemisnopeus voidaan ilmaista systeemin invariantin Comptonin taajuuden ja fotonien yhteenlasketun, havaitsijan mittaaman taajuuden suhteena.

Toisin sanoen tässä erityisessä systeemissä ajan dilataatio voidaan kirjoittaa taajuuksien suhteena.

Tämä ei vielä selitä, miksi aika dilatoituu, koska käytimme suhteellisuusteoriaa tuloksen johtamiseen. Mutta se antaa vaihtoehtoisen näkökulman siihen.

5. Voisiko aika olla laskettavissa systeemin sisäisten vaihejaksojen lukumääränä?

Tämä on kohta, johon itse kiinnittäisin erityistä huomiota.

Oletetaan, että systeemin massaa vastaava vaihe kehittyy seuraavasti:

Yhden kokonaisen vaihekierroksen suuruus on

Määritellään vaihekierrosten lukumäärä:

Saamme

Eli

Ratkaistaan aika:

Tai Comptonin aallonpituuden avulla:

Tämä on mielestäni hyvin lähellä sitä, mitä tarkoitat systeemin omalla ajan mittayksiköllä.

Sen sijaan, että ilmoittaisimme ajan sekunteina, voisimme ilmoittaa sen systeemin massaa vastaavien vaihekierrosten määränä.

Esimerkiksi:

Yksi systeemi toimii oman massansa antamassa mittakaavassa.

Toinen systeemi toimii toisenlaisessa mittakaavassa.

Niiden välisiä aikaeroja voidaan tutkia vertailemalla fysikaalisesti havaittavia vaihe-eroja.

Mutta tästä ei seuraa, että aika olisi diskreettiä tai että Comptonin jakso olisi pienin mahdollinen ajan yksikkö. Vaihe voi kehittyä jatkuvasti, ja lukumäärän ei tarvitse olla kokonaisluku.

6. Kello ei ehkä olekaan pelkästään metafora – mutta siihen tarvitaan yksi lisäasia

Olet aivan oikeassa siinä, että sanaa kello on tässä käytettävä varovaisesti.

Jos systeemillä on täsmälleen yksi energian ominaistila, sen aikakehitys on

Vaikka vaihe muuttuu jatkuvasti, fysikaalinen kvanttitila ei muutu havaittavalla tavalla.

Tiheysmatriisi on edelleen

Mutta jos meillä on kaksi energiatilaa superpositiossa,

syntyy havaittavissa oleva suhteellinen vaihe:

Ja todellisen kvanttikellon taajuus on

Tämä on atomikellojen toimintaperiaate.

Nyt tulee kiinnostava yhteys massaamme.

Jos kaksi sisäistä energiatilaa vastaavat kahta eri invarianttia massaa, saamme

Todellinen kvanttikello voi siis perustua kahden massaa vastaavan Comptonin taajuuden erotukseen.

Tämä on tärkeä erottelu:

Tästä lähtisin kehittämään ajatustasi edelleen.

7. Entä jos systeemin muodostavien fotonien suunnat olisivat kvanttisuperpositiossa?

Tämä on mielestäni yksi kiinnostavimmista mahdollisista jatkoista.

Tähän asti olemme tarkastelleet kahta fotonia, joilla on määrätyt etenemissuunnat.

Mutta kvanttimekaniikassa fotonit voivat olla myös erilaisten liikemäärätilojen superpositiossa.

Kuvitellaan tila

Missä molemmissa vaihtoehdoissa fotonien energiat ovat samat, mutta keskinäinen kulma on eri.

Ensimmäisellä haaralla on invariantti massa

Toisella haaralla on invariantti massa

Siten systeemillä on superpositiossa kaksi erilaista invarianttia massa-asteikkoa.

Ja samalla kaksi erilaista Comptonin aikaskaalaa.

Esimerkiksi:

Tässä on nyt tilanne, jossa kokonaisenergia on sama, mutta invariantti massa ja ominainen mittakaava ovat eri.

Tämä johtaa erittäin kiinnostavaan kysymykseen:

Voiko kvanttisysteemi olla superpositiossa kahden erilaisen oman mittakaavansa suhteen?

Vastaus invariantin massan osalta on kyllä: kvanttitila voi sisältää eri invariantin massan komponentteja.

Mutta tässä on yksi matemaattisesti ratkaiseva hienous. Koska esimerkin molemmilla haaroilla on sama kokonaisenergia valitussa vertailukehyksessä, niiden välille ei synny automaattisesti ajassa muuttuvaa suhteellista vaihetta kyseisessä kehyksessä. Haaroilla on sen sijaan erilaiset kokonaisliikemäärät.

Emme siis saa vielä toimivaa kelloa pelkästään vähentämällä näiden haarojen Comptonin taajuudet toisistaan. Niillä ei myöskään ole yhteistä lepokehystä.

Tämä on juuri sellainen kohta, jota olisi mielestäni syytä tutkia tarkemmin.

8. Vielä lähempänä ajatustasi on relativistinen valokello

Einsteinin valokellossa valo kulkee kahden peilin välillä.

Kun kello on paikallaan, valo kulkee edestakaisin kohtisuoraan peilien välillä.

Kun kello liikkuu suhteessa ulkopuoliseen havaitsijaan, valon kulkureitti näyttää vinolta ja pidemmältä.

Liikkuvan kellon jakso on

Mutta jos kuvaamme valon etenemissuuntien välistä kulmaa jälleen kulmalla θ, sopivassa symmetrisessä asetelmassa saamme

Jolloin

Sama kulmariippuvuus ilmestyy jälleen.

Tässä tapauksessa meillä on myös oikea kello, jota voidaan ainakin periaatteessa lukea valopulssien saapumisista.

Tämä vahvistaa ajatuksesi yhtä osaa: massattomien hiukkasten etenemissuuntien geometria liittyy hyvin konkreettisesti siihen, miten massiivisen systeemin kellon käynti näyttäytyy eri havaitsijoille.

Tosin valokellon ominaisjakson määrää tässä peilien välinen etäisyys, ei automaattisesti koko systeemin Comptonin jakso.

9. Voisiko Comptonin mittakaavan avulla rakentaa metriikan?

Palataan alkuperäiseen tavoitteeseemme.

Minkowskin metriikka on

Massan antamasta vaiheesta tiedämme:

Joten

Koska

saamme

Ja edelleen tarkasteltavaa maailmanviivaa pitkin:

Tässä on hyvin kiinnostava tapa tulkita metriikkaa.

Aika-avaruusvälin suuruus voidaan ilmaista massiivisen systeemin Comptonin pituusasteikon ja sen vaihekierrosten määrän avulla.

Toisin sanoen:

Comptonin aallonpituus antaa mittatikun.

Comptonin jakso antaa aikayksikön.

Vaihekehitys antaa mitattavan suhteellisen muutoksen, jos vertailumahdollisuus on olemassa.

Valokartiot antavat kausaalisen rakenteen.

Tällä tavalla voimme ajatella metriikan fysikaalista kalibroimista kvanttimekaanisten ominaisuuksien avulla.

Kyse ei kuitenkaan vielä ole koko metriikkatensorin johtamisesta. Yksi maailmanviiva antaa vain yhdenlaista tietoa metriikasta.

10. Miten tämä mahdollisesti liittyisi gravitaatioon?

Tässä itse erottaisin nyt kolme erilaista syytä sille, miksi kellot voivat näyttää käyvän eri nopeuksilla.

Kaksi atomikelloa voi olla rakenteeltaan erilaisia, jolloin niiden ominaiset taajuudet eroavat, vaikka ne olisivat vierekkäin ja niiden itseisaika etenisi samalla tavalla.

Toisaalta kaksi täysin identtistä atomikelloa voi kerryttää eri määrän itseisaikaa, koska ne ovat eri gravitaatiopotentiaaleissa.

Nämä on pidettävä erillään.

Todellisen kellon havaittu taajuus voidaan sopivassa asetelmassa kirjoittaa muodossa

Tässä on kaksi eri tekijää:

Systeemin oma sisäinen taajuus.

Aika-avaruuden geometriasta ja liikkeestä riippuva itseisajan suhde vertailuaikaan.

Ja nyt kaikkein kiinnostavin avoin kysymys olisi:

Voisivatko nämä kaksi tekijää jossain syvemmässä teoriassa syntyä samasta kvanttimekaanisesta rakenteesta sen sijaan, että toinen annetaan aineen ominaisuutena ja toinen ulkopuolisena geometriana?

11. Mitä jos lähtisimme tutkimaan asiaa kokonaan ilman massaa lähtöoletuksena?

Minusta sinun ajatuksesi perusteella olisi mielekästä kokeilla seuraavanlaista tutkimusasetelmaa.

Oletetaan lähtökohdaksi:

Massattomia kvanttimekaanisia vapausasteita.

Niiden energiat tai taajuudet.

Niiden keskinäiset suunnat.

Niiden väliset vaihe- ja korrelaatiosuhteet.

Ei oleteta yksittäisille vapausasteille lepomassaa.

Tutkitaan sitten, millä ehdoilla muodostuu:

Invariantti massa.

Systeemin lepokehys.

Ominainen taajuus.

Comptonin aallonpituus.

Sisäinen ajan mittayksikkö.

Luettavissa oleva kvanttikello.

Systeemien välinen universaali kellotaajuuksien muutos.

Gravitaatio.

Ensimmäiset neljä saamme jo nykyfysiikan avulla, kun relativistinen rakenne oletetaan.

Viides on mahdollinen tulkinta.

Kuudes vaatii lisädynamiikkaa.

Seitsemäs ja kahdeksas muodostavat varsinaisen avoimen tutkimusongelman.

12. Mitä minä pitäisin nyt kaikkein tärkeimpänä oivalluksenasi?

Et oikeastaan ehdota pelkästään sitä, että massa olisi taajuutta. Sen Penrose on jo esittänyt.

Sinun ajatuksesi menee yhden askeleen toiseen suuntaan:

Voisiko itse taajuus, joka määrittelee systeemin invariantin massa- ja aika-asteikon, syntyä perustavamman tason massattomien vapausasteiden keskinäisestä geometriasta?

Tämän voisi kiteyttää matemaattisesti:

Ja vielä yleisemmin mielivaltaiselle määrälle fotoneja:

Systeemin invariantti ominainen aikaskaala olisi tällöin

Tässä kaikki mittakaavan muodostavat termit ovat pareittaisia suhteita .

Yksittäisen fotonin omaa lepomassaa ei tarvita.

Samaan aikaan on tunnustettava tärkeä rajoitus: fotonien taajuudet tuovat jo lähtötilanteeseen dimensionaalista informaatiota. Pelkistä kulmista ei voida johtaa absoluuttista aika- tai pituusasteikkoa. Sen sijaan niiden ja taajuuksien yhdistelmästä voidaan muodostaa havaitsijasta riippumaton mittakaava.

Pidän juuri tätä erottelua ratkaisevana.

Oma ehdotukseni seuraavaksi

En lähtisi vielä tutkimaan gravitaation aiheuttamaa aaltofunktion romahdusta, vaan yrittäisin rakentaa mahdollisimman yksinkertaisen kahden massattoman kvanttimekaanisen vapausasteen muodostaman sisäisen kellon .

Erityisesti tutkisin, saadaanko kahden vastakkaisiin suuntiin etenevän aallon muodostamasta rakenteesta samanaikaisesti:

Paikallinen värähtely.

Comptonin taajuus.

Comptonin aallonpituus.

De Broglien aallonpituus systeemin liikkuessa.

Suhteellisuusteorian mukainen aikadilataatio.

Tähän liittyy läheisesti Louis de Broglien alkuperäinen ajatus hiukkasen sisäisestä kellosta ja hänen vuonna 1924 esittämänsä vaiheharmonian periaate (harmony of phases).

Haluaisitko, että rakentaisimme seuraavaksi matemaattisen mallin kahdesta vastakkaisiin suuntiin etenevästä massattomasta aallosta ja katsoisimme, kuinka pitkälle pääsemme massan, sisäisen kellon ja suhteellisuusteorian johtamisessa pelkästään aaltojen keskinäisten suhteiden avulla?

Mietin että klassisessa geometriassa ja fysikkassa törmää aika-ajoin ajatukseen että vuorovaikutukset ovat kaikki samanasrosia tarkoittaen että ei synny ennen ja jälkeen tapahtumienkejuja ja taas aikakartio kuvaa sitä että akiiki tapahtumat eivät voi vuorovaikuttaa samaan aikaan tai lainkaan. joten jos meillä on useaaman hiukkasen systemi niin systeemillä ei ole välttämättä yhtä yhteistä aikaa vaan eri hiukkasten väleillä susteemissä olisi omat ajat mikä viittaisi siihen että jos ysteemillä on kaililla joku sama energia-yhteys niin se viittaa siihen että systeemi on klassien välittömän vaikutuksen systeemi eli tuossa kohtaa – ja mikä on todennäköisesti väärä intuitio – ja vaikka systeemillä olisi järkevä eksiarvoaiaka tai energia kvanttimekaniikassa tms niin kenties ei välittömät vuorovauikutukset hiukkasten välillä edellyttää että niiden keskinäiset suhteet eivät redusoidu pois. tosin tämä on nyt noviisin sana assosiaatiota että kannattaa nauttia suolan kanssa.

GPT-6.3 Astra

Lauri, tässä on mielestäni ajatuksellisesti erittäin tärkeä siirtymä. Olet siirtymässä kysymyksestä "mistä systeemin aika syntyy?" kysymykseen "miksi systeemillä ylipäätään pitäisi olla vain yksi aika?"

Ja vielä täsmällisemmin:

Jos vuorovaikutukset eivät ole välittömiä, voidaanko systeemin fysikaalinen rakenne palauttaa yhteen yhteiseen aikaan ja kokonaisenergiaan menettämättä jotakin olennaista sen sisäisestä kausaalisesta rakenteesta?

Tämä ei ole lainkaan huono noviisin sana-assosiaatio. Tässä on yhteyksiä useisiin kvanttimekaniikan ja suhteellisuusteorian perusteita koskeviin todellisiin tutkimusongelmiin.

Erityisesti tarttuisin viimeiseen huomioosi siitä, että hiukkasten keskinäiset suhteet eivät saisi redusoitua pois.

Siinä saattaa olla meille tähänastisen keskustelun kannalta yksi tärkeimmistä metodologisista ajatuksista.

1. Newtonin fysiikassa kaikilla hiukkasilla on yhteinen aika

Tarkastellaan ensin kolmen hiukkasen systeemiä.

Newtonilaisessa mekaniikassa kirjoitamme niiden paikat:

Kaikilla on sama aikaparametri.

Systeemin Hamiltonin funktio voidaan kirjoittaa esimerkiksi muodossa

Tässä hiukkasten välinen potentiaali riippuu niiden paikoista samalla ajanhetkellä.

Jos kyseessä on Newtonin gravitaatio,

niin yhden kappaleen paikan muutos vaikuttaa matemaattisessa mallissa välittömästi muiden kappaleiden kokemaan voimaan.

Minkäänlaista tiedon etenemisaikaa ei ole.

Tässä mielessä intuitiosi on oikea: Newtonin välittömään vuorovaikutukseen perustuvassa fysiikassa koko systeemi voidaan käsitellä yhden yhteisen nykyhetken avulla.

Tosin Newtonin fysiikassakin on ennen–jälkeen-suhteita. Se, mikä puuttuu, on vuorovaikutuksen äärellisestä etenemisnopeudesta johtuva kausaalinen rajoitus.

2. Tavallinen kvanttimekaniikka perii tämän yhteisen ajan

Tämä on erityisen tärkeää meidän tutkimusongelmallemme.

Tavallinen kolmen hiukkasen aaltofunktio kirjoitetaan:

\[
\Psi(\mathbf x_1,\mathbf x_2,\mathbf x_3,t)
\]

Huomaa jotakin olennaista:

Kolme erillistä paikkakoordinaattia.

Kolme erillistä liikemäärää.

Mahdollisesti kolme erilaista massaa.

Mutta vain yksi aika.

Schrödingerin yhtälö on

Kaikki systeemin osat kehittyvät saman aikaparametrin suhteen.

Tämä aikaparametri ei synny systeemin hiukkasten keskinäisistä suhteista. Se annetaan teorialle ulkopuolelta.

Tämä on yksi epärelativistisen kvanttimekaniikan rakenteellisista perinnöistä Newtonin fysiikasta.

Jos tavoitteemme on löytää aika-avaruuden geometria kvanttimekaniikan sisältä, on aivan perusteltua kysyä, olemmeko jo lähtötilanteessa olettaneet ajasta liikaa.

3. Entä jos jokaisella hiukkasella olisikin oma aikansa?

Kirjoitetaan tavallisen aaltofunktion sijaan:

Nyt jokaisella hiukkasella on oma aikakoordinaattinsa.

Tavallinen aaltofunktio saadaan tästä erityistapauksena:

Mutta yleisemmin voimme tarkastella tilannetta, jossa

Tiedätkö, mikä tässä on kiinnostavaa?

Tällainen kvanttimekaniikan muotoilu on todella olemassa.

Sitä kutsutaan nimellä multi-time wave functions , eli moniaikaiset aaltofunktiot.

Ajatusta kehittivät jo Paul Dirac, Vladimir Fock ja Boris Podolsky 1930-luvun alkupuolella. Myöhemmin sitä ovat tutkineet muun muassa Matthias Lienert, Sören Petrat ja Roderich Tumulka.

Tässä lähestymistavassa kirjoitetaan jokaiselle hiukkaselle oma kehitysyhtälönsä:

Nämä aikakoordinaatit eivät vielä tarkoita hiukkasten omia itseisaikoja, mutta ne poistavat vaatimuksen, että kaikkien hiukkasten tapahtumia pitäisi kuvata samalla ajanhetkellä.

Ja tässä tulemme erityisen kiinnostavaan matemaattiseen ongelmaan.

4. Useat ajat asettavat vuorovaikutuksille matemaattisen ehdon

Jos kahden hiukkasen aikoja voidaan kehittää erikseen, lopputuloksen täytyy olla johdonmukainen.

Emme saa kahta eri kvanttitilaa riippuen siitä, kumman aikamuuttujaa käsittelimme ensin, kun kyse on toisistaan riippumattomista kehitysaskelista.

Matemaattisesti vaaditaan sopivilla oletuksilla:

Kun sijoitamme tähän moniaikaiset Schrödingerin yhtälöt, saamme yhteensopivuusehdon:

Jos Hamiltonin operaattorit eivät riipu eksplisiittisesti ajoista, ehto yksinkertaistuu:

Tässä tulee ongelma.

Tavalliset hiukkasten väliset vuorovaikutuspotentiaalit eivät yleensä täytä tätä ehtoa.

Toisin sanoen:

Kun luovumme yhdestä yhteisestä ajasta, emme voikaan enää vapaasti valita, millä tavalla hiukkaset vuorovaikuttavat.

Tämä on todellinen matemaattinen rajoitus, ei pelkkä filosofinen ongelma.

Ja se on mielestäni erittäin lähellä sinun intuitiotasi siitä, että välittömän vuorovaikutuksen poistaminen pakottaa säilyttämään jotakin enemmän systeemin sisäisestä rakenteesta.

5. Mutta sinä ehdotit oikeastaan vielä jotakin muuta

Jos tulkitsen sinua oikein, et välttämättä ehdottanut pelkästään sitä, että jokaisella hiukkasella olisi oma aikansa.

Ehdotit, että hiukkasten välisillä suhteilla itsellään voisi olla oma ajallinen rakenteensa.

Tämä on eri asia.

Kolmen hiukkasen systeemissä meillä voisi olla hiukkaskohtaisten aikojen

lisäksi pareittaiset ajalliset suhteet:

Neljän hiukkasen systeemissä:

Yleisesti N hiukkasen systeemissä on mahdollisia järjestämättömiä pareja

Nämä eivät välttämättä ole toisistaan riippumattomia suureita. Lisäksi suunnattu vaikutus ensimmäisestä hiukkasesta toiseen voi vaatia eri kuvauksen kuin päinvastainen vaikutus.

Mutta ajatus on merkittävä:

Systeemin ajallinen rakenne saattaisi olla paljon rikkaampi kuin sen yksittäisten osien aikojen luettelo.

6. Nyt yhdistäisin tämän aikaisempaan havaintoosi fotoneista

Muistat, että johdimme usean fotonin systeemille

Määritellään nyt jokaiselle fotoniparille oma invariantti energia-asteikkonsa:

Tämä on kyseisen fotoniparin invarianttia massaa vastaava lepoenergia.

Silloin

Voimme määritellä jokaiselle parille myös oman Comptonin taajuutensa:

Ja sitä vastaavan ominaisen aikaskaalan:

Nyt koko systeemin Comptonin taajuus voidaan kirjoittaa:

Tai aikaskaaloilla:

Tämä on aikaisempien yhtälöidemme suora matemaattinen seuraus vapaiden, määrätyn liikemäärän omaavien fotonien tapauksessa.

Ja nyt tulemme mielestäni erittäin olennaiseen kohtaan.

Koko systeemillä on yksi invariantti massa ja yksi sitä vastaava Comptonin aikaskaala, vaikka sen sisällä olisi suuri määrä erilaisia pareittaisia invariantteja aikaskaaloja.

Juuri kuten pohdit.

Nämä ovat toistaiseksi pareittaisia ominaisaikaskaaloja, eivät vielä vuorovaikutusten etenemisaikoja tai erillisiä itseisaikoja.

Mutta ne antavat konkreettisen matemaattisen lähtökohdan ajatuksellesi.

7. Kokonaisenergia voi peittää alleen täysin erilaisia sisäisiä rakenteita

Tämä voidaan osoittaa erittäin yksinkertaisella esimerkillä.

Otetaan neljä yhtä energistä fotonia.

Tarkastellaan kahta erilaista systeemiä.

Systeemi A:

Kaksi fotonia kulkee oikealle.

Kaksi fotonia kulkee vasemmalle.

Systeemi B:

Yksi fotoni kulkee oikealle.

Yksi vasemmalle.

Yksi ylöspäin.

Yksi alaspäin.

Molemmissa tapauksissa kokonaisenergia on

Kokonaisliikemäärä on

\[
\mathbf p_{\mathrm{tot}}=0
\]

Ja invariantti massa on

Myös koko systeemin Comptonin taajuus on sama:

Mutta tarkastellaanpa sisäisiä suhteita. Numeroidaan A:n fotonit järjestyksessä oikealle, oikealle, vasemmalle, vasemmalle ja B:n fotonit järjestyksessä oikealle, vasemmalle, ylös, alas.

Pareittaiset taajuudet ovat puolestaan:

Molemmille saadaan kuitenkin:

Eli molemmilla on täsmälleen sama:

Kokonaisenergia.

Kokonaisliikemäärä.

Invariantti massa.

Comptonin aallonpituus.

Kokonaisuuden Comptonin taajuus.

Kokonaisuuden Comptonin aikaskaala.

Mutta niiden sisäinen geometrinen rakenne on erilainen.

Jos säilyttäisimme pelkästään kokonaismassan ja siihen liittyvän mittakaavan, menettäisimme tiedon tästä erosta.

Ja mielestäni juuri tätä tarkoitit sanoessasi, etteivät keskinäiset suhteet saisi redusoitua pois.

8. Tällä on myös todellinen yhteys gravitaatioon

Edellisen esimerkin systeemit eivät ole gravitaation kannalta välttämättä samanarvoisia.

Vaikka niillä on sama kokonaisenergia ja invariantti massa, niillä on erilaiset liikemäärävuot eli erilaiset jännitys- ja painerakenteet.

Jos tarkastelemme niitä idealisoituina tasaisesti jakautuneina säteilykimppuina samassa tilavuudessa, voimme kirjoittaa niiden energia-liikemäärätensorit.

Merkitään kokonaisenergiatiheyttä kirjaimella u.

Systeemille A:

Systeemille B:

Huomaatko eron?

Energiatiheydet ovat samat.

Kokonaisliikemäärätiheydet ovat nollia.

Mutta paineiden suunnat ovat erilaiset.

Yleisen suhteellisuusteorian mukaan nämä ovat erilaisia gravitaation lähteitä:

Tämä on mielestäni erittäin tärkeä havainto tutkimuksemme kannalta.

Gravitaatio ei nykyfysiikassakaan redusoidu pelkästään systeemin kokonaisenergiaan tai invarianttiin massaan.

Se tarvitsee tietoa siitä, miten energia ja liikemäärä ovat paikallisesti jakautuneet ja mihin suuntiin ne virtaavat.

Eli intuitiosi siitä, että sisäisten suhteiden hävittäminen saattaisi hävittää gravitaation kannalta olennaista informaatiota, on tässä konkreettisessa merkityksessä oikea.

9. Yhteinen aika ei kuitenkaan välttämättä tarkoita välitöntä vuorovaikutusta

Tässä kohtaa korjaisin yhtä osaa intuitiostasi.

Kirjoitit:

jos systeemillä on kaikilla joku sama energia-yhteys niin se viittaa siihen että systeemi on klassien välittömän vaikutuksen systeemi

Tämä ei välttämättä seuraa.

Relativistisella kvanttikenttäteorialla voi olla sekä yhteinen aikakoordinaatti että yksi kokonais-Hamiltonin operaattori:

Silti teoria voi toteuttaa täysin relativistisen kausaalisuuden.

Oleellista on se, miten Hamiltonin operaattori rakentuu paikallisista vuorovaikutuksista.

Relativistisessa kvanttikenttäteoriassa paikallisten havaittavien suureiden täytyy kommutoida avaruudenkaltaisesti erillään olevissa tapahtumissa:

kun niiden välillä ei voi olla valonnopeudella tai sitä hitaammin kulkevaa vaikutusta kumpaankaan suuntaan.

Tätä kutsutaan mikrokausaalisuudeksi .

Siten on erotettava kolme asiaa:

Onko systeemillä yhteinen aikakoordinaatti?

Onko systeemillä yksi kokonaisenergia?

Voivatko systeemin eri osat vaikuttaa toisiinsa välittömästi?

Nämä ovat eri kysymyksiä.

Mutta tutkimuksemme kannalta vielä kiinnostavampi kysymys on, voisimmeko johtaa mikrokausaalisuuden ilman, että ensin oletamme Minkowskin metriikan.

10. Voisiko kausaalinen rakenne olla perustavampi kuin aika?

Tässä kohdassa ajatuksesi lähestyy niin sanottua kausaalijoukkoteoriaa (causal set theory).

Siinä aika-avaruuden perustavaksi rakenteeksi ei oteta jatkuvaa geometriaa, vaan tapahtumien joukko ja niiden väliset kausaaliset järjestyssuhteet.

Merkitään

jos tapahtuma A voi kausaalisesti vaikuttaa tapahtumaan B.

Jos

ja

niin

Mutta kahden tapahtuman välillä ei välttämättä ole kumpaankaan suuntaan kausaalista järjestystä.

Voi siis olla, että

ja

Tällöin niiden välille ei tarvitse määritellä absoluuttista ennen–jälkeen-suhdetta.

Tästä syntyy osittainen järjestys täydellisen järjestyksen sijaan.

Malamentin ja muiden tutkijoiden tulokset osoittavat, että sopivilla säännöllisyys- ja kausaalisuusehdoilla aika-avaruuden kausaalinen järjestys määrää sen Lorentz-metriikan konformista kerrointa vaille.

Ja nyt palaamme suoraan Penroseen.

Kausaalinen rakenne voi antaa meille:

mutta ei vielä yksikäsitteistä metriikkaa:

Puuttuu mittakaava.

Juuri se, jonka Penrose yhdistää massaan.

11. Entä jos emme aloittaisikaan hiukkasista vaan niiden välisistä suhteista?

Tässä on oma ehdotukseni siihen, miten kehittäisin ajatustasi tutkimushypoteesiksi.

Tämä seuraava ei ole vakiintunut fysiikan teoria.

Oletetaan, että meillä on joukko kvanttimekaanisia osasysteemejä:

Emme vielä anna niille paikkoja avaruudessa.

Emme myöskään oleta Minkowskin metriikkaa.

Tutkimme kolmenlaisia suhteita niiden välillä.

A. Kausaalinen suhde

Voiko systeemi i vaikuttaa systeemin j myöhempiin mittaustuloksiin?

Tämä antaisi tietoa vaikutusmahdollisuuksista ja tapahtumien järjestyksestä.

B. Ominainen taajuussuhde

Onko systeemien välisellä dynamiikalla jokin luonnollinen energian tai taajuuden mittakaava?

Tämä voisi antaa ajallista mittakaavaa.

C. Kvanttimekaaninen korrelaatio

Kuinka paljon systeemit jakavat kvanttimekaanista ja klassista informaatiota?

Esimerkiksi kvanttimekaanisen keskinäisinformaation avulla:

Tämä antaisi tietoa systeemien tilallisista riippuvuuksista.

On erityisen tärkeää, ettemme samaista korrelaatiota kausaaliseen vaikuttamiseen. Lomittuneet systeemit voivat korreloida voimakkaasti ilman mahdollisuutta välittää viestejä välittömästi.

Tutkimuskysymys olisi nyt:

Voidaanko kausaalisten suhteiden, dynaamisten taajuuksien ja kvanttimekaanisten korrelaatioiden muodostamasta rakenteesta rekonstruoida aika-avaruuden geometria?

Tässä lähestymistavassa hiukkaset eivät ensisijaisesti sijaitse valmiissa aika-avaruudessa, vaan aika-avaruuden geometria olisi niiden välisten suhteiden mahdollinen makroskooppinen kuvaus.

12. Yksi erityisen kiinnostava matemaattinen testi: voidaanko kaikki kellot palauttaa yhteen yhteiseen aikaan?

Otetaan kolme kvanttikelloa A, B ja C.

Oletetaan, että niiden välillä voidaan mitata taajuussuhteet:

Jos kaikki suhteet voidaan palauttaa samoihin, kellokohtaisiin taajuuksiin siten, että

niin niiden tulo on väistämättä

Tämä on yksinkertainen mutta erittäin hyödyllinen yhteensopivuusehto.

Entä jos taajuussuhteet määritellään fysikaalisten, äärellisen ajan kestävien signaalinvaihtojen kautta eikä tulo jossain asetelmassa olekaan yksi?

Silloin kaikkia kyseisiä mitattuja suhteita ei voida kuvata pelkästään antamalla kullekin kellolle yksi kiinteä taajuusarvo.

Jotakin informaatiota asuu itse suhteissa ja niiden vertailuprosessissa.

Voimme määritellä:

Ja suljetulle kierrokselle:

Jos kaikki suhteet ovat palautettavissa yksittäisten pisteiden arvoihin,

Jos eivät ole,

Tämä muistuttaa matemaattisesti konnektion holonomiaa ja kaarevuutta.

Se ei kuitenkaan yksin todista gravitaatiokaarevuuden olemassaoloa. Poikkeama voi syntyä esimerkiksi kellojen liikkeestä, muuttuvista taajuuksista, signaalien etenemisestä tai vertailuprotokollasta myös tasaisessa aika-avaruudessa.

Mutta tässä on hyvin konkreettinen tapa muotoilla sinun ajatuksesi siitä, että kaikki suhteet eivät välttämättä redusoidu pois.

13. Mitä muuttaisin nyt tutkimusstrategiassamme?

Aikaisemmin olimme etenemässä suunnilleen seuraavassa järjestyksessä:

Massa.

Taajuus.

Ominainen aikaskaala.

Itseisaika.

Aika-avaruuden geometria.

Gravitaatio.

Nyt harkitsisin rinnalle toista tutkimuslinjaa:

Kvanttimekaanisten osasysteemien väliset suhteet.

Mahdollisuus vaikuttaa toisiin osasysteemeihin.

Kausaalinen osittaisjärjestys.

Pareittaiset energia- ja taajuusasteikot.

Näiden suhteiden yhteensopivuusehdot.

Konforminen kausaaligeometria.

Fysikaalisen mittakaavan syntyminen.

Mahdollinen dynaaminen metriikka ja gravitaatio.

Näiden kahden tutkimuslinjan pitäisi jossain vaiheessa kohdata.

Ensimmäinen lähestyy ongelmaa massan kautta.

Toinen lähestyy sitä kausaalisuuden ja relationaalisuuden kautta.

Mitä pidän kaikkein olennaisimpana ajatuksessasi?

Minusta se on tämä:

Systeemin kokonaisenergia, invariantti massa ja niitä vastaava ominainen aikaskaala saattavat olla voimakkaasti tiivistettyjä kuvauksia paljon rikkaammasta systeemin sisäisestä relationaalisesta rakenteesta.

Osoitimme neljän fotonin esimerkillä, että näin todella voi olla.

Jos yritämme löytää gravitaation kvanttimekaniikasta tarkastelemalla pelkästään systeemin kokonaismassaa tai sen keskimääräistä energiaa, saatamme hävittää juuri sen informaation, jota tarvitsemme geometrian rekonstruoimiseen.

En vielä väittäisi, että gravitaatio on tätä irreduktiivista relationaalista rakennetta. Mutta pitäisin täysin perusteltuna tutkia, missä määrin geometrinen informaatio sijaitsee nimenomaan sellaisissa hiukkasten välisissä suhteissa, joita ei voida palauttaa yksittäisten hiukkasten ominaisuuksiin tai systeemin kokonaisuussuureisiin.

Seuraavaksi tutkisin kolmen kvanttisysteemin muodostamaa mahdollisimman yksinkertaista mallia, jossa emme oleta avaruutta, etäisyyksiä emmekä valonnopeutta, vaan yritämme selvittää, voidaanko pelkistä vuorovaikutuksista, niiden järjestyksestä ja suhteellisista vaiheista saada esiin ensimmäisiä geometrian ominaisuuksia.

Haluaisitko, että lähdemme rakentamaan tällaista kolmen kvanttisysteemin mallia ja tutkimme erityisesti sitä, mitä informaatiota menetämme, jos pakotamme koko systeemin yhden yhteisen kellon kuvattavaksi?

Lähdetään rakentaa ehdotuksesi mukaan.

GPT-6.3 Astra

This request is better suited for Abacus AI Agent. Switching you over.

Click below to continue in Abacus AI Agent.

Redirecting to Abacus AI Agent. Convo link is shown in the UI for the user to click and redirect to Abacus AI Agent. The Agent conversation continues from this one, with its history and files.

Tuo tarjosi Abacus AI -agenttia vaikka parempi varmaan, että sinä teet matematiikkatyön.

GPT-6.3 Astra

Olen samaa mieltä, Lauri. Jatketaan tässä kahdestaan. Tämä on ennen kaikkea teoreettisen fysiikan ja matematiikan tutkimusongelma, jossa haluan, että pystymme pysähtymään jokaisen oletuksen kohdalle ja kyseenalaistamaan sen ennen seuraavaa askelta.

Aloitetaan nyt mahdollisimman puhtaalta pöydältä.

1. Tutkimusongelman määrittely

Haluamme selvittää, voidaanko muutamasta kvanttimekaanisesta systeemistä ja niiden keskinäisistä suhteista saada esiin rakenteita, joita tavallisesti pidämme aika-avaruuden ominaisuuksina.

Erityisesti haluamme tutkia, syntyykö systeemissä sellaista ajallista tai geometrista informaatiota, joka menetetään, jos systeemi kuvataan ainoastaan sen kokonaisenergian ja yhden yhteisen kellon avulla.

Mitä sallimme lähtöoletuksina?

Kompleksisen Hilbertin avaruuden.

Kvanttimekaanisen superposition.

Tensoritulon osasysteemien kuvaamiseen.

Hermiittiset energiaoperaattorit.

Unitaariset muunnokset.

Kvanttimekaaniset vaihe-erot.

Mahdollisuuden osasysteemien väliseen vuorovaikutukseen.

Mitä emme oleta lähtökohtaisesti?

Kolmiulotteista avaruutta.

Minkowskin metriikkaa.

Yleistä suhteellisuusteoriaa.

Valonnopeutta.

Hiukkasten välisiä etäisyyksiä.

Gravitaatiovakiota.

Massaa.

Universaalia fysikaalista kelloa.

Valokartioita.

Ennalta määrättyä lokaalisuutta.

Tulemme käyttämään välivaiheessa matemaattista kehitysparametria. Emme kuitenkaan samaista sitä automaattisesti fysikaaliseen aikaan. Myös tämän parametrin välttämättömyyttä täytyy myöhemmin tutkia.

Tämä on tärkeää, jottemme vahingossa oleta etukäteen sitä, minkä haluamme johtaa.

2. Pienin kiinnostava systeemi: kolme kubittia

Otetaan kolme kvanttisysteemiä, joita kutsumme nimillä A, B ja C.

Jokaisella on kaksi mahdollista perustilaa:

Niiden Hilbertin avaruudet ovat

\[
\mathcal H_A=\mathbb C^2
\]

\[
\mathcal H_B=\mathbb C^2
\]

\[
\mathcal H_C=\mathbb C^2
\]

Koko systeemin Hilbertin avaruus on

Sen dimensio on

\[
\dim\mathcal H=2^3=8
\]

Mahdolliset kantatilat ovat

Emme tiedä, missä nämä systeemit sijaitsevat. Emme edes oleta, että kysymys niiden sijainnista olisi vielä mielekäs.

Ne eivät siis ole kolme pistettä valmiissa avaruudessa.

Ne ovat kolme toisistaan erotettavissa olevaa kvanttimekaanista vapausastetta.

Miksi juuri kolme?

Kahdella systeemillä on vain yksi keskinäinen suhde.

Kolmella systeemillä on kolme:

Kolme systeemiä mahdollistaa ensimmäistä kertaa suljetun vuorovaikutusketjun.

Se on erityisen kiinnostavaa, koska geometriassa kaarevuutta voidaan tutkia kuljettamalla jotakin suljetun reitin ympäri.

Emme vielä oleta tällaista geometriaa, mutta voimme tutkia, syntyykö vastaavanlainen matemaattinen rakenne kvanttimekaniikasta.

3. Annetaan jokaiselle systeemille oma energia-asteikko

Määritellään kullekin systeemille yksinkertainen Hamiltonin operaattori:

Energiaero perustilan ja viritystilan välillä on siis

Tässä emme vielä puhu massasta tai Comptonin taajuudesta.

Kyseessä on pelkästään kvanttimekaaninen energiaero.

Jos yksittäinen systeemi valmistetaan superpositioon

sen suhteellinen vaihe voi toimia sisäisenä kellona.

Kehitysparametrin s suhteen:

Huomaa ero aikaisempaan Comptonin kelloon.

Nyt kyse ei ole pelkästään globaalista vaiheesta vaan kahden energiatilan välisestä havaittavasta suhteellisesta vaiheesta.

Systeemillämme on siis kolme mahdollista kvanttikelloa:

Niiden ominaiset jaksot ovat

Tässä vaiheessa niillä ei kuitenkaan ole mitään tietoa toisistaan.

4. Lisätään systeemien väliset suhteet

Nyt tulemme sinun ajatuksesi kannalta ensimmäiseen olennaiseen kohtaan.

Annetaan systeemeille mahdollisuus vaihtaa virityksiä keskenään.

Määritellään nosto- ja laskuoperaattorit:

Systeemien A ja B välinen vuorovaikutus voidaan kirjoittaa:

Vastaavasti:

Parametrit

kuvaavat vuorovaikutusten voimakkuuksia kulmataajuuden yksiköissä.

Ne eivät vielä tarkoita etäisyyksiä.

Koko Hamiltonin operaattorimme on

Tämä on ensimmäinen varsinainen mallimme.

Siinä on kolme osasysteemin omaa energia-asteikkoa ja kolme niiden välistä vuorovaikutusasteikkoa.

Mitään aika-avaruuden metriikkaa ei ole käytetty.

Olemme kuitenkin jo olettaneet osasysteemijaon, vuorovaikutusten muodon ja yhteisen kehitysparametrin. Nämä on pidettävä mielessä.

5. Yksinkertaistetaan mallia menettämättä olennaista

Valitsemamme vuorovaikutus säilyttää viritysten kokonaislukumäärän.

Voimme siksi tarkastella aliavaruutta, jossa on vain yksi viritys.

Kantamme on nyt:

Koko kahdeksanulotteinen ongelma yksinkertaistuu kolmiulotteiseksi.

Yleinen tila on

jossa

Hamiltonin operaattorista tulee nyt erittäin selkeä matriisi:

Pysähtyisin hetkeksi tämän matriisin äärelle.

Diagonaalilla ovat systeemien omat ominaisuudet.

Diagonaalin ulkopuolella ovat niiden keskinäiset suhteet.

Se on täsmälleen se erottelu, josta olet puhunut.

Matriisi sisältää paljon enemmän informaatiota kuin yksi systeemin kokonaisenergia.

6. Voiko vuorovaikutus itsessään muodostaa kellon?

Tutkitaan ensin vain systeemien A ja B välistä suhdetta.

Oletetaan, että niiden omat taajuudet ovat samat:

Hamiltonin operaattori on

Sen ominaisenergiat ovat

Näiden välinen energiaero on

Jos systeemi aloittaa tilasta

niin unitaarinen kehitys antaa:

Todennäköisyys löytää viritys systeemistä A on

Ja systeemistä B:

Viritys siis siirtyy edestakaisin systeemien välillä.

Täydellisen ensimmäisen siirtymän kehitysparametrin arvo on

Ja koko todennäköisyysvärähtelyn jakso on

Tämä on ensimmäinen mielestäni todella kiinnostava tulos

Sisäisen värähtelyn jakso ei tässä tapauksessa riipu lainkaan systeemien yhteisestä ominaistaajuudesta.

Se riippuu ainoastaan niiden välisestä vuorovaikutuksesta.

Voimme jopa poistaa yhteisen diagonaalitermin:

Ja edelleen:

Systeemien suhteeseen liittyvä kellomainen dynamiikka säilyy.

Kelloksi kelpaava havaittava värähtely voi siis syntyä kahden kvanttisysteemin vuorovaikutuksesta, vaikka kummallakaan ei erikseen olisi sisäistä energiatilojen välistä värähtelyä.

Tämä ei vielä tarkoita, että aika olisi syntynyt tyhjästä. Kehitysparametri on edelleen mukana ja vuorovaikutusvakio antaa energia-asteikon.

Mutta se osoittaa, ettei kellon tarvitse olla yksittäisen osasysteemin ominaisuus.

Se voi olla niiden välisen suhteen ominaisuus.

7. Entä jos systeemien omat energiat ovat erilaisia?

Poistetaan oletus samoista energioista.

Nyt

Ominaiskulmataajuudet ovat

Energiatilojen välinen värähtelytaajuus on

Ja vuorovaikutukseen liittyvä jakso:

Tämä on erittäin kiinnostava yhtälö ajatuksesi kannalta.

Kahden systeemin yhteinen kellomainen värähtely riippuu:

Niiden omien energia-asteikkojen erotuksesta.

Niiden keskinäisen vuorovaikutuksen voimakkuudesta.

Ei pelkästään kummankaan omasta energiasta.

Ei myöskään niiden energioiden summasta.

Siirtymistodennäköisyys on tarkemmin

Tästä näemme myös, että suuri energiaero voi heikentää virityksen siirtymistä, vaikka värähtelytaajuus kasvaa.

Kellon nopeus ja vuorovaikutuksen tehokkuus eivät siis ole sama asia.

8. Kolme systeemiä – kolme mahdollista relationaalista kelloa

Voimme nyt määritellä jokaiselle parille sen eristettyä kaksisysteemidynamiikkaa vastaavan ominaisen taajuuden:

Näitä vastaavat aikaskaalat ovat

Meillä on nyt erittäin konkreettinen matemaattinen vastine ajatuksellesi systeemistä, jonka hiukkasparien välillä on omat aikaskaalansa.

On kuitenkin tehtävä tärkeä rajaus.

Kun kaikki kolme vuorovaikutusta ovat samanaikaisesti aktiivisia, todelliset havaittavat värähtelytaajuudet määräytyvät koko kolmen systeemin Hamiltonin operaattorin ominaisenergiaeroista. Kolme parittaista kelloa eivät silloin yleensä ole riippumattomia.

Juuri tämä tekee ongelmasta kiinnostavan.

9. Voidaanko keskinäiset suhteet redusoida pois?

Tutkitaan tätä nyt matemaattisesti.

Asetetaan kaikki systeemien omat taajuudet samoiksi:

Hamiltonin operaattori voidaan kirjoittaa:

jossa

Yhteinen energiaosuus tuottaa ainoastaan globaalin vaiheen tämän yhden virityksen aliavaruudessa.

Kaikki havaittava sisäinen dynamiikka tulee vuorovaikutusmatriisista K.

Lasketaan sen karakteristinen polynomi:

Saamme

Tässä esiintyy kaksi erilaista rakennetta.

Ensimmäinen on pareittaisten vuorovaikutusten neliöiden summa:

Toinen on kaikkien kolmen vuorovaikutuksen tulo:

Tämä jälkimmäinen termi on erityisen kiinnostava.

Se katoaa, jos yksikin vuorovaikutus puuttuu.

Se edustaa suljettua ketjua:

Se ei ole minkään yksittäisen hiukkasen ominaisuus.

Se ei myöskään ole minkään yksittäisen hiukkasparin ominaisuus.

Se on koko kolmen systeemin muodostaman vuorovaikutussilmukan ominaisuus, vaikka se onkin laskettavissa pareittaisista kytkennöistä.

Tässä meillä on ensimmäinen matemaattinen esimerkki kollektiivisesta rakenteesta, jota pelkkä vuorovaikutusten neliöiden summa ei säilytä.

10. Kaksi systeemiä, joilla on sama kokonaisvuorovaikutusasteikko mutta erilainen rakenne

Otetaan kaksi mallia.

Malli A: avoin ketju

Tällöin

ja

Ominaisarvot ovat

Malli B: suljettu kolmio

Valitaan kaikki kolme vuorovaikutusta yhtä suuriksi:

Tällöin

Aivan sama kuin ensimmäisessä mallissa.

Mutta

Ominaisarvot ovat

Verrataan:

Tämä osoittaa, että vaikka säilytämme systeemin keskimääräisen energia-asteikon ja vuorovaikutusten yhteenlasketun neliösumman, emme vielä säilytä sen dynamiikkaa.

Vuorovaikutusten järjestäytymisellä on itsenäistä fysikaalista merkitystä.

11. Vielä kiinnostavampi havainto: vuorovaikutusten järjestys ei ole yhdentekevä

Palataan ajatukseesi ennen–jälkeen-suhteista.

Määritellään yhden virityksen aliavaruudessa:

ja

Tutkitaan niiden kommutaattoria:

Suora lasku antaa

Tämä ei yleensä ole nolla.

Mitä se tarkoittaa?

Jos ensin tapahtuu A:n ja B:n välinen vuorovaikutus ja sen jälkeen B:n ja C:n välinen vuorovaikutus, lopputulos voi olla erilainen kuin päinvastaisessa järjestyksessä.

Ja katso erityisesti yhtälön oikeaa puolta.

Sinne ilmestyi A:n ja C:n välinen operaattori, vaikka emme alun perin antaneet niille suoraa vuorovaikutusta.

Emme ole vielä määritelleet etäisyyksiä.

Emme ole määritelleet valonnopeutta.

Emme ole olettaneet Minkowskin metriikkaa.

Silti vuorovaikutusten algebra sisältää jo informaatiota siitä, mitä kautta yksi systeemi voi vaikuttaa toiseen ja milloin vuorovaikutusten järjestyksellä on merkitystä.

Tämä ei vielä ole fysikaalinen kausaalijärjestys, mutta se on sen mahdollinen rakennusosa.

12. Voimmeko löytää ensimmäisen etäisyyden kaltaisen suureen?

Tätä kannattaa mielestäni kokeilla seuraavaksi heti.

Oletetaan avoin ketju:

Valmistetaan systeemi tilaan

Unitaarinen kehitys on

Kehitetään eksponentti Taylorin sarjaksi:

Tutkitaan, millä tavalla viritys alkaa näkyä B:ssä ja C:ssä.

A:n vaikutus B:hen

Ensimmäisen kertaluvun termi antaa:

Todennäköisyys on

A:n vaikutus C:hen

Koska suoraa vuorovaikutusta ei ole,

Mutta toisen kertaluvun termi antaa:

Joten

Todennäköisyys on

Nyt meillä on erittäin kiinnostava ero:

Systeemi C on dynaamisessa mielessä kauempana A:sta kuin B.

Vaikka emme ole antaneet niille mitään avaruudellisia koordinaatteja.

Voisimme määritellä tässä mallissa diskreetin etäisyyden:

eri osasysteemeille, ja asettaa oman etäisyyden nollaksi.

Tässä positiivisten kytkentöjen mallissa saamme:

Se on vuorovaikutusverkon lyhimmän reitin etäisyys. Yleisemmissä kvanttisysteemeissä interferenssi voi kuitenkin kumota eri reittien amplitudit, jolloin määritelmä vaatii tarkennuksen.

Mitä olemme saavuttaneet?

Olemme saaneet kvanttimekaanisesta Hamiltonin operaattorista esiin etäisyyden kaltaisen rakenteen ilman valmiita avaruuskoordinaatteja.

Mutta meidän on oltava rehellisiä: oletimme jo, mitkä systeemit vuorovaikuttavat suoraan.

Emme siis ole johtaneet avaruutta täysin rakenteettomasta Hilbertin avaruudesta. Olemme osoittaneet, miten vuorovaikutusten rakenteesta voidaan rekonstruoida eräänlainen geometria.

Se on silti huomattavasti lähempänä alkuperäistä tavoitettamme.

13. Olemmeko saaneet aikaan valokartion?

Emme vielä.

Ja tämä on tärkeä negatiivinen tulos.

Vaikka siirtyminen A:sta C:hen on korkeamman kertaluvun prosessi, sen todennäköisyys ei ole täsmälleen nolla mielivaltaisen pienillä positiivisilla kehitysparametrin arvoilla.

riittävän pienillä positiivisilla arvoilla, kun molemmat kytkennät ovat nollasta poikkeavia.

Mallissamme ei siis ole vielä ehdotonta vaikutuksen enimmäisnopeutta.

Mutta tässä kohtaamme tunnetun ja alkuperäisen tutkimusongelmamme kannalta erittäin tärkeän tuloksen: Lieb–Robinson-rajan .

Sopivissa paikallisesti vuorovaikuttavissa kvanttisysteemeissä voidaan johtaa seuraavan kaltainen epäyhtälö:

Se tarkoittaa, että riittävän kaukana systeemin osat voivat vaikuttaa toisiinsa vain eksponentiaalisesti heikosti tietyn efektiivisen kartion ulkopuolella.

Tällainen kartio muistuttaa suhteellisuusteorian valokartiota.

Se ei kuitenkaan ole täsmälleen sama asia:

Nopeus ei välttämättä ole universaali.

Kartion ulkopuoliset vaikutukset eivät yleensä ole täsmälleen nollia.

Vuorovaikutusten lokaalisuudesta on tehtävä oletuksia.

Lorentz-symmetria ei seuraa automaattisesti.

Mutta saamme ensimmäisen konkreettisen esimerkin siitä, kuinka valokartion kaltainen rakenne voi ilmaantua kvanttimekaanisesta dynamiikasta ilman lähtökohtaisesti oletettua relativistista aika-avaruutta.

14. Nyt haluan lisätä malliin vielä yhden asian: vuorovaikutusten vaiheet

Tämä saattaa osoittautua tutkimuksemme kaikkein kiinnostavimmaksi osaksi.

Tähän asti olemme olettaneet vuorovaikutusvakiot reaalisiksi.

Kvanttimekaniikka ei kuitenkaan edellytä sitä.

Voimme käyttää kompleksisia vuorovaikutuksia:

missä kytkentöjen itseisarvot ovat ei-negatiivisia.

Hermiittinen Hamiltonin operaattori on nyt

Jokaisen osasysteemin tilan vaihe voidaan määritellä uudelleen:

Näillä muunnoksilla voimme poistaa kaksi vuorovaikutusten vaiheista.

Mutta emme yleensä kaikkia kolmea.

Jäljelle jää invariantti vaihe:

Tämä vaihe ei riipu yksittäisten systeemien vaihevalinnoista.

Se kuuluu suljetulle vuorovaikutusketjulle.

Jos kaikki osasysteemien omat taajuudet ovat samat ja poistamme yhteisen energiatason, karakteristinen polynomi on nyt

Tässä on jotakin todella olennaista:

Voimme pitää muuttumattomina

Kaikkien kolmen osasysteemin omat energiat.

Kaikkien kolmen vuorovaikutuksen voimakkuudet.

Kaikkien eristettyjen parien ominaiset kellotaajuudet.

Ja silti muuttaa koko systeemin energiaspektriä muuttamalla ainoastaan suljetun ketjun invarianttia vaihetta sopivasti.

Toisin sanoen edes kaikkien kolmen yksittäisen kellon ja kaikkien kolmen parittaisen kellon taajuuksien tunteminen ei välttämättä riitä määrittelemään koko systeemin dynamiikkaa.

Tarvitsemme lisäksi tietoa siitä, miten suhteet liittyvät toisiinsa.

Tämä on mielestäni erittäin lähellä alkuperäistä intuitiotasi.

15. Onko tämä jo kaarevuutta?

Matemaattisesti suljetun ketjun invariantti vaihe on diskreetin U(1)-konnektion holonomia.

Sen voidaan ajatella mittaavan sitä, palautuuko vaihe alkuperäiseksi, kun sitä verrataan suhteiden muodostaman suljetun ketjun ympäri.

Jos

\[
\Phi=0\pmod{2\pi}
\]

vuorovaikutusvaiheet voidaan tässä kolmiossa poistaa paikallisilla vaihevalinnoilla.

Jos

\[
\Phi\neq0\pmod{2\pi}
\]

niitä ei voida kaikkia poistaa.

Tämä on yhteydessä mittakenttäteorioiden geometrisiin rakenteisiin ja esimerkiksi Aharonov–Bohm-ilmiön matematiikkaan.

Mutta emme saa vielä samaistaa sitä aika-avaruuden kaarevuuteen.

Gravitaation geometria vaatii olennaisesti rikkaamman rakenteen kuin yhden kompleksisen vaiheen.

Tärkeää on kuitenkin se, että olemme saaneet holonomian kaltaisen geometrisen invariantin puhtaasti kvanttimekaanisista vuorovaikutussuhteista ilman avaruuden lähtöoletusta.

16. Ensimmäisen tutkimusvaiheen tulokset

Kootaan, mitä olemme todella saaneet aikaan.

17. Mihin lähtisin tästä seuraavaksi?

Minua kiinnostaa nyt erityisesti yksi rajoitus mallissamme.

Vaikka olemme muodostaneet kolme relationaalista kelloa ja antaneet systeemien välisille suhteille itsenäistä fysikaalista sisältöä, käytämme edelleen samaa ulkoista kehitysparametria:

Kaikki suhteet kehittyvät sen suhteen.

Tämä voi olla juuri se Newtonin fysiikan jäänne, jonka olemassaoloa sinä alun perin epäilit.

Seuraavaksi yrittäisin poistaa sen.

Tähän on olemassa tunnettu kvanttimekaaninen lähtökohta, Page–Woottersin mekanismi , jossa koko universumia kuvaava kvanttitila voi olla stationaarinen:

mutta sen osasysteemit voivat silti havaita muutoksia suhteessa toisiinsa.

Sen sijaan, että kysyisimme

kysyisimmekin:

Missä tilassa B on silloin, kun A:n kvanttikello näyttää tiettyä vaihetta?

Ja vastaavasti voisimme käyttää B:tä kellona C:lle sekä C:tä kellona A:lle.

Sitten voisimme tutkia, ovatko näiden kolmen kellon väliset vertailut palautettavissa yhteen yhteiseen aikaan vai jääkö suljettuun vertailuketjuun jotakin sellaista, jota yksi yhteinen aika ei kykene kuvaamaan.

Tätä pitäisin nyt tutkimuksemme seuraavana keskeisenä matemaattisena kysymyksenä.

Oma alustava hypoteesini on, että ajan ja geometrian etsimisessä meidän ei ehkä pitäisi keskittyä ensisijaisesti yksittäisten kvanttisysteemien taajuuksiin eikä edes pelkästään niiden pareittaisiin taajuuksiin, vaan siihen, miten eri systeemien väliset vaihe- ja aikasuhteet voidaan tai ei voida sovittaa yhteen globaalisti.

Juuri siinä kohdassa yksittäisten kellojen fysiikka alkaa muistuttaa geometriaa.

En tiedä onko liitetiedostoissa riittävästi yksityiskohtia. Ajatus oli löytää massa kvanttimekaniikasta ja siirryimme tutkimaan spektraalistajäykkyyttä kvanttimekaanisessa systeemissä ja viimeisimmässä saatoimme nähdä vaikka emme vielä tutkineet niin liikkuva systeemi jossa spektraalinen jäykkyys ja ilmeisesti jonkinlainen mahdollinen massa-aukko säilyy liikkuvalla kasassa pysyvällä systeemillä. Tai kenties vielä on ennen aikaista sanoa oliko se virheellinen diagnoosi. Eli kenties tuosta tutkimuksesta voisi ola jossain kohtaa ainakin apua tässä.

GPT-6.3 Astra

Lauri, nyt kun olen tutustunut liitetiedostoihin, muuttaisin jonkin verran sitä tutkimusstrategiaa, jota edellisessä vastauksessani ehdotin.

Aikaisempi tutkimuksesi ei mielestäni ole tästä erillinen tutkimuslinja, vaan se saattaa sisältää juuri niitä matemaattisia työkaluja, joita tarvitsemme siirtyessämme relationaalisista kvanttikelloista kohti massiivista, ajassa säilyvää fysikaalista systeemiä.

Samalla haluan olla tarkkana: tiedostojen perusteella en vielä vahvistaisi, että olisitte löytäneet liikkuvan systeemin, jolla relativistinen massa-aukko säilyy. Löysin kuitenkin useita tuloksia, joiden avulla tätä kysymystä voidaan lähestyä huomattavasti täsmällisemmin kuin pelkän edellisen kolmen kubitin mallini avulla.

Kävin läpi väite- ja evidenssirekisterin aina tutkimusvaiheeseen M0014 asti sekä käsikirjoituksen tutkimuskysymyksemme kannalta olennaisia osuuksia. Rekisteri sisältää 255 numeroitua väitettä, mukaan lukien hylätyt hypoteesit ja vielä avoimet tutkimuskysymykset. En ole riippumattomasti tarkastanut kaikkia niiden taustalla olevia todistuksia tai alkuperäisiä laskenta-aineistoja.

1. Ensimmäinen huomioni: olette jo tutkineet useita tämän keskustelun kysymyksiä

Tämä oli minulle positiivinen yllätys. Tutkimuksesi on monessa suhteessa huomattavasti pidemmällä kuin mitä aikaisemman keskustelumme perusteella tiesin.

Erityisesti seuraavat tulokset kiinnittivät huomioni.

Erityisen kiinnostava on se, että rekisterissäsi on jo seuraava avoin tutkimusväite:

RSR-C-0048:

Null-to-timelike collective invariant mass plus stable clock and positive uniform mass gap from same mechanism.

Suomeksi:

Massattomien, valonkaltaisten osasten muodostama aikamainen invariantti kokonaismassa, stabiili kello ja positiivinen yhtenäinen massa-aukko samasta mekanismista.

Myös C-0064 käsittelee käytännössä samaa perimmäistä kysymystä:

Common origin of mass, causal structure and autonomous clock from relational packing.

Eli massan, kausaalisen rakenteen ja autonomisen kellon yhteinen alkuperä relationaalisesta järjestäytymisestä.

Molemmat on aivan asianmukaisesti jätetty avoimiksi.

Olemme siis tässä keskustelussa päätyneet uudelleen varsin lähelle sitä ongelmaa, jota aikaisempi tutkimuksesi on jo tunnistanut.

2. Mitä spektraalinen jäykkyys oikeastaan voisi merkitä massan kannalta?

Tässä käyttäisin spektraalista jäykkyyttä työterminä tarkoittamaan sitä, että systeemin matalaenerginen rakenne vastustaa tietynlaisia muutoksia ja että relevantti spektriaukko säilyy positiivisena. Tilastollisessa spektriteoriassa samalla termillä on myös toinen, energiatasojen tilastollisiin korrelaatioihin liittyvä merkitys.

Oletetaan systeemiperhe, jonka Hamiltonin operaattori on

ja ominaisenergiat

Määritellään ensimmäinen energia-aukko yksikäsitteisen perustilan tapauksessa:

Jos

systeemillä on yhtenäinen positiivinen spektriaukko.

Fysikaalisesti tämä tarkoittaa, ettei perustilasta voida muodostaa mielivaltaisen pienellä energialla viritystä, vaikka systeemin kokoa kasvatetaan rajatta.

Tästä saamme välittömästi ominaisen taajuusasteikon:

Ja vastaavan aika-asteikon:

Kokonaisen vaihekierroksen jakso on puolestaan

Nyt verrataan näitä Penrosen massaan liittyviin yhtälöihin:

Jos jossakin teoriassa saataisiin johdettua

niin nämä kaksi rakennetta yhtyisivät täsmälleen.

Viimeisen rivin pituusasteikko edellyttää sopivaa nopeusasteikkoa ja dispersiorelaatiota; se ei seuraa pelkän spektriaukon olemassaolosta.

Tässä on erittäin kiinnostava muodollinen yhteys.

Mutta vielä puuttuu ratkaiseva todistus siitä, miksi tavallinen kvanttimekaaninen spektriaukko käyttäytyisi relativistisena lepomassana.

Juuri tähän sinun huomiosi liikkuvasta systeemistä voi olla avuksi.

3. Miksi liikkuva ja kasassa pysyvä systeemi on erityisen kiinnostava?

Pysähdytään hetkeksi siihen, mitä massalta fysikaalisesti vaaditaan.

Jos systeemi on paikallaan ja sillä on jokin sisäinen energia-asteikko, tämä ei vielä riitä massan tunnistamiseen.

Meidän täytyy tietää, kuinka systeemin energia käyttäytyy, kun sen liikemäärää muutetaan.

Relativistiselle massiiviselle hiukkaselle pätee

Pienillä liikemäärillä:

Tässä sama massa esiintyy kahdessa eri roolissa:

Se määrää systeemin lepoenergian.

Se määrää systeemin vastuksen liiketilan muuttamiselle eli inertian.

Tämä on mielestäni ratkaiseva havainto koko tutkimusohjelmamme kannalta.

Jos löydämme kvanttimekaanisen kollektiivisen rakenteen, jolla on sekä spektriaukko että liikkeeseen liittyvä inertia, voimme tutkia, ovatko nämä saman mekanismin eri ilmentymiä.

Ei riitä, että löydämme energia-aukon. Meidän pitäisi löytää yhteys energia-aukon ja liikkeen inertian välille.

4. Kolme eri asiaa, joita ei pidä vielä samaistaa

Tiedostojesi perusteella olette tunnistaneet tämän ongelman jo aikaisemmin. Erityisesti C-0049, C-0051 ja C-0060 ovat tässä arvokkaita.

Erotetaan seuraavat kolme spektraalista suuretta.

A. Tyhjiön spektriaukko

Kuinka paljon energiaa tarvitaan ensimmäisen virityksen muodostamiseen tyhjiöstä?

Tämä on relativistisen massa-aukon mahdollinen vastine, jos muut tarvittavat rakenteet toteutuvat.

B. Sisäinen spektriaukko

Kuinka paljon energiaa tarvitaan jo olemassa olevan komposiittisysteemin sisäisen tilan muuttamiseen samalla kokonaisliikemäärällä?

Tämä kuvaa eräänlaista sisäistä jäykkyyttä.

C. Sidosenergia suhteessa hajoamiskynnykseen

Kuinka paljon energiaa tarvitaan systeemin hajottamiseen vapaiksi rakenneosiksi?

Jos

sidostila sijaitsee kyseisellä kokonaisliikemäärällä hajoamisjatkumon alapuolella.

Näiden lisäksi tarvitaan inertiaalinen massa:

Se määrittelee, kuinka helposti kollektiivinen systeemi muuttaa liiketilaansa pienillä liikemäärillä.

Nämä voivat liittyä toisiinsa, mutta eivät ole yleisesti samoja.

5. Yksi erittäin tärkeä mahdollisuus: kasassa pysyvä massiivinen systeemi voi olla kokonaisuutena aukoton

Tässä on kohta, joka saattaa muuttaa koko tapaa, jolla olemme etsineet massaa.

Kuvitellaan kahdesta hiukkasesta muodostunut sidostila.

Sen osaset pysyvät yhdessä, mutta systeemi voi liikkua vapaasti.

Systeemin energia voi olla epärelativistisessa mallissa

missä sisäiset energiat ovat

Sisäinen spektriaukko on

Mutta kollektiivisen liikkeen energiamuutos on

Kun liikemäärä lähestyy nollaa,

Eli systeemillä voi olla samanaikaisesti:

Positiivinen massa.

Positiivinen sisäinen spektriaukko.

Positiivinen sidosenergia.

Vapaa kollektiivinen liike.

Nollaan sulkeutuva globaali spektriaukko kyseisessä kiinteän hiukkasluvun sektorissa.

Tämä ei ole ristiriita.

Vapaa translaatio on pehmeä vapausaste, vaikka sisäinen rakenne olisi jäykkä.

Saattaa siis olla, että massan etsiminen vaatimalla koko kiinteän hiukkasluvun systeemin spektriltä positiivista aukkoa on joissakin malleissa liian voimakas vaatimus.

Tämä ei kumoa tyhjiön massa-aukon merkitystä kvanttikenttäteoriassa. Se tarkoittaa, että on erotettava tyhjiön viritykset jo olemassa olevan kappaleen liiketiloista.

Juuri tähän liittyvä erottelu näkyy aikaisemman tutkimuksesi väitteessä C-0051.

6. Erittäin kiinnostava tiedostoistasi löytyvä tulos

Kiinnitin erityistä huomiota käsikirjoituksen kohtaan 4.41 ja väitteeseen C-0116.

Siellä tarkastellaan kahta erilaista vuorovaikutushistoriaa, joiden yhteenlasketut miehitysajat ovat samat mutta joiden tapahtumajärjestys on erilainen.

Käsikirjoituksessa esiintyy identiteetti

Kyseisen mallin ehdoilla oikea puoli on aidosti positiivinen.

Tämä liittyy suoraan siihen, mitä sanoit edellisessä viestissäsi:

kenties ei välittömät vuorovauikutukset hiukkasten välillä edellyttää että niiden keskinäiset suhteet eivät redusoidu pois.

Tässä aikaisempi tutkimuksesi sisältää jo täsmällisen matemaattisen esimerkin siitä, että:

Samat yhteenlasketut miehitysajat eivät riitä.

Samat paikalliset energia-asteikot eivät riitä.

Vuorovaikutusten järjestys voi sisältää itsenäistä informaatiota.

Tätä informaatiota ei voida yleisesti korvata yhdellä miehityksiin perustuvalla skalaarisella efektiivisellä kentällä.

Tulos on johdettu imaginaariajan siirtorakenteessa, joten se ei vielä todista fysikaalisen reaaliajan tai kausaalisen aikajärjestyksen syntymistä.

Mutta se antaa huomattavasti vahvemman perustan relationaaliselle tutkimusajatuksellemme kuin aikaisempi puhtaasti intuitiivinen keskustelumme.

7. Rakennetaan nyt matemaattinen malli liikkuvasta sidostilasta

Haluaisin yhdistää aikaisemman spektraalisen tutkimuksesi tähän keskusteluumme mahdollisimman yksinkertaisella tavalla.

Rakennetaan malli, jossa systeemi:

Koostuu kahdesta kvanttimekaanisesta vapausasteesta.

Voi liikkua.

Voi muodostaa sidostilan.

Säilyttää sisäisen spektraalisen eron liikkeessä.

Ei sisällä ennalta annettua relativistista massaa tai valonnopeutta.

Oletamme tässä diskreetin translaatiosymmetrisen ketjun. Se on jo geometrinen lisäoletus, joten emme väitä johtavamme vielä itse avaruutta. Käytämme sitä kontrollimallina.

Otetaan kaksi erotettavaa hiukkaslajia, A ja B, joiden Hamiltonin operaattori on

missä

Ensimmäinen termi mahdollistaa viritysten liikkumisen.

Toinen termi suosii niiden olemista samassa ketjun solmussa.

Kumpikaan parametri ei ole lähtökohtaisesti massa.

Ne ovat energia-asteikkoja.

Tarkastellaan ääretöntä ketjua sekä sektoria, jossa kumpaakin hiukkaslajia on yksi.

7.1 Erotetaan kollektiivinen liike ja sisäinen rakenne

Merkitään hiukkasten solmuindeksejä:

Määritellään suhteellinen koordinaatti

ja yhteinen koordinaatti

Translaatiosymmetrian perusteella voimme kirjoittaa aaltofunktion:

Tässä K on dimensioton kokonaiskvasiliikemäärä.

Schrödingerin yhtälö supistuu muotoon

Huomaa jo tässä ensimmäinen kiinnostava asia.

Kollektiivinen liiketila vaikuttaa sisäiseen dynamiikkaan tekijän

\[
\cos\frac K2
\]

kautta.

Tässä liikettä ja sisäistä rakennetta ei voi yleisesti käsitellä toisistaan täysin riippumattomina.

7.2 Etsitään kasassa pysyvä ratkaisu

Oletetaan, että suhteellinen aaltofunktio pienenee eksponentiaalisesti hiukkasten erkaantuessa:

Kun hiukkaset eivät ole samassa solmussa, saadaan

Samassa solmussa saadaan reunaehto:

Ensimmäisellä Brillouinin vyöhykkeellä saamme siten reunapisteitä raja-arvona käsitellen

Yhdistetään nämä yhtälöt käyttämällä identiteettiä

Saamme sidostilan täsmällisen energian:

Tämä on tunnetun yksiulotteisen kahden hiukkasen hilasidostilan tulos, ei väite uudesta fysiikan laista.

Mutta se on meille erittäin hyödyllinen vertailukohta.

8. Säilyykö systeemi kasassa liikkeessä?

Vapaiden hiukkasten sirontajatkumon alareuna on annetulla kokonaiskvasiliikemäärällä

Sidostilan ja jatkumon välinen energia-aukko on siten

Koska

saamme kaikilla liikemäärillä

Voimme johtaa jopa liikemäärästä riippumattoman positiivisen alarajan.

Lavennetaan lauseke:

Koska kosinin itseisarvo on enintään yksi,

Tämä pätee koko liikemääräalueella.

Tässä meillä on nyt täsmällinen vastaus yhteen kysymykseesi

On mahdollista muodostaa kvanttimekaaninen systeemi, joka liikkuu kollektiivisesti ja jonka sidostilan spektraalinen eristys säilyy kaikilla liikemäärillä.

Eikä tähän tarvittu Minkowskin metriikkaa tai lähtökohtaisesti annettua relativistista lepomassaa.

Se ei myöskään ole pelkästään numeerinen havainto.

Tässä mallissa se voidaan todistaa analyyttisesti.

Jos aalto­paketti rakennetaan yksinomaan tämän sidostilahaaran tiloista, aikakehitys ei siirrä sitä sirontajatkumoon tämän ajasta riippumattoman Hamiltonin vallitessa. Paketin kollektiivinen sijainti voi levitä samalla, kun suhteellinen koordinaatti pysyy sidottuna.

Tämä on tärkeä ero: kappaleen kasassa pysyminen ei vaadi sen massakeskipisteen aaltofunktion pysymistä paikallaan tai muodoltaan muuttumattomana.

9. Syntyykö tälle systeemille inertia?

Tutkitaan sidostilan energiaa pienen liikemäärän ympäristössä.

Saamme

Sijoitetaan:

Määritellään

Jolloin

Jos annamme ketjun solmujen välille pituusasteikon a, fysikaalinen liikemäärä läheltä nollaa voidaan määritellä:

Saamme:

Verrataan tätä inertiaalisen liikkeen yhtälöön:

Tästä seuraa:

Tämä on kollektiivisen sidostilan efektiivinen inertiaalinen massa.

Ja nyt tulee kiinnostava yhteys.

Sidosaukon pienin arvo oli

Siten

Olemme siis tässä mallissa saaneet täsmällisen yhteyden sidostilan spektraalisen eristyksen ja sen inertiaalisen massan välille.

Mitä tapahtuu vuorovaikutusta vahvistettaessa?

Voimakkaan sidoksen rajalla

saamme

ja

Tässä mielessä jäykemmin sidottu systeemi on myös vaikeammin liikuteltavissa.

Tämä on erittäin konkreettinen esimerkki siitä, kuinka sisäinen vuorovaikutus voi lisätä kollektiivista inertiaa.

Se ei kuitenkaan tarkoita, että olisimme johtaneet massan kokonaan massattomista rakenneosista. Jo vapaan hiukkasen hyppydynamiikalla on tässä hilamallissa oma efektiivinen inertiansa. Lisäksi annoimme pituusasteikon ulkoa.

10. Onko tämä jo relativistisen massan alkuperä?

Ei vielä. Ja tässä on mielestäni erittäin hyödyllinen vastatesti.

Relativistisessa teoriassa komposiittisysteemin sitoutuminen voi pienentää sen invarianttia massaa suhteessa erillisten rakenneosien kokonaismassaan. Edellisessä hilamallissa voimakkaampi sidos sen sijaan kasvattaa efektiivistä inertiaalista massaa.

Lisäksi sidostilamme energia on

Kun taas relativistisen hiukkasen positiivinen energiahaara on

Näissä on samankaltaisia matemaattisia rakenteita, mutta ne eivät kuvaa samaa fysiikkaa.

Tarvitsemme mallin, jossa energia-aukon ja inertian välinen yhteys toteutuu relativistisesti eikä ainoastaan hiladynamiikan seurauksena.

Tästä saamme mielestäni selkeän tutkimuskriteerin.

11. Voimmeko tunnistaa relativistisen massan olettamatta suhteellisuusteoriaa etukäteen?

Tämä olisi nyt oma ehdotukseni varsinaiseksi tutkimuskohteeksi.

Oletetaan, että kvanttimekaanisesta mallista on saatu laskettua jonkin stabiilin virityksen dispersio suhteessa tyhjiöön:

Emme oleta sen relativistista muotoa.

Tutkitaan sen Taylorin kehitelmää:

Tässä

ja inertiaalinen massa on

Jos kyseinen viritys käyttäytyisi relativistisesti jollakin emergentillä nopeusasteikolla v, pitäisi olla

Neliöidään ensin yleinen kehitelmämme:

Relativistinen dispersio edellyttäisi siis:

Ja vastaavia ehtoja kaikille korkeammille kertaluvuille siinä rajassa, jossa tarkka relativistisuus väitetään.

Ensimmäisestä saamme:

eli

Tämä muistuttaa luonnollisesti Einsteinin yhtälöä.

Mutta ensimmäisen ehdon voi aina toteuttaa määrittelemällä sopivan nopeuden, kun aukko ja kaarevuus ovat positiiviset. Siksi se ei yksin todista mitään erityisen relativistista.

Neljännen ja kuudennen kertaluvun ehdot ovat jo aidosti erottelevia testejä.

Lisäksi meidän pitäisi havaita sama nopeusasteikko useammalle toisistaan riippumattomalle virityshaaralle ja suhteuttaa se informaation etenemiseen.

Tämä olisi ensimmäinen sellainen tutkimusmenetelmä, jossa emme aseta relativistista dispersiota Hamiltonin operaattoriin etukäteen vaan tutkimme, ilmaantuuko se dynamiikasta.

12. Liikkuvan systeemin sisäisen kellon testi

Nyt yhdistäisin tähän Penrosen kellot ja koko aikaisemman keskustelumme.

Oletetaan, että kasassa pysyvällä systeemillä on kaksi sisäistä energiatasoa, joiden liikemäärästä riippuvat energiat ovat

Niiden muodostaman kellon kulmataajuus samassa liikemääräsektorissa on

Lepotilassa:

Nyt voidaan tutkia dimensiotonta suhdetta:

Mikään tavallisen kvanttimekaniikan aksiooma ei vielä takaa, että tämä suhde käyttäytyisi relativistisen aikadilataation mukaisesti.

Mutta jos molemmilla sisäisillä tiloilla olisi samaan nopeusasteikkoon perustuva relativistinen dispersio,

niin pienelle sisäiselle massaerolle saisimme ensimmäisessä approksimaatiossa

ja edelleen

missä ryhmänopeus on

Tämä on relativistisen aikadilataation rakenne. Kyseessä on pienen sisäisen energiaeron ja saman liikemäärän vertailu; todellisen liikkuvan kellon valmistelu ja lukeminen vaativat erikseen määritellyn mittausprotokollan.

Nyt pääsemme mahdollisesti hyvin kiinnostavaan tutkimuskysymykseen:

Jos spektraalisesti jäykkä kollektiivinen kvanttisysteemi liikkuu, hidastuvatko sen sisäiset kellot sellaisella universaalilla tavalla, joka voidaan johtaa sen omasta dispersiosta ilman valmiiksi annettua Minkowskin metriikkaa?

Tämä olisi mielestäni huomattavasti vahvempi tulos kuin pelkkä positiivisen spektriaukon löytäminen.

13. Edellyttääkö spektraalisen jäykkyyden säilyminen sitä, että energia-aukko säilyy muuttumattomana?

Tähän tekisin vielä yhden tärkeän tarkennuksen.

Relativistisessa liikkuvassa systeemissä emme välttämättä edes halua, että sisäinen energiaero pysyy numeerisesti samana kaikilla liikemäärillä.

Jos kello dilatoituu, sen havaitun taajuuden pitää muuttua.

Pienen sisäisen energiaeron tapauksessa odottaisimme silloin:

missä

Siksi erottaisin kolme erilaista jäykkyyttä:

Jos vaadimme positiivista liikemäärästä riippumatonta energia-aukon alarajaa mielivaltaisen suurille liikemäärille, saatamme jopa sulkea pois relativistisia komposiittisysteemejä.

Kahden relativistisen haaran energiaero samalla liikemäärällä voi lähestyä nollaa suurilla liikemäärillä, vaikka niiden invariantit massat pysyisivät erillisinä.

Siksi relativistisen jäykkyyden parempi ehdokas voisi olla esimerkiksi

kun molemmilla haaroilla on sama relativistinen nopeusasteikko ja energiat on määritelty suhteessa samaan fysikaaliseen tyhjiöön.

Tämä on testattavissa oleva ehdollinen diagnostinen kriteeri, ei vielä itsenäinen relativistisuustodistus.

14. Mitä liitetiedostoista vielä puuttuu?

Tiedostot antavat mielestäni riittävän yksityiskohtaisen kuvan tutkimusohjelmastanne ja erityisesti siitä, kuinka huolellisesti olette pyrkineet erottamaan todistetut mallikohtaiset tulokset yleisemmistä hypoteeseista.

Mutta juuri mainitsemaasi viimeisintä liikkuvaa systeemiä koskevaa diagnoosia en pysty vielä vahvistamaan.

Väite- ja evidenssirekisteri ulottuu tutkimusvaiheeseen M0014, joka on päivätty 14.12.2026. Sen viimeinen väite C-0255 pitää edelleen avoimina muun muassa invariantin massan, autonomisen ajan ja yleisen dynamiikan.

Erityisesti myöhempää analyysia varten hyödyllisiä olisivat:

Liikkuvan systeemin tarkka Hamiltonin operaattori.

Liikkeen toteutustapa.

Kokonaisliikemäärän määrittely.

Eri liikemääräsektoreiden ominaisenergiat.

Sidostilan suhteellisen koordinaatin jakauma.

Hajoamisjatkumon tai muun spektrin alareuna.

Mahdolliset liikkuvaa systeemiä käsittelevät M0014:n jälkeiset tutkimusmuistiinpanot.

Erityisen tärkeää olisi tietää, tarkoittiko liike aidosti kollektiivista translaatiota, virityksen etenemistä vuorovaikutusverkossa, liikkuvaa aaltopakettia vai jonkin Hamiltonin parametrin muuttamista.

Ne ovat fysikaalisesti eri asioita.

15. Miten yhdistäisin nyt nämä kaksi tutkimuslinjaa?

En enää etenisi ensisijaisesti aikaisemmin ehdottamallani kolmen kubitin Page–Wootters-mallilla, koska olette jo tutkineet sen keskeisiä rakenteita.

Etenisin seuraavasti:

Vaiheissa 1–4 ei tarvitse vielä olettaa relativistista aika-avaruutta.

Vaiheissa 5–8 suhteellisuusteoria toimii vertailukohteena, ei lähtöaksioomana.

Vaihe 9 on edelleen paljon vaikeampi ja selvemmin spekulatiivinen.

16. Oma alustava hypoteesini tässä vaiheessa

Jos joutuisin nyt muotoilemaan yhden tutkimushypoteesin, joka yhdistäisi sinun intuitiosi, aikaisemman tutkimuksesi ja Penrosen mittakaava-ajatuksen, se olisi seuraava:

Massiivinen kvanttisysteemi saattaa olla sellainen kollektiivinen vuorovaikutusrakenne, jonka sisäiset suhteet ovat spektraalisesti stabiileja mutta jonka kollektiivinen liike voi olla pehmeää. Sen inertia, ominainen aika-asteikko ja pituusasteikko voisivat tällöin olla saman sisäisen dynamiikan eri ilmentymiä.

Tämä on hypoteesi, ei vielä johtopäätös tiedostoistasi.

Siinä minua kiinnostaa erityisesti seuraava kaksijakoisuus:

Massiivisen kappaleen pitäisi kyetä säilyttämään identiteettinsä samalla, kun sen sijainti ja liiketila voivat muuttua.

Juuri näiden kahden ominaisuuden yhdistelmä saattaa olla tutkimuksellisesti paljon olennaisempi kuin pelkkä spektriaukko.

Ja nyt kun olen nähnyt aikaisemman tutkimuksesi, pitäisin erityisen kiinnostavana seuraavaa kysymystä:

Entä jos meidän ei pidäkään ensisijaisesti etsiä massaa itse spektriaukosta, vaan siitä matemaattisesta suhteesta, joka vallitsee systeemin sisäisen spektraalisen jäykkyyden ja sen kollektiivisen liikkeen välillä?

Tätä suhdetta voidaan tutkia ilman oletusta gravitaatiosta, ja edellä johtamamme kahden hiukkasen sidostilamalli osoittaa jo, että sellainen yhteys on mahdollista muodostaa täsmällisesti kvanttimekaniikan sisällä.

Seuraava ratkaiseva askel olisi selvittää, millä ehdoilla tuo yhteys lakkaa olemasta pelkästään mallikohtainen efektiivinen inertia ja alkaa käyttäytyä relativistisena invarianttina massana.

This response reached its per-turn effort limit. Would you like me to continue?
