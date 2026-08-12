export const QUIZ = {
  title: "Digilex - Der Epos der VD - bist du unser/e Projektheld:inn",
  maxPlayers: 30,
  hostPassword: "olymp2027",
  startText: "Der Projekt-Olymp ruft. Ihre digitale Odyssee beginnt.",
  questions: [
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
      explanation: "Ab dem 1. Januar 2027 treten die neuen digitalen Behördenprozesse in Kraft. Damit beginnt ein wichtiger Schritt in Richtung moderner, durchgängiger und digital unterstützter Verwaltungspraxis, ganz ohne feierliche Fax-Bestattung.",
      icon: "1/7 - Erster Schritt der Odyssee zum digitalen Helden ist getan"
    },
    {
      id: "q2",
      type: "multi",
      text: "Wer ist zur Nutzung der digitalen Dienste verpflichtet?",
      hint: "Mehrfachauswahl möglich, 2 Antworten sind richtig.",
      options: [
        "Verwaltungsbehörden untereinander",
        "Berufsmässige Vertretung, z. B. Anwälte, Treuhänder",
        "Nur ausländische Unternehmen und Grosskonzerne.",
        "Alle Einwohnerinnen und Einwohner des Kantons Zürich, die sich nach 22:00 Uhr noch aktiv über die lärmenden Nachbarn beschweren wollen."
      ],
      correct: [0, 1],
      seconds: 30,
      explanation: "Zur Nutzung der digitalen Dienste verpflichtet sind Verwaltungsbehörden im Austausch untereinander sowie berufsmässige Vertretungen, zum Beispiel Anwältinnen, Anwälte oder Treuhänderinnen und Treuhänder. Damit wird der digitale Kanal dort verbindlich, wo Verfahren besonders regelmässig, professionell und behördennah geführt werden. Die nächtliche Nachbarschaftsbeschwerde bleibt davon heldenhaft unberührt.",
      icon: "2/7 - Der zweite Schritt auf dem digitalen Behördenpfad"
    },
    {
      id: "q3",
      type: "single",
      text: "Welches Login wird beim Zürich Konto standardmässig eingesetzt?",
      options: [
        "SwissID",
        "AGOV, schweizweites Behörden-Login",
        "Eine beglaubigte ID-Kopie, die am AFI-Schalter eingereicht wird",
        "Meine gespeicherte Google- oder Apple-ID"
      ],
      correct: [1],
      seconds: 40,
      explanation: "Beim Zürich Konto wird standardmässig AGOV eingesetzt, das schweizweite Behörden-Login. Damit wird der Zugang zu digitalen Behördenleistungen einheitlicher, sicherer und anschlussfähig über Verwaltungsgrenzen hinweg. Der digitale Heldenschritt führt hier also nicht über Google, Apple oder den Schalter, sondern über das Behörden-Login.",
      icon: "3/7 - Das Tor zum digitalen Behördenzugang wird geöffnet"
    },
    {
      id: "q4",
      type: "truefalse",
      text: "Was passiert, wenn Sie künftig ein Gesuch digital bei der Behörde einreichen?",
      statement: "Wenn Sie den digitalen Weg wählen, erhalten Sie die Antwort der Behörde trotzdem weiterhin per Post.",
      options: ["Wahr", "Falsch"],
      correct: [1],
      seconds: 40,
      explanation: "",
      icon: "4/7 - Der digitale Pfad führt weiter zur behördlichen Antwort"
    },
    {
      id: "q5",
      type: "multi",
      text: "Welche elektronischen Mittel sind laut den neuen Vorgaben für bestimmte, definierte sichere Kanäle rechtlich anerkannt?",
      hint: "Mehrfachauswahl möglich, 2 Antworten sind richtig.",
      options: [
        "Eine eingescannte handschriftliche Unterschrift.",
        "Eine qualifizierte elektronische Signatur, QES.",
        "Das AGOV-Login.",
        "Ein digitaler Schwur mit der rechten Hand auf der Computermaus."
      ],
      correct: [1, 2],
      seconds: 45,
      explanation: "Für bestimmte, definierte sichere Kanäle sind rechtlich anerkannte elektronische Mittel vorgesehen, insbesondere die qualifizierte elektronische Signatur, QES, sowie das AGOV-Login. Damit wird der digitale Weg nicht nur schneller, sondern auch rechtlich belastbar. Der Schwur auf die Computermaus bleibt hingegen ein eher mythologisches Ritual ohne Rechtswirkung.",
      icon: "5/7 - Das Siegel des digitalen Helden wird anerkannt"
    },
    {
      id: "q6",
      type: "single",
      text: "Welche Methode ist ab 2027 für die digitale Kommunikation mit den Behörden nicht zulässig?",
      options: [
        "Eine ungeschützte E-Mail-Adresse für Versand bzw. Kommunikation.",
        "Das Zürich Konto mit AGOV-Login.",
        "Ein sicheres E-Mail-System wie IncaMail oder PrivaSphere mit QES.",
        "Die Plattform Justitia.Swiss für strittige Verfahren."
      ],
      correct: [0],
      seconds: 45,
      explanation: "Eine ungeschützte E-Mail-Adresse ist für die digitale Kommunikation mit den Behörden ab 2027 nicht zulässig. Vorgesehen sind sichere und nachvollziehbare digitale Kanäle, zum Beispiel das Zürich Konto mit AGOV-Login, sichere E-Mail-Systeme wie IncaMail oder PrivaSphere mit QES sowie Justitia.Swiss für strittige Verfahren. Der digitale Heldenpfad führt also nicht durch das offene E-Mail-Tal, sondern über gesicherte Kanäle.",
      icon: "6/7 - Der sichere Kanal durch das digitale Meer"
    },
    {
      id: "q7",
      type: "single",
      text: "Wer hat es erfunden?",
      options: [
        "Ricola",
        "Der Kanton",
        "Ein antikes Projektorakel mit WLAN-Anschluss",
        "Eine interdepartementale Heldengruppe auf digitaler Odyssee"
      ],
      correct: [1],
      seconds: 45,
      explanation: "",
      icon: "7/7 - Die letzte Etappe: Der digitale Held erreicht den Projekt-Olymp"
    }
  ],
  podium: [
    { rank: 1, title: "Athena Aktenklar", text: "Hat den Paragrafen-Nebel geteilt, den digitalen Pfad erkannt und steigt verdient in den Projekt-Olymp auf." },
    { rank: 2, title: "Hermes Häkchenschnell", text: "War schneller als der Dienstweg erlaubt und hat die Antworten mit göttlicher Treffsicherheit zugestellt." },
    { rank: 3, title: "Herakles Formularis", text: "Hat sieben Quiz-Abenteuer bezwungen und den Formularberg mit Würde, Wissen und leichtem Schulterzucken erklommen." }
  ]
};

