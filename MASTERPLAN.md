# Samfundslab – masterplan v0.2

Status: koncept og implementeringsspecifikation. Ikke en empirisk valideret model. Alle foreslåede tal og fordelinger er foreløbige, redigerbare forsøgsvalg.

## 1. Formål og afgrænsning
Undersøg, hvordan institutioner påvirker individers adfærd, økonomisk udvikling, videnskabelige opdagelser, deres praktiske anvendelse og fordelingen af deres gevinster. Undersøg også frivillige aftaler med informations- eller magtasymmetri. Modellen skal være et uforpligtende observationslaboratorium med lav vedligeholdelse for brugeren, ikke en forudsigelse af virkelige lande eller en normativ rangordning af ideologier.

Fælles feedback: institutioner → ressourcefordeling → forskning → vidensfelt → anvendelse → befolkning/økonomi → institutioner (sidste led kun i dynamisk tilstand). Brug en fælles motor; ingen særlige produktivitets-, moral- eller innovationsbonusser knyttet til ideologinavne. Hold økonomisk ejerskab, allokering og politisk magt adskilt. Gør antagelser tilgængelige og versionerede. Resultater er altid betinget af model og scenarie.

## 2. Arkitektur og omfang
Foreslået kerne: Python 3, NumPy, pytest; browserfrontend med TypeScript/JavaScript, Canvas/SVG og statisk hosting via GitHub Pages. Tilbyd en lille browserkørsel (fx Web Worker) med samme kanoniske motor eller en port med dokumenterede parity-tests; Python til batchforsøg. Alternativt anvend en fælles TypeScript-motor til browser og Node-batch, hvis dette reducerer kompleksiteten. Vælg én kanonisk motor og begrund valget i ADR. Ingen betalt hosting eller serverafhængighed i V1. Eksport/import af JSON/CSV med versionsnummer, seed og konfiguration. Frontend på dansk, koden kan være på engelsk.

Foreslået opsætning: 1.000 agenter pr. samfund; 6 fag, 18 underfag; ca. 1.000 potentielle opdagelser pr. genereret univers; 500 årlige trin. Lille smoke-test: 100 agenter, 30 trin. Ingen internationale forbindelser, krig eller migration i V1. V1 må ikke påstå at måle dem. Miljø, demografi og institutionel dynamik kan tilføjes i dokumenterede faser; vis ikke ikke-implementerede indikatorer som tal.

Repo: README.md, AGENTS.md, docs/ (ODD.md, MODEL.md, METRICS.md, EXPERIMENTS.md, ASSUMPTIONS.md, ADR.md), src/ (engine, population, economy, institutions, science, adoption, metrics, rng), configs/ (presets, assumptions, scenarios), tests/, web/, experiments/, .github/workflows/. Tilpas strukturen efter valgt sprog. Hold simulation, visualisering og forsøgsstyring adskilt.

## 3. Institutionelle kontrolparametre
Start med uafhængige, validerede parametre, typisk [0,1] eller dokumenterede budgetandele. Brug særskilte akser for privat, kooperativt og statsligt ejerskab (andele summerer til 1); marked, fælles decentral allokering og central planlægning (andele summerer til 1); omfordeling/beskatning; politisk koncentration og deltagelse; aftalebeskyttelse og informationskrav; uddannelsesadgang; socialt sikkerhedsnet; privat/offentlig/fælles forskningsfinansiering (budgetandele); forskningsautonomi og ytringsfrihed; vidensadgang/patentregler. Parametre må kun påvirke eksplicit dokumenterede mekanismer. Undgå dobbeltregning mellem parametre. Alle udgifter skal finansieres, og institutioner kan ikke skabe gratis ressourcer.

