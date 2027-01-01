import type { Level, ListeningItem, Story } from "@/lib/types";
// @id|Niveau|Art|Titel|Deutsch   Sprecher: fr = de   ?Frage|A|B|C|richtiger Index|Erklärung   K: Schlüsselwörter für die Zusammenfassung
const RAW = `
@boulangerie|A1|Dialog|À la boulangerie|In der Bäckerei
Vendeuse: Bonjour, madame ! Vous désirez ? = Guten Tag! Was möchten Sie?
Cliente: Bonjour ! Je voudrais deux baguettes, s'il vous plaît. = Guten Tag! Ich hätte gern zwei Baguettes, bitte.
Vendeuse: Voilà. Et avec ça ? = Bitte sehr. Und dazu?
Cliente: Trois croissants et une tarte aux pommes. = Drei Croissants und einen Apfelkuchen.
Vendeuse: La grande ou la petite ? = Den grossen oder den kleinen?
Cliente: La petite. Nous sommes seulement deux. = Den kleinen. Wir sind nur zu zweit.
Vendeuse: Très bien. Ça fait douze euros. = Sehr gut. Das macht zwölf Euro.
Cliente: Je peux payer par carte ? = Kann ich mit Karte bezahlen?
Vendeuse: Bien sûr. Merci, et bonne journée ! = Natürlich. Danke und einen schönen Tag!
?Wie viele Croissants kauft die Kundin?|zwei|drei|zwölf|1|«Trois croissants» sind drei Croissants.
?Welchen Kuchen nimmt sie?|den kleinen|den grossen|gar keinen|0|Sie sagt «la petite», weil sie nur zu zweit sind.
?Wie bezahlt sie?|bar|mit Karte|mit dem Handy|1|«Par carte» heisst mit Karte.
K: baguettes, croissants, tarte, douze euros, carte
@message|A1|Sprachnachricht|Un message de Hugo|Eine Nachricht von Hugo
Hugo: Salut Nina, c'est Hugo ! = Hallo Nina, hier ist Hugo!
Hugo: Je suis à la gare de Lausanne. = Ich bin am Bahnhof Lausanne.
Hugo: Mon train a vingt minutes de retard. = Mein Zug hat zwanzig Minuten Verspätung.
Hugo: J'arrive donc à Genève à dix-neuf heures, pas à dix-huit heures quarante. = Ich komme also um 19 Uhr in Genf an, nicht um 18.40 Uhr.
Hugo: On se retrouve directement au restaurant ? = Treffen wir uns direkt im Restaurant?
Hugo: Je mets une veste rouge, comme ça tu me vois tout de suite. = Ich ziehe eine rote Jacke an, so siehst du mich sofort.
Hugo: Ah, et j'ai très faim ! À tout à l'heure ! = Ah, und ich habe grossen Hunger! Bis nachher!
?Wo ist Hugo?|in Genf|in Lausanne am Bahnhof|im Restaurant|1|«Je suis à la gare de Lausanne.»
?Wann kommt er in Genf an?|18.40 Uhr|19 Uhr|20 Uhr|1|Mit zwanzig Minuten Verspätung ist er um 19 Uhr da.
?Woran erkennt Nina ihn?|an der roten Jacke|am Hut|am Koffer|0|«Une veste rouge» ist eine rote Jacke.
K: gare, retard, dix-neuf heures, restaurant, veste rouge
@dimanche|A1|Monolog|Mon dimanche|Mein Sonntag
Léa: Le dimanche, je me lève à neuf heures. = Am Sonntag stehe ich um neun Uhr auf.
Léa: Je bois un café et je lis le journal. = Ich trinke einen Kaffee und lese die Zeitung.
Léa: À midi, je mange chez mes parents. = Am Mittag esse ich bei meinen Eltern.
Léa: Mon père prépare toujours du poisson. = Mein Vater macht immer Fisch.
Léa: L'après-midi, s'il fait beau, nous marchons au bord du lac. = Am Nachmittag spazieren wir bei schönem Wetter am See.
Léa: S'il pleut, nous jouons aux cartes. = Wenn es regnet, spielen wir Karten.
Léa: Le soir, je rentre chez moi et je prépare mon sac pour lundi. = Am Abend gehe ich nach Hause und packe meine Tasche für Montag.
?Wer kocht am Sonntag?|Léa|ihr Vater|ihre Mutter|1|«Mon père prépare toujours du poisson.»
?Was machen sie bei Regen?|Karten spielen|einen Film schauen|schlafen|0|«Nous jouons aux cartes.»
?Was macht Léa am Abend?|Sie geht aus.|Sie packt ihre Tasche.|Sie liest Zeitung.|1|Sie bereitet die Tasche für Montag vor.
K: neuf heures, parents, poisson, lac, cartes
@appartement|A2|Dialog|La visite de l'appartement|Die Wohnungsbesichtigung
Agent: Bonjour, entrez, je vous en prie. Voici l'appartement dont je vous ai parlé au téléphone. = Guten Tag, kommen Sie bitte herein. Das ist die Wohnung, von der ich Ihnen am Telefon erzählt habe.
Clara: Merci. Oh, le salon est vraiment clair ! = Danke. Oh, das Wohnzimmer ist wirklich hell!
Agent: Oui, il y a trois grandes fenêtres et le soleil entre l'après-midi. = Ja, es gibt drei grosse Fenster, und am Nachmittag kommt die Sonne herein.
Clara: Et la cuisine ? Elle est équipée ? = Und die Küche? Ist sie ausgestattet?
Agent: Elle a été refaite l'année dernière. Le four et le lave-vaisselle sont neufs. = Sie wurde letztes Jahr erneuert. Backofen und Geschirrspüler sind neu.
Clara: Très bien. Est-ce que le quartier est calme ? = Sehr gut. Ist das Quartier ruhig?
Agent: La rue est calme, mais il y a une école en face. Le matin, vous entendrez les enfants. = Die Strasse ist ruhig, aber gegenüber ist eine Schule. Am Morgen werden Sie die Kinder hören.
Clara: Ça ne me dérange pas, je pars tôt. Et le loyer ? = Das stört mich nicht, ich gehe früh aus dem Haus. Und die Miete?
Agent: Il est de mille huit cents francs par mois, charges comprises. = Sie beträgt 1800 Franken im Monat, Nebenkosten inbegriffen.
Clara: C'est un peu plus que ce que j'avais prévu. Je peux réfléchir jusqu'à demain ? = Das ist etwas mehr, als ich geplant hatte. Kann ich bis morgen überlegen?
Agent: Bien sûr, mais ne tardez pas trop, deux autres personnes viennent ce soir. = Natürlich, aber warten Sie nicht zu lange, heute Abend kommen zwei weitere Personen.
?Was wurde letztes Jahr erneuert?|das Bad|die Küche|die Fenster|1|«Elle a été refaite l'année dernière» bezieht sich auf die Küche.
?Was hört man am Morgen?|den Verkehr|die Züge|die Kinder|2|Gegenüber liegt eine Schule.
?Was hält Clara vom Preis?|Er ist etwas höher als geplant.|Er ist sehr tief.|Er ist ihr egal.|0|«Un peu plus que ce que j'avais prévu.»
K: salon clair, cuisine, école, loyer, réfléchir
@vacances|A2|Monolog|Des vacances ratées ?|Missglückte Ferien?
Marc: L'été dernier, nous avons décidé de faire du camping en Bretagne. = Letzten Sommer haben wir beschlossen, in der Bretagne zu campen.
Marc: Le premier jour, il faisait un temps magnifique et nous avons nagé jusqu'au soir. = Am ersten Tag war das Wetter herrlich, und wir sind bis zum Abend geschwommen.
Marc: Mais pendant la nuit, le vent est devenu très fort. = Aber in der Nacht wurde der Wind sehr stark.
Marc: Vers trois heures, notre tente s'est envolée ! = Gegen drei Uhr flog unser Zelt davon!
Marc: Nous étions sous la pluie, avec nos sacs de couchage mouillés. = Wir standen im Regen mit unseren nassen Schlafsäcken.
Marc: Heureusement, une vieille dame qui habitait près du camping nous a vus. = Zum Glück hat uns eine alte Dame gesehen, die neben dem Campingplatz wohnte.
Marc: Elle nous a donné des serviettes, du thé chaud et une chambre pour la nuit. = Sie gab uns Handtücher, heissen Tee und ein Zimmer für die Nacht.
Marc: Finalement, nous sommes restés une semaine chez elle. = Am Ende sind wir eine Woche bei ihr geblieben.
Marc: Elle nous a appris à faire les vraies crêpes bretonnes. = Sie hat uns beigebracht, echte bretonische Crêpes zu machen.
Marc: Depuis, nous lui écrivons chaque année à Noël. = Seither schreiben wir ihr jedes Jahr zu Weihnachten.
?Was passierte in der Nacht?|Das Zelt flog davon.|Das Auto ging kaputt.|Jemand wurde krank.|0|«Notre tente s'est envolée.»
?Wer half ihnen?|die Polizei|eine alte Dame|andere Camper|1|«Une vieille dame» wohnte in der Nähe.
?Wie lange blieben sie bei ihr?|eine Nacht|eine Woche|einen Monat|1|«Nous sommes restés une semaine chez elle.»
K: camping, vent, tente, vieille dame, crêpes
@radio|A2|Nachrichten|Les infos du matin|Die Morgennachrichten
Journaliste: Bonjour à tous, il est sept heures, voici les informations. = Guten Morgen allerseits, es ist sieben Uhr, hier sind die Nachrichten.
Journaliste: À cause de la neige, plusieurs routes sont fermées dans les Alpes ce matin. = Wegen des Schnees sind heute Morgen mehrere Strassen in den Alpen gesperrt.
Journaliste: La police conseille de prendre le train. = Die Polizei rät, den Zug zu nehmen.
Journaliste: À Lyon, une nouvelle bibliothèque ouvrira ses portes samedi. = In Lyon wird am Samstag eine neue Bibliothek eröffnet.
Journaliste: L'entrée sera gratuite pendant tout le mois. = Der Eintritt ist den ganzen Monat gratis.
Journaliste: En sport, l'équipe féminine a gagné son match hier soir, deux à un. = Zum Sport: Das Frauenteam hat gestern Abend sein Spiel zwei zu eins gewonnen.
Journaliste: Elle jouera la finale dans dix jours. = Es wird in zehn Tagen den Final spielen.
Journaliste: Enfin, la météo : il neigera encore en montagne, mais le soleil reviendra demain après-midi. = Zum Schluss das Wetter: In den Bergen schneit es weiter, aber morgen Nachmittag kehrt die Sonne zurück.
Journaliste: Il fera deux degrés à Grenoble et sept degrés à Lyon. = In Grenoble gibt es zwei Grad, in Lyon sieben.
Journaliste: Prochain rendez-vous à huit heures. Bonne journée ! = Die nächsten Nachrichten folgen um acht Uhr. Einen schönen Tag!
?Was rät die Polizei?|zu Hause zu bleiben|den Zug zu nehmen|langsam zu fahren|1|«La police conseille de prendre le train.»
?Was eröffnet am Samstag?|ein Museum|eine Bibliothek|ein Stadion|1|«Une nouvelle bibliothèque ouvrira ses portes.»
?Wann spielt das Team den Final?|morgen|am Samstag|in zehn Tagen|2|«Dans dix jours».
K: neige, routes fermées, bibliothèque, match, soleil
@metier|B1|Interview|Changer de vie à quarante ans|Mit vierzig neu anfangen
Animatrice: Bonjour Karim. Il y a trois ans, vous étiez encore comptable. Aujourd'hui, vous êtes boulanger. Qu'est-ce qui s'est passé ? = Guten Tag Karim. Vor drei Jahren waren Sie noch Buchhalter. Heute sind Sie Bäcker. Was ist passiert?
Karim: Bonjour. En fait, rien de spectaculaire. Je gagnais bien ma vie, mais je m'ennuyais. Le dimanche soir, j'avais mal au ventre en pensant au lundi. = Guten Tag. Eigentlich nichts Spektakuläres. Ich verdiente gut, aber ich langweilte mich. Am Sonntagabend hatte ich Bauchschmerzen, wenn ich an den Montag dachte.
Animatrice: Et pourquoi la boulangerie ? = Und warum die Bäckerei?
Karim: Quand j'étais enfant, mon grand-père faisait son pain lui-même. Cette odeur, je ne l'ai jamais oubliée. Alors, un jour, j'ai acheté de la farine et j'ai essayé. Le premier pain était dur comme une pierre ! = Als ich ein Kind war, machte mein Grossvater sein Brot selbst. Diesen Geruch habe ich nie vergessen. Also habe ich eines Tages Mehl gekauft und es versucht. Das erste Brot war steinhart!
Animatrice: Mais vous n'avez pas abandonné. = Aber Sie haben nicht aufgegeben.
Karim: Non. J'ai suivi une formation le soir pendant un an, tout en gardant mon travail. C'était épuisant, mais je me sentais vivant. = Nein. Ich habe ein Jahr lang abends eine Ausbildung gemacht und meine Arbeit behalten. Es war erschöpfend, aber ich fühlte mich lebendig.
Animatrice: Comment votre entourage a-t-il réagi ? = Wie hat Ihr Umfeld reagiert?
Karim: Ma femme m'a soutenu tout de suite. Mes parents, eux, étaient inquiets. Mon père m'a dit que je faisais une erreur. Aujourd'hui, il vient chercher son pain chaque matin et il ne paie jamais ! = Meine Frau hat mich sofort unterstützt. Meine Eltern waren besorgt. Mein Vater sagte mir, dass ich einen Fehler mache. Heute holt er jeden Morgen sein Brot und bezahlt nie!
Animatrice: Concrètement, à quoi ressemble votre journée ? = Wie sieht Ihr Tag konkret aus?
Karim: Je me lève à trois heures. C'est le plus difficile. Mais à midi, j'ai fini, et je peux aller chercher ma fille à l'école. Avant, je rentrais quand elle dormait déjà. = Ich stehe um drei Uhr auf. Das ist das Schwierigste. Aber am Mittag bin ich fertig und kann meine Tochter von der Schule abholen. Früher kam ich nach Hause, wenn sie schon schlief.
Animatrice: Et sur le plan financier ? = Und finanziell?
Karim: Je gagne moins, c'est vrai. Nous avons vendu la deuxième voiture et nous partons moins loin en vacances. Pourtant, je n'ai pas l'impression d'avoir perdu quelque chose. = Ich verdiene weniger, das stimmt. Wir haben das zweite Auto verkauft und fahren in den Ferien weniger weit weg. Trotzdem habe ich nicht das Gefühl, etwas verloren zu haben.
Animatrice: Quel conseil donneriez-vous à ceux qui hésitent ? = Welchen Rat würden Sie denen geben, die zögern?
Karim: De ne pas tout quitter du jour au lendemain. Essayez d'abord le week-end, parlez avec des gens du métier, faites vos comptes. Si l'envie est toujours là après un an, alors allez-y ! = Nicht von heute auf morgen alles aufzugeben. Versuchen Sie es zuerst am Wochenende, sprechen Sie mit Leuten aus dem Beruf, rechnen Sie alles durch. Wenn die Lust nach einem Jahr noch da ist, dann los!
?Warum wollte Karim den Beruf wechseln?|Er verdiente zu wenig.|Er langweilte sich.|Er wurde entlassen.|1|«Je gagnais bien ma vie, mais je m'ennuyais.»
?Wie machte er die Ausbildung?|tagsüber, ohne Arbeit|abends, neben der Arbeit|online in den Ferien|1|«Le soir pendant un an, tout en gardant mon travail.»
?Wie reagierte sein Vater zuerst?|begeistert|besorgt|gleichgültig|1|Er hielt es für einen Fehler.
?Was rät Karim?|sofort zu kündigen|erst in kleinen Schritten zu testen|auf die Familie zu hören|1|«Essayez d'abord le week-end.»
K: comptable, boulanger, formation, grand-père, conseil
@ecrans|B1|Mini-Podcast|Une semaine sans téléphone|Eine Woche ohne Handy
Inès: Bonjour et bienvenue dans ce nouvel épisode. Cette semaine, j'ai tenté une expérience : vivre sept jours sans mon téléphone. = Guten Tag und willkommen zu dieser neuen Folge. Diese Woche habe ich ein Experiment gewagt: sieben Tage ohne mein Handy leben.
Inès: Pourquoi ? Parce que j'ai découvert que je le regardais plus de cent fois par jour. Cent fois ! = Warum? Weil ich entdeckt habe, dass ich mehr als hundertmal am Tag draufschaute. Hundertmal!
Inès: Le premier jour a été le plus dur. Je le cherchais sans arrêt dans ma poche, comme un fantôme. = Der erste Tag war der härteste. Ich suchte es ständig in meiner Tasche, wie ein Phantom.
Inès: Dans le bus, je ne savais pas quoi faire de mes mains. Alors j'ai regardé les gens. Presque tous étaient penchés sur leur écran. = Im Bus wusste ich nicht, wohin mit meinen Händen. Also habe ich die Leute angeschaut. Fast alle waren über ihren Bildschirm gebeugt.
Inès: Le deuxième jour, je me suis perdue dans ma propre ville. Sans carte en ligne, j'ai dû demander mon chemin. = Am zweiten Tag habe ich mich in meiner eigenen Stadt verlaufen. Ohne Online-Karte musste ich nach dem Weg fragen.
Inès: Un monsieur très gentil m'a accompagnée jusqu'à la bonne rue, et nous avons parlé pendant dix minutes de son enfance au Portugal. = Ein sehr netter Herr hat mich bis zur richtigen Strasse begleitet, und wir haben zehn Minuten über seine Kindheit in Portugal geredet.
Inès: À partir du quatrième jour, quelque chose a changé. Je dormais mieux et je lisais avant de me coucher. = Ab dem vierten Tag hat sich etwas verändert. Ich schlief besser und las vor dem Zubettgehen.
Inès: Bien sûr, tout n'était pas parfait. J'ai raté l'anniversaire d'une amie, parce que je n'avais pas vu l'invitation. = Natürlich war nicht alles perfekt. Ich habe den Geburtstag einer Freundin verpasst, weil ich die Einladung nicht gesehen hatte.
Inès: Et au travail, mes collègues étaient un peu agacés, car j'étais difficile à joindre. = Und bei der Arbeit waren meine Kollegen etwas genervt, weil ich schwer erreichbar war.
Inès: Alors, est-ce que je vais continuer ? Non, pas complètement. Le téléphone reste un outil formidable. = Mache ich also weiter? Nein, nicht ganz. Das Handy bleibt ein grossartiges Werkzeug.
Inès: Mais j'ai pris deux décisions. Je ne l'emporte plus dans ma chambre, et je le laisse dans mon sac pendant les repas. = Aber ich habe zwei Entscheidungen getroffen. Ich nehme es nicht mehr mit ins Schlafzimmer, und während des Essens lasse ich es in der Tasche.
Inès: Ce n'est pas l'objet qui pose problème, c'est l'habitude. Et une habitude, ça se change. = Nicht der Gegenstand ist das Problem, sondern die Gewohnheit. Und eine Gewohnheit lässt sich ändern.
Inès: Et vous, pourriez-vous tenir une semaine ? Écrivez-moi. Une vraie lettre, si vous voulez ! = Und Sie, könnten Sie eine Woche durchhalten? Schreiben Sie mir. Einen echten Brief, wenn Sie wollen!
?Warum macht Inès das Experiment?|Ihr Handy war kaputt.|Sie schaute sehr oft darauf.|Ihre Freunde baten sie darum.|1|«Plus de cent fois par jour.»
?Was geschah am zweiten Tag?|Sie verlief sich.|Sie verpasste den Bus.|Sie schlief schlecht.|0|«Je me suis perdue dans ma propre ville.»
?Welche Folge hatte das Experiment für sie?|Sie schlief besser.|Sie arbeitete mehr.|Sie wurde krank.|0|Ab dem vierten Tag schlief sie besser.
?Was beschliesst sie?|nie mehr ein Handy zu benutzen|es nicht mehr ins Schlafzimmer zu nehmen|ein neues zu kaufen|1|«Je ne l'emporte plus dans ma chambre.»
K: téléphone, cent fois, perdue, dormir mieux, habitude
@velo|B2|Radiobeitrag|La ville à trente à l'heure|Tempo 30 in der Stadt
Journaliste: Faut-il limiter la vitesse à trente kilomètres à l'heure dans toute la ville ? La question divise les habitants, les commerçants et les élus. Reportage et débat. = Soll man die Geschwindigkeit in der ganzen Stadt auf 30 km/h begrenzen? Die Frage spaltet Bewohner, Geschäftsleute und Politiker. Reportage und Debatte.
Journaliste: Depuis deux ans, la mesure est testée dans trois quartiers du centre. Les premiers chiffres viennent d'être publiés, et ils sont plutôt encourageants. = Seit zwei Jahren wird die Massnahme in drei Quartieren des Zentrums getestet. Die ersten Zahlen wurden soeben veröffentlicht, und sie sind eher ermutigend.
Journaliste: Le nombre d'accidents graves aurait diminué d'un quart, et le bruit, mesuré la nuit, aurait nettement reculé. = Die Zahl der schweren Unfälle soll um ein Viertel gesunken sein, und der nachts gemessene Lärm soll deutlich zurückgegangen sein.
Journaliste: Pour en parler, j'ai à mes côtés Hélène Roux, urbaniste, et Didier Morel, qui dirige une entreprise de livraison. Hélène Roux, ces résultats vous surprennent-ils ? = Um darüber zu sprechen, sind Hélène Roux, Stadtplanerin, und Didier Morel, der ein Lieferunternehmen leitet, bei mir. Hélène Roux, überraschen Sie diese Ergebnisse?
Hélène: Pas vraiment. On sait depuis longtemps qu'une voiture qui roule moins vite s'arrête sur une distance beaucoup plus courte. Ce qui me frappe davantage, c'est le changement d'atmosphère. = Nicht wirklich. Man weiss seit Langem, dass ein langsameres Auto einen viel kürzeren Anhalteweg hat. Mehr beeindruckt mich die veränderte Atmosphäre.
Hélène: Les gens s'attardent, les enfants vont à l'école seuls, des terrasses ont ouvert là où personne n'aurait voulu s'asseoir auparavant. = Die Leute verweilen, Kinder gehen allein zur Schule, Terrassen sind dort entstanden, wo sich früher niemand hätte hinsetzen wollen.
Journaliste: Didier Morel, vous êtes beaucoup plus réservé. = Didier Morel, Sie sind viel zurückhaltender.
Didier: Je ne suis pas contre la sécurité, soyons clairs. Mais mes chauffeurs passent désormais plus de temps sur la route. Quinze minutes par tournée, cela paraît peu ; sur une année, c'est un poste à plein temps. = Ich bin nicht gegen Sicherheit, um es klar zu sagen. Aber meine Fahrer sind nun länger unterwegs. Fünfzehn Minuten pro Tour klingt nach wenig; über ein Jahr ist das eine Vollzeitstelle.
Didier: Qui va payer ? Le client, évidemment. Et ce sont toujours les petites entreprises qui absorbent le choc. = Wer wird das bezahlen? Der Kunde natürlich. Und es sind immer die kleinen Firmen, die den Schlag auffangen.
Hélène: Permettez-moi de nuancer. Une bonne partie du temps perdu en ville ne vient pas de la vitesse maximale, mais des feux et des bouchons. = Lassen Sie mich das differenzieren. Ein grosser Teil der verlorenen Zeit in der Stadt kommt nicht von der Höchstgeschwindigkeit, sondern von Ampeln und Staus.
Hélène: Or, à trente à l'heure, la circulation devient plus régulière. Dans les quartiers testés, la durée moyenne des trajets n'a augmenté que d'une minute. = Nun wird der Verkehr bei Tempo 30 gleichmässiger. In den getesteten Quartieren ist die durchschnittliche Fahrzeit nur um eine Minute gestiegen.
Didier: C'est une moyenne ! Aux heures creuses, quand nous livrons, la différence est bien plus importante. Encore faudrait-il que l'on nous consulte avant de décider. = Das ist ein Durchschnitt! Ausserhalb der Stosszeiten, wenn wir liefern, ist der Unterschied viel grösser. Man müsste uns überhaupt erst einmal fragen, bevor man entscheidet.
Journaliste: Sur ce point, la mairie reconnaît une erreur. L'adjointe aux transports admet que les professionnels auraient dû être associés plus tôt au projet. = In diesem Punkt räumt das Rathaus einen Fehler ein. Die Verantwortliche für Verkehr gibt zu, dass die Gewerbetreibenden früher hätten einbezogen werden müssen.
Journaliste: Elle propose désormais des aides pour remplacer les camionnettes par des vélos-cargos électriques. Une fausse bonne idée, Didier Morel ? = Sie schlägt nun Zuschüsse vor, um Lieferwagen durch elektrische Cargovelos zu ersetzen. Eine nur scheinbar gute Idee, Didier Morel?
Didier: Cela dépend. Pour des fleurs ou des médicaments, pourquoi pas. Pour une machine à laver, vous m'expliquerez comment faire ! = Das kommt darauf an. Für Blumen oder Medikamente, warum nicht. Bei einer Waschmaschine erklären Sie mir bitte, wie das gehen soll!
Hélène: Personne ne prétend que le vélo-cargo remplacera tout. L'idée est de combiner les moyens de transport, pas de les opposer. = Niemand behauptet, dass das Cargovelo alles ersetzen wird. Die Idee ist, Verkehrsmittel zu kombinieren, nicht sie gegeneinander auszuspielen.
Journaliste: Reste la question des habitants eux-mêmes. Selon un sondage récent, une courte majorité soutient l'extension de la mesure, mais beaucoup craignent que le trafic ne se déplace vers la périphérie. = Bleibt die Frage nach den Bewohnern selbst. Laut einer aktuellen Umfrage unterstützt eine knappe Mehrheit die Ausweitung der Massnahme, aber viele fürchten, dass sich der Verkehr an den Stadtrand verlagert.
Hélène: C'est une crainte légitime. Si l'on se contentait de protéger le centre, on ne ferait que déplacer le problème. C'est précisément pour cela qu'il faut agir à l'échelle de la ville entière. = Das ist eine berechtigte Sorge. Würde man sich damit begnügen, das Zentrum zu schützen, würde man das Problem nur verschieben. Genau deshalb muss man in der ganzen Stadt handeln.
Didier: Alors, qu'on le fasse progressivement, avec des exceptions pour ceux qui travaillent. Sans cela, vous perdrez le soutien des artisans. = Dann soll man es schrittweise tun, mit Ausnahmen für diejenigen, die arbeiten. Sonst verlieren Sie die Unterstützung des Gewerbes.
Journaliste: Voilà donc peut-être un début de compromis. Les citoyens auront le dernier mot : le vote est prévu au mois de juin. = Vielleicht ist das ja der Anfang eines Kompromisses. Die Bürger haben das letzte Wort: Die Abstimmung ist für Juni vorgesehen.
?Was zeigen die ersten Zahlen?|mehr Unfälle|weniger schwere Unfälle und weniger Lärm|keine Veränderung|1|«Aurait diminué d'un quart» und «le bruit aurait reculé».
?Was ist Didiers Hauptargument?|Die Massnahme kostet sein Unternehmen Zeit und Geld.|Velos sind gefährlich.|Die Zahlen sind gefälscht.|0|Fünfzehn Minuten pro Tour summieren sich.
?Wie erklärt Hélène den Zeitverlust in der Stadt?|durch die Höchstgeschwindigkeit|durch Ampeln und Staus|durch fehlende Parkplätze|1|«Mais des feux et des bouchons.»
?Was räumt die Stadtverwaltung ein?|Das Projekt war zu teuer.|Gewerbetreibende wurden zu spät einbezogen.|Die Messungen waren falsch.|1|«Auraient dû être associés plus tôt.»
?Warum will Hélène die ganze Stadt einbeziehen?|weil es billiger ist|damit sich der Verkehr nicht nur verlagert|weil das Gesetz es verlangt|1|«On ne ferait que déplacer le problème.»
K: vitesse, accidents, livraison, compromis, vote
@musee|B2|Diskussion|À qui appartient l'art ?|Wem gehört die Kunst?
Animateur: Bonsoir à toutes et à tous. Les musées devraient-ils être gratuits pour tout le monde ? Derrière cette question en apparence simple se cachent des choix de société. = Guten Abend allerseits. Sollten Museen für alle gratis sein? Hinter dieser scheinbar einfachen Frage verbergen sich gesellschaftliche Entscheidungen.
Animateur: Nos deux invités ne sont pas du même avis. Sophie Lambert est conservatrice dans un musée régional ; Youssef Benali est économiste de la culture. Sophie, commençons par vous. = Unsere beiden Gäste sind nicht derselben Meinung. Sophie Lambert ist Kuratorin in einem Regionalmuseum; Youssef Benali ist Kulturökonom. Sophie, beginnen wir mit Ihnen.
Sophie: Pour moi, la réponse est oui, sans hésiter. Les collections publiques ont été financées par la collectivité. Demander aux citoyens de payer pour voir ce qui leur appartient me semble contradictoire. = Für mich lautet die Antwort ohne Zögern ja. Die öffentlichen Sammlungen wurden von der Allgemeinheit finanziert. Von den Bürgern Geld zu verlangen, damit sie sehen, was ihnen gehört, erscheint mir widersprüchlich.
Sophie: Quand nous avons supprimé le prix d'entrée, le nombre de visiteurs a augmenté de moitié en six mois. = Als wir den Eintrittspreis abgeschafft haben, stieg die Besucherzahl innert sechs Monaten um die Hälfte.
Animateur: Youssef, difficile de contester un tel succès, non ? = Youssef, ein solcher Erfolg ist schwer zu bestreiten, oder?
Youssef: Je ne le conteste pas. Je m'interroge simplement sur ceux qui en profitent. Plusieurs études suggèrent que la gratuité attire surtout des gens qui allaient déjà au musée, et qui y vont plus souvent. = Ich bestreite ihn nicht. Ich frage mich nur, wer davon profitiert. Mehrere Studien legen nahe, dass Gratiseintritt vor allem Leute anzieht, die schon ins Museum gingen und nun öfter hingehen.
Youssef: Autrement dit, on fait un cadeau à un public plutôt aisé, avec l'argent de tous. Est-ce vraiment plus juste ? = Anders gesagt macht man einem eher wohlhabenden Publikum ein Geschenk mit dem Geld aller. Ist das wirklich gerechter?
Sophie: L'argument est sérieux, mais il oublie une chose : le prix n'est pas le seul obstacle. Beaucoup de gens pensent que le musée n'est pas fait pour eux. = Das Argument ist ernst zu nehmen, aber es vergisst eines: Der Preis ist nicht das einzige Hindernis. Viele Leute denken, das Museum sei nichts für sie.
Youssef: Là, nous sommes d'accord ! Mais justement, si l'obstacle est psychologique, supprimer le billet ne suffira pas. = Da sind wir uns einig! Aber genau deshalb wird es nicht genügen, das Ticket abzuschaffen, wenn das Hindernis psychologisch ist.
Sophie: Cela ne suffit pas, certes, mais cela ouvre la porte. Chez nous, des adolescents entrent désormais pour se réchauffer l'hiver. Ils viennent pour le chauffage et ils restent pour les tableaux. = Gewiss, es genügt nicht, aber es öffnet die Tür. Bei uns kommen nun Jugendliche herein, um sich im Winter aufzuwärmen. Sie kommen wegen der Heizung und bleiben wegen der Bilder.
Animateur: L'image est belle. Mais un musée coûte cher : il faut chauffer, surveiller, restaurer. Qui paie la différence ? = Das ist ein schönes Bild. Aber ein Museum kostet viel: Man muss heizen, bewachen, restaurieren. Wer bezahlt die Differenz?
Youssef: C'est tout le problème. Dans les petites villes, la billetterie ne représente parfois que dix pour cent du budget, et la gratuité est envisageable. Dans les grands musées touristiques, y renoncer serait une folie. = Genau das ist das Problem. In kleinen Städten macht der Ticketverkauf manchmal nur zehn Prozent des Budgets aus, da ist Gratiseintritt denkbar. In grossen Touristenmuseen wäre der Verzicht darauf ein Wahnsinn.
Youssef: Un touriste qui a payé son avion et son hôtel peut bien payer son billet. Je plaide donc pour une gratuité ciblée. = Ein Tourist, der Flug und Hotel bezahlt hat, kann auch sein Ticket bezahlen. Ich plädiere deshalb für einen gezielten Gratiseintritt.
Sophie: Ciblée, c'est-à-dire ? = Gezielt, das heisst?
Youssef: Gratuit pour les jeunes, pour les habitants et pour ceux qui ont de faibles revenus. Et l'argent ainsi économisé servirait à envoyer des médiateurs dans les écoles. = Gratis für Junge, für Einheimische und für Menschen mit kleinem Einkommen. Und mit dem so gesparten Geld würde man Kunstvermittler in die Schulen schicken.
Sophie: Je me méfie des guichets où il faut prouver qu'on est pauvre. C'est humiliant, et beaucoup préfèrent renoncer. La gratuité pour tous a le mérite de la simplicité. = Ich misstraue Schaltern, an denen man beweisen muss, dass man arm ist. Das ist demütigend, und viele verzichten lieber. Gratiseintritt für alle hat den Vorzug der Einfachheit.
Youssef: C'est juste, et je n'ai pas de solution parfaite. On pourrait imaginer un prix libre : chacun donne ce qu'il veut, sans se justifier. = Das stimmt, und ich habe keine perfekte Lösung. Man könnte sich einen freien Preis vorstellen: Jeder gibt, was er will, ohne sich zu rechtfertigen.
Sophie: Voilà une piste qui me plaît. Nous l'avons testée lors d'une exposition : la moyenne des dons a dépassé l'ancien tarif réduit. = Dieser Ansatz gefällt mir. Wir haben ihn bei einer Ausstellung getestet: Der durchschnittliche Betrag übertraf den früheren ermässigten Tarif.
Animateur: Comme quoi, la confiance peut rapporter. Pour finir, une phrase chacun : que faudrait-il changer en priorité ? = Vertrauen kann sich also auszahlen. Zum Schluss je ein Satz: Was müsste man zuerst ändern?
Sophie: Que les musées cessent d'intimider. Avec des bancs, des textes clairs, et le droit de parler à voix haute ! = Dass Museen aufhören, einzuschüchtern. Mit Bänken, klaren Texten und dem Recht, laut zu reden!
Youssef: Que l'on mesure enfin qui vient, et surtout qui ne vient pas. Sans cela, nous continuerons à débattre dans le vide. = Dass man endlich misst, wer kommt, und vor allem, wer nicht kommt. Sonst debattieren wir weiter ins Leere.
Animateur: Merci à tous les deux. Chers auditeurs, la prochaine fois qu'il pleut, poussez donc la porte d'un musée. = Danke euch beiden. Liebe Hörer, wenn es das nächste Mal regnet, öffnen Sie doch die Tür eines Museums.
?Womit begründet Sophie den Gratiseintritt?|Die Sammlungen gehören der Allgemeinheit.|Museen haben zu viel Geld.|Touristen wünschen es.|0|«Les collections publiques ont été financées par la collectivité.»
?Was wendet Youssef ein?|Die Besucherzahlen sinken.|Vor allem bisherige Besucher profitieren.|Museen sind überfüllt.|1|«La gratuité attire surtout des gens qui allaient déjà au musée.»
?Warum kommen die Jugendlichen zuerst?|wegen der Bilder|um sich aufzuwärmen|wegen der Schule|1|«Pour se réchauffer l'hiver.»
?Was stört Sophie an Ermässigungen?|Man muss seine Armut beweisen.|Sie sind zu teuer.|Niemand kennt sie.|0|«C'est humiliant, et beaucoup préfèrent renoncer.»
?Was ergab der Test mit freiem Preis?|Niemand gab etwas.|Die Leute gaben mehr als den ermässigten Tarif.|Es kamen weniger Leute.|1|«La moyenne des dons a dépassé l'ancien tarif réduit.»
K: gratuité, obstacle, budget, prix libre, confiance`;
export const LISTENING: ListeningItem[] = RAW.trim().split(/\n(?=@)/).map((b) => {
  const [head, ...rest] = b.split("\n");
  const [id, level, kind, title, de] = head.slice(1).split("|");
  const it: ListeningItem = { id, level: level as Level, kind, title, de, lines: [], questions: [], key: [] };
  for (const l of rest) {
    if (l.startsWith("?")) { const x = l.slice(1).split("|"); it.questions.push({ q: x[0], options: x.slice(1, -2), a: Number(x.at(-2)), why: x.at(-1)! }); }
    else if (l.startsWith("K: ")) it.key = l.slice(3).split(", ");
    else { const i = l.indexOf(": "); const k = l.indexOf(" = "); it.lines.push({ s: l.slice(0, i), fr: l.slice(i + 2, k), de: l.slice(k + 3) }); }
  }
  return it;
});
const P = (s: string) => s.split(" / ").map((x) => { const [fr, de] = x.split(" = "); return { fr, de }; });
export const STORIES: Story[] = [
  { id: "cle", level: "A1", title: "La clé bleue", de: "Der blaue Schlüssel", start: "a", nodes: {
    a: { text: P("Il est huit heures. Tu marches dans une petite rue de Paris. = Es ist acht Uhr. Du gehst durch eine kleine Strasse in Paris. / Devant une porte verte, il y a une clé bleue. = Vor einer grünen Tür liegt ein blauer Schlüssel. / La rue est calme. Tu regardes autour de toi. = Die Strasse ist ruhig. Du schaust dich um."), choices: [{ fr: "Je prends la clé.", de: "Ich nehme den Schlüssel.", to: "b" }, { fr: "Je frappe à la porte.", de: "Ich klopfe an die Tür.", to: "c" }] },
    b: { text: P("La clé est froide et lourde. = Der Schlüssel ist kalt und schwer. / Un petit papier dit : « Café Minuit, table sept ». = Auf einem Zettelchen steht: «Café Minuit, Tisch sieben». / Le café est au bout de la rue. = Das Café ist am Ende der Strasse."), choices: [{ fr: "Je vais au café.", de: "Ich gehe ins Café.", to: "d" }, { fr: "J'ouvre la porte verte avec la clé.", de: "Ich öffne die grüne Tür mit dem Schlüssel.", to: "e" }] },
    c: { text: P("Une vieille dame ouvre la porte. = Eine alte Dame öffnet die Tür. / « Enfin ! Vous avez trouvé ma clé ? » = «Endlich! Haben Sie meinen Schlüssel gefunden?» / Elle a un chat noir dans les bras. = Sie hat eine schwarze Katze im Arm."), choices: [{ fr: "Oui, madame, la voilà.", de: "Ja, hier ist er.", to: "f" }, { fr: "Non, mais je cherche avec vous.", de: "Nein, aber ich suche mit Ihnen.", to: "b" }] },
    d: { text: P("Au café, la table sept est libre. = Im Café ist Tisch sieben frei. / Le serveur sourit : « On vous attend depuis longtemps. » = Der Kellner lächelt: «Man wartet schon lange auf Sie.» / Il pose un chocolat chaud et une lettre devant toi. = Er stellt eine heisse Schokolade und einen Brief vor dich. / Dans la lettre, il y a une invitation pour une fête ce soir. = Im Brief ist eine Einladung zu einem Fest heute Abend."), end: "Du hast den geheimen Gast des Abends gespielt." },
    e: { text: P("Derrière la porte, il y a un grand jardin. = Hinter der Tür liegt ein grosser Garten. / Des enfants jouent, et un homme joue de la guitare. = Kinder spielen, und ein Mann spielt Gitarre. / « Bienvenue ! Ici, tout le monde peut entrer. » = «Willkommen! Hier darf jeder hereinkommen.» / Tu restes jusqu'à minuit. = Du bleibst bis Mitternacht."), end: "Du hast den versteckten Garten entdeckt." },
    f: { text: P("La dame est très heureuse. = Die Dame ist sehr glücklich. / « Merci ! Vous aimez la tarte aux pommes ? » = «Danke! Mögen Sie Apfelkuchen?» / Vous mangez ensemble dans sa cuisine. = Ihr esst zusammen in ihrer Küche. / Le chat noir dort sur tes genoux. = Die schwarze Katze schläft auf deinem Schoss."), end: "Du hast eine neue Freundschaft geschlossen." },
  } },
  { id: "train", level: "A2", title: "Le train de nuit", de: "Der Nachtzug", start: "a", nodes: {
    a: { text: P("Tu as pris le train de nuit pour Nice. = Du hast den Nachtzug nach Nizza genommen. / Il était presque minuit quand quelqu'un a frappé à ta porte. = Es war fast Mitternacht, als jemand an deine Tür klopfte. / Un jeune homme était là, très inquiet : « J'ai perdu mon violon ! » = Ein junger Mann stand da, sehr besorgt: «Ich habe meine Geige verloren!»"), choices: [{ fr: "Je vais vous aider à le chercher.", de: "Ich helfe Ihnen beim Suchen.", to: "b" }, { fr: "Avez-vous parlé au contrôleur ?", de: "Haben Sie mit dem Kontrolleur gesprochen?", to: "c" }] },
    b: { text: P("Vous avez traversé trois voitures. Tout le monde dormait. = Ihr seid durch drei Wagen gegangen. Alle schliefen. / Dans la dernière voiture, vous avez entendu de la musique. = Im letzten Wagen habt ihr Musik gehört. / La porte était fermée, mais il y avait de la lumière. = Die Tür war geschlossen, aber es brannte Licht."), choices: [{ fr: "On devrait frapper doucement.", de: "Wir sollten leise klopfen.", to: "d" }, { fr: "J'ouvre la porte sans attendre.", de: "Ich öffne die Tür, ohne zu warten.", to: "e" }] },
    c: { text: P("Le contrôleur vous a écoutés en souriant. = Der Kontrolleur hat euch lächelnd zugehört. / « Un violon ? Une petite fille l'a trouvé sur le quai. » = «Eine Geige? Ein kleines Mädchen hat sie auf dem Perron gefunden.» / « Elle voyage avec sa grand-mère, dans la dernière voiture. » = «Sie reist mit ihrer Grossmutter im letzten Wagen.»"), choices: [{ fr: "Allons-y tout de suite !", de: "Gehen wir sofort hin!", to: "d" }] },
    d: { text: P("Une petite fille a ouvert, le violon dans les mains. = Ein kleines Mädchen öffnete, die Geige in den Händen. / « Je voulais seulement l'essayer », a-t-elle dit. = «Ich wollte sie nur ausprobieren», sagte sie. / Le jeune homme s'est assis et lui a montré comment tenir l'instrument. = Der junge Mann setzte sich und zeigte ihr, wie man das Instrument hält. / Quand le soleil s'est levé sur la mer, elle jouait sa première mélodie. = Als die Sonne über dem Meer aufging, spielte sie ihre erste Melodie."), end: "Eine Reise, die mit Musik endet." },
    e: { text: P("Tu as ouvert la porte et tu as fait peur à tout le monde ! = Du hast die Tür geöffnet und alle erschreckt! / Une petite fille a laissé tomber le violon, mais sa grand-mère l'a rattrapé. = Ein kleines Mädchen liess die Geige fallen, aber die Grossmutter fing sie auf. / Après un long silence, ils ont tous commencé à rire. = Nach langem Schweigen fingen alle an zu lachen. / Le lendemain, à Nice, vous avez pris le petit-déjeuner ensemble. = Am nächsten Tag habt ihr in Nizza zusammen gefrühstückt."), end: "Ein Schreck, vier neue Bekanntschaften." },
  } },
];
