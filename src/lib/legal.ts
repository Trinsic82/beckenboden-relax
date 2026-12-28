import type { Locale } from './locale.svelte';

/**
 * Hinweise und Rechtstexte. Bei inhaltlichen Änderungen an `notice` NOTICE_VERSION erhöhen,
 * dann erscheint der Starthinweis auch bei allen wieder, die ihn ausgeblendet haben.
 */
export const NOTICE_VERSION = 1;

type Section = { title: string; paragraphs: string[] };
type LegalTexts = {
  notice: { title: string; intro: string; points: { title: string; text: string }[] };
  liability: Section;
  privacy: Section;
  imprint: string;
  licenses: Section;
};

const lines = (value: unknown) =>
  String(value ?? '').split('|').map((line) => line.trim()).filter(Boolean);

/**
 * Anbieterangaben aus der .env (siehe .env.example). Sie stehen bewusst nicht im Code, weil das Repository öffentlich ist.
 * Ohne Name und Anschrift wird kein Impressum angezeigt.
 */
export const provider = {
  name: String(import.meta.env.VITE_IMPRINT_NAME ?? '').trim(),
  address: lines(import.meta.env.VITE_IMPRINT_ADDRESS),
  email: String(import.meta.env.VITE_IMPRINT_EMAIL ?? '').trim(),
  phone: String(import.meta.env.VITE_IMPRINT_PHONE ?? '').trim()
};
export const hasImprint = provider.name !== '' && provider.address.length > 0;