Presets (idealtypiske eksempler, ikke empiriske lande): libertarianisme; klassisk liberalisme; socialliberalisme; socialdemokrati; demokratisk socialisme; markedssocialisme; central planøkonomi; idealtypisk kommunisme; anarkokommunisme. Overvej senere mutualisme og anarkosyndikalisme. Vis værdier og antagelser for hvert preset; understøt brugerdefinerede hybrider og variationer inden for hvert preset. V1 bruger faste institutioner; senere endogen politisk ændring via eksplicitte stemme-, forhandlings- og magtmekanismer. Ikke alle kombinationer er institutionelt sammenhængende: markér begrænsninger og forklar dem. Ingen ideologier må defineres som mere eller mindre intelligente, ærlige eller moralske.

## 4. Agenter og økonomi
Fælles startpopulation med heterogen formue, alder (hvis demografi er implementeret), sundhed, uddannelse, faglig interesse, kognitive/faglige evner, nysgerrighed, risikotolerance, sociale præferencer og tidsbudget. Brug få latente egenskaber og dokumenter korrelationer. Ingen gruppeattributter eller ideologiafhængige medfødte egenskaber. Undgå at ligestille intelligens med dømmekraft eller sårbarhed.

Agenter fordeler begrænset tid mellem arbejde, uddannelse, forskning, omsorg og fritid (start med enklere aggregater efter behov). Produktion afhænger af arbejdskraft, fysisk kapital og adopteret teknologi; ikke direkte af ideologinavn. Ressourceknaphed, investering, afskrivning, forbrug, opsparing og offentlige budgetter skal have eksplicitte regnskaber. Brug standardiserede fysiske/reale enheder med fælles basispriser, så ikke-markedsproduktion kan værdisættes på sammenlignelig vis; kald det BNP-proxy medmindre et egentligt nationalregnskab er implementeret. Undgå at tælle overførsler og mellemprodukter som ekstra produktion. Vis budgetubalancer og ressourceunderskud i stedet for at skjule dem med klipning.

Aftaler: modeller frivilligt samtykke, valgmuligheder, forventede gevinster, faktiske gevinster/tab, adgang til information og forhandlingsmagt. Adskil skade, skæv gevinstfordeling og manglende information; brug ikke en enkelt moralsk tærskel som sandhed. Beskyttelse kan have både omkostninger og fordele, afhængigt af dokumenterede mekanismer. Tillid og samarbejde kan påvirkes af erfaringer.

## 5. Videnskabens motor
Et fælles, skjult, procedurelt genereret netværk af opdagelser (DAG med flere mulige forudsætninger og tværfaglige kanter), uafhængigt af samfundspreset. Samme seed giver samme univers. Forskerne må ikke se skjulte effekter på forhånd; de har kun begrænsede forventninger, kendte muligheder og historik. Opdagelser kan have flere alternative veje, blindgyder, usikre forskningsresultater, efterprøvning, tid til anvendelse og adoption. Forkert forskning må ikke tælles som etableret viden. Forslag til fagstruktur:
- Matematik: ren, anvendt, statistik.
- Naturvidenskab: fysik, kemi, biologi.
- Medicin: fysiologi, klinisk forskning, farmakologi.
- Teknologi: energi, IT, ingeniørvidenskab.
- Samfund: økonomi, sociologi, politologi.
- Humaniora: filosofi, historie, kultur.

Node: id, vinkel/fag, radius/dybde, type (grundforskning/anvendt/tværfaglig/verifikation), omkostning, usikkerhed, forudsætninger, opdagelses- og verifikationsstatus, anvendelseskrav, tidsforsinkelse, potentielle effekter (sundhed, produktivitet, uddannelse, miljø, institutionel information osv.). Samfundet har sin egen status for hver node, ikke sit eget underliggende netværk. Lad investeringer konkurrere om faktiske budgetter og forskertid. Finansieringsmekanismer kan vælge efter estimeret afkast, behov, forskerinteresse, status, kollektiv prioritering og decentral koordinering. Brug forskellige dokumenterede beslutningsmodeller som følsomhedsforsøg, ikke en påstået universel psykologi.

