import type { Level, Scenario } from "@/lib/types";
// Kopf: @id|Niveau|Titel|Icon|Rolle von Camille   C: Camille fr = de   +/-: Antwort fr = de ~ Erklärung   E: Abschluss
const RAW = `
@cafe|A1|Im Café bestellen|coffee|Bedienung in einem Pariser Café
C: Bonjour ! Qu'est-ce que vous souhaitez commander ? = Guten Tag! Was möchten Sie bestellen?
+ Je voudrais un café, s'il vous plaît. = Ich hätte gern einen Kaffee, bitte. ~ Höflich und vollständig.
- Je voudrais une café. = Ich hätte gern einen Kaffee. ~ «Café» ist im Französischen männlich. Deshalb heisst es «un café».
- Je suis un café. = Ich bin ein Kaffee. ~ «Je suis» heisst «ich bin». Zum Bestellen sagst du «je voudrais».
C: Très bien. Et avec ça ? = Sehr gern. Und dazu?
+ Un croissant, s'il vous plaît. = Ein Croissant, bitte. ~ Kurz und natürlich.
+ C'est tout, merci. = Das ist alles, danke. ~ So schliesst du die Bestellung ab.
- Avec toi. = Mit dir. ~ «Et avec ça ?» fragt, ob du noch etwas möchtest.
C: Sur place ou à emporter ? = Für hier oder zum Mitnehmen?
+ Sur place, s'il vous plaît. = Für hier, bitte. ~ «Sur place» heisst vor Ort.
+ À emporter, s'il vous plaît. = Zum Mitnehmen, bitte. ~ «Emporter» heisst mitnehmen.
- Oui, merci. = Ja, danke. ~ Hier musst du wählen: sur place oder à emporter.
C: Ça fait quatre euros cinquante. = Das macht vier Euro fünfzig.
+ Je peux payer par carte ? = Kann ich mit Karte bezahlen? ~ «Payer par carte» ist die feste Wendung.
+ Voilà, merci. = Hier, bitte, danke. ~ «Voilà» sagst du, wenn du etwas hinreichst.
- Je paie avec le carte. = Ich bezahle mit der Karte. ~ Es heisst «par carte», und «carte» ist weiblich.
E: Merci et bonne journée ! = Danke und einen schönen Tag!
@restaurant|A1|Im Restaurant|utensils|Kellnerin in einem Bistro in Lyon
C: Bonsoir, vous avez réservé ? = Guten Abend, haben Sie reserviert?
+ Oui, au nom de Keller. = Ja, auf den Namen Keller. ~ «Au nom de» heisst auf den Namen.
+ Non, vous avez une table pour deux ? = Nein, haben Sie einen Tisch für zwei? ~ Freundlich nachgefragt.
- Oui, je suis réservé. = Ja, ich bin zurückhaltend. ~ «Je suis réservé» beschreibt deinen Charakter. Richtig ist «j'ai réservé».
C: Voici la carte. Vous désirez une entrée ? = Hier ist die Karte. Möchten Sie eine Vorspeise?
+ Je vais prendre la soupe du jour. = Ich nehme die Tagessuppe. ~ «Je vais prendre» ist beim Bestellen sehr üblich.
+ Non merci, juste un plat. = Nein danke, nur einen Hauptgang. ~ «Le plat» ist der Hauptgang.
- L'entrée est à gauche. = Der Eingang ist links. ~ «Entrée» heisst Eingang, im Restaurant aber Vorspeise.
C: Et comme boisson ? = Und zu trinken?
+ Une carafe d'eau, s'il vous plaît. = Eine Karaffe Wasser, bitte. ~ Leitungswasser ist in Frankreich gratis.
+ Un verre de vin rouge, s'il vous plaît. = Ein Glas Rotwein, bitte. ~ Nach «verre» steht «de».
- Un verre du vin rouge. = Ein Glas vom Rotwein. ~ Nach Mengenangaben steht «de»: un verre de vin.
C: Tout s'est bien passé ? = War alles in Ordnung?
+ C'était délicieux. L'addition, s'il vous plaît ! = Es war köstlich. Die Rechnung, bitte! ~ Ein perfekter Abschluss.
- Oui, la facture, s'il te plaît. = Ja, die Rechnung, bitte. ~ Im Restaurant heisst es «l'addition», und du bleibst bei «vous».
E: Avec plaisir. À bientôt ! = Sehr gern. Bis bald!
@gare|A1|Am Bahnhof|train-front|Mitarbeiterin am Schalter in Genf
C: Bonjour, je peux vous aider ? = Guten Tag, kann ich Ihnen helfen?
+ Je voudrais un billet pour Lyon, s'il vous plaît. = Ich hätte gern ein Billett nach Lyon, bitte. ~ Das Ziel steht mit «pour».
- Je voudrais un billet en Lyon. = Ich möchte ein Billett in Lyon. ~ Ein Billett ist «pour» einen Ort. «En» steht vor Ländern.
C: Aller simple ou aller-retour ? = Einfach oder hin und zurück?
+ Un aller-retour, s'il vous plaît. = Hin und zurück, bitte. ~ «Aller-retour» heisst wörtlich hingehen-zurückkommen.
+ Un aller simple, s'il vous plaît. = Einfach, bitte. ~ Also nur die Hinfahrt.
- Simple, c'est facile. = Einfach, das ist leicht. ~ Gefragt ist nach der Art des Billetts.
C: Vous partez quand ? = Wann fahren Sie?
+ Demain matin, vers neuf heures. = Morgen früh, gegen neun Uhr. ~ «Vers» heisst ungefähr um.
- Hier matin. = Gestern Morgen. ~ «Hier» heisst gestern. Morgen heisst «demain».
C: Il y a un train à neuf heures douze, voie quatre. = Es gibt einen Zug um 9.12 Uhr, Gleis vier.
+ Parfait, je le prends. = Perfekt, den nehme ich. ~ «Le» ersetzt «le train».
+ Est-ce que c'est direct ? = Ist er direkt? ~ Praktische Nachfrage.
- Je prends lui. = Ich nehme ihm. ~ Das Pronomen steht vor dem Verb: je le prends.
E: Voilà votre billet. Bon voyage ! = Hier ist Ihr Billett. Gute Reise!
@hotel|A2|Im Hotel|bed-double|Rezeptionistin in Annecy
C: Bonsoir, bienvenue ! Vous avez une réservation ? = Guten Abend, willkommen! Haben Sie eine Reservation?
+ Oui, j'ai réservé une chambre pour deux nuits. = Ja, ich habe ein Zimmer für zwei Nächte reserviert. ~ «Pour» nennt die geplante Dauer.
- Oui, j'ai réservé une chambre depuis deux nuits. = Ja, ich habe seit zwei Nächten ein Zimmer reserviert. ~ «Depuis» heisst seit. Für eine geplante Dauer steht «pour».
C: Le petit-déjeuner est servi de sept à dix heures. = Frühstück gibt es von sieben bis zehn Uhr.
+ Très bien. Il est compris dans le prix ? = Sehr gut. Ist es im Preis inbegriffen? ~ «Compris» heisst hier inbegriffen.
- Je suis petit-déjeuner. = Ich bin Frühstück. ~ Du «nimmst» das Frühstück: prendre le petit-déjeuner.
C: Oui, tout est compris. Autre chose ? = Ja, alles ist inbegriffen. Sonst noch etwas?
+ Le chauffage ne marche pas dans ma chambre. = Die Heizung funktioniert in meinem Zimmer nicht. ~ «Marcher» heisst auch funktionieren.
+ Quel est le mot de passe du Wi-Fi ? = Wie lautet das WLAN-Passwort? ~ «Mot de passe» ist das Passwort.
- Le chauffage ne va à pied. = Die Heizung geht nicht zu Fuss. ~ Für Geräte sagst du «ne marche pas».
C: Je m'en occupe tout de suite. = Ich kümmere mich sofort darum.
+ Merci, c'est gentil. = Danke, das ist nett. ~ Freundlich und natürlich.
- De rien. = Gern geschehen. ~ «De rien» antwortet man auf ein Danke. Hier bedankst du dich.
E: Passez une excellente soirée. = Ich wünsche Ihnen einen wunderbaren Abend.
@achats|A1|Beim Einkaufen|shopping-bag|Verkäuferin in einer Boutique
C: Bonjour, vous cherchez quelque chose ? = Guten Tag, suchen Sie etwas?
+ Je cherche une veste noire. = Ich suche eine schwarze Jacke. ~ Die Farbe steht hinter dem Nomen und wird angeglichen.
+ Non merci, je regarde. = Nein danke, ich schaue nur. ~ So lehnst du höflich ab.
- Je cherche une noir veste. = Ich suche eine schwarze Jacke. ~ Farben stehen hinter dem Nomen: une veste noire.
C: Quelle taille faites-vous ? = Welche Grösse haben Sie?
+ Je fais du trente-huit. = Ich habe Grösse 38. ~ Kleidergrössen nennst du mit «faire du».
- Je suis trente-huit ans. = Ich bin 38 Jahre. ~ Gefragt ist die Kleidergrösse: je fais du trente-huit.
C: La cabine est au fond. Alors, ça va ? = Die Kabine ist hinten. Und, passt es?
+ C'est un peu grand. Vous avez plus petit ? = Es ist etwas gross. Haben Sie es kleiner? ~ «Plus petit» heisst kleiner.
+ Oui, elle me va bien. Je la prends. = Ja, sie steht mir gut. Ich nehme sie. ~ «La» ersetzt «la veste».
- Oui, je vais bien, merci. = Ja, mir geht es gut, danke. ~ «Ça va ?» fragt hier, ob die Jacke passt.
C: Vous payez comment ? = Wie bezahlen Sie?
+ Par carte, s'il vous plaît. = Mit Karte, bitte. ~ Kurz und richtig.
- Merci, et vous ? = Danke, und Sie? ~ Gefragt ist nach der Zahlungsart.
E: Merci, à bientôt ! = Danke, bis bald!
@medecin|A2|Beim Arzt|stethoscope|Ärztin in Lausanne
C: Bonjour, qu'est-ce qui vous amène ? = Guten Tag, was führt Sie zu mir?
+ J'ai mal à la gorge depuis trois jours. = Ich habe seit drei Tagen Halsschmerzen. ~ «Avoir mal à» und «depuis» im Präsens.
- Je suis mal à la gorge. = Ich bin schlecht am Hals. ~ Schmerzen «hat» man: j'ai mal à la gorge.
C: Vous avez de la fièvre ? = Haben Sie Fieber?
+ Oui, un peu, surtout le soir. = Ja, ein wenig, vor allem abends. ~ Gute genaue Angabe.
+ Non, je n'ai pas de fièvre. = Nein, ich habe kein Fieber. ~ Nach «pas» steht «de».
- Non, je n'ai pas de la fièvre. = Nein, ich habe kein Fieber. ~ Nach «pas» wird «de la» zu «de».
C: Je vais vous examiner. Vous prenez des médicaments ? = Ich werde Sie untersuchen. Nehmen Sie Medikamente?
+ Non, je n'en prends pas. = Nein, ich nehme keine. ~ «En» ersetzt «des médicaments».
- Non, je ne les en prends. = Nein, ich nehme. ~ Hier genügt «en» mit voller Verneinung: je n'en prends pas.
C: Reposez-vous et buvez beaucoup d'eau. = Ruhen Sie sich aus und trinken Sie viel Wasser.
+ D'accord. Est-ce que je peux travailler ? = In Ordnung. Darf ich arbeiten? ~ Sinnvolle Rückfrage.
+ Merci, docteur. = Danke, Frau Doktor. ~ Ärztinnen und Ärzte spricht man mit «docteur» an.
- Je bois beaucoup de l'eau. = Ich trinke viel Wasser. ~ Nach «beaucoup» steht «d'eau».
E: Soignez-vous bien ! = Gute Besserung!
@rencontre|A1|Neue Menschen kennenlernen|users|Gast auf einer Party
C: Salut ! Moi, c'est Camille. Et toi ? = Hallo! Ich bin Camille. Und du?
+ Salut, moi, c'est Léa. Enchantée ! = Hallo, ich bin Léa. Freut mich! ~ «Moi, c'est …» klingt locker und natürlich.
+ Je m'appelle Léa. = Ich heisse Léa. ~ Immer richtig.
- Je m'appelle est Léa. = Ich heisse ist Léa. ~ «Je m'appelle» ist schon vollständig, ohne «est».
C: Tu viens d'où ? = Woher kommst du?
+ Je viens de Suisse, de Zurich. = Ich komme aus der Schweiz, aus Zürich. ~ Herkunft mit «venir de».
- Je viens en Suisse. = Ich komme in die Schweiz. ~ «Aus» heisst «de»: je viens de Suisse.
C: Cool ! Tu fais quoi dans la vie ? = Cool! Was machst du beruflich?
+ Je suis graphiste. = Ich bin Grafikerin. ~ Berufe stehen ohne Artikel.
+ Je travaille dans une agence. = Ich arbeite in einer Agentur. ~ Auch eine gute Antwort.
- Je fais la vaisselle. = Ich mache den Abwasch. ~ «Dans la vie» fragt nach dem Beruf.
C: On se tutoie, hein ? Tu veux boire un verre ? = Wir duzen uns, ja? Willst du etwas trinken?
+ Oui, avec plaisir ! = Ja, sehr gern! ~ Die klassische Zusage.
+ Non merci, j'ai déjà un verre. = Nein danke, ich habe schon ein Glas. ~ Höflich abgelehnt.
- Oui, je bois le verre. = Ja, ich trinke das Glas. ~ Besser «avec plaisir». «Boire un verre» heisst etwas trinken gehen.
E: Super, viens, je te présente mes amis ! = Super, komm, ich stelle dir meine Freunde vor!
@smalltalk|A2|Small Talk|message-circle|Nachbarin im Treppenhaus
C: Bonjour ! Quel temps, aujourd'hui ! = Guten Tag! Was für ein Wetter heute!
+ Oui, il pleut des cordes ! = Ja, es regnet in Strömen! ~ Eine schöne Redewendung.
+ Oui, quelle chaleur ! = Ja, was für eine Hitze! ~ Ausruf mit «quel/quelle».
- Oui, il est dix heures. = Ja, es ist zehn Uhr. ~ «Temps» meint hier das Wetter, nicht die Uhrzeit.
C: Vous êtes partie en vacances cet été ? = Waren Sie diesen Sommer in den Ferien?
+ Oui, je suis allée en Bretagne. = Ja, ich war in der Bretagne. ~ «Aller» steht mit «être».
+ Non, je suis restée ici. = Nein, ich bin hiergeblieben. ~ «Rester» steht mit «être».
- Oui, j'ai allé en Bretagne. = Ja, ich war in der Bretagne. ~ «Aller» bildet das Passé composé mit «être».
C: Ah, la Bretagne, j'adore ! C'était comment ? = Ah, die Bretagne, ich liebe sie! Wie war es?
+ C'était magnifique, et on a très bien mangé. = Es war wunderschön, und wir haben sehr gut gegessen. ~ Imparfait für die Beschreibung, Passé composé fürs Ereignis.
- C'est été beau. = Es ist schön gewesen. ~ Für Beschreibungen: c'était beau.
C: Bon, je dois filer. Bonne journée ! = So, ich muss los. Schönen Tag!
+ Merci, vous aussi ! = Danke, Ihnen auch! ~ So gibst du den Wunsch zurück.
- Bonne nuit ! = Gute Nacht! ~ «Bonne nuit» sagt man nur vor dem Schlafengehen.
E: À bientôt dans l'escalier ! = Bis bald im Treppenhaus!
@entretien|B1|Bewerbungsgespräch|briefcase-business|Personalverantwortliche
C: Parlez-moi un peu de votre parcours. = Erzählen Sie mir etwas über Ihren Werdegang.
+ J'ai étudié le graphisme, puis j'ai travaillé trois ans en agence. = Ich habe Grafik studiert und dann drei Jahre in einer Agentur gearbeitet. ~ Klar gegliedert mit «puis».
- Je suis étudié le graphisme. = Ich bin Grafik studiert. ~ «Étudier» bildet die Vergangenheit mit «avoir».
C: Pourquoi souhaitez-vous rejoindre notre équipe ? = Warum möchten Sie zu unserem Team?
+ J'aimerais participer à des projets qui ont du sens. = Ich möchte an sinnvollen Projekten mitarbeiten. ~ Conditionnel und Relativsatz: sehr überzeugend.
- Parce que je veux de l'argent. = Weil ich Geld will. ~ Grammatisch richtig, aber im Gespräch ungeschickt.
C: Quelle est votre plus grande qualité ? = Was ist Ihre grösste Stärke?
+ Je suis organisée, même sous pression. = Ich bin organisiert, auch unter Druck. ~ «Même sous pression» macht es konkret.
+ Je m'adapte facilement. = Ich passe mich leicht an. ~ «S'adapter» ist reflexiv.
- Je suis plus grande que vous. = Ich bin grösser als Sie. ~ «Qualité» meint eine Stärke.
C: Et si un client refusait votre proposition ? = Und wenn ein Kunde Ihren Vorschlag ablehnen würde?
+ Je lui demanderais ce qui ne lui convient pas. = Ich würde ihn fragen, was ihm nicht passt. ~ Hypothetische Frage, Antwort im Conditionnel.
- Je le demanderai pourquoi. = Ich werde ihn fragen, warum. ~ «Demander à» verlangt «lui», und hier passt das Conditionnel.
E: Merci pour cet échange, nous vous recontacterons cette semaine. = Danke für das Gespräch, wir melden uns diese Woche bei Ihnen.
@paris|A2|Ferien in Paris|map-pin|Pariserin auf der Strasse
C: Vous avez l'air perdue. Je peux vous aider ? = Sie sehen verloren aus. Kann ich helfen?
+ Oui, je cherche le musée d'Orsay. = Ja, ich suche das Musée d'Orsay. ~ «Chercher» steht ohne Präposition.
- Oui, je cherche pour le musée. = Ja, ich suche nach dem Museum. ~ «Chercher» steht direkt: je cherche le musée.
C: C'est de l'autre côté de la Seine. Vous êtes à pied ? = Das ist auf der anderen Seite der Seine. Sind Sie zu Fuss?
+ Oui, c'est loin ? = Ja, ist es weit? ~ Kurze, natürliche Rückfrage.
+ Non, je prends le métro. = Nein, ich nehme die Métro. ~ «Métro» ist im Französischen männlich.
- Oui, j'ai deux pieds. = Ja, ich habe zwei Füsse. ~ «Être à pied» heisst zu Fuss unterwegs sein.
C: À pied, c'est quinze minutes. Traversez ce pont. = Zu Fuss sind es fünfzehn Minuten. Überqueren Sie diese Brücke.
+ Et après le pont, je tourne à droite ? = Und nach der Brücke biege ich rechts ab? ~ Wiederholen hilft beim Verstehen.
- Et après le pont, je tourne tout droit ? = Und nach der Brücke biege ich geradeaus ab? ~ «Tout droit» heisst geradeaus. Rechts heisst «à droite».
C: Exactement. Vous restez longtemps à Paris ? = Genau. Bleiben Sie lange in Paris?
+ Jusqu'à dimanche. Je voudrais tout voir ! = Bis Sonntag. Ich möchte alles sehen! ~ «Jusqu'à» heisst bis.
- Depuis dimanche prochain. = Seit nächstem Sonntag. ~ «Depuis» heisst seit. «Bis» heisst «jusqu'à».
E: Profitez-en bien ! = Geniessen Sie es!
@lausanne|A2|Alltag in Lausanne|mountain|Kollegin aus der Westschweiz
C: Salut ! On mange ensemble à midi ? = Hallo! Essen wir zusammen zu Mittag?
+ Volontiers ! On va où ? = Gern! Wohin gehen wir? ~ «Volontiers» hörst du in der Westschweiz ständig.
- Oui, je mange midi. = Ja, ich esse Mittag. ~ «À midi» braucht die Präposition.
C: Il y a un plat du jour à nonante-cinq… non, dix-neuf cinquante ! = Es gibt ein Tagesgericht für 95 … nein, 19.50!
+ Ouf, dix-neuf cinquante, ça va ! = Uff, 19.50, das geht! ~ «Nonante» ist die Westschweizer 90.
- Dix-neuf, c'est le soir. = 19, das ist am Abend. ~ Es geht um den Preis.
C: Après, je descends au bord du lac. Tu viens ? = Danach gehe ich runter an den See. Kommst du mit?
+ Je ne peux pas, j'ai une séance à quatorze heures. = Ich kann nicht, ich habe um 14 Uhr eine Sitzung. ~ «Une séance» ist in der Westschweiz üblich für Sitzung.
+ Oui, j'ai besoin d'air ! = Ja, ich brauche Luft! ~ «Avoir besoin de» heisst brauchen.
- Oui, je viens de. = Ja, ich komme aus. ~ Hier genügt «oui, je viens».
C: On prend le métro pour remonter ? = Nehmen wir die Métro wieder hoch?
+ Oui, ça monte trop ! = Ja, es geht zu steil hoch! ~ Ganz Lausanne liegt am Hang.
+ Non, marchons un peu. = Nein, gehen wir ein wenig zu Fuss. ~ Aufforderung in der Wir-Form.
- Non, j'ai déjà mangé le métro. = Nein, ich habe die Métro schon gegessen. ~ Die Métro «nimmt» man: prendre le métro.
E: Santé, et bon appétit ! = Zum Wohl und guten Appetit!
@fitness|A2|Fitnessstudio|dumbbell|Trainerin im Studio
C: Salut ! C'est ta première séance ? = Hallo! Ist das dein erstes Training?
+ Oui, je viens de m'inscrire. = Ja, ich habe mich gerade angemeldet. ~ «Venir de» und Infinitiv heisst gerade etwas getan haben.
+ Non, je m'entraîne depuis un an. = Nein, ich trainiere seit einem Jahr. ~ «S'entraîner» ist reflexiv.
- Oui, je viens s'inscrire. = Ja, ich komme sich anmelden. ~ Das Pronomen passt zur Person: m'inscrire.
C: Quel est ton objectif ? = Was ist dein Ziel?
+ Je voudrais être plus forte. = Ich möchte stärker werden. ~ Vergleich mit «plus».
+ Je veux améliorer mon endurance. = Ich will meine Ausdauer verbessern. ~ «L'endurance» ist die Ausdauer.
- Mon objectif est lundi. = Mein Ziel ist Montag. ~ Gefragt ist, was du erreichen willst.
C: Parfait. On commence par l'échauffement. = Perfekt. Wir beginnen mit dem Aufwärmen.
+ D'accord, combien de minutes ? = In Ordnung, wie viele Minuten? ~ «Combien de» vor Nomen.
- D'accord, combien minutes ? = In Ordnung, wie viele Minuten? ~ Nach «combien» fehlt «de».
C: Dix minutes. Tu as mal quelque part ? = Zehn Minuten. Tut dir etwas weh?
+ J'ai un peu mal au genou. = Mein Knie tut etwas weh. ~ à + le = au genou.
+ Non, tout va bien. = Nein, alles gut. ~ Kurz und richtig.
- J'ai mal à le genou. = Mein Knie tut weh. ~ «À» und «le» verschmelzen zu «au».
E: Allez, c'est parti ! = Los geht's!
@nutrition|A2|Sport und Ernährung|apple|Ernährungsberaterin
C: Qu'est-ce que vous mangez le matin ? = Was essen Sie am Morgen?
+ En général, du pain avec du fromage. = Normalerweise Brot mit Käse. ~ Teilungsartikel bei unbestimmter Menge.
+ Je ne mange rien le matin. = Ich esse morgens nichts. ~ «Ne … rien» heisst nichts.
- Je mange pain et fromage. = Ich esse Brot und Käse. ~ Es fehlt «du»: du pain et du fromage.
C: Et vous buvez assez d'eau ? = Und trinken Sie genug Wasser?
+ Pas assez, je crois. = Nicht genug, glaube ich. ~ Natürliche Kurzantwort.
+ Oui, environ deux litres par jour. = Ja, etwa zwei Liter pro Tag. ~ «Par jour» heisst pro Tag.
- Oui, assez de l'eau. = Ja, genug vom Wasser. ~ Nach «assez» steht «de» oder «d'».
C: Combien de fois par semaine faites-vous du sport ? = Wie oft pro Woche machen Sie Sport?
+ Trois fois par semaine. = Dreimal pro Woche. ~ «Fois» heisst Mal.
- Trois temps par semaine. = Drei Zeiten pro Woche. ~ «Mal» heisst «fois», nicht «temps».
C: Essayez de manger plus de légumes. = Versuchen Sie, mehr Gemüse zu essen.
+ Bonne idée, j'en achèterai demain. = Gute Idee, ich kaufe morgen welches. ~ «En» ersetzt «des légumes».
- Je vais y acheter. = Ich werde dort kaufen. ~ Für Mengen steht «en»: je vais en acheter.
E: Très bien, petit à petit ! = Sehr gut, Schritt für Schritt!
@amitie|B1|Freunde und Beziehungen|heart|Gute Freundin
C: Tu as une petite mine. Qu'est-ce qui se passe ? = Du siehst mitgenommen aus. Was ist los?
+ Je me suis disputée avec ma meilleure amie. = Ich habe mich mit meiner besten Freundin gestritten. ~ Reflexiv, also mit «être».
- J'ai me disputé avec mon amie. = Ich habe mich gestritten. ~ Reflexive Verben stehen mit «être»: je me suis disputée.
C: Ah mince. À cause de quoi ? = Oh je. Weswegen?
+ Elle m'a posé un lapin deux fois. = Sie hat mich zweimal versetzt. ~ Eine treffende Redewendung.
+ Elle ne répond plus à mes messages. = Sie antwortet nicht mehr auf meine Nachrichten. ~ «Ne … plus» heisst nicht mehr.
- Elle m'a donné un lapin. = Sie hat mir einen Hasen gegeben. ~ Die Wendung heisst «poser un lapin».
C: À ta place, je lui parlerais franchement. = An deiner Stelle würde ich offen mit ihr reden.
+ Tu as raison, mais j'ai peur qu'elle se fâche. = Du hast recht, aber ich fürchte, dass sie wütend wird. ~ Nach «avoir peur que» steht der Subjonctif.
- Tu es raison. = Du bist recht. ~ Recht «hat» man: tu as raison.
C: Si elle tient à toi, elle comprendra. = Wenn du ihr wichtig bist, wird sie es verstehen.
+ Merci, ça me fait du bien d'en parler. = Danke, es tut mir gut, darüber zu reden. ~ «En» ersetzt «de cela».
- Merci, je me sens bon. = Danke, ich fühle mich gut. ~ Es heisst «je me sens bien».
E: Je suis là si tu as besoin de moi. = Ich bin da, wenn du mich brauchst.
@agence|B1|Kreativagentur|pen-tool|Art Directorin
C: Alors, tu en es où avec la maquette ? = Also, wie weit bist du mit dem Layout?
+ La première version est prête, il me manque les photos. = Die erste Version ist fertig, mir fehlen noch die Fotos. ~ «Il me manque» heisst mir fehlt.
- Je suis au bureau. = Ich bin im Büro. ~ «Où en es-tu ?» fragt nach dem Stand, nicht nach dem Ort.
C: Le client trouve la typo trop sage. = Der Kunde findet die Schrift zu brav.
+ On pourrait essayer quelque chose de plus audacieux. = Wir könnten etwas Gewagteres ausprobieren. ~ Vorschlag im Conditionnel, «quelque chose de» + Adjektiv.
- On pourrait essayer quelque chose plus audacieux. = Wir könnten etwas Gewagteres probieren. ~ Nach «quelque chose» fehlt «de».
C: Et pour les couleurs ? = Und bei den Farben?
+ Je garderais le vert, mais en plus clair. = Ich würde das Grün behalten, aber heller. ~ Farbnuancen mit «en plus clair».
- Je garderais la verte, mais plus clair. = Ich würde die Grüne behalten. ~ Die Farbe als Nomen ist männlich: le vert.
C: Il nous faut ça pour jeudi. C'est faisable ? = Wir brauchen das bis Donnerstag. Ist das machbar?
+ Oui, à condition qu'on ait les photos demain. = Ja, vorausgesetzt, wir haben die Fotos morgen. ~ «À condition que» verlangt den Subjonctif.
+ Ce sera juste, mais on va y arriver. = Es wird knapp, aber wir schaffen das. ~ «Y arriver» heisst es schaffen.
- Oui, pendant jeudi. = Ja, während Donnerstag. ~ Die Frist steht mit «pour» oder «d'ici».
E: Génial, on fait un point demain matin. = Super, wir besprechen uns morgen früh.
@marketing|B2|Marketingmeeting|megaphone|Marketingleiterin
C: Les ventes stagnent depuis le printemps. Quelle est votre analyse ? = Die Verkäufe stagnieren seit dem Frühling. Wie ist Ihre Analyse?
+ À mon sens, notre message ne s'adresse plus à la bonne cible. = Meines Erachtens richtet sich unsere Botschaft nicht mehr an die richtige Zielgruppe. ~ «À mon sens» ist eine gute Alternative zu «à mon avis».
- Je pense que nous devions changer. = Ich denke, dass wir ändern mussten. ~ Bejahtes «penser que» steht hier mit dem Indikativ Präsens: nous devons changer.
C: Qu'est-ce qui vous fait dire cela ? = Was bringt Sie zu dieser Aussage?
+ Les données montrent que l'engagement a chuté chez les moins de trente ans. = Die Daten zeigen, dass das Engagement bei den unter 30-Jährigen eingebrochen ist. ~ Mit Zahlen belegt.
- Les données montre une baisse. = Die Daten zeigen einen Rückgang. ~ «Les données» ist Plural: montrent.
C: Certains diront que c'est une question de budget. = Manche werden sagen, das sei eine Frage des Budgets.
+ Certes, mais un budget plus élevé ne corrigerait pas un message flou. = Gewiss, aber ein höheres Budget würde eine unscharfe Botschaft nicht beheben. ~ Zugeständnis und Einwand: «certes, mais».
- Oui, mais ils sont tort. = Ja, aber sie sind unrecht. ~ Unrecht «hat» man: ils ont tort.
C: Que proposez-vous concrètement ? = Was schlagen Sie konkret vor?
+ Il faudrait que nous testions deux concepts auprès d'un petit groupe. = Wir sollten zwei Konzepte mit einer kleinen Gruppe testen. ~ «Il faudrait que» mit Subjonctif klingt diplomatisch.
- Il faudrait que nous testons deux concepts. = Wir sollten zwei Konzepte testen. ~ Nach «il faudrait que» steht der Subjonctif: testions.
E: Très convaincant. Préparez-moi une note d'ici vendredi. = Sehr überzeugend. Bereiten Sie mir bis Freitag eine Notiz vor.
@presentation|B2|Designprojekt präsentieren|presentation|Kundin
C: Nous sommes impatients de découvrir votre travail. = Wir sind gespannt auf Ihre Arbeit.
+ Merci. Je commencerai par rappeler les objectifs du projet. = Danke. Ich beginne damit, die Projektziele in Erinnerung zu rufen. ~ «Commencer par» heisst mit etwas beginnen.
- Merci, je commence à les objectifs. = Danke, ich beginne zu den Zielen. ~ Es heisst «commencer par».
C: Pourquoi avoir choisi un style aussi épuré ? = Warum haben Sie einen so reduzierten Stil gewählt?
+ Pour que le produit reste au centre de l'attention. = Damit das Produkt im Mittelpunkt bleibt. ~ «Pour que» verlangt den Subjonctif.
- Pour que le produit est au centre. = Damit das Produkt im Zentrum ist. ~ Nach «pour que» steht der Subjonctif: soit.
C: Nous craignons que ce soit un peu froid. = Wir fürchten, dass es etwas kühl wirkt.
+ Je comprends votre réserve ; les photographies apporteront de la chaleur. = Ich verstehe Ihre Bedenken; die Fotografien werden Wärme hineinbringen. ~ Erst Verständnis, dann Antwort.
- Mettez un pull. = Ziehen Sie einen Pullover an. ~ «Froid» meint hier die Wirkung des Designs.
C: Et si nous devions décliner l'identité en vidéo ? = Und wenn wir die Gestaltung auf Video übertragen müssten?
+ Cela a été prévu : le système s'adapte à tous les supports. = Das wurde eingeplant: Das System passt sich allen Medien an. ~ Sachliches Passiv im Passé composé.
- Cela a été prévue. = Das wurde vorgesehen. ~ «Cela» ist männlich: prévu.
E: Félicitations, vous nous avez convaincus. = Gratulation, Sie haben uns überzeugt.
@actualite|B2|Aktuelle Themen diskutieren|newspaper|Diskussionspartnerin
C: Faut-il interdire les téléphones à l'école ? Qu'en pensez-vous ? = Soll man Handys in der Schule verbieten? Was denken Sie?
+ J'y suis plutôt favorable, à condition que la règle soit claire. = Ich bin eher dafür, sofern die Regel klar ist. ~ «Favorable à» wird mit «y» ersetzt.
+ J'y suis opposée : mieux vaut éduquer qu'interdire. = Ich bin dagegen: Erziehen ist besser als verbieten. ~ «Mieux vaut … que …» ist eine starke Formel.
- Je suis favorable de cela. = Ich bin dafür. ~ Es heisst «favorable à».
C: Mais n'est-ce pas une atteinte à la liberté ? = Aber ist das nicht ein Eingriff in die Freiheit?
+ On peut le voir ainsi ; néanmoins, l'école pose déjà d'autres limites. = Man kann es so sehen; dennoch setzt die Schule schon andere Grenzen. ~ Zugeständnis, dann «néanmoins».
- Oui, néanmoins non. = Ja, dennoch nein. ~ Nach «néanmoins» braucht es ein Argument.
C: Les parents, eux, veulent pouvoir joindre leurs enfants. = Die Eltern wollen ihre Kinder erreichen können.
+ C'est compréhensible, bien qu'il existe d'autres moyens de le faire. = Das ist verständlich, obwohl es andere Möglichkeiten gibt. ~ «Bien que» mit Subjonctif: existe.
- C'est compréhensible, bien qu'il y a d'autres moyens. = Verständlich, obwohl es andere Mittel gibt. ~ Nach «bien que» steht der Subjonctif: il y ait.
C: Comment résumeriez-vous votre position ? = Wie würden Sie Ihre Position zusammenfassen?
+ En somme, je préfère un cadre clair à une interdiction totale. = Kurz gesagt ziehe ich einen klaren Rahmen einem totalen Verbot vor. ~ «En somme» leitet die Zusammenfassung ein.
- En somme, je préfère un cadre que une interdiction. = Kurz gesagt bevorzuge ich einen Rahmen. ~ Es heisst «préférer A à B».
E: Merci, c'était un échange très stimulant. = Danke, das war ein sehr anregendes Gespräch.`;
const pr = (s: string) => { const i = s.indexOf(" = "); return { fr: s.slice(0, i).trim(), de: s.slice(i + 3).trim() }; };
export const SCENARIOS: Scenario[] = RAW.trim().split(/\n(?=@)/).map((b) => {
  const [head, ...rest] = b.split("\n");
  const [id, level, title, icon, role] = head.slice(1).split("|");
  const s: Scenario = { id, level: level as Level, title, icon, role, turns: [], end: { fr: "", de: "" } };
  for (const l of rest) {
    if (l.startsWith("C: ")) s.turns.push({ c: pr(l.slice(3)), options: [] });
    else if (l.startsWith("E: ")) s.end = pr(l.slice(3));
    else { const [a, why] = l.slice(2).split(" ~ "); s.turns.at(-1)!.options.push({ ...pr(a), ok: l[0] === "+", why }); }
  }
  return s;
});
