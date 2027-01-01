// Format je Zeile: fr | de | Wortart | Zusatz | Beispiel 1 = Übersetzung | Beispiel 2 = Übersetzung | s:Synonyme a:Antonyme c:Wortverbindungen i:Bild
// Nomen stehen ohne Artikel; Artikel und Plural werden daraus abgeleitet (pl: überschreibt).
export const A1: Record<string, string> = {
salut: `
bonjour|guten Tag|interj||Bonjour, comment allez-vous ? = Guten Tag, wie geht es Ihnen?|Bonjour à tous ! = Guten Tag allerseits!|s:salut a:au revoir c:dire bonjour
bonsoir|guten Abend|interj||Bonsoir, madame Martin. = Guten Abend, Frau Martin.|Bonsoir et bienvenue ! = Guten Abend und willkommen!|a:bonjour
salut|hallo, tschüss|interj||Salut, ça va ? = Hallo, wie geht's?|Salut, à demain ! = Tschüss, bis morgen!|s:coucou
au revoir|auf Wiedersehen|phr||Au revoir et bonne journée ! = Auf Wiedersehen und einen schönen Tag!|Elle dit au revoir à ses collègues. = Sie verabschiedet sich von ihren Kollegen.|a:bonjour
merci|danke|interj||Merci beaucoup pour ton aide. = Vielen Dank für deine Hilfe.|Non merci, je n'ai pas faim. = Nein danke, ich habe keinen Hunger.|c:merci beaucoup, merci bien
s'il vous plaît|bitte (höflich)|phr||Un café, s'il vous plaît. = Einen Kaffee, bitte.|Vous pouvez répéter, s'il vous plaît ? = Können Sie das bitte wiederholen?|s:s'il te plaît
pardon|Entschuldigung|interj||Pardon, je suis en retard. = Entschuldigung, ich bin zu spät.|Pardon, où est la sortie ? = Entschuldigung, wo ist der Ausgang?|s:excusez-moi
oui|ja|adv||Oui, bien sûr ! = Ja, natürlich!|Je crois que oui. = Ich glaube ja.|a:non
non|nein|adv||Non, ce n'est pas grave. = Nein, das ist nicht schlimm.|Il dit toujours non. = Er sagt immer nein.|a:oui
bientôt|bald|adv||À bientôt, Paul ! = Bis bald, Paul!|Le train arrive bientôt. = Der Zug kommt bald an.|c:à bientôt`,
presenter: `
nom|Name, Nachname|n m||Quel est votre nom ? = Wie ist Ihr Name?|Mon nom de famille est Keller. = Mein Nachname ist Keller.|c:nom de famille
prénom|Vorname|n m||Mon prénom est Léa. = Mein Vorname ist Léa.|C'est un joli prénom. = Das ist ein hübscher Vorname.|
s'appeler|heissen|v||Je m'appelle Julie. = Ich heisse Julie.|Comment tu t'appelles ? = Wie heisst du?|
être|sein|v||Je suis suisse. = Ich bin Schweizerin.|Nous sommes à Paris. = Wir sind in Paris.|c:être en retard, être d'accord
avoir|haben|v||J'ai trente ans. = Ich bin dreissig Jahre alt.|Vous avez une question ? = Haben Sie eine Frage?|c:avoir faim, avoir besoin de
habiter|wohnen|v||J'habite à Zurich. = Ich wohne in Zürich.|Ils habitent en Suisse depuis dix ans. = Sie wohnen seit zehn Jahren in der Schweiz.|s:vivre c:habiter à, habiter chez
venir|kommen|v||Je viens d'Allemagne. = Ich komme aus Deutschland.|Tu viens avec nous ? = Kommst du mit uns mit?|a:partir c:venir de
langue|Sprache, Zunge|n f||Je parle trois langues. = Ich spreche drei Sprachen.|Le français est une belle langue. = Französisch ist eine schöne Sprache.|c:langue maternelle
parler|sprechen|v||Je parle un peu français. = Ich spreche ein wenig Französisch.|Elle parle avec sa voisine. = Sie spricht mit ihrer Nachbarin.|s:discuter c:parler de, parler à`,
alphabet: `
lettre|Buchstabe, Brief|n f||La première lettre est un A. = Der erste Buchstabe ist ein A.|J'écris une lettre à ma grand-mère. = Ich schreibe meiner Grossmutter einen Brief.|i:mail
mot|Wort|n m||Je ne comprends pas ce mot. = Ich verstehe dieses Wort nicht.|Comment s'écrit ce mot ? = Wie schreibt man dieses Wort?|c:mot de passe
phrase|Satz|n f||Cette phrase est trop longue. = Dieser Satz ist zu lang.|Lis la phrase à voix haute. = Lies den Satz laut vor.|
épeler|buchstabieren|v||Vous pouvez épeler votre nom ? = Können Sie Ihren Namen buchstabieren?|J'épelle mon adresse. = Ich buchstabiere meine Adresse.|
répéter|wiederholen|v||Tu peux répéter, s'il te plaît ? = Kannst du das bitte wiederholen?|Nous répétons la phrase ensemble. = Wir wiederholen den Satz gemeinsam.|
comprendre|verstehen|v||Je comprends la question. = Ich verstehe die Frage.|Vous comprenez l'allemand ? = Verstehen Sie Deutsch?|s:saisir
écouter|zuhören, anhören|v||J'écoute de la musique. = Ich höre Musik.|Écoutez bien, c'est important. = Hören Sie gut zu, es ist wichtig.|c:écouter quelqu'un
lentement|langsam|adv||Parlez plus lentement, s'il vous plaît. = Sprechen Sie bitte langsamer.|Il mange lentement. = Er isst langsam.|s:doucement a:vite`,
nombres: `
nombre|Zahl, Anzahl|n m||Écrivez ce nombre, s'il vous plaît. = Schreiben Sie bitte diese Zahl auf.|Le nombre de places est limité. = Die Anzahl der Plätze ist begrenzt.|s:chiffre
numéro|Nummer|n m||Quel est ton numéro de téléphone ? = Wie lautet deine Telefonnummer?|J'habite au numéro douze. = Ich wohne in Nummer zwölf.|c:numéro de téléphone
dix|zehn|num||Il y a dix personnes ici. = Hier sind zehn Personen.|Le bus arrive dans dix minutes. = Der Bus kommt in zehn Minuten.|
vingt|zwanzig|num||Ça coûte vingt francs. = Das kostet zwanzig Franken.|Elle a vingt ans. = Sie ist zwanzig Jahre alt.|
cent|hundert|num||Le village a cent habitants. = Das Dorf hat hundert Einwohner.|Je suis sûr à cent pour cent. = Ich bin hundertprozentig sicher.|
mille|tausend|num||Mille mercis ! = Tausend Dank!|Ce vélo coûte mille euros. = Dieses Velo kostet tausend Euro.|
premier|erster|adj|f:première|C'est mon premier cours. = Das ist mein erster Kurs.|La boulangerie est dans la première rue à gauche. = Die Bäckerei ist in der ersten Strasse links.|a:dernier
compter|zählen|v||Je compte jusqu'à vingt. = Ich zähle bis zwanzig.|Tu peux compter sur moi. = Du kannst auf mich zählen.|c:compter sur`,
heure: `
heure|Stunde, Uhr(zeit)|n f||Quelle heure est-il ? = Wie spät ist es?|Le film dure deux heures. = Der Film dauert zwei Stunden.|c:à l'heure, tout à l'heure i:clock
minute|Minute|n f||Attends une minute ! = Warte eine Minute!|La gare est à cinq minutes d'ici. = Der Bahnhof ist fünf Minuten von hier.|
midi|Mittag, zwölf Uhr|n m|pl:-|On mange à midi. = Wir essen um zwölf Uhr.|Le magasin ferme à midi. = Der Laden schliesst um zwölf.|a:minuit
minuit|Mitternacht|n m|pl:-|Il est minuit. = Es ist Mitternacht.|La fête finit à minuit. = Das Fest endet um Mitternacht.|a:midi
demi|halb|adj|f:demie|Il est sept heures et demie. = Es ist halb acht.|J'ai attendu une heure et demie. = Ich habe anderthalb Stunden gewartet.|
tôt|früh|adv||Je me lève tôt. = Ich stehe früh auf.|Il est trop tôt pour manger. = Es ist zu früh zum Essen.|a:tard
tard|spät|adv||Il est déjà tard. = Es ist schon spät.|Elle rentre tard le soir. = Sie kommt abends spät nach Hause.|a:tôt c:plus tard
maintenant|jetzt|adv||Je dois partir maintenant. = Ich muss jetzt gehen.|Maintenant, tout est clair. = Jetzt ist alles klar.|s:actuellement`,
date: `
jour|Tag|n m||Quel jour sommes-nous ? = Welcher Tag ist heute?|Il y a sept jours dans une semaine. = Eine Woche hat sieben Tage.|a:nuit c:tous les jours
semaine|Woche|n f||Je travaille toute la semaine. = Ich arbeite die ganze Woche.|On se voit la semaine prochaine. = Wir sehen uns nächste Woche.|c:la semaine prochaine
mois|Monat|n m||Le mois de mai est beau. = Der Monat Mai ist schön.|Je reste un mois à Lyon. = Ich bleibe einen Monat in Lyon.|
année|Jahr|n f||Bonne année ! = Gutes neues Jahr!|Cette année, j'apprends le français. = Dieses Jahr lerne ich Französisch.|s:an
aujourd'hui|heute|adv||Aujourd'hui, c'est lundi. = Heute ist Montag.|Je ne travaille pas aujourd'hui. = Ich arbeite heute nicht.|
demain|morgen|adv||Demain, il va pleuvoir. = Morgen wird es regnen.|À demain ! = Bis morgen!|a:hier
hier|gestern|adv||Hier, j'étais fatiguée. = Gestern war ich müde.|Nous sommes arrivés hier soir. = Wir sind gestern Abend angekommen.|a:demain
anniversaire|Geburtstag|n m||Joyeux anniversaire ! = Alles Gute zum Geburtstag!|Mon anniversaire est en juillet. = Mein Geburtstag ist im Juli.|c:fêter son anniversaire i:cake
week-end|Wochenende|n m|pl:week-ends|Bon week-end ! = Schönes Wochenende!|Le week-end, je dors longtemps. = Am Wochenende schlafe ich lange.|`,
couleurs: `
couleur|Farbe|n f||Quelle est ta couleur préférée ? = Was ist deine Lieblingsfarbe?|J'aime les couleurs claires. = Ich mag helle Farben.|i:palette
rouge|rot|adj||Elle porte une robe rouge. = Sie trägt ein rotes Kleid.|Le feu est rouge. = Die Ampel ist rot.|
bleu|blau|adj|f:bleue|Le ciel est bleu. = Der Himmel ist blau.|J'ai acheté une chemise bleue. = Ich habe ein blaues Hemd gekauft.|
vert|grün|adj|f:verte|Je bois un thé vert. = Ich trinke einen grünen Tee.|Les pommes vertes sont acides. = Die grünen Äpfel sind sauer.|
jaune|gelb|adj||Le citron est jaune. = Die Zitrone ist gelb.|Elle a peint le mur en jaune. = Sie hat die Wand gelb gestrichen.|
noir|schwarz|adj|f:noire|Mon chat est noir. = Meine Katze ist schwarz.|Je prends un café noir. = Ich nehme einen schwarzen Kaffee.|a:blanc
blanc|weiss|adj|f:blanche|La neige est blanche. = Der Schnee ist weiss.|Il porte un pantalon blanc. = Er trägt eine weisse Hose.|a:noir
clair|hell, klar|adj|f:claire|La chambre est très claire. = Das Zimmer ist sehr hell.|C'est clair pour tout le monde ? = Ist das allen klar?|a:sombre`,
famille: `
famille|Familie|n f||Ma famille habite à Berne. = Meine Familie wohnt in Bern.|Nous dînons en famille. = Wir essen mit der Familie zu Abend.|i:users
mère|Mutter|n f||Ma mère s'appelle Anne. = Meine Mutter heisst Anne.|Sa mère travaille à l'hôpital. = Ihre Mutter arbeitet im Spital.|s:maman a:père
père|Vater|n m||Mon père aime cuisiner. = Mein Vater kocht gern.|Je téléphone à mon père. = Ich rufe meinen Vater an.|s:papa a:mère
sœur|Schwester|n f||J'ai une petite sœur. = Ich habe eine kleine Schwester.|Ma sœur vit à Genève. = Meine Schwester lebt in Genf.|a:frère
frère|Bruder|n m||Mon frère a deux enfants. = Mein Bruder hat zwei Kinder.|Tu as des frères et sœurs ? = Hast du Geschwister?|a:sœur c:frères et sœurs
enfant|Kind|n m||Les enfants jouent dans le jardin. = Die Kinder spielen im Garten.|Cet enfant est très curieux. = Dieses Kind ist sehr neugierig.|a:adulte i:baby
mari|Ehemann|n m||Son mari est médecin. = Ihr Mann ist Arzt.|Je vous présente mon mari. = Ich stelle Ihnen meinen Mann vor.|s:époux a:femme
femme|Frau, Ehefrau|n f||Cette femme parle quatre langues. = Diese Frau spricht vier Sprachen.|Sa femme est italienne. = Seine Frau ist Italienerin.|a:homme
chien|Hund|n m||Le chien dort sur le canapé. = Der Hund schläft auf dem Sofa.|Je promène le chien tous les matins. = Ich gehe jeden Morgen mit dem Hund spazieren.|i:dog
chat|Katze|n m||Le chat boit du lait. = Die Katze trinkt Milch.|Nous avons deux chats. = Wir haben zwei Katzen.|i:cat`,
amis: `
ami|Freund|n m||Paul est mon meilleur ami. = Paul ist mein bester Freund.|Ce soir, je vois des amis. = Heute Abend treffe ich Freunde.|s:copain a:ennemi
fête|Fest, Party|n f||On fait une fête samedi. = Wir machen am Samstag eine Party.|La fête était super ! = Das Fest war super!|c:faire la fête i:party-popper
inviter|einladen|v||Je t'invite au restaurant. = Ich lade dich ins Restaurant ein.|Elle a invité toute la classe. = Sie hat die ganze Klasse eingeladen.|c:inviter quelqu'un à
rencontrer|treffen, kennenlernen|v||J'ai rencontré Marc à Lausanne. = Ich habe Marc in Lausanne kennengelernt.|Nous rencontrons beaucoup de gens. = Wir treffen viele Leute.|
aimer|lieben, mögen|v||J'aime le chocolat. = Ich mag Schokolade.|Ils s'aiment depuis longtemps. = Sie lieben sich schon lange.|s:adorer a:détester i:heart
sympa|nett, sympathisch|adj|inv|Tes amis sont très sympas. = Deine Freunde sind sehr nett.|C'est sympa de venir ! = Nett, dass du kommst!|s:gentil
ensemble|zusammen|adv||Nous travaillons ensemble. = Wir arbeiten zusammen.|On mange ensemble ce soir ? = Essen wir heute Abend zusammen?|a:seul
rire|lachen|v||Il me fait toujours rire. = Er bringt mich immer zum Lachen.|Les enfants rient beaucoup. = Die Kinder lachen viel.|a:pleurer`,
manger: `
pain|Brot|n m||J'achète du pain frais. = Ich kaufe frisches Brot.|Le pain est encore chaud. = Das Brot ist noch warm.|c:pain complet
eau|Wasser|n f|pl:eaux|Je bois beaucoup d'eau. = Ich trinke viel Wasser.|Une bouteille d'eau, s'il vous plaît. = Eine Flasche Wasser, bitte.|c:eau gazeuse, eau plate i:glass-water
café|Kaffee, Café|n m||Je voudrais un café. = Ich hätte gern einen Kaffee.|On se retrouve au café ? = Treffen wir uns im Café?|c:café au lait i:coffee
pomme|Apfel|n f||Elle mange une pomme. = Sie isst einen Apfel.|J'ai fait une tarte aux pommes. = Ich habe einen Apfelkuchen gemacht.|i:apple
fromage|Käse|n m||Ce fromage vient de Savoie. = Dieser Käse kommt aus Savoyen.|Je prends un sandwich au fromage. = Ich nehme ein Käsesandwich.|
poisson|Fisch|n m||Le vendredi, on mange du poisson. = Freitags essen wir Fisch.|Il y a des poissons dans le lac. = Im See gibt es Fische.|i:fish
légume|Gemüse|n m||Les légumes sont bons pour la santé. = Gemüse ist gesund.|Je coupe les légumes pour la soupe. = Ich schneide das Gemüse für die Suppe.|i:carrot
œuf|Ei|n m||Je mange un œuf le matin. = Ich esse morgens ein Ei.|Il faut trois œufs pour le gâteau. = Für den Kuchen braucht es drei Eier.|i:egg
manger|essen|v||Nous mangeons à sept heures. = Wir essen um sieben Uhr.|Qu'est-ce que tu manges ? = Was isst du?|i:utensils
boire|trinken|v||Tu bois du thé ou du café ? = Trinkst du Tee oder Kaffee?|Ils boivent un verre en terrasse. = Sie trinken etwas auf der Terrasse.|c:boire un verre
faim|Hunger|n f||J'ai très faim. = Ich habe grossen Hunger.|Tu as déjà faim ? = Hast du schon Hunger?|c:avoir faim`,
achats: `
magasin|Laden, Geschäft|n m||Le magasin ouvre à neuf heures. = Der Laden öffnet um neun Uhr.|Ce magasin est toujours plein. = Dieser Laden ist immer voll.|s:boutique c:grand magasin i:store
marché|Markt|n m||Je fais mes courses au marché. = Ich kaufe auf dem Markt ein.|Le marché a lieu le samedi. = Der Markt findet samstags statt.|c:bon marché
acheter|kaufen|v||J'achète des fleurs pour toi. = Ich kaufe Blumen für dich.|Où est-ce que tu achètes ton pain ? = Wo kaufst du dein Brot?|a:vendre i:shopping-cart
payer|bezahlen|v||Je paie par carte. = Ich bezahle mit Karte.|C'est moi qui paie ! = Ich bezahle!|c:payer par carte i:credit-card
prix|Preis|n m||Quel est le prix de ce sac ? = Was kostet diese Tasche?|Les prix ont augmenté. = Die Preise sind gestiegen.|
cher|teuer, lieb|adj|f:chère|C'est trop cher pour moi. = Das ist mir zu teuer.|Cette montre est très chère. = Diese Uhr ist sehr teuer.|a:bon marché
argent|Geld, Silber|n m||Je n'ai pas d'argent sur moi. = Ich habe kein Geld dabei.|L'argent ne fait pas le bonheur. = Geld macht nicht glücklich.|c:argent de poche i:banknote
ouvert|offen, geöffnet|adj|f:ouverte|La pharmacie est ouverte. = Die Apotheke ist geöffnet.|Le musée est ouvert le dimanche. = Das Museum ist sonntags geöffnet.|a:fermé
sac|Tasche, Sack|n m||Mon sac est trop lourd. = Meine Tasche ist zu schwer.|Vous voulez un sac ? = Möchten Sie eine Tasche?|c:sac à dos i:shopping-bag`,
maison: `
maison|Haus|n f||J'habite dans une grande maison. = Ich wohne in einem grossen Haus.|La maison se trouve près de la gare. = Das Haus befindet sich in der Nähe des Bahnhofs.|c:à la maison i:house
appartement|Wohnung|n m||Notre appartement a quatre pièces. = Unsere Wohnung hat vier Zimmer.|Ils cherchent un appartement plus grand. = Sie suchen eine grössere Wohnung.|c:louer un appartement i:building
chambre|Schlafzimmer|n f||Ma chambre est calme. = Mein Schlafzimmer ist ruhig.|J'ai réservé une chambre double. = Ich habe ein Doppelzimmer reserviert.|c:chambre double
cuisine|Küche|n f||La cuisine est à droite. = Die Küche ist rechts.|J'adore la cuisine italienne. = Ich liebe die italienische Küche.|c:faire la cuisine i:cooking-pot
porte|Tür|n f||Ferme la porte, s'il te plaît. = Schliess bitte die Tür.|Quelqu'un frappe à la porte. = Jemand klopft an die Tür.|i:door-open
fenêtre|Fenster|n f||J'ouvre la fenêtre. = Ich öffne das Fenster.|De ma fenêtre, je vois le lac. = Von meinem Fenster aus sehe ich den See.|
lit|Bett|n m||Le chat est sous le lit. = Die Katze ist unter dem Bett.|Je vais au lit à dix heures. = Ich gehe um zehn Uhr ins Bett.|c:aller au lit i:bed
table|Tisch|n f||Le livre est sur la table. = Das Buch liegt auf dem Tisch.|À table, c'est prêt ! = Zu Tisch, das Essen ist fertig!|c:mettre la table
clé|Schlüssel|n f||J'ai perdu mes clés. = Ich habe meine Schlüssel verloren.|La clé est dans mon sac. = Der Schlüssel ist in meiner Tasche.|i:key
jardin|Garten|n m||Nous mangeons dans le jardin. = Wir essen im Garten.|Il y a un arbre dans le jardin. = Im Garten steht ein Baum.|i:tree-deciduous`,
journee: `
matin|Morgen|n m||Le matin, je bois un café. = Am Morgen trinke ich einen Kaffee.|Je cours deux fois par semaine, le matin. = Ich gehe zweimal pro Woche am Morgen laufen.|a:soir i:sunrise
soir|Abend|n m||Ce soir, je reste à la maison. = Heute Abend bleibe ich zu Hause.|Le soir, nous regardons un film. = Am Abend schauen wir einen Film.|a:matin i:moon
se lever|aufstehen|v||Je me lève à six heures. = Ich stehe um sechs Uhr auf.|À quelle heure tu te lèves ? = Um wie viel Uhr stehst du auf?|a:se coucher
se coucher|ins Bett gehen|v||Je me couche vers onze heures. = Ich gehe gegen elf Uhr ins Bett.|Les enfants se couchent tôt. = Die Kinder gehen früh ins Bett.|a:se lever
dormir|schlafen|v||J'ai bien dormi. = Ich habe gut geschlafen.|Le bébé dort encore. = Das Baby schläft noch.|
travailler|arbeiten|v||Je travaille dans un bureau. = Ich arbeite in einem Büro.|Elle travaille trop. = Sie arbeitet zu viel.|s:bosser a:se reposer c:travailler chez
rentrer|nach Hause kommen|v||Je rentre à dix-huit heures. = Ich komme um 18 Uhr nach Hause.|Il est rentré très tard. = Er ist sehr spät nach Hause gekommen.|c:rentrer à la maison
toujours|immer|adv||Tu es toujours à l'heure. = Du bist immer pünktlich.|Je prends toujours le même bus. = Ich nehme immer denselben Bus.|a:jamais
souvent|oft|adv||Je pense souvent à toi. = Ich denke oft an dich.|Nous allons souvent à la montagne. = Wir gehen oft in die Berge.|a:rarement
petit-déjeuner|Frühstück|n m|pl:petits-déjeuners|Le petit-déjeuner est prêt. = Das Frühstück ist fertig.|Je ne prends pas de petit-déjeuner. = Ich frühstücke nicht.|c:prendre le petit-déjeuner`,
loisirs: `
livre|Buch|n m||Je lis un livre en français. = Ich lese ein Buch auf Französisch.|Ce livre est passionnant. = Dieses Buch ist spannend.|i:book-open
lire|lesen|v||Elle lit le journal. = Sie liest die Zeitung.|Vous lisez beaucoup ? = Lesen Sie viel?|
musique|Musik|n f||Quelle musique est-ce que tu écoutes ? = Welche Musik hörst du?|La musique est trop forte. = Die Musik ist zu laut.|i:music
chanter|singen|v||Ma sœur chante très bien. = Meine Schwester singt sehr gut.|On chante sous la douche ! = Wir singen unter der Dusche!|
danser|tanzen|v||J'apprends à danser la salsa. = Ich lerne Salsa tanzen.|Ils dansent toute la nuit. = Sie tanzen die ganze Nacht.|
voyager|reisen|v||J'adore voyager en train. = Ich liebe es, mit dem Zug zu reisen.|Nous voyageons deux fois par an. = Wir reisen zweimal im Jahr.|
regarder|anschauen|v||Je regarde une série française. = Ich schaue eine französische Serie.|Regarde, il neige ! = Schau, es schneit!|i:tv
jouer|spielen|v||Il joue de la guitare. = Er spielt Gitarre.|Nous jouons aux cartes. = Wir spielen Karten.|c:jouer à, jouer de
photo|Foto|n f||Je prends beaucoup de photos. = Ich mache viele Fotos.|Cette photo est magnifique. = Dieses Foto ist wunderschön.|c:prendre une photo i:camera`,
sport: `
sport|Sport|n m||Je fais du sport le mardi. = Ich mache dienstags Sport.|Quel sport est-ce que tu fais ? = Welchen Sport machst du?|c:faire du sport i:dumbbell
courir|laufen, rennen|v||Je cours cinq kilomètres. = Ich laufe fünf Kilometer.|Elle court très vite. = Sie läuft sehr schnell.|
nager|schwimmen|v||Nous nageons dans le lac. = Wir schwimmen im See.|Je ne sais pas nager. = Ich kann nicht schwimmen.|i:waves
marcher|gehen, funktionieren|v||J'aime marcher en forêt. = Ich gehe gern im Wald spazieren.|La télé ne marche pas. = Der Fernseher funktioniert nicht.|i:footprints
équipe|Team, Mannschaft|n f||Notre équipe a gagné. = Unser Team hat gewonnen.|J'aime travailler en équipe. = Ich arbeite gern im Team.|
match|Spiel, Partie|n m|pl:matchs|Le match commence à vingt heures. = Das Spiel beginnt um 20 Uhr.|Nous avons perdu le match. = Wir haben das Spiel verloren.|
gagner|gewinnen, verdienen|v||Qui a gagné ? = Wer hat gewonnen?|Elle gagne bien sa vie. = Sie verdient gut.|a:perdre i:trophy
fatigué|müde|adj|f:fatiguée|Je suis fatigué après le travail. = Ich bin nach der Arbeit müde.|Tu as l'air fatiguée. = Du siehst müde aus.|s:épuisé a:en forme`,
meteo: `
temps|Wetter, Zeit|n m||Quel temps fait-il ? = Wie ist das Wetter?|Je n'ai pas le temps. = Ich habe keine Zeit.|c:avoir le temps
soleil|Sonne|n m||Il y a du soleil aujourd'hui. = Heute scheint die Sonne.|Le soleil se couche à neuf heures. = Die Sonne geht um neun Uhr unter.|i:sun
pluie|Regen|n f||Je n'aime pas la pluie. = Ich mag keinen Regen.|Après la pluie, l'air est frais. = Nach dem Regen ist die Luft frisch.|i:cloud-rain
neige|Schnee|n f||La neige tombe depuis ce matin. = Seit heute Morgen fällt Schnee.|Les enfants jouent dans la neige. = Die Kinder spielen im Schnee.|i:snowflake
vent|Wind|n m||Il y a beaucoup de vent. = Es ist sehr windig.|Le vent vient du nord. = Der Wind kommt aus dem Norden.|i:wind
froid|kalt|adj|f:froide|Il fait froid ce matin. = Heute Morgen ist es kalt.|L'eau du lac est froide. = Das Wasser im See ist kalt.|a:chaud c:avoir froid
chaud|warm, heiss|adj|f:chaude|Il fait très chaud en été. = Im Sommer ist es sehr heiss.|J'aime le chocolat chaud. = Ich mag heisse Schokolade.|a:froid c:avoir chaud
été|Sommer|n m||L'été, nous allons à la mer. = Im Sommer fahren wir ans Meer.|Cet été, je reste ici. = Diesen Sommer bleibe ich hier.|a:hiver
hiver|Winter|n m||En hiver, il fait nuit tôt. = Im Winter wird es früh dunkel.|L'hiver a été doux. = Der Winter war mild.|a:été`,
transport: `
train|Zug|n m||Le train part à huit heures. = Der Zug fährt um acht Uhr ab.|J'ai raté mon train. = Ich habe meinen Zug verpasst.|c:prendre le train i:train-front
voiture|Auto|n f||Ma voiture est en panne. = Mein Auto hat eine Panne.|Nous y allons en voiture. = Wir fahren mit dem Auto hin.|i:car
vélo|Velo, Fahrrad|n m||Je vais au travail à vélo. = Ich fahre mit dem Velo zur Arbeit.|Son vélo est tout neuf. = Sein Velo ist ganz neu.|c:faire du vélo i:bike
avion|Flugzeug|n m||L'avion arrive à Genève. = Das Flugzeug kommt in Genf an.|J'ai peur en avion. = Ich habe Angst im Flugzeug.|i:plane
gare|Bahnhof|n f||Je t'attends devant la gare. = Ich warte vor dem Bahnhof auf dich.|La gare est au centre-ville. = Der Bahnhof ist im Stadtzentrum.|
billet|Billett, Ticket|n m||Un billet pour Lyon, s'il vous plaît. = Ein Billett nach Lyon, bitte.|J'ai acheté les billets en ligne. = Ich habe die Tickets online gekauft.|c:un aller-retour i:ticket
prendre|nehmen|v||Je prends le bus. = Ich nehme den Bus.|Qu'est-ce que vous prenez ? = Was nehmen Sie?|c:prendre le temps
aller|gehen, fahren|v||Je vais à Paris demain. = Ich fahre morgen nach Paris.|Comment vas-tu ? = Wie geht es dir?|a:venir c:aller à, aller chez
partir|weggehen, abfahren|v||Nous partons en vacances. = Wir fahren in die Ferien.|Elle est partie sans moi. = Sie ist ohne mich gegangen.|a:arriver c:partir en vacances`,
questions: `
question|Frage|n f||Puis-je poser une question ? = Darf ich eine Frage stellen?|C'est une bonne question. = Das ist eine gute Frage.|a:réponse c:poser une question
réponse|Antwort|n f||J'attends ta réponse. = Ich warte auf deine Antwort.|La réponse est simple. = Die Antwort ist einfach.|a:question
qui|wer|pron||Qui est là ? = Wer ist da?|Avec qui est-ce que tu parles ? = Mit wem sprichst du?|
où|wo, wohin|adv||Où sont les toilettes ? = Wo sind die Toiletten?|Où vas-tu ? = Wohin gehst du?|
quand|wann|adv||Quand est-ce que tu arrives ? = Wann kommst du an?|Depuis quand habitez-vous ici ? = Seit wann wohnen Sie hier?|
pourquoi|warum|adv||Pourquoi est-ce que tu ris ? = Warum lachst du?|Je ne sais pas pourquoi. = Ich weiss nicht, warum.|a:parce que
comment|wie|adv||Comment ça marche ? = Wie funktioniert das?|Comment dit-on « Velo » en français ? = Wie sagt man «Velo» auf Französisch?|
combien|wie viel|adv||Combien ça coûte ? = Wie viel kostet das?|Combien de jours restez-vous ? = Wie viele Tage bleiben Sie?|c:combien de
savoir|wissen, können|v||Je sais où il est. = Ich weiss, wo er ist.|Tu sais cuisiner ? = Kannst du kochen?|`,
restaurant: `
restaurant|Restaurant|n m||Ce restaurant est complet. = Dieses Restaurant ist ausgebucht.|On va au restaurant ce soir ? = Gehen wir heute Abend ins Restaurant?|
carte|Speisekarte, Karte|n f||La carte, s'il vous plaît. = Die Speisekarte, bitte.|Je cherche la rue sur la carte. = Ich suche die Strasse auf der Karte.|c:carte de crédit i:map
commander|bestellen|v||Vous voulez commander ? = Möchten Sie bestellen?|J'ai commandé une pizza. = Ich habe eine Pizza bestellt.|
addition|Rechnung (im Restaurant)|n f||L'addition, s'il vous plaît ! = Die Rechnung, bitte!|On partage l'addition ? = Teilen wir die Rechnung?|i:receipt
plat|Gericht, Gang|n m||Quel est le plat du jour ? = Was ist das Tagesgericht?|Ce plat est délicieux. = Dieses Gericht ist köstlich.|c:plat du jour
dessert|Dessert|n m||Comme dessert, je prends une glace. = Als Dessert nehme ich ein Eis.|Il reste de la place pour le dessert ? = Ist noch Platz fürs Dessert?|i:ice-cream-cone
verre|Glas|n m||Un verre de vin rouge, s'il vous plaît. = Ein Glas Rotwein, bitte.|Le verre est vide. = Das Glas ist leer.|i:wine
serveur|Kellner|n m||Le serveur apporte les boissons. = Der Kellner bringt die Getränke.|J'appelle le serveur. = Ich rufe den Kellner.|
délicieux|köstlich|adj|f:délicieuse|Le repas était délicieux. = Das Essen war köstlich.|Cette soupe est délicieuse. = Diese Suppe ist köstlich.|s:excellent a:mauvais`,
chemin: `
rue|Strasse|n f||Cette rue est calme. = Diese Strasse ist ruhig.|Traversez la rue au feu. = Überqueren Sie die Strasse an der Ampel.|
gauche|links|n f||Tournez à gauche. = Biegen Sie links ab.|La poste est sur votre gauche. = Die Post ist auf Ihrer linken Seite.|a:droite c:à gauche i:arrow-left
droite|rechts|n f||La banque est à droite. = Die Bank ist rechts.|Prenez la deuxième rue à droite. = Nehmen Sie die zweite Strasse rechts.|a:gauche c:à droite i:arrow-right
tout droit|geradeaus|phr||Continuez tout droit. = Gehen Sie geradeaus weiter.|C'est tout droit, à cent mètres. = Es ist geradeaus, hundert Meter von hier.|
près|nah|adv||J'habite tout près. = Ich wohne ganz in der Nähe.|L'hôtel est près de la plage. = Das Hotel ist in der Nähe des Strandes.|a:loin c:près de
loin|weit|adv||C'est loin d'ici ? = Ist es weit von hier?|La gare n'est pas loin. = Der Bahnhof ist nicht weit.|a:près c:loin de
chercher|suchen|v||Je cherche la bibliothèque. = Ich suche die Bibliothek.|Il cherche du travail. = Er sucht Arbeit.|a:trouver c:aller chercher i:search
trouver|finden|v||Je ne trouve pas mes lunettes. = Ich finde meine Brille nicht.|Je trouve ce film génial. = Ich finde diesen Film genial.|a:perdre
pont|Brücke|n m||Le pont traverse la rivière. = Die Brücke führt über den Fluss.|Après le pont, tournez à droite. = Biegen Sie nach der Brücke rechts ab.|
place|Platz|n f||La place est pleine de touristes. = Der Platz ist voller Touristen.|Il y a encore une place libre. = Es gibt noch einen freien Platz.|`,
};