Vidensfelt R(θ,t) med variable radier, 6 sektorer og 18 undersektorer. Beregn fronten på baggrund af verificerede opdagelser; vis også antal/densitet, så et enkelt fjernt gennembrud ikke får alle mellemliggende opdagelser til at se kendte ud. Areal A(t)=1/2∫R²dθ; for 18 lige brede sektorer A≈π/18 × sum R_j². Rapportér også verificeret nodeandel, median/faglig bredde og adgang til viden. Areal er en geometrisk proxy, ikke videnskabens objektive værdi.

Lav et lille deterministisk undervisningsunivers med illustrerende historisk inspirerede kæder, fx relativitet + atomure + satellitteknologi → GPS, elektromagnetisme → radiobølger → radio, kvantemekanik → halvledere → computere, bakteriers immunforsvar → CRISPR-værktøjer → mulige behandlinger, statistik + medicinsk metode → kliniske forsøg. Disse er forenklede forudsætningsnet, ikke komplette historiske årsagsforklaringer. Den egentlige simulation bruger genererede universer, så testen ikke blot reproducerer en håndskrevet historie.

Adskil opdagelse, verificering, offentliggørelse, implementering og adoption. Gevinster påvirker befolkning/økonomi først efter adoption; adgang, pris, infrastruktur og rettigheder kan forsinke eller begrænse spredningen. Mulige negative effekter og begrænsninger skal også kunne forekomme. Ingen automatisk antagelse om, at samfundsviden forbedrer institutionerne; den kan ændre tilgængelig information, mens beslutninger stadig følger institutionernes regler.

## 6. Målinger (fælles definitioner)
Dokumenter for hver indikator: formel, enhed, population, vægtning, tidsvindue, manglende data, forudsætninger, fortolkningsgrænser og test. Vis middel, median og fordelinger, når relevant.

| Område | Indikatorer | Definition/krav |
|---|---|---|
| Økonomi | Realt BNP-proxy, pr. indbygger, vækst, produktivitet, forbrug | Værditilvækst ved fælles basispriser; pr. indbygger=Y/N; produktivitet=Y/arbejdstimer; realvækst=(Y_t/Y_{t-1})−1, hvis nævner>0 |
| Ulighed | Indkomst-Gini, formue-Gini, top 1/10 %, medianindkomst | Gini=Σ_iΣ_j abs(x_i−x_j)/(2NΣ_i x_i) for ikke-negative x og positiv sum; dokumenter håndtering af negativ formue, nulsum og små N; indkomst før/efter overførsler |
| Fattigdom | Absolut og relativ fattigdom, afsavn | Fast fælles realgrænse og fx 60 % af medianindkomst som relativ tærskel; materielle minimumsbehov separat |
| Videnskab | Front, areal, verificerede opdagelser, rate, dybde, bredde, forskningsudgifter, anvendelsesgrad | Nye verificerede noder per tidsenhed; opdaget versus adopteret; ressourceforbrug per resultat; sammenlign samme vidensunivers |
| Talent | Forskerdeltagelse, adgang, realisering af potentiale | Definér potentiale via fælles egenskaber og counterfactual adgangsscenarie; ikke et objektivt tabsmål |
| Sundhed | Sundhedsstatus, sygdomsbyrde, behandlingsadgang | Forventet levetid kun ved eksplicit mortalitetsmodel/livstabel; ikke udled af arbitrær sundhedsscore |
| Uddannelse | Fordeling af færdigheder, deltagelse, adgang, mobilitet | Mobilitet kræver tidslig eller generationsbaseret definition; kun ved relevant mekanisme |
| Trivsel | Fritid, tryghed, materielt afsavn, agenternes modellerede tilfredshed | Hold faktiske modelstørrelser og subjektiv tilfredshedsfunktion adskilt; varier sidstnævnte |
| Frihed/magt | Antal eller diversitet af reelt tilgængelige valg, forskningsautonomi, stemmeindflydelse, koncentration | Adskil inputregler fra observerede udfald; fx HHI for fordelte ikke-negative magtandele, ikke en universel frihedsscore |
| Sociale relationer | Tillid, samarbejde, aftaleskade, informations- og magtasymmetri | Rapportér hver størrelse for sig, samt tærskelfølsomhed og antal frivillige aftaler |
| Stabilitet | Volatilitet, fald fra før krise, genopretningstid | Samme eksogene krise i parrede forsøg; ikke lig med politisk stabilitet uden politisk mekanisme |
| Miljø (senere) | Ressourcebeholdning, udledning, forurening | Eksplicit lager/strøm-regnskab før disse vises |

