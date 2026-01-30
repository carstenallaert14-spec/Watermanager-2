
import { Scenario } from './types';

export const MAX_FLOOD = 100;
export const MIN_GROUNDWATER = 0;
export const TOTAL_YEARS = 10;

export const MOUNTAIN_SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "Smeltende Reuzen: De Aletschgletsjer",
    context: "Hoog boven ons Zwitserse dorpje trekken de gletsjers zich razendsnel terug door de stijgende temperaturen.",
    situation: "Door de extra smeltwater-toevoer dreigt de beek in het dorp te overstromen. Hoe bereid je de infrastructuur voor?",
    greenhouseContext: "Het versterkt broeikaseffect zorgt voor een hogere gemiddelde temperatuur, waardoor gletsjerijs sneller smelt dan het kan worden aangevuld door sneeuw.",
    tip: "Gletsjers fungeren als natuurlijke waterreservoirs. Als ze smelten, verliest de vallei haar buffer voor droge tijden.",
    bestChoice: 'C',
    options: {
      A: {
        text: "Kanaliseren: Maak de dorpsbeek dieper en bekleed de bodem met beton.",
        feedback: "Het water is snel weg, maar de verbinding met het grondwater is nu volledig verbroken.",
        info: "Beton blokkeert de natuurlijke infiltratie, waardoor de omgeving rond de beek uitdroogt.",
        floodImpact: 25,
        groundwaterImpact: -25
      },
      B: {
        text: "Stuwdam: Bouw een kleine dam boven het dorp om het smeltwater op te vangen.",
        feedback: "Effectief voor stroom, maar het verandert de ecologie van de hele vallei.",
        info: "Dammen kunnen water vasthouden, maar verstoren de natuurlijke sedimentstroom.",
        floodImpact: -10,
        groundwaterImpact: -10
      },
      C: {
        text: "Meandering: Geef de beek meer ruimte en natuurlijke oevers.",
        feedback: "Uitstekend! De natuurlijke vegetatie remt de stroom af en laat water in de bodem zakken.",
        info: "Natuurlijke oevers verhogen de sponswerking van de bodem in de vallei.",
        floodImpact: -20,
        groundwaterImpact: 20
      },
      D: {
        text: "Noodpompen: Installeer grote pompen voor het geval het misgaat.",
        feedback: "Een reactieve oplossing die de oorzaak niet aanpakt.",
        info: "Pompen verbruiken veel energie en verplaatsen het probleem alleen maar stroomafwaarts.",
        floodImpact: 15,
        groundwaterImpact: -15
      }
    }
  },
  {
    id: 2,
    title: "Hitte in de Vallei",
    context: "Het dorpje ligt in een diepe vallei waar de warmte blijft hangen. De temperaturen stijgen tot recordhoogte (36°C).",
    situation: "Het asfalt in de dorpsstraat geeft enorme hitte af. Hoe koelen we de boel af zonder water te verspillen?",
    greenhouseContext: "Hogere concentraties broeikasgassen houden meer warmte vast in de onderste lagen van de atmosfeer, wat leidt tot extremere hittegolven.",
    tip: "Verdamping van water door planten zorgt voor natuurlijke koeling.",
    bestChoice: 'B',
    options: {
      A: {
        text: "Extra Fonteinen: Laat overal water spuiten ter verkoeling.",
        feedback: "Lekker fris, maar het drinkwaterpeil zakt nu wel heel erg hard door de enorme verdamping.",
        info: "Verdamping via fonteinen is extreem inefficiënt bij hitte; het is pure verspilling.",
        floodImpact: 0,
        groundwaterImpact: -35
      },
      B: {
        text: "Verticaal Bos: Verplicht klimplanten tegen alle gevels in het centrum.",
        feedback: "Mooi! De bladeren bieden schaduw en koelen de lucht via verdamping.",
        info: "Planten werken als natuurlijke airconditioners door transpiratie.",
        floodImpact: -5,
        groundwaterImpact: 10
      },
      C: {
        text: "Witte Wegen: Schilder het asfalt in het dorp wit.",
        feedback: "Het reflecteert de zon, maar helpt de hydrosfeer niet direct.",
        info: "Het albedo-effect helpt tegen hitte, maar lost de waterproblematiek niet op.",
        floodImpact: 0,
        groundwaterImpact: -10
      },
      D: {
        text: "Airco-units: Geef elk huishouden een mobiele airco.",
        feedback: "De mensen zijn koel, maar de straten worden door de afblaaslucht nóg warmer.",
        info: "Airco's verschuiven de warmte alleen van binnen naar buiten en vreten stroom.",
        floodImpact: 0,
        groundwaterImpact: -15
      }
    }
  },
  {
    id: 3,
    title: "Natuurbranden op de Hellingen",
    context: "De dennenbossen rond ons Zwitserse dorp zijn gortdroog door maandenlange hitte.",
    situation: "De brandweer heeft water nodig om preventief te sproeien. Gebruik je de schaarse drinkwatervoorraad?",
    greenhouseContext: "Door hogere temperaturen verdampt vocht sneller uit planten en bodem. Dit creëert 'brandstof' voor natuurbranden.",
    tip: "Gezonde, vochtige bodems zijn de beste barrière tegen vuur.",
    bestChoice: 'C',
    options: {
      A: {
        text: "Drinkwater Gebruiken: Pomp de reservoirs leeg om het bos nat te houden.",
        feedback: "Het bos is veilig, maar over twee weken hebben we geen kraanwater meer.",
        info: "Drinkwater is te kostbaar voor grootschalige irrigatie van natuurgebieden.",
        floodImpact: 0,
        groundwaterImpact: -45
      },
      B: {
        text: "Brandgangen Kappen: Maak brede stroken zonder bomen.",
        feedback: "Effectief tegen vuur, maar de kale hellingen kunnen nu makkelijker wegspoelen bij regen.",
        info: "Ontbossing leidt tot erosie en verhoogt het overstromingsrisico bij regen aanzienlijk.",
        floodImpact: 35,
        groundwaterImpact: -15
      },
      C: {
        text: "Grijswater Systeem: Gebruik gezuiverd afvalwater voor brandpreventie.",
        feedback: "Slim! Je hergebruikt water en spaart de grondwaterreserve.",
        info: "Circulariteit in waterbeheer maakt een gemeenschap veel weerbaarder.",
        floodImpact: -5,
        groundwaterImpact: 15
      },
      D: {
        text: "Evacuatie: Focus op vluchtroutes en laat de natuur branden.",
        feedback: "Mensen zijn veilig, maar het ecosysteem van de vallei is weg.",
        info: "Zonder bos verdwijnt de natuurlijke waterbuffer van de berghelling.",
        floodImpact: 40,
        groundwaterImpact: -25
      }
    }
  },
  { id: 4, title: "Extreme Droogte: Rivier op minstens", context: "De Rijn is slechts een dun straaltje. Alpen-weiden verdrogen.", situation: "Mogen boeren diep grondwater oppompen voor hun vee?", greenhouseContext: "Warmte onttrekt meer vocht aan de bodem dan neerslag kan aanvullen.", tip: "Diep grondwater vult zich heel langzaam aan.", bestChoice: 'D', options: { A: { text: "Onbeperkt Pompen", feedback: "Koeien drinken, maar de bodem zakt in.", info: "Overmatig pompen leidt tot onomkeerbare schade aan de bodemstructuur.", floodImpact: 10, groundwaterImpact: -50 }, B: { text: "Watertransport", feedback: "Duur en tijdelijk.", info: "Slepen met water lost structurele droogte niet op.", floodImpact: 0, groundwaterImpact: -15 }, C: { text: "Sproeiverbod", feedback: "Water blijft stabiel, maar boeren gaan failliet.", info: "Hard verbod zonder alternatief is economisch fataal.", floodImpact: 0, groundwaterImpact: 15 }, D: { text: "Spons-weiden", feedback: "Heel goed! Organisch materiaal houdt water vast.", info: "Gezonde bodems kunnen 10x meer water vasthouden.", floodImpact: -10, groundwaterImpact: 25 } } },
  { id: 5, title: "Backflow Effect", context: "Door zeespiegelstijging kan de rivier stroomafwaarts zijn water niet kwijt.", situation: "Er ontstaat een terugslag: het water in de vallei stijgt. Wat doe je?", greenhouseContext: "Hydrosfeer is verbonden; wat bij zee gebeurt, voelen we in de bergen.", tip: "Ruimte voor water is de enige oplossing.", bestChoice: 'B', options: { A: { text: "Hogere Dijken", feedback: "Het dorp wordt een badkuip. Bij een breuk is alles verloren.", info: "Symptoombestrijding is extreem riskant.", floodImpact: 35, groundwaterImpact: 0 }, B: { text: "Noodoverloop", feedback: "Perfect reservoir buiten het dorp.", info: "Ruimte voor water vangt pieken op.", floodImpact: -30, groundwaterImpact: 15 }, C: { text: "Pompcentrale", feedback: "Kost enorm veel stroom en faalt bij stroomuitval.", info: "Afhankelijkheid van energie is kwetsbaar.", floodImpact: -5, groundwaterImpact: -15 }, D: { text: "Baggeren", feedback: "Verstoort rivierbodem en versnelt de stroom naar de buren.", info: "Uitdiepen versnelt bodemerosie en lost het probleem niet op.", floodImpact: 15, groundwaterImpact: -20 } } },
  { id: 6, title: "Convectie: De Waterbom", context: "Warme lucht houdt meer vocht vast. Een gigantische bui barst los.", situation: "Evenveel regen in 2 uur als normaal in 2 maanden. Plan?", greenhouseContext: "Warmere atmosfeer leidt tot explosievere neerslag.", tip: "Riolen zijn nooit groot genoeg voor een waterbom.", bestChoice: 'A', options: { A: { text: "Waterpleinen", feedback: "Plein staat onder water, kelders blijven droog.", info: "Multifunctioneel ruimtegebruik is de kern.", floodImpact: -35, groundwaterImpact: 10 }, B: { text: "Alle Putten Open", feedback: "Riool explodeert onder de enorme druk.", info: "Ondergrondse buizen hebben een fysieke limiet.", floodImpact: 20, groundwaterImpact: 0 }, C: { text: "Zandzakken", feedback: "Helpt niet tegen deze massa water.", info: "Collectief beheer is nodig bij rampen.", floodImpact: 15, groundwaterImpact: 0 }, D: { text: "Lozing naar buren", feedback: "Juridisch conflict met lager dal en zij overstromen nu.", info: "Waterbeheer moet solidair zijn.", floodImpact: -5, groundwaterImpact: 0 } } },
  { id: 7, title: "Thermische Expansie", context: "Het meer in de vallei wordt warmer.", situation: "Watermoleculen zetten uit; het peil stijgt zonder regen. Pad?", greenhouseContext: "Warmere vloeistoffen nemen meer volume in.", tip: "Watermoleculen trillen harder bij hitte.", bestChoice: 'C', options: { A: { text: "Drijvende steigers", feedback: "Mensen wandelen door, maar de kades overstromen.", info: "Flexibele infra past zich aan maar beschermt niet.", floodImpact: 10, groundwaterImpact: 0 }, B: { text: "Meer afgraven", feedback: "Onbegonnen werk en verstoort de bodem.", info: "Schaal van expansie is te groot voor graafwerk.", floodImpact: 15, groundwaterImpact: -10 }, C: { text: "Klimaatbuffer", feedback: "Oevers worden moeras en vangen het peil op.", info: "Wetlands zijn natuurlijke verdediging.", floodImpact: -25, groundwaterImpact: 15 }, D: { text: "Koelen", feedback: "Absurd energieverbruik, je warmt de aarde verder op.", info: "Ecosystemen koelen kan niet kunstmatig.", floodImpact: 5, groundwaterImpact: -30 } } },
  { id: 8, title: "Geen Sneeuw, alleen Regen", context: "In de winter valt er alleen nog regen in plaats van sneeuw.", situation: "In de zomer missen we de smelt-batterij. Hoe vangen we regen op?", greenhouseContext: "Verschuiving van vast naar vloeibaar verstoort het ritme.", tip: "Sneeuw is de batterij van de bergen.", bestChoice: 'A', options: { A: { text: "Infiltratie-parken", feedback: "Regen zakt de grond in voor later.", info: "Grondwateropslag overbrugt seizoenen.", floodImpact: -20, groundwaterImpact: 35 }, B: { text: "Kunstsneeuw", feedback: "Smelt alsnog te snel en verbruikt drinkwater.", info: "Lost hydrologisch tekort niet op.", floodImpact: 5, groundwaterImpact: -25 }, C: { text: "Direct afvoeren", feedback: "Je voert het 'vloeibare goud' direct af.", info: "Beheer moet gaan over vasthouden, niet lozen.", floodImpact: 10, groundwaterImpact: -30 }, D: { text: "Huis-tanks", feedback: "Te klein voor de grote schaal van de vallei.", info: "Individuele actie is slechts een druppel op een gloeiende plaat.", floodImpact: 0, groundwaterImpact: 10 } } },
  { id: 9, title: "Permafrost-smelt", context: "De 'lijm' van de bergen (bevroren grond) ontdooit.", situation: "Een modderstroom blokkeert de beek. Er ontstaat een meer. Actie?", greenhouseContext: "Opwarming dringt diep door in berghellingen.", tip: "Water maakt bevroren bergen vloeibaar.", bestChoice: 'B', options: { A: { text: "Wachten", feedback: "Levensgevaarlijke vloedgolf bij doorbraak!", info: "Passiviteit is dodelijk bij natuurrampen.", floodImpact: 60, groundwaterImpact: 0 }, B: { text: "Gecontroleerde bypass", feedback: "Je loost het water rustig via een nieuwe geul.", info: "Regulatie voorkomt catastrofes.", floodImpact: -35, groundwaterImpact: 0 }, C: { text: "Hellingen koelen", feedback: "Technisch onmogelijk en zinloos.", info: "Je kunt de aarde niet lokaal bevriezen.", floodImpact: 10, groundwaterImpact: -10 }, D: { text: "Dorp verplaatsen", feedback: "Je burgers zijn nu klimaatvluchtelingen.", info: "Verplaatsing is de allerlaatste en duurste optie.", floodImpact: -50, groundwaterImpact: -50 } } },
  { id: 10, title: "De Integrale Visie", context: "Het is jaar 10. De extremen zijn de nieuwe norm geworden.", situation: "Hoe laat je het dorp achter voor de volgende generatie?", greenhouseContext: "Klimaatverandering is een optelsom van verstoorde processen.", tip: "Bouw voor de generaties na jou.", bestChoice: 'C', options: { A: { text: "Luxe Resorts", feedback: "Rijk uiterlijk, maar nul waterzekerheid.", info: "Groei zonder ecologische basis is niet houdbaar.", floodImpact: 20, groundwaterImpact: -45 }, B: { text: "Harde Vesting", feedback: "Veilig maar steriel en duur in onderhoud.", info: "Techniek zonder natuur is kwetsbaar.", floodImpact: -15, groundwaterImpact: -20 }, C: { text: "Spons-vallei Visie", feedback: "Perfecte balans tussen mens en natuur.", info: "Balans is de enige weg naar een veilige toekomst.", floodImpact: -40, groundwaterImpact: 40 }, D: { text: "Niets Veranderd", feedback: "Dorp verwoest door de onvermijdelijke storm.", info: "Niet aanpassen is een keuze voor ondergang.", floodImpact: 65, groundwaterImpact: -45 } } }
];

