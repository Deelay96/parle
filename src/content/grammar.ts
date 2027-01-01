import type { GrammarTopic } from "@/lib/types";
const c = (q: string, de: string, options: string, a: string, why: string) => ({ t: "choice" as const, q, de, options: options.split("/"), a, why });
const f = (q: string, de: string, a: string, why: string) => ({ t: "fill" as const, q, de, a: a.split("/"), why });
const p = (s: string) => s.trim().split("\n").map((l) => { const [fr, de] = l.split(" = "); return { fr: fr.trim(), de: de.trim() }; });
const m = (s: string) => s.trim().split("\n").map((l) => { const [bad, good, why] = l.split(" > "); return { bad: bad.trim(), good, why }; });
const t = (head: string, frCols: number[], s: string) => ({ head: head.split("|"), frCols, rows: s.trim().split("\n").map((r) => r.split("|").map((x) => x.trim())) });
export const GRAMMAR: GrammarTopic[] = [
{ id: "etre-avoir", tag: "être/avoir", level: "A1", title: "Être und avoir", sub: "sein und haben",
  intro: "Diese zwei Verben brauchst du in fast jedem Gespräch. Später bildest du mit ihnen auch die Vergangenheit.",
  explain: ["Beide Verben sind unregelmässig. Lern sie am besten laut, Zeile für Zeile.", "Vor Vokal wird «je» zu «j'»: j'ai.", "Mit «avoir» drückst du auch Alter, Hunger, Durst und Angst aus."],
  table: t("Person|être|avoir", [1, 2], `ich|je suis|j'ai
du|tu es|tu as
er / sie / man|il est|il a
wir|nous sommes|nous avons
ihr / Sie|vous êtes|vous avez
sie|ils sont|ils ont`),
  examples: p(`Je suis fatigué. = Ich bin müde.
Elle a vingt ans. = Sie ist zwanzig Jahre alt.
Nous sommes en retard. = Wir sind zu spät.
Vous avez faim ? = Habt ihr Hunger?`),
  compare: "Deutsch sagt «ich bin 30», Französisch «j'ai 30 ans». Hunger und Durst «hat» man in beiden Sprachen.",
  mistakes: m(`Je suis faim. > J'ai faim. > Hunger «hat» man: avoir faim.
Ils ont suisses. > Ils sont suisses. > Eigenschaften und Herkunft stehen mit «être».`),
  mnemonic: "Ils sont = sie sind (stimmloses s). Ils ont = sie haben (gebunden mit weichem s). Ein Laut macht den Unterschied.",
  ex: [c("Nous ___ à Paris.", "Wir sind in Paris.", "sommes/avons/êtes", "sommes", "«Wir sind» heisst «nous sommes»."), c("Elle ___ trente ans.", "Sie ist dreissig.", "est/a/as", "a", "Das Alter steht mit «avoir»."), f("Vous ___ une question ?", "Haben Sie eine Frage?", "avez", "«Vous» und «avoir»: vous avez."), f("Tu ___ en retard.", "Du bist zu spät.", "es", "«Tu» und «être»: tu es."), c("Ils ___ deux enfants.", "Sie haben zwei Kinder.", "sont/ont/avons", "ont", "«Sie haben» heisst «ils ont»."), f("J'___ soif.", "Ich habe Durst.", "ai", "Durst haben: avoir soif.")] },
{ id: "articles", tag: "Artikel", level: "A1", title: "Artikel und Geschlecht", sub: "le, la, l', un, une, des",
  intro: "Jedes Nomen ist männlich oder weiblich. Ein Neutrum gibt es nicht. Lern darum immer den Artikel mit.",
  explain: ["Bestimmt: le (männlich), la (weiblich), l' (vor Vokal und stummem h), les (Plural).", "Unbestimmt: un, une und im Plural des.", "Endungen helfen: Wörter auf -tion, -té und -ette sind meist weiblich, Wörter auf -age, -ment und -eau meist männlich."],
  table: t("|männlich|weiblich|Plural", [1, 2, 3], `bestimmt|le livre|la table|les livres
vor Vokal|l'ami|l'école|les amis
unbestimmt|un livre|une table|des livres`),
  examples: p(`Le chat dort. = Die Katze schläft.
L'eau est froide. = Das Wasser ist kalt.
J'ai une idée. = Ich habe eine Idee.
Il y a des fleurs sur la table. = Auf dem Tisch stehen Blumen.`),
  compare: "Das Geschlecht weicht oft vom Deutschen ab: der Tisch ist «la table», die Sonne «le soleil», der Mond «la lune».",
  mistakes: m(`la problème > le problème > Viele Wörter auf -ème sind männlich.
J'ai amis. > J'ai des amis. > Im Plural steht «des», auch wenn Deutsch keinen Artikel hat.`),
  mnemonic: "Nie nur das Wort lernen, immer das Paar: la maison, le jardin.",
  ex: [c("___ maison est grande.", "Das Haus ist gross.", "Le/La/L'", "La", "«Maison» ist weiblich."), c("___ école est fermée.", "Die Schule ist geschlossen.", "La/Le/L'", "L'", "Vor Vokal wird «la» zu «l'»."), c("C'est ___ problème.", "Das ist ein Problem.", "un/une/des", "un", "«Problème» ist männlich."), f("J'ai ___ sœur.", "Ich habe eine Schwester.", "une", "«Sœur» ist weiblich."), f("J'achète ___ pommes.", "Ich kaufe Äpfel.", "des", "Unbestimmter Plural: des."), c("___ soleil brille.", "Die Sonne scheint.", "La/Le/Les", "Le", "«Soleil» ist männlich, anders als im Deutschen.")] },
{ id: "er-verbes", tag: "Präsens", level: "A1", title: "Regelmässige Verben im Präsens", sub: "Verben auf -er",
  intro: "Rund neun von zehn französischen Verben enden auf -er. Ein Muster reicht für fast alle.",
  explain: ["Nimm die Endung -er weg und hänge die Personalendung an.", "Die Endungen -e, -es und -ent sind alle stumm. Je parle, tu parles und ils parlent klingen gleich.", "Verben wie «finir» folgen einem eigenen Muster: je finis, nous finissons."],
  table: t("Person|parler|finir", [1, 2], `ich|je parle|je finis
du|tu parles|tu finis
er / sie / man|il parle|il finit
wir|nous parlons|nous finissons
ihr / Sie|vous parlez|vous finissez
sie|ils parlent|ils finissent`),
  examples: p(`Je parle avec Julie. = Ich spreche mit Julie.
Nous habitons ici. = Wir wohnen hier.
Ils regardent un film. = Sie schauen einen Film.
Elle finit tard. = Sie hört spät auf.`),
  compare: "Französisch kennt keine Verlaufsform wie Englisch. «Je mange» heisst ich esse und ich bin am Essen.",
  mistakes: m(`Ils parle français. > Ils parlent français. > Geschrieben braucht es -ent, auch wenn man es nicht hört.
Nous mangons. > Nous mangeons. > Das e bleibt, damit das g weich klingt.`),
  mnemonic: "Nur nous (-ons) und vous (-ez) klingen anders. Alles andere hört sich gleich an.",
  ex: [f("Nous ___ à Berne. (habiter)", "Wir wohnen in Bern.", "habitons", "«Nous» endet auf -ons."), c("Ils ___ de la musique.", "Sie hören Musik.", "écoute/écoutent/écoutez", "écoutent", "Dritte Person Plural: -ent."), f("Tu ___ trop. (travailler)", "Du arbeitest zu viel.", "travailles", "«Tu» endet auf -es."), f("Vous ___ français ? (parler)", "Sprechen Sie Französisch?", "parlez", "«Vous» endet auf -ez."), c("Je ___ le travail à cinq heures.", "Ich beende die Arbeit um fünf.", "finis/finit/finissons", "finis", "«Je» und finir: je finis."), f("On ___ à midi. (manger)", "Wir essen um zwölf.", "mange", "«On» steht wie «il».")] },
{ id: "adjectifs", tag: "Adjektive", level: "A1", title: "Adjektive und Plural", sub: "Angleichen und richtig platzieren",
  intro: "Adjektive passen sich dem Nomen an. Die meisten stehen dahinter, ein paar kurze davor.",
  explain: ["Weiblich: meist ein -e anhängen. Plural: ein -s anhängen.", "Dahinter stehen Farben, Formen und Nationalitäten: un pull rouge.", "Davor stehen kurze, häufige Adjektive: petit, grand, bon, beau, jeune, vieux, nouveau."],
  table: t("männlich|weiblich|Plural|Bedeutung", [0, 1, 2], `petit|petite|petits|klein
heureux|heureuse|heureux|glücklich
beau|belle|beaux|schön
blanc|blanche|blancs|weiss
bon|bonne|bons|gut`),
  examples: p(`C'est une petite ville. = Das ist eine kleine Stadt.
J'ai une voiture rouge. = Ich habe ein rotes Auto.
Ils sont heureux. = Sie sind glücklich.
Quelle belle journée ! = Was für ein schöner Tag!`),
  compare: "Im Deutschen bleibt das Adjektiv nach «sein» unverändert: sie ist klein. Im Französischen gleicht es sich auch dort an: elle est petite.",
  mistakes: m(`une rouge voiture > une voiture rouge > Farben stehen hinter dem Nomen.
Elle est content. > Elle est contente. > Auch nach «être» wird angeglichen.`),
  mnemonic: "Klein, gross, schön, alt, jung, gut, neu: Diese sieben Zwerge laufen vor dem Nomen.",
  ex: [c("Elle est très ___.", "Sie ist sehr glücklich.", "heureux/heureuse/heureuses", "heureuse", "Weiblich auf -euse."), f("une robe ___ (blanc)", "ein weisses Kleid", "blanche", "«Blanc» wird zu «blanche»."), c("C'est un ___ homme.", "Das ist ein schöner Mann.", "beau/bel/belle", "bel", "Vor Vokal und stummem h steht «bel»."), f("Les portes sont ___. (vert)", "Die Türen sind grün.", "vertes", "Weiblich und Plural: vert-e-s."), c("J'habite dans une ___ maison.", "Ich wohne in einem grossen Haus.", "grand/grande/grands", "grande", "«Maison» ist weiblich."), f("une ___ idée (bon)", "eine gute Idee", "bonne", "«Bon» verdoppelt das n.")] },
{ id: "negation", tag: "Verneinung", level: "A1", title: "Verneinung", sub: "ne … pas, jamais, rien, plus",
  intro: "Die Verneinung besteht aus zwei Teilen, die das Verb umschliessen wie ein Sandwich.",
  explain: ["ne + Verb + pas. Vor Vokal wird «ne» zu «n'».", "Statt «pas» stehen auch: jamais (nie), rien (nichts), plus (nicht mehr), personne (niemand).", "Nach der Verneinung werden un, une, du, de la und des zu «de»."],
  table: t("Form|Beispiel|Deutsch", [1], `ne … pas|Je ne sais pas.|Ich weiss nicht.
ne … jamais|Il ne boit jamais.|Er trinkt nie.
ne … rien|Je ne vois rien.|Ich sehe nichts.
ne … plus|Elle ne fume plus.|Sie raucht nicht mehr.`),
  examples: p(`Je n'ai pas de voiture. = Ich habe kein Auto.
Tu ne comprends pas. = Du verstehst nicht.
Nous ne mangeons jamais ici. = Wir essen nie hier.
Il ne dit rien. = Er sagt nichts.`),
  compare: "Deutsch braucht ein Wort (nicht), Französisch zwei. Gesprochen fällt das «ne» oft weg: je sais pas.",
  mistakes: m(`Je ne pas comprends. > Je ne comprends pas. > Das Verb steht in der Mitte.
Je n'ai pas un chat. > Je n'ai pas de chat. > Nach «pas» steht «de».`),
  mnemonic: "Verb-Sandwich: oben ne, unten pas.",
  ex: [f("Je ne sais ___.", "Ich weiss nicht.", "pas", "ne … pas"), c("Je n'ai pas ___ frère.", "Ich habe keinen Bruder.", "un/de/le", "de", "Nach «pas» wird «un» zu «de»."), c("Il ne mange ___ de viande.", "Er isst nie Fleisch.", "rien/jamais/personne", "jamais", "nie = ne … jamais"), f("Nous ___ travaillons pas.", "Wir arbeiten nicht.", "ne", "Vor Konsonant steht «ne»."), c("Je ne vois ___.", "Ich sehe nichts.", "rien/pas/plus", "rien", "nichts = ne … rien"), f("Elle ___ aime pas le café.", "Sie mag keinen Kaffee.", "n'", "Vor Vokal wird «ne» zu «n'».")] },
{ id: "questions", tag: "Fragen", level: "A1", title: "Fragen stellen", sub: "Drei Wege zur Frage",
  intro: "Du kannst jede Frage auf drei Arten stellen, von locker bis förmlich.",
  explain: ["Locker: Satz lassen, Stimme heben. Tu viens ?", "Neutral: «est-ce que» davor. Est-ce que tu viens ?", "Förmlich: Verb und Subjekt tauschen. Viens-tu ?"],
  table: t("Fragewort|Beispiel|Deutsch", [0, 1], `où|Où habites-tu ?|Wo wohnst du?
quand|Quand est-ce qu'il arrive ?|Wann kommt er an?
comment|Comment tu t'appelles ?|Wie heisst du?
pourquoi|Pourquoi pars-tu ?|Warum gehst du?
combien|Combien ça coûte ?|Wie viel kostet das?`),
  examples: p(`Est-ce que vous parlez anglais ? = Sprechen Sie Englisch?
Qu'est-ce que tu fais ? = Was machst du?
Où est-ce qu'on mange ? = Wo essen wir?
Quel âge as-tu ? = Wie alt bist du?`),
  compare: "Die Umstellung funktioniert wie im Deutschen: kommst du? Im gesprochenen Französisch ist sie aber selten.",
  mistakes: m(`Que tu fais ? > Qu'est-ce que tu fais ? > «Was» am Satzanfang heisst «qu'est-ce que».
Est-ce que viens-tu ? > Est-ce que tu viens ? > Nach «est-ce que» bleibt die normale Wortstellung.`),
  mnemonic: "«Est-ce que» ist ein Fragezeichen zum Aussprechen.",
  ex: [c("___ tu habites ici ?", "Wohnst du hier?", "Est-ce que/Qu'est-ce que/Quel", "Est-ce que", "Ja-Nein-Frage: est-ce que."), c("___ tu manges ?", "Was isst du?", "Est-ce que/Qu'est-ce que/Où", "Qu'est-ce que", "«Was» heisst «qu'est-ce que»."), f("___ est la gare ?", "Wo ist der Bahnhof?", "Où", "wo = où, mit Akzent"), c("___ âge as-tu ?", "Wie alt bist du?", "Quel/Quelle/Que", "Quel", "«Âge» ist männlich: quel."), f("___ de personnes ?", "Wie viele Personen?", "Combien", "wie viele = combien de"), f("___ pleures-tu ?", "Warum weinst du?", "Pourquoi", "warum = pourquoi")] },
{ id: "possessifs", tag: "Possessivbegleiter", level: "A1", title: "Mein, dein, sein", sub: "mon, ton, son",
  intro: "Der Begleiter richtet sich nach dem Gegenstand, nicht nach dem Besitzer.",
  explain: ["männlich: mon, ton, son. weiblich: ma, ta, sa. Plural: mes, tes, ses.", "Vor Vokal steht auch bei weiblichen Nomen mon, ton, son: mon amie.", "unser: notre / nos. euer, Ihr: votre / vos. ihr (mehrere): leur / leurs."],
  table: t("|männlich|weiblich|Plural", [1, 2, 3], `mein|mon frère|ma sœur|mes parents
dein|ton frère|ta sœur|tes parents
sein / ihr|son frère|sa sœur|ses parents
unser|notre frère|notre sœur|nos parents
euer / Ihr|votre frère|votre sœur|vos parents
ihr (Plural)|leur frère|leur sœur|leurs parents`),
  examples: p(`Ma mère est suisse. = Meine Mutter ist Schweizerin.
Son amie s'appelle Zoé. = Seine Freundin heisst Zoé.
Nos voisins sont sympas. = Unsere Nachbarn sind nett.
Où sont tes clés ? = Wo sind deine Schlüssel?`),
  compare: "Deutsch unterscheidet sein und ihr. Französisch sagt beides mit «son/sa»: sa voiture = sein oder ihr Auto.",
  mistakes: m(`ma amie > mon amie > Vor Vokal steht «mon».
leurs maison > leur maison > Ein Haus, also Einzahl: leur.`),
  mnemonic: "Frag nicht, wem es gehört, sondern was es ist.",
  ex: [c("C'est ___ sœur.", "Das ist meine Schwester.", "mon/ma/mes", "ma", "«Sœur» ist weiblich."), c("___ amie est là.", "Meine Freundin ist da.", "Ma/Mon/Mes", "Mon", "Vor Vokal: mon amie."), f("___ parents habitent à Bâle.", "Seine Eltern wohnen in Basel.", "Ses", "Plural: ses."), f("Où est ___ voiture ? (vous)", "Wo ist Ihr Auto?", "votre", "Ihr = votre"), c("Ils vendent ___ maison.", "Sie verkaufen ihr Haus.", "leur/leurs/son", "leur", "Mehrere Besitzer, ein Haus: leur."), f("Nous aimons ___ travail.", "Wir mögen unsere Arbeit.", "notre", "unser = notre")] },
{ id: "aller-faire", tag: "Futur proche", level: "A1", title: "Aller, faire und die nahe Zukunft", sub: "Je vais partir",
  intro: "Mit «aller» sagst du, wohin du gehst und was du gleich oder bald tun wirst.",
  explain: ["Nahe Zukunft: aller im Präsens + Infinitiv. Je vais manger.", "Die Verneinung umschliesst nur «aller»: je ne vais pas manger.", "à + le = au, à + les = aux: je vais au cinéma."],
  table: t("Person|aller|faire", [1, 2], `ich|je vais|je fais
du|tu vas|tu fais
er / sie / man|il va|il fait
wir|nous allons|nous faisons
ihr / Sie|vous allez|vous faites
sie|ils vont|ils font`),
  examples: p(`Je vais au marché. = Ich gehe auf den Markt.
Il va pleuvoir. = Es wird regnen.
Nous allons prendre le train. = Wir werden den Zug nehmen.
Qu'est-ce que vous faites ? = Was machen Sie?`),
  compare: "Deutsch nimmt für die Zukunft meist das Präsens: morgen arbeite ich. Französisch nutzt viel öfter «je vais travailler».",
  mistakes: m(`Je vais à le cinéma. > Je vais au cinéma. > à + le verschmilzt zu «au».
Vous faisez du sport ? > Vous faites du sport ? > Unregelmässig: vous faites.`),
  mnemonic: "«Nous faisons» klingt wie «fesons», das ai wird zum kurzen e.",
  ex: [f("Je ___ manger.", "Ich werde essen.", "vais", "Nahe Zukunft mit «aller»."), c("Nous allons ___ cinéma.", "Wir gehen ins Kino.", "à le/au/à la", "au", "à + le = au"), f("Ils ___ partir demain.", "Sie werden morgen abreisen.", "vont", "ils vont"), f("Vous ___ du vélo ? (faire)", "Fahren Sie Velo?", "faites", "vous faites"), c("Je ___ venir.", "Ich werde nicht kommen.", "ne vais pas/vais ne pas/vais pas ne", "ne vais pas", "Die Verneinung umschliesst «vais»."), f("Il va ___ . (neiger)", "Es wird schneien.", "neiger", "Nach «va» steht der Infinitiv.")] },
{ id: "partitif", tag: "Teilungsartikel", level: "A2", title: "Mengen und Teilungsartikel", sub: "du pain, de la soupe, un kilo de …",
  intro: "Wo Deutsch gar nichts sagt (ich trinke Wasser), braucht Französisch ein kleines Wort.",
  explain: ["Unbestimmte Menge: du, de la, de l', des.", "Nach Mengenangaben und Verneinung steht nur «de»: beaucoup de temps, pas de lait.", "Nach aimer, adorer und préférer steht der bestimmte Artikel: j'aime le fromage."],
  table: t("Fall|Beispiel|Deutsch", [1], `männlich|du pain|Brot
weiblich|de la confiture|Konfitüre
vor Vokal|de l'eau|Wasser
Menge|un litre de lait|ein Liter Milch
verneint|pas de sucre|kein Zucker`),
  examples: p(`Je voudrais de l'eau. = Ich hätte gern Wasser.
Il n'y a plus de pain. = Es gibt kein Brot mehr.
Elle achète un kilo de tomates. = Sie kauft ein Kilo Tomaten.
J'adore le chocolat. = Ich liebe Schokolade.`),
  compare: "Stell dir «etwas von dem» vor: je mange du pain = ich esse (etwas von dem) Brot.",
  mistakes: m(`beaucoup des amis > beaucoup d'amis > Nach «beaucoup» steht «de» oder «d'».
Je mange pain. > Je mange du pain. > Ohne Artikel geht es nicht.`),
  mnemonic: "Menge oder Minus (pas) macht alles zu «de».",
  ex: [c("Je bois ___ eau.", "Ich trinke Wasser.", "du/de la/de l'", "de l'", "Vor Vokal: de l'."), c("Il n'y a pas ___ lait.", "Es gibt keine Milch.", "du/de/le", "de", "Nach «pas» steht «de»."), f("J'achète ___ fromage.", "Ich kaufe Käse.", "du", "«Fromage» ist männlich."), f("J'aime ___ fromage.", "Ich mag Käse.", "le", "Nach «aimer» steht der bestimmte Artikel."), c("un kilo ___ pommes", "ein Kilo Äpfel", "des/de/les", "de", "Nach Mengenangaben: de."), f("beaucoup ___ temps", "viel Zeit", "de", "beaucoup de")] },
{ id: "pc-avoir", tag: "Passé composé", level: "A2", title: "Passé composé mit avoir", sub: "J'ai mangé",
  intro: "Mit dieser Zeit erzählst du, was passiert ist. Sie gleicht dem deutschen Perfekt.",
  explain: ["avoir im Präsens + Partizip.", "Partizip: -er wird -é, -ir wird -i, -re wird -u.", "Viele häufige Verben haben ein eigenes Partizip: fait, pris, vu, eu, été, dit, mis, lu, bu."],
  table: t("Infinitiv|Passé composé|Deutsch", [0, 1], `parler|j'ai parlé|ich habe gesprochen
finir|j'ai fini|ich habe beendet
vendre|j'ai vendu|ich habe verkauft
faire|j'ai fait|ich habe gemacht
prendre|j'ai pris|ich habe genommen
voir|j'ai vu|ich habe gesehen`),
  examples: p(`J'ai acheté du pain. = Ich habe Brot gekauft.
Tu as vu ce film ? = Hast du diesen Film gesehen?
Nous avons pris le bus. = Wir haben den Bus genommen.
Elle n'a pas compris. = Sie hat nicht verstanden.`),
  compare: "Wie im Deutschen: ich habe gegessen, j'ai mangé. Das Partizip steht aber direkt hinter dem Hilfsverb, nicht am Satzende.",
  mistakes: m(`J'ai pas mangé hier rien. > Je n'ai rien mangé hier. > «Rien» steht direkt nach dem Hilfsverb.
J'ai prendu le train. > J'ai pris le train. > Unregelmässig: pris.`),
  mnemonic: "Haben-Sandwich: ne + ai + pas + mangé.",
  ex: [f("J'ai ___ un livre. (lire)", "Ich habe ein Buch gelesen.", "lu", "lire: lu"), c("Nous ___ fini.", "Wir haben fertig gemacht.", "sommes/avons/ont", "avons", "«Finir» steht mit «avoir»."), f("Tu as ___ quoi ? (faire)", "Was hast du gemacht?", "fait", "faire: fait"), f("Elle a ___ la robe bleue. (choisir)", "Sie hat das blaue Kleid gewählt.", "choisi", "-ir wird -i"), c("Je ___ vu Paul.", "Ich habe Paul nicht gesehen.", "n'ai pas/ai ne pas/ne pas ai", "n'ai pas", "Die Verneinung umschliesst das Hilfsverb."), f("Ils ont ___ leur voiture. (vendre)", "Sie haben ihr Auto verkauft.", "vendu", "-re wird -u")] },
{ id: "pc-etre", tag: "Passé composé", level: "A2", title: "Passé composé mit être", sub: "Je suis allée",
  intro: "Einige Verben der Bewegung und Veränderung sowie alle reflexiven Verben bilden das Passé composé mit «être».",
  explain: ["Dazu gehören: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, rentrer, devenir.", "Mit «être» richtet sich das Partizip nach dem Subjekt: elle est partie, ils sont partis.", "Reflexive Verben: je me suis levé."],
  table: t("Person|männlich|weiblich", [1, 2], `ich|je suis allé|je suis allée
du|tu es allé|tu es allée
er / sie|il est allé|elle est allée
wir|nous sommes allés|nous sommes allées
sie|ils sont allés|elles sont allées`),
  examples: p(`Elle est née à Genève. = Sie ist in Genf geboren.
Nous sommes restés à la maison. = Wir sind zu Hause geblieben.
Ils sont arrivés hier. = Sie sind gestern angekommen.
Je me suis trompé. = Ich habe mich geirrt.`),
  compare: "Oft passt es zum deutschen «sein»: ich bin gegangen. Aber «ich bin gelaufen» heisst «j'ai couru», und «ich habe mich geirrt» steht mit «être».",
  mistakes: m(`J'ai allé à Paris. > Je suis allé à Paris. > «Aller» steht mit «être».
Elle est parti. > Elle est partie. > Weibliches Subjekt, also -e.`),
  mnemonic: "Haus-Regel: Reingehen, rausgehen, hochsteigen, hinunterfallen, bleiben. Alles rund ums Haus steht mit «être».",
  ex: [c("Elle ___ partie hier.", "Sie ist gestern abgereist.", "a/est/as", "est", "«Partir» steht mit «être»."), f("Ils sont ___ . (arriver)", "Sie sind angekommen.", "arrivés", "Plural: -és"), c("J'___ couru.", "Ich bin gerannt.", "ai/suis/es", "ai", "«Courir» steht mit «avoir»."), f("Julie est ___ à Lyon. (aller)", "Julie ist nach Lyon gefahren.", "allée", "Weiblich: -ée"), f("Nous nous ___ trompés.", "Wir haben uns geirrt.", "sommes", "Reflexiv, also «être»."), c("Ma mère est ___ à Bâle.", "Meine Mutter ist in Basel geboren.", "né/née/nés", "née", "Weiblich: née")] },
{ id: "passe-imparfait", tag: "Imparfait", level: "A2", title: "Imparfait oder Passé composé?", sub: "Hintergrund und Ereignis",
  intro: "Zwei Vergangenheiten teilen sich die Arbeit: Das Imparfait malt das Bild, das Passé composé bringt die Handlung.",
  explain: ["Imparfait: Zustände, Gewohnheiten, Hintergrund. Il faisait beau.", "Passé composé: einzelne, abgeschlossene Ereignisse. Il a plu.", "Bildung des Imparfait: Stamm der Wir-Form + -ais, -ais, -ait, -ions, -iez, -aient. Ausnahme: être, j'étais."],
  table: t("Person|parler|être", [1, 2], `ich|je parlais|j'étais
du|tu parlais|tu étais
er / sie / man|il parlait|il était
wir|nous parlions|nous étions
ihr / Sie|vous parliez|vous étiez
sie|ils parlaient|ils étaient`),
  examples: p(`Je dormais quand tu as appelé. = Ich schlief, als du angerufen hast.
Avant, il fumait. = Früher rauchte er.
Il pleuvait, alors nous sommes rentrés. = Es regnete, also sind wir nach Hause gegangen.
Quand j'étais petite, j'avais un chien. = Als ich klein war, hatte ich einen Hund.`),
  compare: "Deutsch wählt zwischen «war» und «ist gewesen» nach Stil und Region. Französisch wählt nach Bedeutung.",
  mistakes: m(`Hier, je mangeais une pizza à midi. > Hier, j'ai mangé une pizza à midi. > Einmaliges, abgeschlossenes Ereignis.
Quand j'ai été petit… > Quand j'étais petit… > Ein Zustand im Hintergrund.`),
  mnemonic: "Filmbild: Kulisse = Imparfait, Klappe und Action = Passé composé.",
  ex: [c("Il ___ beau hier.", "Gestern war schönes Wetter.", "faisait/a fait/fait", "faisait", "Hintergrund, Wetter: Imparfait."), c("Soudain, le téléphone ___.", "Plötzlich klingelte das Telefon.", "sonnait/a sonné/sonne", "a sonné", "Plötzliches Ereignis: Passé composé."), f("Quand j'___ enfant… (être)", "Als ich ein Kind war …", "étais", "Zustand: Imparfait."), f("Avant, nous ___ à Lyon. (habiter)", "Früher wohnten wir in Lyon.", "habitions", "Dauer: Imparfait, -ions."), c("Je lisais quand il ___.", "Ich las gerade, als er hereinkam.", "entrait/est entré/entre", "est entré", "Die Handlung unterbricht den Hintergrund."), f("Chaque été, on ___ à la mer. (aller)", "Jeden Sommer fuhren wir ans Meer.", "allait", "Gewohnheit: Imparfait.")] },
{ id: "reflexifs", tag: "Reflexive Verben", level: "A2", title: "Reflexive Verben", sub: "se lever, se sentir, s'appeler",
  intro: "Viele Verben des Alltags haben ein kleines Pronomen dabei. Es wechselt mit der Person.",
  explain: ["me, te, se, nous, vous, se. Vor Vokal: m', t', s'.", "Das Pronomen steht direkt vor dem Verb, auch in der Verneinung: je ne me lève pas.", "Beim Infinitiv passt es sich an: je vais me coucher."],
  table: t("Person|se lever|Deutsch", [1], `ich|je me lève|ich stehe auf
du|tu te lèves|du stehst auf
er / sie / man|il se lève|er steht auf
wir|nous nous levons|wir stehen auf
ihr / Sie|vous vous levez|ihr steht auf
sie|ils se lèvent|sie stehen auf`),
  examples: p(`Je me réveille à sept heures. = Ich wache um sieben auf.
On se voit demain ? = Sehen wir uns morgen?
Elle ne se sent pas bien. = Sie fühlt sich nicht gut.
Nous allons nous promener. = Wir gehen spazieren.`),
  compare: "Nicht jedes reflexive Verb ist es auch im Deutschen: se lever = aufstehen, se promener = spazieren.",
  mistakes: m(`Je me ne sens pas bien. > Je ne me sens pas bien. > «Ne» steht vor dem Pronomen.
Je vais se coucher. > Je vais me coucher. > Das Pronomen passt zur Person «je».`),
  mnemonic: "Pronomen und Verb halten Händchen. Nichts kommt dazwischen.",
  ex: [f("Je ___ appelle Nina.", "Ich heisse Nina.", "m'", "Vor Vokal: m'."), c("Nous ___ levons tôt.", "Wir stehen früh auf.", "nous/se/vous", "nous", "nous nous levons"), f("Tu ___ couches tard.", "Du gehst spät ins Bett.", "te", "tu te couches"), c("Je vais ___ reposer.", "Ich werde mich ausruhen.", "se/me/moi", "me", "Passt zu «je»."), c("Elle ___ sent pas bien.", "Sie fühlt sich nicht gut.", "ne se/se ne/ne", "ne se", "ne + Pronomen + Verb"), f("Ils ___ disputent souvent.", "Sie streiten sich oft.", "se", "ils se disputent")] },
{ id: "cod-coi", tag: "Objektpronomen", level: "A2", title: "Objektpronomen", sub: "le, la, les, lui, leur",
  intro: "Statt ein Nomen zu wiederholen, ersetzt du es. Das klingt sofort flüssiger.",
  explain: ["Direktes Objekt (ohne à): le, la, l', les. Je vois Paul wird zu je le vois.", "Indirektes Objekt (à + Person): lui, leur. Je parle à Paul wird zu je lui parle.", "Beide stehen vor dem Verb, im Passé composé vor dem Hilfsverb: je l'ai vu."],
  table: t("|direkt|indirekt", [1, 2], `mich / mir|me|me
dich / dir|te|te
ihn, es / ihm|le|lui
sie / ihr|la|lui
uns|nous|nous
euch, Sie / Ihnen|vous|vous
sie / ihnen|les|leur`),
  examples: p(`Ce livre ? Je le lis en ce moment. = Dieses Buch? Ich lese es gerade.
Je lui ai écrit hier. = Ich habe ihm gestern geschrieben.
Tu les connais ? = Kennst du sie?
Elle nous invite samedi. = Sie lädt uns am Samstag ein.`),
  compare: "Deutsch stellt das Pronomen hinter das Verb (ich sehe ihn), Französisch davor (je le vois).",
  mistakes: m(`Je vois le. > Je le vois. > Das Pronomen steht vor dem Verb.
Je la téléphone. > Je lui téléphone. > «Téléphoner à» verlangt «lui».`),
  mnemonic: "«À + Person» klingt nach «lui». Ohne «à» bleibt es bei «le» oder «la».",
  ex: [c("Paul ? Je ___ vois demain.", "Paul? Ich sehe ihn morgen.", "le/lui/la", "le", "voir quelqu'un: direkt"), c("Je ___ téléphone ce soir.", "Ich rufe sie heute Abend an.", "la/lui/le", "lui", "téléphoner à quelqu'un: indirekt"), f("Les clés ? Je ___ cherche.", "Die Schlüssel? Ich suche sie.", "les", "Plural, direkt: les"), f("Mes parents ? Je ___ écris.", "Meine Eltern? Ich schreibe ihnen.", "leur", "écrire à: leur"), c("Ce film, je ___ vu.", "Diesen Film habe ich gesehen.", "l'ai/le ai/ai le", "l'ai", "Vor dem Hilfsverb, mit Apostroph."), f("Tu ___ aides ? (moi)", "Hilfst du mir?", "m'", "aider: direkt, vor Vokal m'")] },
{ id: "y-en", tag: "y und en", level: "A2", title: "Y und en", sub: "J'y vais, j'en veux",
  intro: "Zwei winzige Wörter ersetzen ganze Satzteile. Im Alltag hörst du sie ständig.",
  explain: ["y ersetzt Orte und «à + Sache»: Je vais à Paris wird zu j'y vais.", "en ersetzt «de + Sache» und Mengen: Je veux du pain wird zu j'en veux.", "Bei Zahlen bleibt die Zahl stehen: j'en ai deux."],
  table: t("Ganz|Kurz|Deutsch", [0, 1], `Je vais au marché.|J'y vais.|Ich gehe hin.
Je pense à l'avenir.|J'y pense.|Ich denke daran.
Je mange du fromage.|J'en mange.|Ich esse welchen.
J'ai trois enfants.|J'en ai trois.|Ich habe drei.`),
  examples: p(`On y va ? = Gehen wir?
J'en ai assez. = Ich habe genug davon.
Tu en veux encore ? = Willst du noch mehr?
Je n'y suis jamais allé. = Ich war noch nie dort.`),
  compare: "y ist oft «dorthin» oder «daran», en ist oft «davon» oder «welche».",
  mistakes: m(`J'ai deux. > J'en ai deux. > Bei Mengen ohne Nomen braucht es «en».
Je vais y. > J'y vais. > «Y» steht vor dem Verb.`),
  mnemonic: "y zeigt auf einen Ort, en nimmt etwas davon weg.",
  ex: [f("Au cinéma ? Oui, j'___ vais.", "Ins Kino? Ja, ich gehe hin.", "y", "Ort: y"), f("Du café ? Oui, j'___ veux.", "Kaffee? Ja, ich möchte welchen.", "en", "de + Sache: en"), c("Des frères ? J'___ ai deux.", "Brüder? Ich habe zwei.", "y/en/les", "en", "Menge: en"), c("Tu penses au voyage ? Oui, j'___ pense.", "Ja, ich denke daran.", "en/y/le", "y", "penser à: y"), c("Nous ___ allons.", "Wir gehen nicht hin.", "n'y/y ne/ne y", "n'y", "ne + y + Verb"), f("Il ___ parle souvent. (de son travail)", "Er spricht oft davon.", "en", "parler de: en")] },
{ id: "comparatif", tag: "Vergleiche", level: "A2", title: "Vergleichen", sub: "plus, moins, aussi, le plus",
  intro: "Grösser, kleiner, gleich gut: So stellst du Dinge nebeneinander.",
  explain: ["plus … que (mehr als), moins … que (weniger als), aussi … que (so … wie).", "Superlativ: le, la, les + plus: la plus belle ville.", "Ausnahmen: bon wird meilleur, bien wird mieux."],
  table: t("Grundform|Vergleich|Superlativ", [0, 1, 2], `grand|plus grand|le plus grand
cher|moins cher|le moins cher
bon|meilleur|le meilleur
bien|mieux|le mieux`),
  examples: p(`Le train est plus rapide que le bus. = Der Zug ist schneller als der Bus.
Elle est aussi grande que moi. = Sie ist so gross wie ich.
C'est le meilleur fromage du marché. = Das ist der beste Käse auf dem Markt.
Je vais mieux. = Es geht mir besser.`),
  compare: "Deutsch hängt -er an, Französisch stellt «plus» davor. «Als» und «wie» heissen beide «que».",
  mistakes: m(`plus bon > meilleur > «Gut» hat eine eigene Steigerung.
plus grand comme > plus grand que > Beim Vergleich steht «que».`),
  mnemonic: "Meilleur gehört zum Nomen, mieux zum Verb.",
  ex: [c("Paris est plus grand ___ Lyon.", "Paris ist grösser als Lyon.", "que/comme/de", "que", "als = que"), c("Ce vin est ___.", "Dieser Wein ist besser.", "plus bon/meilleur/mieux", "meilleur", "bon: meilleur"), f("Elle chante ___ que moi.", "Sie singt besser als ich.", "mieux", "bien: mieux"), f("Il est ___ grand que toi.", "Er ist so gross wie du.", "aussi", "so … wie = aussi … que"), c("C'est la ville la ___ belle.", "Das ist die schönste Stadt.", "plus/mieux/meilleure", "plus", "Superlativ: la plus"), f("Le bus est ___ cher que le train.", "Der Bus ist weniger teuer als der Zug.", "moins", "weniger = moins")] },
{ id: "futur", tag: "Futur simple", level: "A2", title: "Futur simple", sub: "Je partirai",
  intro: "Für Pläne, Versprechen und Vorhersagen gibt es eine eigene Zukunftsform.",
  explain: ["Infinitiv + -ai, -as, -a, -ons, -ez, -ont. Bei Verben auf -re fällt das e weg.", "Unregelmässige Stämme: être ser-, avoir aur-, aller ir-, faire fer-, venir viendr-, pouvoir pourr-.", "Nach «quand» steht ebenfalls Futur, wenn die Zukunft gemeint ist."],
  table: t("Person|parler|être", [1, 2], `ich|je parlerai|je serai
du|tu parleras|tu seras
er / sie / man|il parlera|il sera
wir|nous parlerons|nous serons
ihr / Sie|vous parlerez|vous serez
sie|ils parleront|ils seront`),
  examples: p(`Je t'appellerai demain. = Ich werde dich morgen anrufen.
Il fera beau dimanche. = Am Sonntag wird es schön.
Quand tu viendras, on mangera ensemble. = Wenn du kommst, essen wir zusammen.
Nous irons en Bretagne. = Wir werden in die Bretagne fahren.`),
  compare: "Deutsch: wenn du kommst (Präsens). Französisch: quand tu viendras (Futur).",
  mistakes: m(`Je serais là demain. > Je serai là demain. > Futur endet auf -ai, das Conditionnel auf -ais.
Quand il arrive, je partirai. > Quand il arrivera, je partirai. > Nach «quand» steht hier auch Futur.`),
  mnemonic: "Die Endungen sind fast das Präsens von avoir: ai, as, a, ons, ez, ont.",
  ex: [f("Je ___ demain. (travailler)", "Ich werde morgen arbeiten.", "travaillerai", "Infinitiv + -ai"), f("Il ___ content. (être)", "Er wird zufrieden sein.", "sera", "Stamm ser-"), c("Nous ___ à Nice.", "Wir werden nach Nizza fahren.", "allerons/irons/irions", "irons", "Stamm ir-"), f("Tu ___ le temps. (avoir)", "Du wirst Zeit haben.", "auras", "Stamm aur-"), c("Quand elle ___, on partira.", "Wenn sie ankommt, gehen wir.", "arrive/arrivera/arriverait", "arrivera", "Nach «quand» steht Futur."), f("Vous ___ bientôt. (comprendre)", "Sie werden es bald verstehen.", "comprendrez", "-re verliert das e")] },
{ id: "relatifs", tag: "Relativpronomen", level: "B1", title: "Relativpronomen", sub: "qui, que, dont, où",
  intro: "Relativsätze verbinden kurze Sätze zu einem flüssigen Ganzen.",
  explain: ["qui ersetzt das Subjekt: l'homme qui parle.", "que ersetzt das direkte Objekt: le film que j'ai vu.", "dont ersetzt «de + etwas»: le livre dont je parle. où steht für Ort und Zeit."],
  table: t("Wort|Beispiel|Deutsch", [0, 1], `qui|la femme qui chante|die Frau, die singt
que|le gâteau que tu aimes|der Kuchen, den du magst
dont|l'ami dont je parle|der Freund, von dem ich spreche
où|la ville où je suis né|die Stadt, in der ich geboren bin`),
  examples: p(`C'est une amie qui habite à Nice. = Das ist eine Freundin, die in Nizza wohnt.
Le livre que je lis est long. = Das Buch, das ich lese, ist lang.
Voilà ce dont j'ai besoin. = Das ist es, was ich brauche.
Je me souviens du jour où il est parti. = Ich erinnere mich an den Tag, an dem er gegangen ist.`),
  compare: "Deutsch wählt nach Geschlecht (der, die, das), Französisch nach Funktion im Satz. Ein Komma steht meist nicht.",
  mistakes: m(`la fille que parle > la fille qui parle > «Fille» ist hier Subjekt, also «qui».
le livre que j'ai besoin > le livre dont j'ai besoin > «Avoir besoin de» verlangt «dont».`),
  mnemonic: "Folgt direkt ein Verb? Dann «qui». Folgt ein Subjekt? Dann «que».",
  ex: [c("L'homme ___ parle est mon oncle.", "Der Mann, der spricht, ist mein Onkel.", "qui/que/dont", "qui", "Danach folgt direkt das Verb."), c("Le film ___ j'ai vu était long.", "Der Film, den ich gesehen habe, war lang.", "qui/que/où", "que", "Direktes Objekt: que"), f("La ville ___ j'habite est petite.", "Die Stadt, in der ich wohne, ist klein.", "où", "Ort: où"), f("Le projet ___ je parle est fini.", "Das Projekt, von dem ich spreche, ist fertig.", "dont", "parler de: dont"), c("C'est l'outil ___ j'ai besoin.", "Das ist das Werkzeug, das ich brauche.", "que/dont/qui", "dont", "avoir besoin de: dont"), f("Les gens ___ arrivent tard attendent.", "Die Leute, die spät kommen, warten.", "qui", "Subjekt: qui")] },
{ id: "conditionnel", tag: "Conditionnel", level: "B1", title: "Conditionnel und Si-Sätze", sub: "Si j'avais le temps …",
  intro: "Höfliche Bitten, Wünsche und Gedankenspiele brauchen das Conditionnel.",
  explain: ["Bildung: Stamm des Futur + Endungen des Imparfait: je parlerais.", "Möglich: Si + Präsens, dann Futur. Si j'ai le temps, je viendrai.", "Unwirklich: Si + Imparfait, dann Conditionnel. Si j'avais le temps, je viendrais."],
  table: t("Person|aimer|pouvoir", [1, 2], `ich|j'aimerais|je pourrais
du|tu aimerais|tu pourrais
er / sie / man|il aimerait|il pourrait
wir|nous aimerions|nous pourrions
ihr / Sie|vous aimeriez|vous pourriez
sie|ils aimeraient|ils pourraient`),
  examples: p(`Pourriez-vous m'aider ? = Könnten Sie mir helfen?
Si j'étais riche, je voyagerais. = Wenn ich reich wäre, würde ich reisen.
Tu devrais dormir. = Du solltest schlafen.
Si tu viens, je serai content. = Wenn du kommst, freue ich mich.`),
  compare: "Deutsch sagt zweimal «würde/hätte». Französisch hat nach «si» nie ein Conditionnel.",
  mistakes: m(`Si j'aurais su… > Si j'avais su… > Nach «si» nie Conditionnel.
Je voudrai un café. > Je voudrais un café. > Die höfliche Form endet auf -ais.`),
  mnemonic: "Les «si» n'aiment pas les «-rais»: Nach «si» kommt nie eine Form auf -rais.",
  ex: [f("Si j'___ de l'argent, j'achèterais une maison. (avoir)", "Wenn ich Geld hätte, würde ich ein Haus kaufen.", "avais", "Si + Imparfait"), c("Si tu venais, je ___ content.", "Wenn du kämst, wäre ich froh.", "serai/serais/étais", "serais", "Hauptsatz: Conditionnel"), f("___-vous m'aider ? (pouvoir)", "Könnten Sie mir helfen?", "Pourriez", "Höfliche Bitte"), c("S'il pleut, nous ___ ici.", "Wenn es regnet, bleiben wir hier.", "resterons/resterions/restions", "resterons", "Möglich: Präsens, dann Futur"), f("J'___ partir. (aimer)", "Ich würde gern gehen.", "aimerais", "Wunsch: Conditionnel"), f("Tu ___ te reposer. (devoir)", "Du solltest dich ausruhen.", "devrais", "Rat: tu devrais")] },
{ id: "gerondif", tag: "Gérondif", level: "B1", title: "Gérondif", sub: "en travaillant",
  intro: "Zwei Handlungen gleichzeitig, kurz und elegant.",
  explain: ["Bildung: en + Stamm der Wir-Form + -ant: nous parlons, en parlant.", "Ausnahmen: en étant, en ayant, en sachant.", "Es drückt Gleichzeitigkeit, Mittel oder Bedingung aus. Beide Verben haben dasselbe Subjekt."],
  table: t("Infinitiv|Gérondif|Deutsch", [0, 1], `marcher|en marchant|beim Gehen
finir|en finissant|beim Beenden
prendre|en prenant|indem man nimmt
être|en étant|indem man ist`),
  examples: p(`J'écoute la radio en cuisinant. = Ich höre beim Kochen Radio.
On apprend en faisant des erreurs. = Man lernt, indem man Fehler macht.
En partant tôt, tu auras le train. = Wenn du früh gehst, erwischst du den Zug.
Il est entré en riant. = Er kam lachend herein.`),
  compare: "Im Deutschen entspricht das «beim Kochen», «indem» oder «lachend».",
  mistakes: m(`en mangant > en mangeant > Das e bleibt, damit das g weich klingt.
Je lis en mange. > Je lis en mangeant. > Nach «en» steht hier die Form auf -ant.`),
  mnemonic: "Nous-Form nehmen, -ons gegen -ant tauschen.",
  ex: [f("Il travaille en ___ . (chanter)", "Er arbeitet singend.", "chantant", "chant-ons: chantant"), f("En ___ le bus, tu gagnes du temps. (prendre)", "Wenn du den Bus nimmst, sparst du Zeit.", "prenant", "pren-ons: prenant"), c("On apprend en ___.", "Man lernt durch Lesen.", "lire/lisant/lit", "lisant", "lis-ons: lisant"), f("Elle sourit en me ___ . (voir)", "Sie lächelt, als sie mich sieht.", "voyant", "voy-ons: voyant"), c("En ___ patient, on réussit.", "Mit Geduld schafft man es.", "êtant/étant/soyant", "étant", "Ausnahme: étant"), f("Je me suis blessé en ___ . (courir)", "Ich habe mich beim Laufen verletzt.", "courant", "cour-ons: courant")] },
{ id: "subjonctif", tag: "Subjonctif", level: "B1", title: "Subjonctif", sub: "Il faut que tu viennes",
  intro: "Der Subjonctif steht nach Ausdrücken für Notwendigkeit, Wunsch, Gefühl und Zweifel.",
  explain: ["Auslöser: il faut que, je veux que, je suis content que, bien que, pour que, avant que.", "Bildung: Stamm der Sie-Form (ils) + -e, -es, -e, -ions, -iez, -ent.", "Kein Subjonctif nach je pense que, je crois que, j'espère que (bejaht)."],
  table: t("Person|parler|être|avoir", [1, 2, 3], `ich|que je parle|que je sois|que j'aie
du|que tu parles|que tu sois|que tu aies
er / sie / man|qu'il parle|qu'il soit|qu'il ait
wir|que nous parlions|que nous soyons|que nous ayons
ihr / Sie|que vous parliez|que vous soyez|que vous ayez
sie|qu'ils parlent|qu'ils soient|qu'ils aient`),
  examples: p(`Il faut que tu partes. = Du musst gehen.
Je suis contente que tu sois là. = Ich freue mich, dass du da bist.
Elle veut que nous fassions un effort. = Sie will, dass wir uns Mühe geben.
Bien qu'il soit tard, je reste. = Obwohl es spät ist, bleibe ich.`),
  compare: "Mit dem deutschen Konjunktiv hat er wenig zu tun. Er wird durch das Wort davor ausgelöst.",
  mistakes: m(`Il faut que tu viens. > Il faut que tu viennes. > Nach «il faut que» steht der Subjonctif.
J'espère que tu sois bien. > J'espère que tu vas bien. > «Espérer que» steht mit Indikativ.`),
  mnemonic: "Wunsch, Gefühl, Zweifel, Muss: danach der Subjonctif zum Schluss.",
  ex: [f("Il faut que tu ___ . (venir)", "Du musst kommen.", "viennes", "ils viennent: viennes"), c("Je veux qu'il ___ là.", "Ich will, dass er da ist.", "est/soit/sera", "soit", "vouloir que + Subjonctif"), c("Je pense qu'elle ___ raison.", "Ich denke, dass sie recht hat.", "a/ait/aie", "a", "Bejahtes «penser que»: Indikativ"), f("Bien qu'il ___ froid, on sort. (faire)", "Obwohl es kalt ist, gehen wir raus.", "fasse", "faire: fasse"), f("Je suis triste que vous ___ . (partir)", "Ich bin traurig, dass ihr geht.", "partiez", "Gefühl + Subjonctif"), c("Il faut que nous ___ patients.", "Wir müssen geduldig sein.", "sommes/soyons/serons", "soyons", "être: soyons")] },
{ id: "passif", tag: "Passiv", level: "B2", title: "Passiv", sub: "La décision a été prise",
  intro: "Das Passiv rückt das Ergebnis in den Vordergrund. Du brauchst es in Berichten, Präsentationen und Medien.",
  explain: ["être in der passenden Zeit + Partizip. Das Partizip richtet sich nach dem Subjekt.", "Der Handelnde steht mit «par»: par le directeur.", "Im Alltag nimmt man lieber «on»: on a pris une décision."],
  table: t("Zeit|Beispiel|Deutsch", [1], `Präsens|Le projet est validé.|Das Projekt wird freigegeben.
Passé composé|La loi a été votée.|Das Gesetz wurde verabschiedet.
Imparfait|La rue était surveillée.|Die Strasse wurde überwacht.
Futur|Les résultats seront publiés.|Die Ergebnisse werden veröffentlicht.`),
  examples: p(`Cette affiche a été créée par une étudiante. = Dieses Plakat wurde von einer Studentin gestaltet.
Les travaux seront terminés en mai. = Die Arbeiten werden im Mai abgeschlossen.
Le contrat doit être signé. = Der Vertrag muss unterschrieben werden.
Ce plat se mange froid. = Dieses Gericht isst man kalt.`),
  compare: "Deutsch unterscheidet «wird geöffnet» und «ist geöffnet». Französisch sagt für beides «est ouvert».",
  mistakes: m(`La décision a été pris. > La décision a été prise. > Das Partizip richtet sich nach «la décision».
Il a été aidé de Paul. > Il a été aidé par Paul. > Der Handelnde steht mit «par».`),
  mnemonic: "être trägt die Zeit, das Partizip trägt das Geschlecht.",
  ex: [f("La lettre a été ___ . (envoyer)", "Der Brief wurde verschickt.", "envoyée", "Weiblich: -ée"), c("Le logo a été créé ___ notre équipe.", "Das Logo wurde von unserem Team entworfen.", "de/par/pour", "par", "Handelnder: par"), c("Les résultats ___ publiés demain.", "Die Ergebnisse werden morgen veröffentlicht.", "seront/auront/ont", "seront", "Futur von «être»"), f("Les portes sont ___ . (fermer)", "Die Türen werden geschlossen.", "fermées", "Weiblich Plural: -ées"), c("Le contrat doit ___ signé.", "Der Vertrag muss unterschrieben werden.", "avoir/être/été", "être", "Modalverb + être + Partizip"), f("Cette maison a été ___ en 1900. (construire)", "Dieses Haus wurde 1900 gebaut.", "construite", "construit, weiblich: construite")] },
{ id: "cond-passe", tag: "Conditionnel passé", level: "B2", title: "Conditionnel passé", sub: "Si j'avais su …",
  intro: "Damit sprichst du über Verpasstes, Reue und Vorwürfe, und Medien kennzeichnen damit Unbestätigtes.",
  explain: ["Bildung: Conditionnel von avoir oder être + Partizip: j'aurais aimé, je serais venu.", "Irreal in der Vergangenheit: Si + Plus-que-parfait, dann Conditionnel passé.", "In den Medien: Le suspect aurait quitté le pays = er soll das Land verlassen haben."],
  table: t("Teil|Form|Deutsch", [1], `Si-Teil|si j'avais su|wenn ich gewusst hätte
Hauptsatz (avoir)|j'aurais agi|hätte ich gehandelt
Hauptsatz (être)|je serais venu|wäre ich gekommen
Medien|il aurait démissionné|er soll zurückgetreten sein`),
  examples: p(`Si tu m'avais appelé, je serais venu. = Wenn du mich angerufen hättest, wäre ich gekommen.
Tu aurais pu me prévenir ! = Du hättest mich warnen können!
J'aurais dû l'écouter. = Ich hätte auf ihn hören sollen.
Le musée aurait perdu un tableau. = Das Museum soll ein Gemälde verloren haben.`),
  compare: "Deutsch nutzt zweimal «hätte». Französisch trennt: si j'avais (Plus-que-parfait), j'aurais (Conditionnel).",
  mistakes: m(`Si j'aurais su, je serais resté. > Si j'avais su, je serais resté. > Nach «si» steht das Plus-que-parfait.
J'aurais venu. > Je serais venu. > «Venir» steht mit «être».`),
  mnemonic: "avais im Si-Teil, aurais im Hauptsatz. Das r gehört zur Folge.",
  ex: [f("Si j'___ su, je serais venu.", "Wenn ich es gewusst hätte, wäre ich gekommen.", "avais", "Si + Plus-que-parfait"), c("Tu ___ pu m'aider.", "Du hättest mir helfen können.", "avais/aurais/auras", "aurais", "Vorwurf: Conditionnel passé"), f("Elle ___ venue si tu l'avais invitée.", "Sie wäre gekommen, wenn du sie eingeladen hättest.", "serait", "venir steht mit «être»"), c("J'aurais ___ partir plus tôt.", "Ich hätte früher gehen sollen.", "dû/devoir/devais", "dû", "devoir: dû"), c("Le ministre ___ démissionné, selon la presse.", "Der Minister soll laut Presse zurückgetreten sein.", "aurait/avait/aura", "aurait", "Unbestätigte Meldung"), f("Si nous étions ___ plus tôt, nous aurions eu le train. (partir)", "Wenn wir früher gegangen wären, hätten wir den Zug erwischt.", "partis", "Plural: partis")] },
];
export const grammarById = (id: string) => GRAMMAR.find((g) => g.id === id);
