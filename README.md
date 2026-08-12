# Digilex Quiz App

**Digilex - Der Epos der VD - bist du unser/e Projektheld:inn** ist eine multiplayerfähige Townhall-Quiz-App im Stil eines schlanken, Kahoot-ähnlichen Quizformats. Die App wurde für ein fachliches Publikum im Kontext Digitalisierung, Verwaltungsrecht und Projektarbeit konzipiert.

Der Fokus liegt auf Aktivierung, Wissensabfrage und einem wertschätzenden Abschluss: Öffentlich sichtbar sind nur die Top 3. Alle anderen Teilnehmenden erhalten auf dem eigenen Gerät ein persönliches Held:innenprofil.

---

## Inhaltsverzeichnis

- [Kurzüberblick](#kurzüberblick)
- [Features](#features)
- [Projektstruktur](#projektstruktur)
- [Schnellstart lokal](#schnellstart-lokal)
- [Firebase einrichten](#firebase-einrichten)
- [Firebase-Konfiguration in der App](#firebase-konfiguration-in-der-app)
- [Firebase Realtime Database Regeln](#firebase-realtime-database-regeln)
- [Deployment auf GitHub Pages oder Hosting](#deployment-auf-github-pages-oder-hosting)
- [Host-Zugang](#host-zugang)
- [Quizlogik](#quizlogik)
- [Punkte- und Bewertungslogik](#punkte--und-bewertungslogik)
- [Host-Ansicht](#host-ansicht)
- [Teilnehmeransicht](#teilnehmeransicht)
- [Lobby und Avatare](#lobby-und-avatare)
- [Finale Auswertung](#finale-auswertung)
- [CSV-Export](#csv-export)
- [Anpassung der Quizinhalte](#anpassung-der-quizinhalte)
- [Bekannte Hinweise](#bekannte-hinweise)

---

## Kurzüberblick

Diese App enthält ein vollständig vorbereitetes Quiz mit 7 Fragen. Sie kann lokal getestet und mit Firebase Realtime Database für echte Multiplayer-Nutzung über mehrere Geräte betrieben werden.

**Standardmodus ohne Firebase:** Demo-Modus über `localStorage`  
**Produktivmodus mit Firebase:** Live-Synchronisation über Firebase Realtime Database

---

## Features

- Host-Ansicht und Teilnehmeransicht
- Lobby mit 6-stelligem Session-Code
- QR-Code für einfachen Session-Beitritt
- Bis zu 30 Teilnehmende
- Eindeutige Teilnehmernamen
- 30 einmalig auswählbare Avatare im Icon-Flair
- Wiederverbindung nach Verbindungsabbruch oder Neuladen
- Keine neuen Teilnehmenden nach Spielstart, nur Wiederverbindung
- Start-Countdown: `Der Projekt-Olymp ruft. Ihre digitale Odyssee beginnt.`
- 7 vorbereitete Quizfragen
- Single-Choice, True/False und Mehrfachauswahl
- Zeitlimit pro Frage
- Antwort ist nach Absenden fix
- Automatisches Schliessen, sobald alle aktiven Teilnehmenden geantwortet haben
- Host kann pausieren, vor/zurückspringen, überspringen und Timer um 15 Sekunden verlängern
- Host sieht während einer Frage keine Antworten, nur die Anzahl abgegebener Antworten
- Host sieht nach jeder Frage nur die Top 3 der schnellsten richtigen Antworten dieser Frage
- Teilnehmende sehen während des Spiels keine Rangliste
- Streak-Bonus ab der zweiten vollständig richtigen Antwort in Folge
- Teilpunkte bei Mehrfachauswahl
- Keine Minuspunkte
- Finale Top 3 mit Olymp-Titeln
- Persönliche Held:innenprofile für alle Nicht-Top-3
- CSV-Export für Host
- Kein Sound

---

## Projektstruktur

```txt
digilex-quiz-app/
├─ index.html
├─ package.json
├─ README.md
├─ .gitignore
└─ src/
   ├─ main.jsx        # Haupt-App, Host-Modus, Teilnehmermodus, Punkte- und Sessionlogik
   ├─ quizData.js    # Quizfragen, Antworten, Timer, Titel und Held:innenprofile
   ├─ firebase.js    # Firebase-Konfiguration
   └─ styles.css     # Styling, Layout, Avatar- und Quizdesign
```

---

## Schnellstart lokal

Voraussetzung: Node.js ist installiert.

```bash
npm install
npm run dev
```

Danach die lokale Vite-URL im Browser öffnen.

Im lokalen Demo-Modus funktioniert die App innerhalb desselben Browsers über `localStorage`. Für mehrere Geräte muss Firebase aktiviert werden.

---

## Firebase einrichten

Für echte Multiplayer-Nutzung über mehrere Geräte wird Firebase Realtime Database benötigt.

### Schritt 1: Firebase-Projekt erstellen

1. Firebase Console öffnen.
2. Neues Projekt erstellen.
3. Eine Web-App im Firebase-Projekt hinzufügen.
4. Die Firebase-Web-Konfiguration kopieren.

### Schritt 2: Realtime Database aktivieren

1. In Firebase zu **Realtime Database** wechseln.
2. Neue Datenbank erstellen.
3. Region auswählen, idealerweise eine europäische Region, wenn verfügbar.
4. Datenbank im Testmodus starten und danach Regeln prüfen bzw. härten.

### Schritt 3: App-Konfiguration eintragen

Die Datei `src/firebase.js` öffnen und die Platzhalter ersetzen.

---

## Firebase-Konfiguration in der App

In `src/firebase.js` ist bereits ein vorbereiteter Ausschnitt enthalten:

```js
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// 1) Firebase-Projekt erstellen
// 2) Realtime Database aktivieren
// 3) Web-App-Konfiguration hier einfügen
// 4) Die Datei kann direkt committed werden, wenn die Datenbankregeln korrekt gesetzt sind.
export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://PASTE_YOUR_PROJECT-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "PASTE_YOUR_PROJECT",
  storageBucket: "PASTE_YOUR_PROJECT.appspot.com",
  messagingSenderId: "PASTE_YOUR_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith('PASTE_');
export const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const db = isFirebaseConfigured ? getDatabase(app) : null;
```

Sobald `apiKey` nicht mehr mit `PASTE_` beginnt, wechselt die App automatisch vom Demo-Modus auf Firebase.

---

## Firebase Realtime Database Regeln

Für einen internen Test oder geschlossenen Probelauf können einfache Test-Regeln verwendet werden:

```json
{
  "rules": {
    "sessions": {
      "$session": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

**Wichtig:** Diese Regeln sind praktisch für Tests, aber nicht gehärtet. Für produktive Nutzung sollten die Regeln restriktiver gestaltet werden, zum Beispiel mit Authentifizierung, Session-Limits oder serverseitiger Validierung.

### Minimal härtere Beispielstruktur

Dieses Beispiel begrenzt Datenzugriff weiterhin nicht vollständig, zeigt aber eine etwas sauberere Struktur:

```json
{
  "rules": {
    "sessions": {
      "$sessionCode": {
        ".read": true,
        ".write": true,
        "players": {
          "$playerId": {
            ".validate": "newData.hasChildren(['name', 'avatar'])"
          }
        }
      }
    }
  }
}
```

Für ein internes Townhall-Quiz kann das ausreichend sein, wenn der Link nur im geschlossenen Kreis geteilt wird. Für öffentlich erreichbare Instanzen sollte zusätzlich Firebase Authentication, App Check oder ein eigener Backend-Check eingesetzt werden.

---

## Deployment auf GitHub Pages oder Hosting

Build erstellen:

```bash
npm run build
```

Danach kann der Ordner `dist` veröffentlicht werden, zum Beispiel mit:

- GitHub Pages
- Netlify
- Azure Static Web Apps
- Firebase Hosting
- Vercel

### Hinweis zu GitHub Pages

Wenn die App unter einem Repository-Unterpfad läuft, muss bei Bedarf in Vite die Base-URL gesetzt werden. Dafür kann eine `vite.config.js` ergänzt werden:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/REPOSITORY-NAME/'
});
```

Danach erneut bauen:

```bash
npm run build
```

---

## Host-Zugang

Der Host-Zugang ist über einen Admin-Code geschützt.

Standard in `src/quizData.js`:

```js
hostPassword: "olymp2027"
```

Bitte vor produktiver Nutzung ändern.

---

## Quizlogik

Das Quiz enthält 7 Fragen mit unterschiedlichen Fragetypen:

- Single Choice
- Mehrfachauswahl
- Wahr/Falsch

Die Fragen sind in `src/quizData.js` gespeichert.

Beispiel:

```js
{
  id: "q1",
  type: "single",
  text: "Wann treten die neuen digitalen Behördenprozesse in Kraft?",
  options: [
    "Ab dem 1. Januar 2027",
    "Sobald das letzte Faxgerät im Kanton feierlich beerdigt wurde.",
    "Gestern. Aber wir haben die Mail im Spam-Ordner alle übersehen.",
    "Ab dem 1. Juli 2027 gemeinsam mit dem BEKJ."
  ],
  correct: [0],
  seconds: 35,
  explanation: "Ab dem 1. Januar 2027 treten die neuen digitalen Behördenprozesse in Kraft...",
  icon: "1/7 - Erster Schritt der Odyssee zum digitalen Helden ist getan"
}
```

---

## Punkte- und Bewertungslogik

Die Bewertungslogik ist in `src/main.jsx` abgebildet.

### Grundlogik

- Richtige Antwort: bis zu 1.000 Punkte
- Schnellere richtige Antworten erhalten mehr Punkte
- Falsche Antwort: 0 Punkte
- Keine Minuspunkte
- Streak-Bonus ab der zweiten richtigen Antwort in Folge: +50 Punkte
- Bei Mehrfachauswahl sind Teilpunkte möglich
- Der Streak läuft nur bei vollständig richtiger Antwort weiter
- Bei Gleichstand entscheidet die niedrigere durchschnittliche Antwortzeit

### Score-Ausschnitt aus der App

```js
function scoreAnswer(q, selected, elapsedMs) {
  const correctSet = new Set(q.correct);
  const hasWrong = selected.some(x => !correctSet.has(x));
  const correctSelected = selected.filter(x => correctSet.has(x)).length;
  const full = correctSelected === q.correct.length && selected.length === q.correct.length;
  let points = 0;

  if (full) {
    const ratio = clamp(elapsedMs / (q.seconds * 1000), 0, 1);
    points = Math.round(BASE * (1 - ratio * 0.45));
  } else if (q.type === 'multi' && correctSelected > 0 && !hasWrong) {
    points = Math.round((BASE / q.correct.length) * correctSelected * 0.75);
  }

  return { full, partial: !full && points > 0, points };
}
```

---

## Host-Ansicht

### Während einer laufenden Frage sieht der Host

- aktuelle Frage
- verbleibende Zeit
- Anzahl Teilnehmende
- Anzahl bereits abgegebener Antworten
- keine Antwortinhalte
- keine Live-Antwortverteilung
- keine Gesamtwertung

### Nach jeder Frage sieht der Host

- richtige Antwort bzw. richtige Antworten
- Erklärung, sofern vorhanden
- Anzahl richtige Antworten
- Anzahl falsche, teilweise oder nicht gegebene Antworten
- Top 3 schnellste richtige Antworten dieser einzelnen Frage
- Antwortzeit der Top 3
- Button für nächste Frage

### Host kann

- Quiz starten
- Quiz pausieren
- Fragen überspringen
- zur vorherigen Frage springen
- zur nächsten Frage springen
- Timer um 15 Sekunden verlängern
- Ergebnis als CSV exportieren
- Session zurücksetzen

### Host kann nicht

- Teilnehmende entfernen
- laufende Frage manuell vor Timerablauf schliessen
- während des Spiels Gesamtzwischenstände sehen
- Punkte nachträglich korrigieren

---

## Teilnehmeransicht

Teilnehmende sehen:

- eigene Frage
- Antwortmöglichkeiten
- keine sichtbare Restzeit
- nach der Frage eigene Rückmeldung
- eigene Antwortzeit
- erhaltene Punkte
- aktuelle Gesamtpunktzahl
- aktuelle richtige Serie
- keine Top 3 während des Spiels
- keine Rangliste während des Spiels
- keine Platzierung anderer Teilnehmender

Antworten sind nach dem Absenden fix und können nicht geändert werden.

---

## Lobby und Avatare

### Lobby

- Beitritt über 6-stelligen Session-Code
- Beitritt über QR-Code
- eindeutige Namen
- maximale Namenslänge: 20 Zeichen
- Bereit-Status vorhanden
- Host kann auch starten, wenn nicht alle bereit sind
- Nach Spielstart sind keine neuen Teilnehmenden erlaubt
- Wiederverbindung ist möglich

### Avatare

- 30 Avatare
- personenähnliche, neutral variierte Held:innen-Silhouetten
- schlichter Icon-Flair
- jeder Avatar kann nur einmal gewählt werden
- Avatar kann bis Quizstart geändert werden
- ab Quizstart ist der Avatar fix
- bei Wiederverbindung bleibt der Avatar erhalten

---

## Finale Auswertung

Öffentlich sichtbar sind nur die Top 3.

### Platz 1: Athena Aktenklar

Hat den Paragrafen-Nebel geteilt, den digitalen Pfad erkannt und steigt verdient in den Projekt-Olymp auf.

### Platz 2: Hermes Häkchenschnell

War schneller als der Dienstweg erlaubt und hat die Antworten mit göttlicher Treffsicherheit zugestellt.

### Platz 3: Herakles Formularis

Hat sieben Quiz-Abenteuer bezwungen und den Formularberg mit Würde, Wissen und leichtem Schulterzucken erklommen.

Alle anderen Teilnehmenden sehen nur auf dem eigenen Gerät ein persönliches Held:innenprofil, zum Beispiel:

- Orakel der Aktenlage
- Formular-Flüster:in
- Paragrafen-Pfadfinder:in
- Kanal-Kompass
- Projekt-Pegasus
- Held:in des gepflegten Zwischenschritts

Die Vergabe erfolgt abhängig vom Spielverhalten.

---

## CSV-Export

Der Host kann am Ende eine CSV-Datei exportieren.

Enthalten sind:

- Name
- Avatar-ID
- Gesamtpunkte
- vollständig richtige Antworten
- teilweise richtige Antworten
- falsche Antworten
- durchschnittliche Antwortzeit
- längste richtige Serie
- persönlicher Titel bzw. Top-3-Titel

---

## Anpassung der Quizinhalte

Alle Inhalte befinden sich in:

```txt
src/quizData.js
```

Dort können angepasst werden:

- Quiztitel
- Host-Passwort
- Fragen
- Antwortmöglichkeiten
- richtige Antworten
- Timer
- Erklärungen
- Icon-Texte
- Top-3-Titel
- Held:innenprofile

### Fragetypen

```js
type: "single"     // eine richtige Antwort
type: "multi"      // mehrere richtige Antworten
type: "truefalse"  // Wahr/Falsch-Frage
```

### Richtige Antworten

Richtige Antworten werden über den Index der Antwortoptionen markiert.

```js
correct: [0]      // erste Antwort ist richtig
correct: [0, 1]   // erste und zweite Antwort sind richtig
```

---

## Bekannte Hinweise

### Demo-Modus

Ohne Firebase läuft die App im Demo-Modus über `localStorage`. Das ist gut zum schnellen Testen im selben Browser, aber nicht für echte Multiplayer-Nutzung über unterschiedliche Geräte.

### Firebase-Sicherheit

Die mitgelieferten Firebase-Regeln sind bewusst einfach gehalten, damit der Einstieg leicht ist. Für eine produktive, öffentlich erreichbare Instanz sollten die Sicherheitsregeln gehärtet werden.

### Admin-Code

Der Admin-Code liegt derzeit im Frontend. Für interne Events ist das pragmatisch. Für produktive öffentliche Anwendungen sollte die Host-Authentifizierung über ein Backend oder Firebase Authentication abgesichert werden.

### Keine Audio-Abhängigkeit

Die App funktioniert vollständig ohne Sound und ist damit gut für Townhall-Setups, geteilte Räume und hybride Präsentationen geeignet.

---

## Empfohlener Ablauf für die Townhall

1. Host öffnet die App.
2. Host erstellt eine Session mit Admin-Code.
3. QR-Code oder Session-Code wird auf dem Präsentationsscreen gezeigt.
4. Teilnehmende treten bei, geben eindeutigen Namen ein und wählen Avatar.
5. Teilnehmende klicken auf Bereit.
6. Host startet das Quiz.
7. Fragen laufen nacheinander durch.
8. Host sieht nach jeder Frage die Top 3 schnellsten richtigen Antworten dieser Frage.
9. Am Ende steigen nur die finalen Top 3 öffentlich in den Projekt-Olymp auf.
10. Alle anderen erhalten privat ein persönliches Held:innenprofil.
11. Host exportiert bei Bedarf die CSV-Ergebnisse.
12. Host setzt die Session zurück, wenn eine neue Runde gestartet werden soll.

---

## Lizenz / Nutzung

Dieses Projekt ist als interne Quiz-App-Vorlage gedacht. Vor produktiver Nutzung bitte prüfen:

- Datenschutzanforderungen
- Firebase-Sicherheitsregeln
- Hosting-Umgebung
- interne IT-Governance
- Umgang mit Teilnehmernamen und Exportdaten
