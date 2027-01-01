# Parlé

Französisch lernen, von den ersten Worten bis B2. Oberfläche auf Deutsch, läuft im Browser.

## Starten

Doppelklick auf **Parlé starten.command**. Der Browser öffnet http://localhost:4310. Das Fenster bleibt offen, solange du lernst. Sperrt macOS die Datei beim ersten Mal: Rechtsklick, dann Öffnen.

Im Terminal: `npm ci`, `npm run build`, `npm start`.

Ohne weitere Einrichtung funktionieren Lektionen, Vokabeln, Grammatik, Hören, Aufnahme mit Vergleich, 18 geführte Gespräche, Tests und Statistik. Der Lernstand liegt in diesem einen Browser. Unter Profil, Einstellungen kannst du ihn sichern.

## Schönere Stimme ohne Konto

macOS: Systemeinstellungen, Bedienungshilfen, Gesprochene Inhalte, Systemstimme, Stimmen verwalten, Französisch. Lade «Audrey» oder «Aurélie» in Premium-Qualität. Starte danach den Browser neu. Ohne sie klingt die Stimme eher technisch, und die französische Auswahl an weiblichen Stimmen ist klein.

## Dienste einrichten (freiwillig)

Kopiere `.env.example` zu `.env.local`, trag die Schlüssel ein und starte Parlé neu. `.env.local` gehört nie in Git. Die Schlüssel bleiben auf dem Server.

| Dienst | Bringt | Einrichtung |
|---|---|---|
| Azure Speech | Neuronale Stimmen (auch fr-CH) und Aussprachewertung von 0 bis 100 | Im [Azure-Portal](https://portal.azure.com) eine Speech-Ressource anlegen. Schlüssel nach `AZURE_SPEECH_KEY`, Region nach `AZURE_SPEECH_REGION`. |
| OpenAI | Freie Gespräche mit Camille, Textkorrektur | Auf der [OpenAI-Plattform](https://platform.openai.com) einen API-Schlüssel erstellen und ein Ausgabenlimit setzen. Nach `OPENAI_API_KEY`. Das Modell steht in `OPENAI_MODEL`. |
| Supabase | Anmeldung, Lernstand auf mehreren Geräten | Projekt auf [supabase.com](https://supabase.com) anlegen. Im SQL Editor zuerst `supabase/migrations/0001_parle.sql`, dann `supabase/seed.sql` ausführen. URL und Publishable Key eintragen. Unter Authentication, URL Configuration die Adresse der App erlauben. |

Azure und OpenAI kosten je nach Nutzung Geld. Die Aussprachewertung nutzt immer fr-FR, weil Azure sie für fr-CH nicht anbietet.

## Auf dem Handy

Öffne https://deelay96.github.io/parle/ und füge die Seite zum Home-Bildschirm hinzu (iPhone: Teilen, Zum Home-Bildschirm). Danach geht Parlé auch offline. Jeder Push auf `main` prüft und veröffentlicht neu.

Jedes Gerät hat dort seinen eigenen Lernstand. Übertragen geht mit der Sicherung in den Einstellungen.

GitHub Pages liefert nur Dateien aus. Azure und OpenAI brauchen einen Server, der Next.js ausführt. Setze dort:

- `APP_ACCESS_CODE` (langer, zufälliger Code) oder `ALLOWED_EMAILS` (mit Supabase). Ohne eines davon bleiben Azure und OpenAI gesperrt, damit niemand auf deine Kosten lernt.
- **Nicht** `PARLE_LOCAL`. Starte dort mit `npx next start`, denn `npm start` schaltet die Dienste für den lokalen Gebrauch frei.

## Datenschutz

- Aufnahmen werden nach dem Üben verworfen. Nur mit «Behalten» oder der Einstellung bleiben sie, und zwar auf dem Gerät.
- Mit Azure geht die Aufnahme zur Analyse an Microsoft, mit OpenAI gehen Gesprächstexte an OpenAI.
- «Antwort sprechen» im Gespräch nutzt die Spracherkennung des Browsers. Chrome sendet den Ton dafür an Google.
- In Supabase sieht jede Person nur die eigenen Daten (Row Level Security).

## Inhalte erweitern

Alles liegt in `src/content/`. Danach `npm run content:check` ausführen: Es prüft Formen, Geschlecht und Plural gegen ein Wörterbuch. Dafür `Lexique383.tsv` von [lexique.org](http://www.lexique.org) als `data/lex.tsv` ablegen. `npm run content:seed` erneuert die Datenbank-Beispieldaten.

| Ordner | Inhalt |
|---|---|
| `src/content` | Wörter, Lektionen, Grammatik, Dialoge, Hörtexte |
| `src/lib` | Lernlogik: FSRS, Bewertung, Tagesplan, Ton |
| `src/screens`, `src/components` | Oberfläche |
| `src/app/api` | Serverseite zu Azure und OpenAI |
| `supabase` | Tabellen, Zugriffsrechte, Beispieldaten |

## Prüfen

`npm test` prüft Logik und Datenbank. `npm run build && npm run e2e` spielt die App im echten Chrome durch. Schneller geht es aufgeteilt und gleichzeitig: `npm run e2e 1/3`, `2/3`, `3/3`.

## Quellen

Lautschrift und Formen: Lexique 3.83, Boris New und Christophe Pallier, CC BY-SA 4.0. Die daraus erzeugte Datei `src/content/lexicon.json` steht unter derselben Lizenz. Symbole: Lucide (ISC). Schrift: Geist (OFL). Texte, Übungen und Illustrationen sind eigens für Parlé entstanden.

Parlé schätzt den Lernstand. Es stellt kein Sprachzertifikat aus.
