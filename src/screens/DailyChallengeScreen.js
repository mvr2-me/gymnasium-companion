import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { VOCAB_DECKS } from "../data/sampleData";
import { usePoints } from "../context/PointsContext";
import { PrimaryButton, ScreenTitle, Pill, ProgressBar } from "../components/UI";
import { colors, radius, spacing, DIFFICULTY } from "../theme";

const DECK = VOCAB_DECKS["German Vocabulary"];

// Builds a deterministic N-question multiple-choice quiz from the vocab
// deck so each difficulty tier feels distinct without needing a backend.
function buildQuiz(count) {
  const items = DECK.slice(0, count);
  return items.map((item, i) => {
    const distractors = DECK.filter((d) => d.id !== item.id)
      .slice(i, i + 3)
      .map((d) => d.translation);
    const options = [...distractors, item.translation].sort(() => Math.random() - 0.5);
    return { id: item.id, prompt: item.term, options, answer: item.translation };
  });
}

const TIERS = [
  { key: "easy", count: 3 },
  { key: "medium", count: 4 },
  { key: "complex", count: 5 },
];

export default function DailyChallengeScreen() {
  const { completeChallenge, completedChallenges } = usePoints();
  const today = new Date().toISOString().slice(0, 10);
  const alreadyDoneToday = !!completedChallenges[today];

  const [activeTier, setActiveTier] = useState(null);
  const [quiz, setQuiz] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const startTier = (tierKey, count) => {
    setQuiz(buildQuiz(count));
    setActiveTier(tierKey);
    setQIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const choose = (option) => {
    if (selected) return;
    setSelected(option);
    if (option === quiz[qIndex].answer) setCorrectCount((c) => c + 1);
  };

  const next = async () => {
    if (qIndex + 1 >= quiz.length) {
      const tier = DIFFICULTY[activeTier];
      const earned = Math.round((correctCount / quiz.length) * tier.points);
      await completeChallenge(activeTier, earned, `Daily Challenge (${tier.label})`);
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
    }
  };

  if (alreadyDoneToday && !activeTier) {
    return (
      <View style={[styles.flex, styles.center]}>
        <Text style={styles.bigEmoji}>✅</Text>
        <ScreenTitle subtitle="Come back tomorrow for a fresh challenge — your streak is safe!">
          Today's Challenge Done
        </ScreenTitle>
      </View>
    );
  }

  if (finished) {
    const tier = DIFFICULTY[activeTier];
    return (
      <View style={[styles.flex, styles.center]}>
        <Text style={styles.bigEmoji}>🔥</Text>
        <ScreenTitle subtitle={`${correctCount}/${quiz.length} correct on the ${tier.label} challenge.`}>
          Challenge Complete!
        </ScreenTitle>
      </View>
    );
  }

  if (!activeTier) {
    return (
      <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
        <ScreenTitle subtitle="Pick a difficulty. Harder challenges earn more points.">Daily Challenge</ScreenTitle>
        {TIERS.map(({ key, count }) => {
          const tier = DIFFICULTY[key];
          return (
            <TouchableOpacity key={key} style={styles.tierCard} onPress={() => startTier(key, count)} activeOpacity={0.85}>
              <View style={{ flex: 1 }}>
                <Pill text={tier.label} color={tier.color} />
                <Text style={styles.tierMeta}>{count} questions</Text>
              </View>
              <Text style={styles.tierPoints}>up to {tier.points} pts</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  }

  const q = quiz[qIndex];
  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle={`Question ${qIndex + 1} of ${quiz.length}`}>{DIFFICULTY[activeTier].label} Challenge</ScreenTitle>
      <ProgressBar progress={qIndex / quiz.length} color={DIFFICULTY[activeTier].color} />

      <View style={styles.card}>
        <Text style={styles.question}>What does "{q.prompt}" mean?</Text>
        {q.options.map((opt) => {
          const chosen = selected === opt;
          const correct = opt === q.answer;
          let bg = "#fff";
          if (selected) {
            if (correct) bg = colors.success;
            else if (chosen) bg = colors.danger;
          }
          return (
            <TouchableOpacity key={opt} onPress={() => choose(opt)} disabled={!!selected} style={[styles.option, { backgroundColor: bg }]}>
              <Text style={[styles.optionText, selected && (correct || chosen) && { color: "#fff", fontWeight: "700" }]}>{opt}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {selected ? <PrimaryButton title={qIndex + 1 >= quiz.length ? "Finish Challenge" : "Next"} onPress={next} /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  bigEmoji: { fontSize: 56, marginBottom: spacing.md },
  tierCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tierMeta: { color: colors.textMuted, marginTop: 6, fontSize: 12 },
  tierPoints: { fontWeight: "800", color: colors.textDark },
  card: { backgroundColor: "#fff", borderRadius: radius.md, padding: spacing.md, marginVertical: spacing.md, gap: 8, borderWidth: 1, borderColor: colors.border },
  question: { fontSize: 17, fontWeight: "700", marginBottom: 6, color: colors.textDark },
  option: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: 12 },
  optionText: { fontSize: 15, color: colors.textDark },
});