Ingen samlet moralsk/ideologisk vinder, ingen skjult vægtning. Hvis brugeren filtrerer på en indikator, vis måledefinition og usikkerhed. Uimplementerede indikatorer markeres som ikke tilgængelige.

## 7. Forsøg og videnskabelig kvalitet
A: parrede scenarier med identisk population, ressourcegrundlag, vidensunivers og eksogene shocks. B: variation inden for hvert institutionelt preset. C: parametergrid og global følsomhedsanalyse, fx Morris eller Sobol hvor beregneligt; både adfærdsmæssige og institutionelle parametre. D: kontrollerede kriser, E: senere dynamiske institutioner. Start med 10-20 seeds i udvikling, udvid til mindst 100 parrede seeds i relevante rapporter, med konvergens-/præcisionskontrol. Brug adskilte, navngivne tilfældighedsstrømme for population, verden, shocks og agenthændelser (event-/agent-nøgler hvor nødvendigt) for at undgå at forskellige antal RNG-kald ændrer sammenligningsgrundlaget. Ingen cherry-picking. Rapportér parrede forskelle, empiriske kvantiler, Monte Carlo-usikkerhed, samt variation mellem alternative modelantagelser. Skeln stokastisk variation fra strukturel usikkerhed. Hver simulation skal kunne reproduceres fra konfiguration og seed.

Ablationer: uden forskningsfeedback, uden tværfaglige links, uden adoption/med diffusion, uden forskningsstyring, uden aftaleasymmetri. Kontrol: identiske parametre med forskellige navne giver identiske resultater. Test, at forskning ikke forbruger flere ressourcer end budgettet; forudsætninger overholdes; effekter ikke indtræder før adoption; regnskaber balancerer; population og andele er gyldige. Test Gini for [1,1,1] og [0,0,3] (0 og 2/3 med ukorrigeret definition), nul/negative tilfælde, BNP-proxy og frontareal. Test determinisme, eksport/import, scenarieisolering og browser/batch-paritet. Kør CI med en lille ende-til-ende simulation. Dokumenter performance og begrænsninger. Brug ODD-standarden til modelbeskrivelse. Empirisk kalibrering og historisk validering er senere arbejde, ikke opfyldt af interne tests.

## 8. Brugerflade
Dansk, mobil og desktop. Start/pause/step/reset, seed, hastighed, år, population, valgte samfund. Parallelle videnscirkler med fælles radiusskala, 6 fag/18 underfag, tidligere og nuværende front, opdagelsespunkter, zoom og forklaringer. Klik på gennembrud for forudsætninger, tidspunkt, finansiering, verificering, anvendelse og modellerede effekter. Tidsserier for indikatorer, formuefordeling/Lorenzkurver, sammenligning af undergrene og parameterheatmaps. Forsøgsvisning med seed-variation, usikkerhed og eksport. En feedbackvisning med faktiske strømme (ikke blot pynt). Brugeren skal kunne åbne en demo, trykke start og observere uden opsætning. Undgå overdreven kompleksitet i hovedvisningen: avancerede indstillinger i separat panel. Ingen fiktive datapunkter præsenteret som simulerede resultater.

