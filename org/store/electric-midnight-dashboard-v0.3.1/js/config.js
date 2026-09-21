// Electric Midnight developer configuration.
// User-editable data (shortcuts/tools/preferences) lives in chrome.storage.

const DASHBOARD = {
  search: {
    confluence: {
      url: "https://easysys.atlassian.net/wiki/search?text=",
    },
    gemini: "https://gemini.google.com/app?q=",
    web: "https://www.google.com/search?q=",
  },

  defaults: {
    shortcuts: [
      { name: "Jira", icon: "J", url: "https://www.google.com/" },
      { name: "Salesforce", icon: "S", url: "https://www.google.com/" },
      { name: "Slack", icon: "↗", url: "https://www.google.com/" },
      { name: "Obsidian", icon: "O", url: "https://obsidian.md/" },
      { name: "Confluence", icon: "C", url: "https://www.google.com/" },
      { name: "Calendar", icon: "C", url: "https://calendar.google.com/" },
      { name: "Drive", icon: "D", url: "https://drive.google.com/" },
    ],
    tools: [
      {
        name: "Jira",
        icon: "J",
        url: "https://www.google.com/",
        description: "Projects & issues",
      },
      {
        name: "Salesforce",
        icon: "S",
        url: "https://www.google.com/",
        description: "CRM",
      },
      {
        name: "Confluence",
        icon: "C",
        url: "https://www.google.com/",
        description: "Knowledge base",
      },
      {
        name: "Calendar",
        icon: "C",
        url: "https://calendar.google.com/",
        description: "Today's meetings",
      },
    ],
  },

  quotes: [
    { text: "Der Weg ist das Ziel.", author: "Konfuzius" },
    {
      text: "Ein Verliebter betrachtet eine Blume mit anderen Augen als ein Kamel.",
      author: "Sprichwort aus Ägypten",
    },
    {
      text: "Humor ist der Knopf, der verhindert, dass uns der Kragen platzt.",
      author: "Joachim Ringelnatz",
    },
    {
      text: "Wer spricht, wiederholt nur, was er schon weiss. Wer zuhört, kann vielleicht noch was lernen",
      author: "Dalai Lama",
    },
    { text: "Dum spiro, spero", author: "Solange ich atme, lebe ich." },
    {
      text: "Schnelles Laufen ist keine Garantie dafür, das Ziel zu erreichen.",
      author: "Sprichwort der Shona",
    },
    { text: "Do or do not. There is no try.", author: "Yoda" },
    { text: "Nihil fit sine causa", author: "Nichts geschieht ohne Grund." },
    {
      text: "Man erkennt die Klugheit eines Menschen an seinen Antworten. Man erkennt die Weisheit an seinen Fragen.",
      author: "Naguib Mahfouz",
    },
    {
      text: "Crescit sub pondere virtus",
      author: "Unter der Last wächst die Stärke.",
    },
    {
      text: "Lieber öppis ha und nöd bruche, als öppis bruche und nöd ha.",
      author: "Patrick Fernandez",
    },
    { text: "Sapentia pontentia est", author: "Wissen ist macht" },
    {
      text: "Behandle deinen Gast zwei Tage lang als Gast, aber am dritten Tag gib ihm eine Hacke.",
      author: "Suaheli-Sprichwort",
    },
    {
      text: "Lebe, als würdest du morgen sterben. Lerne, als würdest du ewig leben.",
      author: "Mahatma Gandhi",
    },
    {
      text: "Mut ist nicht die Abwesenheit von Angst, sondern die Erkenntnis, dass etwas anderes wichtiger ist als die Angst.",
      author: "Franklin D. Roosevelt",
    },
    {
      text: "Ein Boot kommt nicht voran, wenn jeder auf seine Art rudert.",
      author: "Sprichwort auf Swahili",
    },
    { text: "Disce pati", author: "Lerne zu ertragen" },
    { text: "Ich weiß, dass ich nichts weiß.", author: "Sokrates" },
    {
      text: "Wenn du jemanden ohne Lächeln siehst, gib ihm deins.",
      author: "Jerry Lewis",
    },
    {
      text: "Das Gras wächst nicht schneller, wenn man daran zieht.",
      author: "Sprichwort aus Sambia",
    },
    { text: "Errare humanum est.", author: "Irren ist menschlisch." },
    {
      text: "Nicht Waffen töten Menschen, sondern Menschen töten Menschen",
      author: "DMX (Born 2 Die)",
    },
    {
      text: "Das Leben ist wie eine Schachtel Pralinen – man weiß nie, was man bekommt.",
      author: "Forrest Gump",
    },
    {
      text: "Das, was du tust, schreit so laut, dass ich nicht hören kann, was du sagst.",
      author: "Sprichwort aus Mosambik",
    },
    {
      text: "Intelligence is the ability to avoid doing work, yet getting the work done.",
      author: "Linus Torvalds",
    },
    {
      text: "Der einzige Mensch, der sich vernünftig benimmt, ist mein Schneider. Er nimmt jedes Mal neu Mass, wenn er mich trifft.",
      author: "George Bernard Shaw",
    },
    {
      text: "Ein großer Stuhl macht noch keinen König.",
      author: "Sprichwort aus dem Sudan",
    },
    {
      text: "Es sind nicht die Jahre Deines Lebens, die zählen. Was zählt, ist das Leben innerhalb dieser Jahre.",
      author: "Abraham Lincoln",
    },
    {
      text: "Ein Tag ohne Lächeln ist ein verlorener Tag.",
      author: "Charlie Chaplin",
    },
    {
      text: "Software is like sex: it's better when it's free.",
      author: "Linus Torvalds",
    },
    {
      text: "Faulheit ist die Furcht vor bevorstehender Arbeit.",
      author: "Markus Tullius Cicero",
    },
    {
      text: "Persönlichkeiten werden nicht durch schöne Reden geformt, sondern durch Arbeit und eigene Leistung.",
      author: "Albert Einstein",
    },
    {
      text: "Es gibt nur eins, was auf Dauer teurer ist als Bildung, keine Bildung.",
      author: "John F. Kennedy",
    },
    {
      text: "Nur die Weisesten und die Dümmsten können sich nicht ändern.",
      author: "Konfuzius",
    },
    {
      text: "Eine Warnung ist für den Weisen ein Segen, für den Narren eine Beleidigung.",
      author: "Sprichwort auf Swahili",
    },
    {
      text: "Lernen, ohne zu denken, ist eitel; denken, ohne zu lernen, gefährlich.",
      author: "Konfuzius",
    },
    {
      text: "Man braucht zwei Jahre um sprechen zu lernen und fünfzig, um schweigen zu lernen.",
      author: "Ernest Hemingway",
    },
    {
      text: "Die meisten Menschen sind bereit zu lernen, aber nur die wenigsten, sich belehren zu lassen.",
      author: "Winston Churchill",
    },
  ],

  commands: [
    { id: "focus-search", name: "Focus search" },
    { id: "dashboard", name: "Search dashboard" },
    { id: "confluence", name: "Search Confluence" },
    { id: "gemini", name: "Ask Gemini" },
    { id: "web", name: "Search web" },
    { id: "customize", name: "Customize dashboard" },
  ],

  widgets: {
    jiraNotifications: [
      { title: "3 new mentions", meta: "Project Alpha" },
      { title: "Issue assigned to you", meta: "PROJ-1842" },
      { title: "Comment on your issue", meta: "PROJ-1819" },
    ],
    jiraOverdue: [
      { title: "Update customer documentation", meta: "2 days overdue" },
      { title: "Review sprint tickets", meta: "1 day overdue" },
    ],
    calendar: [
      { time: "10:00", title: "Team sync", meta: "30 min" },
      { time: "13:30", title: "Project meeting", meta: "45 min" },
      { time: "15:00", title: "Customer call", meta: "30 min" },
    ],
  },
};
