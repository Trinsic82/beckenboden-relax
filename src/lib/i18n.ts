import type { Locale } from './locale.svelte';

export const t: Record<Locale, Record<string, string>> = {
  de: {
    settings: 'Einstellungen',
    back: 'Zurück',
    backToOverview: 'Zur Übersicht',
    hint: 'Wähle deine Übungen in der gewünschten Reihenfolge.',
    questionWish: 'Was willst du heute erreichen?',
    questionTime: 'Wie lange hast du Zeit?',
    homeMode: 'Ansicht',
    suggestion: 'Vorschlag',
    allExercises: 'Alle Übungen',
    goodMorning: 'Guten Morgen',
    goodDay: 'Guten Tag',
    goodEvening: 'Guten Abend',
    yourPlan: 'Dein Ablauf',
    adjustPlan: 'Ablauf anpassen',
    answerBoth: 'Beantworte beide Fragen.',
    chooseExercise: 'Wähle mindestens eine Übung.',
    wishCalm: 'Zur Ruhe kommen',
    wishBreathe: 'Atmen',
    wishMove: 'Sanft bewegen',
    suggestionNote: 'Die gewählte Zeit gilt mit Einleitungen.',
    exercise: 'Übung',
    exercises: 'Übungen',
    selected: 'ausgewählt',
    total: 'Gesamt',
    minutes: 'Min.',
    startSession: 'Session starten',
    startExercise: 'Übung starten',
    end: 'Beenden',
    trained: 'Trainiert',
    remaining: 'Verbleibend',
    sessionCompleted: 'Session abgeschlossen',
    completedDescription: 'Du hast alle Übungen durchlaufen. Nimm dir noch einen Moment Zeit, bevor du aufstehst.',
    ready: 'Bereit machen',
    shortPause: 'Kurze Pause',
    exerciseLabel: 'Übung',
    done: 'Fertig',
    switchSide: 'Zur rechten Seite wechseln',
    repetition: 'Wiederholung',
    of: 'von',
    left: 'linke',
    right: 'rechte',
    language: 'Sprache',
    openWithAuto: 'Mit „Vorschlag“ öffnen',
    openWithAutoDescription: 'Die App startet mit den zwei Fragen. Ausgeschaltet startet sie mit „Alle Übungen“.',
    skipIntros: 'Intros überspringen',
    skipIntrosDescription: 'Direkt mit den Übungen beginnen, ohne die Einleitungen abzuspielen.',
    prepareBelly: 'Hand auf den Bauch legen',
    prepareWave: 'Minimal anspannen und bereit machen',
    prepareReverse: 'Beckenboden locker lassen',
    prepareTense: 'Beckenboden leicht anspannen',
    prepare478: 'Bereit für die 4-7-8-Atmung',
    prepareKnees: 'Auf den Rücken legen und Knie anwinkeln',
    preparePelvis: 'Auf den Rücken legen und Becken vorbereiten',
    german: 'Deutsch',
    english: 'English',
    inhale: 'Einatmen',
    hold: 'Halten',
    exhale: 'Ausatmen',
    release: 'Loslassen',
    gentlyTense: 'Sanft anspannen',
    releaseAndSink: 'Loslassen und sinken lassen',
    tense: 'Anspannen',
    relax: 'Loslassen und entspannen',
    prepareLeft: 'Linke Hand am Rippenbogen',
    prepareRight: 'Rechte Hand am Rippenbogen',
    deepInhale: 'Tief einatmen',
    pressDeeper: 'Ausatmen und tiefer eindrücken',
    holdTen: '10 Sekunden halten',
    pelvisUp: 'Becken heben',
    pelvisDown: 'Becken fallen lassen',
    kneeLeft: 'Knie nach links',
    kneeRight: 'Knie nach rechts'
    ,categoryTrigger: 'Trigger'
    ,categoryBreathing: 'Atmen'
    ,categoryRelax: 'Lockern'
    ,categoryTension: 'Anspannung'
    ,history: 'Verlauf'
    ,previousMonth: 'Vorheriger Monat'
    ,nextMonth: 'Nächster Monat'
    ,trainingDay: 'Übungstag'
    ,trainingDays: 'Übungstage'
    ,noTrainingDays: 'Noch keine Übungstage in diesem Monat.'
    ,historyNote: 'Gezählt wird die reine Übungszeit. Der Verlauf bleibt auf diesem Gerät.'
    ,backupTitle: 'Sicherung'
    ,backupHistory: 'Verlauf sichern'
    ,restoreFromFile: 'Aus Datei wiederherstellen'
    ,restoreFromText: 'Aus Text wiederherstellen'
    ,restoreNote: 'Beim Wiederherstellen geht nichts verloren: Gibt es einen Tag doppelt, gilt die längere Zeit.'
    ,backupTextHint: 'Kopiere diesen Text und bewahre ihn auf, zum Beispiel in den Notizen.'
    ,restoreTextHint: 'Füge hier den gesicherten Text ein.'
    ,copy: 'Kopieren'
    ,copied: 'Kopiert.'
    ,copyFailed: 'Kopieren hat nicht geklappt. Markiere den Text und kopiere ihn von Hand.'
    ,restore: 'Wiederherstellen'
    ,close: 'Schließen'
    ,restoredDays: 'Wiederhergestellte Tage'
    ,nothingToRestore: 'Alle Tage aus der Sicherung sind schon vorhanden.'
    ,backupInvalid: 'Das ist keine gültige Sicherung dieser App. Dein Verlauf ist unverändert.'
    ,restoreFailed: 'Der Verlauf konnte nicht gespeichert werden. Vielleicht ist der Speicher voll.'
    ,notesAndLegal: 'Hinweise und Rechtliches'
    ,showNotice: 'Hinweise zum Üben'
    ,legal: 'Rechtliches'
    ,legalLink: 'Haftung und Datenschutz'
    ,legalLinkImprint: 'Impressum, Haftung und Datenschutz'
    ,hideNotice: 'Nicht mehr anzeigen'
    ,understood: 'Verstanden'
  },
  en: {
    settings: 'Settings',
    back: 'Back',
    backToOverview: 'Back to Overview',
    hint: 'Choose your exercises in the order you want.',
    questionWish: 'What do you want to achieve today?',
    questionTime: 'How much time do you have?',
    homeMode: 'View',
    suggestion: 'Suggestion',
    allExercises: 'All exercises',
    goodMorning: 'Good morning',
    goodDay: 'Good afternoon',
    goodEvening: 'Good evening',
    yourPlan: 'Your plan',
    adjustPlan: 'Adjust plan',
    answerBoth: 'Answer both questions.',
    chooseExercise: 'Choose at least one exercise.',
    wishCalm: 'Wind down',
    wishBreathe: 'Breathe',
    wishMove: 'Move gently',
    suggestionNote: 'The chosen time includes introductions.',
    exercise: 'exercise',
    exercises: 'exercises',
    selected: 'selected',
    total: 'Total',
    minutes: 'min.',
    startSession: 'Start Session',
    startExercise: 'Start Exercise',
    end: 'End',
    trained: 'Trained',
    remaining: 'Remaining',
    sessionCompleted: 'Session completed',
    completedDescription: 'You completed all exercises. Take a moment before you get up.',
    ready: 'Get ready',
    shortPause: 'Short pause',
    exerciseLabel: 'Exercise',
    done: 'Done',
    switchSide: 'Switch to the right side',
    repetition: 'Repetition',
    of: 'of',
    left: 'left',
    right: 'right',
    language: 'Language',
    openWithAuto: 'Open with “Suggestion”',
    openWithAutoDescription: 'The app starts with the two questions. When off, it starts with “All exercises”.',
    skipIntros: 'Skip intros',
    skipIntrosDescription: 'Start exercises directly without playing the introductions.',
    prepareBelly: 'Place one hand on your belly',
    prepareWave: 'Tense slightly and get ready',
    prepareReverse: 'Relax your pelvic floor',
    prepareTense: 'Gently tense your pelvic floor',
    prepare478: 'Get ready for 4-7-8 breathing',
    prepareKnees: 'Lie on your back and bend your knees',
    preparePelvis: 'Lie on your back and prepare your pelvis',
    german: 'Deutsch',
    english: 'English',
    inhale: 'Inhale',
    hold: 'Hold',
    exhale: 'Exhale',
    release: 'Release',
    gentlyTense: 'Gently tense',
    releaseAndSink: 'Release and let it sink',
    tense: 'Tense',
    relax: 'Release and relax',
    prepareLeft: 'Left hand on rib arch',
    prepareRight: 'Right hand on rib arch',
    deepInhale: 'Breathe in deeply',
    pressDeeper: 'Exhale and press deeper',
    holdTen: 'Hold for 10 seconds',
    pelvisUp: 'Lift pelvis',
    pelvisDown: 'Let pelvis fall',
    kneeLeft: 'Knee to the left',
    kneeRight: 'Knee to the right'
    ,categoryTrigger: 'Trigger'
    ,categoryBreathing: 'Breathing'
    ,categoryRelax: 'Relaxation'
    ,categoryTension: 'Tension'
    ,history: 'History'
    ,previousMonth: 'Previous month'
    ,nextMonth: 'Next month'
    ,trainingDay: 'practice day'
    ,trainingDays: 'practice days'
    ,noTrainingDays: 'No practice days this month yet.'
    ,historyNote: 'Only the time spent exercising is counted. Your history stays on this device.'
    ,backupTitle: 'Backup'
    ,backupHistory: 'Back up history'
    ,restoreFromFile: 'Restore from file'
    ,restoreFromText: 'Restore from text'
    ,restoreNote: 'Restoring never removes anything: if a day exists twice, the longer time is kept.'
    ,backupTextHint: 'Copy this text and keep it somewhere safe, for example in Notes.'
    ,restoreTextHint: 'Paste your backup text here.'
    ,copy: 'Copy'
    ,copied: 'Copied.'
    ,copyFailed: 'Copying failed. Select the text and copy it manually.'
    ,restore: 'Restore'
    ,close: 'Close'
    ,restoredDays: 'Days restored'
    ,nothingToRestore: 'All days in this backup are already in your history.'
    ,backupInvalid: 'This is not a valid backup from this app. Your history is unchanged.'
    ,restoreFailed: 'Your history could not be saved. The storage may be full.'
    ,notesAndLegal: 'Notes and legal'
    ,showNotice: 'Before you begin'
    ,legal: 'Legal'
    ,legalLink: 'Liability and privacy'
    ,legalLinkImprint: 'Legal notice, liability and privacy'
    ,hideNotice: 'Don’t show again'
    ,understood: 'Got it'
  }
};

export const formatDuration = (seconds: number, locale: Locale) =>
  `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')} ${t[locale].minutes}`;