## 9. Implementeringsfaser og accept
0: dokumenter ODD, antagelser, data- og RNG-kontrakter; vælg motor og mål; foreslå preset-værdier med begrundelse, markér usikkerhed.
1: fælles populations-/økonomimotor, regnskab, mindst to institutionskonfigurationer, indikatorer og tests. Udvid til alle ni som konfigurationer, når deres mekanismer findes.
2: videns-DAG, forskningsbudgetter, verificering, cirkel, adoption og feedback; deterministiske cases og ablationer.
3: funktionel statisk webapp, parallel simulation, indikatorer, interaktiv opdagelseshistorik, responsiv browseraccept, dokumenteret publiceringsworkflow.
4: batchforsøg, parameteranalyse, usikkerhed, krisescenarier og rapport med modelbegrænsninger. Udgiv kun en dokumenteret, testet version; rapportér faktiske resultater uden politisk rangordning.
5 (valgfri): demografi, miljø, dynamiske institutioner, ekstern kalibrering og international interaktion. Ikke nødvendige før første fungerende release. Undgå scope creep.

Definition of done for første release: browseren kører reelt uden backend; mindst de fælles økonomiske/videnskabelige mekanismer er implementeret; tilgængelige presets har reelle regelvariationer; samme seed og config reproducerer samme resultat; brugeren kan se 500 trin med justerbar hastighed, sammenligne flere samfund, inspicere vidensnet og eksportere resultater; CI og browser smoke-tests består; modelantagelser, begrænsninger og endnu ikke implementerede mekanismer er synlige. Tilføj ikke alle features på én gang uden tests. Ingen skjulte API-nøgler, persondata eller betalte services.

## 10. Metodekilder
- Grimm et al. (2020), ODD protocol: https://doi.org/10.18564/jasss.4259
- OECD, Measuring well-being and progress: https://www.oecd.org/en/topics/measuring-well-being-and-progress.html
- OECD, Measuring subjective well-being (2025): https://www.oecd.org/en/publications/oecd-guidelines-on-measuring-subjective-well-being-2025-update_9203632a-en/full-report/measuring-subjective-well-being_b4b53f27.html
- World Bank, Gini definition: https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.GINI

Disse kilder inspirerer dokumentation og indikatorer; de validerer ikke de valgte agentregler eller ideologipresets. Undersøg specifik litteratur om agentbaseret økonomi og epistemiske landskaber før empiriske påstande.

## 11. Tillæg v0.2 – Individuelle ideologier og politisk dynamik (2026-12-02)

Dette tillæg udvider, men erstatter ikke de økonomiske og videnskabelige krav ovenfor. V1 har fortsat faste institutioner. Senere sociale og politiske moduler skal være til- og frakoblingsbare, og må ikke forsinke første observerbare release.

### Individuelle præferencer
Adskil samfundets institutionelle vektor lambda fra agentens private værdivektor v_i. Start med få uafhængige, dokumenterede værdidimensioner (fx ejerskab, lighed/fordeling, decentralisering/autoritet, marked/planlægning, individualisme/fællesskab og tradition/forandring). Værdier er ikke intelligens, moralsk værdi eller automatisk partitilhørsforhold. Samme startagenter og værdifordeling på tværs af parrede samfund. Hold personlige værdier adskilt fra institutionelle kontrolparametre; definér en eksplicit projektion mellem de fælles akser. Brug alternative startfordelinger og opdateringsregler som følsomhedsforsøg.

### Sociale relationer og emergente grupper
Brug et sparsomt socialt netværk, ikke alle-par-interaktioner. Relationer kan opstå på baggrund af ideologisk lighed, fælles aktiviteter og tilfældige møder; sandsynligheden for kontakt kan fx være en blanding af en positiv baseline og en kernel exp(-alpha*d_ij^2) med d_ij en normaliseret værdiafstand. Bevar kontakter på tværs af værdier. Lad holdninger opdateres gennem social påvirkning, individuelle erfaringer og eventuelt modstand, under dokumenterede og alternative modeller (fx bounded confidence). Ingen automatisk kobling mellem formue og bestemte politiske holdninger. Grupper må ikke være hardcodede partier; mål netværksfællesskaber, ideologiske klynger og deres stabilitet separat. Klynger er ikke nødvendigvis organiserede bevægelser.

