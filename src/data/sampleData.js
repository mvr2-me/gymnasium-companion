// Sample syllabus content for Langgymnasium entrance-exam prep.
// In a production build this would come from a real content service —
// here it's static so the prototype is fully playable offline.

export const SYLLABUS_TOPICS = [
  "German Vocabulary",
  "German Grammar",
  "Reading Comprehension",
  "Essay Writing",
  "Logical Reasoning",
  "Mathematics Basics",
];

export const VOCAB_DECKS = {
  "German Vocabulary": [
    { id: "v1", term: "die Reise", translation: "the journey", example: "Die Reise war lang." },
    { id: "v2", term: "der Erfolg", translation: "the success", example: "Ihr Erfolg war verdient." },
    { id: "v3", term: "verstehen", translation: "to understand", example: "Ich verstehe die Frage." },
    { id: "v4", term: "die Neugier", translation: "curiosity", example: "Seine Neugier war grenzenlos." },
    { id: "v5", term: "behaupten", translation: "to claim/assert", example: "Er behauptet, recht zu haben." },
    { id: "v6", term: "die Herausforderung", translation: "the challenge", example: "Das war eine große Herausforderung." },
    { id: "v7", term: "vermeiden", translation: "to avoid", example: "Wir vermeiden Fehler durch Übung." },
    { id: "v8", term: "die Geduld", translation: "patience", example: "Geduld ist eine Tugend." },
  ],
};

export const GRAMMAR_DRILLS = {
  "German Grammar": [
    {
      id: "g1",
      difficulty: "easy",
      question: "Ich ___ jeden Tag Deutsch.",
      options: ["lerne", "lernst", "lernt", "lernen"],
      answer: "lerne",
      explanation: "First person singular present tense: ich lerne.",
    },
    {
      id: "g2",
      difficulty: "medium",
      question: "Wähle die richtige Präposition: Ich warte ___ den Bus.",
      options: ["auf", "an", "in", "bei"],
      answer: "auf",
      explanation: "'warten auf' is a fixed verb-preposition pairing.",
    },
    {
      id: "g3",
      difficulty: "complex",
      question: "Konjunktiv II: Wenn ich Zeit hätte, ___ ich dich besuchen.",
      options: ["würde", "werde", "wurde", "war"],
      answer: "würde",
      explanation: "Konjunktiv II uses 'würde' + infinitive for hypotheticals.",
    },
  ],
};

export const MOCK_EXAM_PAPERS = [
  {
    id: "paper-1",
    title: "Practice Paper A — Mixed Topics",
    durationMinutes: 20,
    totalMarks: 20,
    questions: [
      { id: "p1q1", prompt: "Translate: 'the challenge'", options: ["die Herausforderung", "die Geduld", "der Erfolg", "die Reise"], answer: "die Herausforderung", marks: 4 },
      { id: "p1q2", prompt: "Fill the blank: Er ___ (sein) sehr klug.", options: ["ist", "sind", "bin", "seid"], answer: "ist", marks: 4 },
      { id: "p1q3", prompt: "12 × 7 = ?", options: ["72", "84", "94", "81"], answer: "84", marks: 4 },
      { id: "p1q4", prompt: "Choose the synonym for 'behaupten'", options: ["claim", "avoid", "wait", "understand"], answer: "claim", marks: 4 },
      { id: "p1q5", prompt: "Which sentence uses Konjunktiv II correctly?", options: ["Wenn ich Zeit hätte, würde ich kommen.", "Wenn ich Zeit habe, würde ich kommen.", "Wenn ich Zeit hätte, komme ich.", "Ich hätte Zeit kommen."], answer: "Wenn ich Zeit hätte, würde ich kommen.", marks: 4 },
    ],
  },
];

// Short, age-appropriate "did you know" facts tied to syllabus topics.
// Designed to be read aloud via text-to-speech to spark curiosity.
export const DAILY_FACTS = [
  {
    id: "f1",
    topic: "German Vocabulary",
    headline: "Why German loves long words",
    text: "Did you know German can build one giant word out of several smaller ones? It's called a compound word — like 'Handschuh' (hand-shoe) for 'glove'! Spotting the small words inside a big one is a great trick for guessing meanings on test day.",
  },
  {
    id: "f2",
    topic: "Mathematics Basics",
    headline: "The pattern hiding in multiplication",
    text: "Here's a neat shortcut: to multiply any number by 9, multiply it by 10 and subtract the number itself. So 9 × 7 = 70 − 7 = 63. Tricks like this save precious seconds in a timed paper!",
  },
  {
    id: "f3",
    topic: "Logical Reasoning",
    headline: "Detectives use this every day",
    text: "Logical reasoning puzzles use the exact same skill real detectives use: ruling out what CAN'T be true to find what MUST be true. Next time you're stuck, try crossing out the impossible answers first.",
  },
  {
    id: "f4",
    topic: "Essay Writing",
    headline: "Why the best essays have a 'hook'",
    text: "Strong essays often start with a surprising question or a vivid mini-story — that's called a 'hook'. It grabs the reader's attention in the first sentence, before they've even decided to keep reading!",
  },
];

// Mock leaderboard — replace with real friend data once a backend exists.
export const SAMPLE_LEADERBOARD = [
  { id: "u1", name: "Lina", points: 480 },
  { id: "u2", name: "Noah", points: 410 },
  { id: "u3", name: "Mia", points: 365 },
  { id: "u4", name: "You", points: 0, isCurrentUser: true },
  { id: "u5", name: "Theo", points: 290 },
];