export const heroProfiles = [
  { id: 'oracle', title: 'Orakel der Aktenlage', rule: 'Hohe Trefferquote, aber nicht Top 3.', text: 'Sie haben vielleicht nicht den Olymp erklommen, aber Ihre Antworten hatten verdächtig oft recht.', icon: 'Aktenblatt mit kleinem Orakel-Stern' },
  { id: 'halbschritt', title: 'Hermes im Halbschritt', rule: 'Sehr schnelle Antworten mit einigen Fehlgriffen.', text: 'Blitzschnell unterwegs, gelegentlich war der Dienstweg nur noch nicht ganz fertig ausgeschildert.', icon: 'Geflügelter Schuh neben einem Häkchen' },
  { id: 'formular', title: 'Formular-Flüster:in', rule: 'Eher langsam, aber häufig richtig.', text: 'Sie klicken nicht hektisch, Sie verhandeln mit der Antwort, bis sie sich freiwillig ergibt.', icon: 'Formular mit sanfter Sprechblase und Häkchen' },
  { id: 'pfadfinder', title: 'Paragrafen-Pfadfinder:in', rule: 'Solide Gesamtleistung mit ausgeglichener Geschwindigkeit.', text: 'Wenn der Weg unklar wird, suchen Sie nicht die Abkürzung, sondern die Rechtsgrundlage.', icon: 'Wegweiser mit Paragrafenzeichen' },
  { id: 'dienstweg', title: 'Dienstweg-Dompteur:in', rule: 'Mehrere richtige Antworten in Folge.', text: 'Sie haben den Dienstweg gezähmt. Er hat kurz gezuckt, aber am Ende nachgegeben.', icon: 'Geschwungener Pfad zum Ziel-Häkchen' },
  { id: 'haekchen', title: 'Hüter:in des Häkchens', rule: 'Stark bei Mehrfachauswahl-Fragen.', text: 'Sie wissen: Ein kleines Häkchen kann manchmal ein grosses Verwaltungsabenteuer entscheiden.', icon: 'Schild mit Häkchen' },
  { id: 'nebel', title: 'Bezwinger:in des Aktennebels', rule: 'Verbesserung nach schwachem Start.', text: 'Erst Nebel, dann Durchblick. Eine klassische Held:innenentwicklung in sieben Fragen.', icon: 'Aktenstapel mit klarer Linie' },
  { id: 'kanal', title: 'Kanal-Kompass', rule: 'Stark bei Login, Kanälen und Kommunikation.', text: 'Sie haben gespürt, welcher Kanal trägt und welcher eher Richtung Fax-Museum führt.', icon: 'Kompass mit digitalem Verbindungspunkt' },
  { id: 'pegasus', title: 'Projekt-Pegasus', rule: 'Konstant mittlere bis gute Leistung.', text: 'Nicht laut, nicht wild, aber zuverlässig mit Schwung Richtung Ziel.', icon: 'Flügel über einer Projektlinie' },
  { id: 'argo', title: 'Argonaut:in der Umsetzung', rule: 'Durchschnittlich, aber zuverlässig.', text: 'Sie sind Teil der Crew, halten Kurs und wissen: Kein Heldenepos entsteht allein.', icon: 'Schiff auf digitalem Wellenpfad' },
  { id: 'sphinx', title: 'Sphinx der Schnittstelle', rule: 'Wechselhaft mit mindestens einem starken Treffer.', text: 'Sie bleiben rätselhaft, aber wenn es zählt, kommt plötzlich die richtige Antwort aus dem Nichts.', icon: 'Fragezeichen zwischen verbundenen Knoten' },
  { id: 'offizier', title: 'Odyssee-Offizier:in', rule: 'Teilnahme bis zum Schluss.', text: 'Sie haben die Reise vollständig durchquert. Das allein verdient ein digitales Lorbeerblatt.', icon: 'Etappenkarte mit Lorbeerblatt' },
  { id: 'akrobat', title: 'Akten-Akrobat:in', rule: 'Sehr schnell und aktiv.', text: 'Sie jonglieren Antworten, Fristen und Bauchgefühl mit beachtlicher Eleganz.', icon: 'Balancierender Aktenstapel mit Stern' },
  { id: 'virtuos', title: 'Verfahrens-Virtuos:in', rule: 'Stark bei rechtlich-fachlichen Fragen.', text: 'Sie spielen auf der Klaviatur der Verfahren, auch wenn manche Tasten noch beschriftet werden müssen.', icon: 'Ablaufdiagramm mit Häkchen' },
  { id: 'zwischenschritt', title: 'Held:in des gepflegten Zwischenschritts', rule: 'Niedrige bis mittlere Punktzahl, aber vollständige Teilnahme.', text: 'Sie wissen: Jede grosse digitale Reise beginnt mit einem sauber abgestimmten nächsten Schritt.', icon: 'Treppe mit hervorgehobenem nächsten Schritt' }
];