export const ISLAND_SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "King Tide: De Grote Inhaal",
    context: "Je eiland-natie in de Stille Oceaan ligt slechts 2 meter boven zeeniveau. Vandaag komt de hoogste vloed van het jaar.",
    situation: "Het zeewater stroomt over de hoofdweg. Wat is je eerste verdedigingslinie?",
    greenhouseContext: "Zeespiegelstijging door smeltend ijs en uitzetting van warm water maakt normale vloeden tot rampen.",
    tip: "Zachte verdediging is vaak duurzamer dan beton.",
    bestChoice: 'B',
    options: {
      A: { text: "Betonnen Zeemuur", feedback: "Het houdt water even tegen, maar erodeert de omliggende stranden volledig.", info: "Harde muren reflecteren golfenergie, wat erosie versnelt.", floodImpact: 15, groundwaterImpact: -5 },
      B: { text: "Mangrove Bosjes", feedback: "Fantastisch! De wortels breken de golven en houden zand vast.", info: "Mangroves zijn de beste natuurlijke barrière tegen de zee.", floodImpact: -25, groundwaterImpact: 10 },
      C: { text: "Zandzakken leggen", feedback: "Een pleister op een houten been; het water spoelt ze weg.", info: "Tijdelijke oplossingen falen bij structurele stijging.", floodImpact: 10, groundwaterImpact: 0 },
      D: { text: "Hoger bouwen", feedback: "Goed voor de huizen, maar het land wordt onbruikbaar door zout.", info: "Individuele aanpassing redt de gemeenschap niet.", floodImpact: 5, groundwaterImpact: -10 }
    }
  },
  {
    id: 2,
    title: "Ziltige Putten",
    context: "Het grondwater is de enige bron van drinkwater op het eiland. De bewoners merken dat het water uit de kraan zout smaakt.",
    situation: "Zout water dringt de grondwaterbel binnen door de stijgende zee. Hoe reageer je?",
    greenhouseContext: "De hydrosfeer op eilanden is fragiel; een hogere zee drukt het zoute water onder de zoetwaterbel omhoog.",
    tip: "Zoet water drijft op zout water; wees er zuinig op.",
    bestChoice: 'A',
    options: {
      A: { text: "Regenwater-opvang", feedback: "Uitstekend. Elk dak krijgt een tank om minder grondwater te gebruiken.", info: "Onafhankelijkheid van grondwater is essentieel voor eilanden.", floodImpact: 0, groundwaterImpact: 35 },
      B: { text: "Dieper boren", feedback: "Fataal! Je boort rechtstreeks in de zoute oceaanlaag onder het eiland.", info: "Dieper boren versnelt de ziltwording van de hele bel.", floodImpact: 0, groundwaterImpact: -55 },
      C: { text: "Importwater", feedback: "Extreem duur en maakt je een slaaf van buitenlandse leveranciers.", info: "Afhankelijkheid verlaagt de lokale veerkracht.", floodImpact: 0, groundwaterImpact: -10 },
      D: { text: "Ontzilting (Solar)", feedback: "Goede techniek, maar de pekel-afvoer vervuilt de lagune.", info: "Ontzilting heeft ecologische bijwerkingen.", floodImpact: 0, groundwaterImpact: 15 }
    }
  },
  {
    id: 3,
    title: "Wit Koraal",
    context: "Het rif rondom het eiland fungeert als een natuurlijke golfbreker. Maar het oceaanwater wordt te warm.",
    situation: "Het koraal wordt wit en sterft af. Zonder rif slaan de golven direct op de kust. Wat doe je?",
    greenhouseContext: "Oceanen absorberen 90% van de extra warmte door het broeikaseffect, wat koraalbleking veroorzaakt.",
    tip: "Een gezond rif verlaagt golfenergie met meer dan 90%.",
    bestChoice: 'C',
    options: {
      A: { text: "Toerisme stoppen", feedback: "Helpt een beetje tegen vervuiling, maar je economie stort in.", info: "Lokale actie kan wereldwijde opwarming niet stoppen.", floodImpact: 10, groundwaterImpact: 0 },
      B: { text: "Artificieel Rif", feedback: "Beton helpt even, maar het leeft niet mee met de zee.", info: "Kunstmatige riffen zijn een dure en dode vervanging.", floodImpact: -10, groundwaterImpact: 0 },
      C: { text: "Marien Reservaat", feedback: "Slim! Door visserij te beperken wordt het rif sterker en herstelt het sneller.", info: "Gezonde ecosystemen zijn beter bestand tegen klimaatstress.", floodImpact: -30, groundwaterImpact: 0 },
      D: { text: "Koraal planten", feedback: "Mooi werk, maar zonder afkoeling sterft het nieuwe koraal ook.", info: "Restauratie werkt alleen als de basis goed is.", floodImpact: -15, groundwaterImpact: 0 }
    }
  },
  { id: 4, title: "Tropische Cycloon", context: "De oceanen zijn warm, de motor voor orkanen.", situation: "Een categorie 5 storm nadert. Waar investeer je in?", greenhouseContext: "Warmere oceanen zorgen voor krachtigere stormen.", tip: "Beschutting en waarschuwing redden levens.", bestChoice: 'B', options: { A: { text: "Extra pompen", feedback: "Worden direct weggevaagd door de stormvloed.", info: "Pompen falen bij extreme overspoeling.", floodImpact: 15, groundwaterImpact: 0 }, B: { text: "Community Shelters", feedback: "Iedereen is veilig op het hoogste punt van het eiland.", info: "Collectieve veiligheid is prioriteit 1.", floodImpact: -20, groundwaterImpact: 10 }, C: { text: "Muren verhogen", feedback: "De wind blaast alles kapot; muren hielden alleen het begin tegen.", info: "Focus op water én wind is nodig.", floodImpact: 10, groundwaterImpact: 0 }, D: { text: "Vroegtijdig alarm", feedback: "Mensen weten het, maar hebben geen veilige plek.", info: "Informatie zonder infra is slechts het halve werk.", floodImpact: 5, groundwaterImpact: 0 } } },
  { id: 5, title: "Verziltende Akkers", context: "De Taro-putten (lokale gewassen) lopen vol zout water door de hoge zee.", situation: "De voedselzekerheid is in gevaar. Hoe voeden we de bevolking?", greenhouseContext: "Stijgende zee onttrekt vocht en voegt zout toe aan de bodem.", tip: "Adaptatie betekent soms andere gewassen.", bestChoice: 'D', options: { A: { text: "Import Rijst", feedback: "Mensen eten, maar worden ongezond en arm.", info: "Afhankelijkheid van import is gevaarlijk.", floodImpact: 0, groundwaterImpact: -15 }, B: { text: "Meer mest gebruiken", feedback: "Vervuilt het drinkwater direct via de poreuze bodem.", info: "Chemicaliën zijn dodelijk in een fragiele hydrosfeer.", floodImpact: 0, groundwaterImpact: -45 }, C: { text: "Akkers verhogen", feedback: "Te veel werk voor te weinig resultaat.", info: "Grond is te schaars op een klein eiland.", floodImpact: 0, groundwaterImpact: -10 }, D: { text: "Zouttolerante gewassen", feedback: "Slim! Je past je aan de ziltige realiteit aan.", info: "Genetische diversiteit helpt bij overleven.", floodImpact: 0, groundwaterImpact: 20 } } },
  { id: 6, title: "Plastic in de Lagune", context: "De beperkte waterruimte raakt verstikt door afval.", situation: "Plastic doodt het rif en de vissen. Hoe grijp je in?", greenhouseContext: "Vervuiling verlaagt de veerkracht van de hele hydrosfeer.", tip: "Wat in de lagune komt, blijft daar vaak hangen.", bestChoice: 'A', options: { A: { text: "Algeheel verbod", feedback: "De lagune herstelt zich zichtbaar. Een groot succes!", info: "Strikte preventie is de enige weg.", floodImpact: -10, groundwaterImpact: 15 }, B: { text: "Grote opruimactie", feedback: "Tijdelijk effect, de bron blijft spuiten.", info: "Symptoombestrijding stopt de vervuiling niet.", floodImpact: 0, groundwaterImpact: 0 }, C: { text: "Verbranden", feedback: "As regent neer in het drinkwater. Grote fout!", info: "Verkeerde verwerking creëert giftige hydrosfeer.", floodImpact: 0, groundwaterImpact: -35 }, D: { text: "Niets doen", feedback: "Het ecosysteem stort volledig in.", info: "Lethargie is de doodsteek voor een eiland.", floodImpact: 15, groundwaterImpact: -25 } } },
  { id: 7, title: "Toerisme vs Drinkwater", context: "Een nieuw luxe resort wil al je resterende zoet water.", situation: "Geef je de vergunning voor de broodnodige dollars?", greenhouseContext: "Schaarste dwingt tot keuzes tussen economie en overleven.", tip: "Toeristen verbruiken vaak 5x meer water dan de lokale bevolking.", bestChoice: 'C', options: { A: { text: "Ja, we hebben geld nodig", feedback: "Rijkdom stijgt, maar de kraan is over een jaar definitief droog.", info: "Kortetermijnwinst negeert de fysieke grenzen van het eiland.", floodImpact: 0, groundwaterImpact: -65 }, B: { text: "Watertaks invoeren", feedback: "Geld stroomt binnen, maar het water is nog steeds op.", info: "Belasting lost een fysiek tekort niet op.", floodImpact: 0, groundwaterImpact: -25 }, C: { text: "Verplichte eigen recycling", feedback: "Het resort is nu zelfvoorzienend. Een model-oplossing!", info: "Circulariteit moet de harde norm zijn.", floodImpact: 0, groundwaterImpact: 25 }, D: { text: "Nee, alleen voor de burgers", feedback: "Water is veilig, maar je land blijft arm.", info: "Economie en ecologie moeten in balans zijn.", floodImpact: 0, groundwaterImpact: 15 } } },
  { id: 8, title: "Kust-erosie", context: "De stranden spoelen weg door de krachtige golfslag.", situation: "Het dorp dreigt in zee te storten. Wat is je plan?", greenhouseContext: "Energierijkere golven vreten de kustlijn in hoog tempo op.", tip: "Zand is een vloeibare grondstof op een eiland.", bestChoice: 'B', options: { A: { text: "Zand bijspuiten", feedback: "Vlootdollars weggegooid; de zee pakt het direct terug.", info: "Zandsuppletie werkt niet bij een stijgende zeespiegel.", floodImpact: 15, groundwaterImpact: 0 }, B: { text: "Kust-vegetatie", feedback: "Diepe wortels verankeren het eiland. Prachtig!", info: "Natuurlijke ankers zijn de beste bescherming.", floodImpact: -30, groundwaterImpact: 10 }, C: { text: "Houten palen", feedback: "Rotten binnen een jaar weg in de zoute branding.", info: "Materiaalgebruik moet duurzaam en passend zijn.", floodImpact: 5, groundwaterImpact: 0 }, D: { text: "Huis verplaatsen", feedback: "Traumatisch voor je volk, maar ze zijn nu veilig.", info: "Strategische terugtocht is soms pure noodzaak.", floodImpact: -45, groundwaterImpact: 0 } } },
  { id: 9, title: "Internationale Hulp", context: "Je spreekt de Verenigde Naties toe over de ondergang van je land.", situation: "Vraag je om hulp voor dijken of voor een noodfonds?", greenhouseContext: "Eilanden zijn de eerste slachtoffers van het broeikaseffect.", tip: "Solidariteit is je sterkste politieke wapen.", bestChoice: 'A', options: { A: { text: "Climate Resilience Pact", feedback: "Wereldwijde steun voor een integraal plan. Geweldig!", info: "Geïntegreerd beleid overtuigt donoren.", floodImpact: -35, groundwaterImpact: 35 }, B: { text: "Directe subsidies", feedback: "Geld verdwijnt in infra die volgend jaar onderloopt.", info: "Losse subsidies lossen het klimaatprobleem niet op.", floodImpact: 0, groundwaterImpact: 0 }, C: { text: "Nieuwe visvloot", feedback: "Mensen vissen, maar hun huizen stromen onder.", info: "Focus op één sector is te beperkt.", floodImpact: 10, groundwaterImpact: 0 }, D: { text: "Evacuatie-visa", feedback: "Je erkent dat je land niet te redden is.", info: "Migratie is het laatste station van adaptatie.", floodImpact: 0, groundwaterImpact: 0 } } },
  { id: 10, title: "De Toekomst: Drijven?", context: "Het is jaar 10. De zeespiegel stijgt sneller dan ooit.", situation: "Hoe red je de cultuur van Tuvalu voor de eeuwigheid?", greenhouseContext: "Zonder mondiale actie veranderen eilanden in oceanen.", tip: "Durf buiten de kaders van vast land te denken.", bestChoice: 'C', options: { A: { text: "Polders bouwen", feedback: "Veel te duur, de pompen kunnen het niet aan.", info: "Eiland-polders zijn technisch bijna onmogelijk.", floodImpact: 40, groundwaterImpact: -30 }, B: { text: "Digitale Natie", feedback: "Je volk is nu over de hele wereld verspreid.", info: "Culturele overleving zonder fysiek land.", floodImpact: 10, groundwaterImpact: -10 }, C: { text: "Drijvende Stad", feedback: "De toekomst! Je land stijgt mee met de oceaan.", info: "Drijvende architectuur is de ultieme adaptatie.", floodImpact: -50, groundwaterImpact: 20 }, D: { text: "Niets doen", feedback: "Tuvalu is nu een herinnering onder de golven.", info: "Inactie is de zekere ondergang.", floodImpact: 85, groundwaterImpact: -85 } } }
];
