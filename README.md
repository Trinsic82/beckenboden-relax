# Beckenboden Relax

Eine SvelteKit-App für ein strukturiertes Beckenboden- und Atem-Training. Jede Übung wird per Sprachausgabe angesagt, sodass während der Übung nicht auf den Bildschirm geschaut werden muss.

## Konzept

Die App führt durch eine Session aus mehreren Übungen. Jede Übung besteht aus zwei Seiten:

- **Intro-Seite** (`uebung-N-intro`): Spielt eine gesprochene Einleitung ab, die erklärt, was zu tun ist. Springt automatisch zur eigentlichen Übung, sobald die Ansage fertig ist.
- **Übungs-Seite** (`uebung-N`): Führt die eigentliche Übung mit passender Animation, Sprachansagen zu den einzelnen Phasen und einem Timer bzw. einer Wiederholungszählung durch.

Drei unterschiedliche Übungsmethodiken kommen zum Einsatz:

1. **Atemzyklus-Übungen** (Einatmen – Halten – Ausatmen), visualisiert z. B. als pulsierender Kreis, sinkender Tropfen, Welle oder Spannungsanzeige.
2. **Hand-Trigger-Sequenz** (Zwerchfell-Triggerung): Eine Schritt-für-Schritt-Abfolge aus Handposition, Einatmen, Ausatmen mit Druck und Halten über mehrere Wiederholungen, inklusive Seitenwechsel.
3. **Metronom-Übungen** (Knie wackeln, Becken-Trampolin): Ein gleichmäßiger Taktgeber gibt das Bewegungstempo vor, begleitet von einer kurzen Erklärung am Anfang.

## Übungen

1. **Zwerchfellatmung** – Ruhige Bauchatmung, Hand auf dem Bauch als Kontrolle
2. **Wellen-Loslassen** – Minimal anspannen, halten, sanft loslassen
3. **Reverse Kegel** – Beim Einatmen den Beckenboden weich und weit werden lassen, beim Ausatmen locker bleiben
4. **Anspannen & Loslassen** – Leichte Anspannung (ca. 30 %), halten, lange und vollständig loslassen
5. **4-7-8-Atmung** – 4 Sekunden einatmen, 7 Sekunden halten, 8 Sekunden ausatmen
6. **Zwerchfell-Triggerung** – Mit der Hand am Rippenbogen das Zwerchfell triggern: einatmen, beim Ausatmen tiefer eindrücken, 10 Sekunden halten, 3 Wiederholungen pro Seite
7. **Knie wackeln** – Rückenlage, Beine angewinkelt, Knie im Takt sanft links-rechts wackeln, 2 Minuten
8. **Becken-Trampolin** – Rückenlage, Beine angewinkelt, Becken/Po im Takt vom Boden lösen und abfedern, wie auf einem Trampolin

## Technischer Aufbau

- **Framework:** SvelteKit (TypeScript)
- **Audio-System** (`src/lib/audio.ts`): Verwaltet alle Sprachansagen und Klänge über gecachte `HTMLAudioElement`-Objekte, inklusive Preloading beim App-Start und einem Unlock-Mechanismus für iOS-Autoplay-Beschränkungen
- **Mehrsprachigkeit** (`src/lib/locale.svelte.ts`, `src/lib/i18n.ts`): Deutsch und Englisch werden automatisch anhand der Systemsprache gewählt und die manuelle Auswahl in `localStorage` gespeichert
- **Gestaltung** (`src/app.css`): Farben, Schriftgrößen und Grundelemente im iOS-Stil, nur dunkle Darstellung. Mint steht für Auswahl, Atmen und Loslassen, Apricot nur für Anspannung und Druck. Schrift kommt vom System, die Icons (`ExerciseIcon.svelte`) sind eigene Zeichnungen, es werden keine externen Dateien geladen
- **Übungsseiten** (`ExerciseScreen.svelte`, `AnimationStage.svelte`): Gemeinsamer Rahmen für alle acht Übungen mit Fortschritt, Animation, Ansagetext und Timer
- **Figuren** (`src/lib/figures/`): Selbst gezeichnete, animierte SVG-Figuren im Stil von `static/image/intro-zwerchfell-triggern.png`. `ExerciseFigure.svelte` zeigt sie auf den Intro-Seiten 1–5, 7 und 8, die Übungsseiten 6–8 zeigen damit die Bewegung im Takt. Links und rechts gelten aus Sicht der liegenden Person
- **Übungsdaten** (`src/lib/exercises.ts`): Zentrale Definition aller Übungen mit lokalisierten Titeln, Beschreibungen und Timing-Werten
- **Vorschläge** (`src/lib/suggestions.ts`): Feste Abläufe nach verfügbarer Zeit (5, 10, 15 Minuten inklusive Intros) und Wunsch (Zur Ruhe kommen, Atmen, Sanft bewegen). Für alle gleich, ohne Abfrage von Beschwerden. Die Startseite schaltet zwischen „Automatisch“ (fragt nach Wunsch und Zeit) und „Selbst aussuchen“ um. Womit die App startet, steht in den Einstellungen (`src/lib/homeMode.svelte.ts`)
- **Verlauf** (`src/lib/history.ts`, Seite `/verlauf`): Merkt sich je Kalendertag die reine Übungszeit (ohne Intros, auch bei vorzeitigem Beenden) und zeigt sie als Monatskalender und Liste. Tage unter 30 Sekunden werden nicht angezeigt. Die Daten liegen nur im `localStorage` des Geräts
- **Sicherung** (`src/lib/HistoryBackup.svelte`): Sichert den Verlauf als Textdatei über das Teilen-Menü (nur HTTPS) oder als Download. In der iOS-Home-Bildschirm-App ohne HTTPS erscheint er stattdessen als Text zum Kopieren. Wiederherstellen geht aus Datei oder Text, je Tag gilt die längere Zeit
- **Hinweise und Rechtliches** (`src/lib/legal.ts`): Texte für den Hinweis beim Start (`NoticeDialog.svelte`) und die Seite `/rechtliches` (Impressum, Haftung, Datenschutz, Lizenzen). „Nicht mehr anzeigen“ wird im `localStorage` gemerkt, unter Einstellungen lässt sich der Hinweis jederzeit öffnen und wieder einschalten. Bei inhaltlichen Änderungen am Hinweis `NOTICE_VERSION` erhöhen, dann erscheint er wieder bei allen
- **Audio-Sprachen** (`static/audio/de` und `static/audio/en`): Audiodateien werden je Sprache geladen; fehlende englische Dateien werden sicher als stumme Ansage behandelt, bis sie nachgeliefert werden
- **Deployment:** Docker-Container auf einem Homeserver (Proxmox/LXC), Build über `Dockerfile` und `docker-compose.yml`, Auslieferung über nginx (`nginx.conf`) mit Fallback auf `index.html`, damit Unterseiten neu geladen werden können

## Entwicklung

```bash
npm install
npm run dev -- --host
```

## Deployment

```bash
git pull
docker compose up -d --build
```

### Impressum

Die Anbieterangaben stehen nicht im Repository. Vor dem Bauen `.env.example` als `.env` kopieren und ausfüllen. Ohne Name und Anschrift zeigt die App kein Impressum an.