### Politisk organisering og institutionsændringer
Modellér utilfredshed som flere observerbare komponenter: materielle afsavn, oplevet uretfærdighed, værdiafstand til institutionerne og manglende politisk indflydelse. Kollektiv handling kræver sociale forbindelser, tid/ressourcer, motivation og mulighed for koordinering; tærskler og omkostninger dokumenteres og varieres. Skeln politisk deltagelse, fredelig protest, reform og abstrakte konflikt-/oprørshændelser. Definér mekanismer for institutionelle ændringer gennem valg, forhandling og konkurrerende magtcentre, med gyldige parameterintervaller og regnskaber. Ikke alle konflikter fører til ændringer. Ingen ideologispecifik bonus eller forudbestemt kollaps. Ingen detaljeret voldssimulation.

Tre tilstande: (1) faste institutioner, (2) dynamiske institutioner med fast startpreset, (3) institutionel udforskning fra et dokumenteret fælles minimum af regler. Sidstnævnte er ikke et regel-frit samfund; institutioner kan kun opstå inden for modellens tilladte mekanismer. Hold institutionel ændring, økonomiske og videnskabelige feedbacks samt politisk deltagelse adskilt, men koblet via eksplicitte tilstandsopdateringer.

### Nye observabler og tests
Rapportér værdifordeling og værdiafstand, ideologisk spredning/polarisering (med eksplicit definition), netværksmodularitet, forbindelser på tværs af grupper, gruppestørrelser, deltagelse, utilfredshedskomponenter, politisk magtkoncentration, antal reformer og konfliktbegivenheder, institutionel bane og varighed. Vis tidsserier og usikkerhed; intet normativt samlet samfundsscore.
Test grænsetilfælde (identiske værdier, nul homofili, ingen sociale links, ingen institutionel ændring, gyldige værdier og budgetter), determinisme, skalering og ablationer. Test at forskellige presetnavne med identiske regler giver identiske udfald. Ved fast tilstand skal institutionerne være uændrede selv ved utilfredshed. Undersøg robusthed over for netværks-, holdnings- og konfliktantagelser. Ingen empirisk forudsigelse af politiske hændelser uden ekstern validering.

### Prioriteret leveranceplan (præciserer afsnit 9)
- Fase 0: arkitektur, ODD, antagelsesregister, metrics, determinisme, CI og små kontroller.
- Fase 1: population, økonomi, institutioner, ressource- og tidsregnskab, indikatorer.
- Fase 2: videns-DAG, forskningsbudgetter, verificering, adoption, feedback.
- Fase 3: fungerende statisk dansk webapp og offentlig GitHub Pages-release, hvis ejerindstillinger tillader det. Første anvendelige release med faste institutioner, reproducerbarhed og basale sammenligningsforsøg; alle tilgængelige funktioner skal virke.
- Fase 4: valgfrit socialt netværk, individuelle værdier og meningsdannelse/grupper.
- Fase 5: valgfri politisk dynamik og institutionel udforskning.
- Fase 6: udvidede batchforsøg, robusthed, parameter-/følsomhedsanalyse, kriser og fasediagrammer. Basale statistiske forsøg og tests skal allerede findes i tidligere faser.

Hold omfanget nede: ingen international interaktion, detaljeret demografi eller miljø før kernefunktionerne er dokumenteret, testet og observerbare. Brugeren skal primært kunne observere og eksperimentere, ikke vedligeholde software. Ingen deadlines eller tilbagevendende opgaver er aftalt.