export const legal: Record<Locale, LegalTexts> = {
  de: {
    notice: {
      title: 'Bevor du übst',
      intro: 'Diese App leitet Atem- und Entspannungsübungen für dein Wohlbefinden an.',
      points: [
        {
          title: 'Kein Ersatz für eine Behandlung',
          text: 'Die App ist kein Medizinprodukt. Sie dient nicht dazu, Krankheiten zu erkennen, zu behandeln, zu heilen oder zu verhindern, und ersetzt keinen ärztlichen oder physiotherapeutischen Rat.'
        },
        {
          title: 'Im Zweifel vorher fragen',
          text: 'Sprich vor dem Üben mit deiner Ärztin oder deinem Arzt, wenn du Beschwerden oder eine Erkrankung hast, schwanger bist, vor Kurzem entbunden hast, operiert wurdest oder verletzt bist.'
        },
        {
          title: 'Auf den Körper hören',
          text: 'Übe sanft, drücke nie in einen Schmerz hinein und halte den Atem nur an, solange es angenehm ist. Hör sofort auf, wenn du Schmerzen, Schwindel, Atemnot oder Unwohlsein bemerkst. Halten die Beschwerden an, lass sie ärztlich abklären. Im Notfall wähle 112.'
        },
        {
          title: 'Sicher üben',
          text: 'Übe an einem ruhigen Ort im Sitzen oder Liegen, nie beim Autofahren, im Wasser oder beim Bedienen von Maschinen.'
        }
      ]
    },
    liability: {
      title: 'Haftung',
      paragraphs: [
        'Die App ist kostenlos. Du nutzt sie freiwillig und entscheidest selbst, welche Übungen du machst und wann du aufhörst. Ein bestimmter Erfolg der Übungen wird nicht zugesagt, ebenso wenig, dass die App jederzeit fehlerfrei läuft.',
        'Unbeschränkt gehaftet wird bei Vorsatz und grober Fahrlässigkeit, bei der Verletzung von Leben, Körper oder Gesundheit, bei arglistig verschwiegenen Mängeln, bei übernommenen Garantien und nach dem Produkthaftungsgesetz.',
        'Bei leichter Fahrlässigkeit wird für andere Schäden nur gehaftet, wenn eine wesentliche Pflicht verletzt wurde, also eine Pflicht, auf deren Einhaltung du dich regelmäßig verlassen darfst. Die Haftung ist dann auf den typischen, vorhersehbaren Schaden begrenzt. Darüber hinaus ist die Haftung ausgeschlossen.'
      ]
    },
    privacy: {
      title: 'Datenschutz',
      paragraphs: [
        'Die App braucht kein Konto, zeigt keine Werbung und wertet dein Verhalten nicht aus. Es gibt keine Analyse-Dienste und keine Cookies.',
        'Auf deinem Gerät gespeichert werden nur deine Einstellungen, die gewählten Übungen der laufenden Session und dein Verlauf mit Übungstagen und Übungsdauer. Die App überträgt diese Daten nicht. Sie verlassen dein Gerät nur, wenn du den Verlauf selbst sicherst und weitergibst oder wenn dein Gerät eigene Sicherungen anlegt.',
        'Du löschst alle Daten, indem du die App entfernst oder im Browser die Websitedaten dieser Adresse löschst.',
        'Wird die App von einem Webserver geladen, verarbeitet dieser technisch bedingt IP-Adresse, Zeitpunkt, abgerufene Datei und Browserkennung. Das ist nötig, um die App auszuliefern und sicher zu betreiben (Art. 6 Abs. 1 Buchst. f DSGVO).',
        'Soweit personenbezogene Daten verarbeitet werden, hast du nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren.'
      ]
    },
    imprint: 'Impressum',
    licenses: {
      title: 'Lizenzen',
      paragraphs: ['Diese App verwendet freie Software unter der MIT-Lizenz:']
    }
  },
  en: {
    notice: {
      title: 'Before you begin',
      intro: 'This app guides you through breathing and relaxation exercises for your well-being.',
      points: [
        {
          title: 'Not a substitute for treatment',
          text: 'This app is not a medical device and does not diagnose, treat, cure, or prevent any medical condition. It does not replace advice from a doctor or physical therapist.'
        },
        {
          title: 'If in doubt, ask first',
          text: 'Talk to your doctor before you start if you have symptoms or a medical condition, are pregnant, have recently given birth, have had surgery, or are injured.'
        },
        {
          title: 'Listen to your body',
          text: 'Be gentle, never press into pain, and hold your breath only as long as it feels comfortable. Stop right away if you notice pain, dizziness, shortness of breath, or feel unwell. If symptoms persist, see a doctor. In an emergency, call your local emergency number.'
        },
        {
          title: 'Practice safely',
          text: 'Practice in a quiet place, sitting or lying down. Never practice while driving, in water, or while operating machinery.'
        }
      ]
    },
    liability: {
      title: 'Liability',
      paragraphs: [
        'This app is free of charge. You use it voluntarily and decide for yourself which exercises to do and when to stop. No particular result is promised, nor that the app will always run without errors.',
        'Liability is unlimited for intent and gross negligence, for injury to life, body or health, for fraudulently concealed defects, for guarantees given, and under the German Product Liability Act.',
        'In cases of slight negligence, liability for other damage applies only if an essential obligation was breached, meaning an obligation you may regularly rely on being met. Liability is then limited to typical, foreseeable damage. Any further liability is excluded.'
      ]
    },
    privacy: {
      title: 'Privacy',
      paragraphs: [
        'The app needs no account, shows no ads, and does not analyze your behavior. There are no analytics services and no cookies.',
        'Only your settings, the exercises chosen for the current session, and your history of practice days and durations are stored on your device. The app does not transmit this data. It leaves your device only if you back up and share your history yourself, or if your device creates its own backups.',
        'You can delete all data by removing the app or by clearing the website data for this address in your browser.',
        'If the app is loaded from a web server, that server necessarily processes your IP address, the time, the requested file, and your browser identification. This is needed to deliver the app and run it securely (Art. 6(1)(f) GDPR).',
        'Where personal data is processed, the GDPR gives you the right to access, rectification, erasure, restriction of processing, and objection. You can also lodge a complaint with a data protection authority.'
      ]
    },
    imprint: 'Legal notice (Impressum)',
    licenses: {
      title: 'Licenses',
      paragraphs: ['This app uses free software under the MIT License:']
    }
  }
};

export const licensedSoftware = [
  'Svelte, © 2016–2025 Svelte Contributors',
  'SvelteKit, © 2020 SvelteKit Contributors',
  'NoSleep.js, © Rich Tibbett',
  'Workbox, © 2018 Google LLC'
];

/** Lizenztext im Original, wie von der MIT-Lizenz verlangt. */
export const mitLicense = [
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
  'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.',
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.'
];
