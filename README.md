# Gymnasium Companion

A cross-platform (Android + iOS) React Native / Expo prototype that helps a student prepare for a Langgymnasium entrance exam. Built around the brief: structured syllabus, motivation, rewards, fun, time-bound challenges, and accurate/verifiable practice content.

## Features

- **Registration & Login** — local, on-device accounts (AsyncStorage). No backend required for this prototype.
- **Onboarding** — pick syllabus topics (German vocabulary, grammar, reading, essay writing, logical reasoning, math).
- **Daily Challenge** — easy / medium / complex tiers, each worth more points, one per day.
- **Vocabulary Trainer** — flashcard deck with flip-to-reveal and self-graded recall.
- **Grammar Drills** — multiple-choice questions with explanations, scored by difficulty.
- **Mock Exam Simulator** — timed paper, auto-submits when the clock runs out, 100 marks = 100 points.
- **Make My Week** — a 7-day study planner; checking off a session logs 1 study hour = 10 points.
- **Leaderboard** — friends competition, ranks the student's live point balance against sample friends.
- **Today's Discovery** — a daily, age-appropriate "did you know" fact tied to the student's syllabus, with **voice read-aloud** (on-device text-to-speech via `expo-speech`).
- **Rewards** — points convert to a display-only CHF reward (40 pts = 5 CHF, 100 pts = 15 CHF). Redeeming is **self-deductable** (spends points in-app); the actual cash hand-off happens between parent and child — the app does not process payments.
- **Feedback** — star rating + comment, stored on-device.
- **Profile** — lifetime points, streak, syllabus topics, logout.

## Tech Stack

- Expo (managed React Native) — single codebase runs on both Android and iOS.
- React Navigation (bottom tabs + native stack).
- AsyncStorage for all local persistence (accounts, points, study plan, feedback). No server/backend in this prototype.
- `expo-speech` for the voice-enabled daily fact.

## Running It

1. Install [Node.js](https://nodejs.org) and the Expo Go app on your Android or iOS phone.
2. From this folder:
   ```
   npm install
   npx expo start
   ```
3. Scan the QR code with Expo Go (Android: Expo Go app scanner; iOS: Camera app) to run the app on your phone. Press `a` / `i` in the terminal to launch an Android/iOS simulator instead, if you have one set up.

## Notes & Honest Limitations

- **No real backend.** Accounts, points, and plans live only on the device that created them — reinstalling the app or switching devices loses data. A production version would need a real backend (e.g. Firebase/Supabase) for cross-device sync and parent visibility.
- **No real payments.** The CHF reward figures are informational only; no money moves through the app.
- **Leaderboard is partly sample data** — only "You" reflects real progress; friend scores are static placeholders pending a real social/friends backend.
- **Content is a small sample set** — enough vocabulary/grammar/exam items to demonstrate every flow, not a full syllabus. Swap in real content via `src/data/sampleData.js`.
- Passwords are stored in plain text in local storage for this prototype — fine for a local demo, **not** acceptable for a real release (would need a backend with proper hashing).
# gymnasium-companion
