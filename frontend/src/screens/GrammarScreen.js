import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { GRAMMAR_DRILLS } from "../data/sampleData";
import { usePoints } from "../context/PointsContext";
import { PrimaryButton, ScreenTitle, Pill, ProgressBar } from "../components/UI";
import { colors, radius, spacing, DIFFICULTY } from "../theme";

const DRILLS = GRAMMAR_DRILLS["German Grammar"];

export default function GrammarScreen() {
  const { recordQuizPoints } = usePoints();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const drill = DRILLS[index];
  const tier = DIFFICULTY[drill.difficulty];
  const isCorrect = selected === drill.answer;

  const choose = async (option) => {
    if (selected) return;
    setSelected(option);
    if (option === drill.answer) {
      const pts = tier.points;
      setScore((s) => s + pts);
      await recordQuizPoints(pts, `Grammar (${tier.label}): correct`);
    }
  };

  const next = () => {
    if (index + 1 >= DRILLS.length) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <ScrollView style={styles.flex} contentContainerStyle={styles.center}>
        <Text style={styles.bigEmoji}>📘</Text>
        <ScreenTitle subtitle={`You earned ${score} points across ${DRILLS.length} drills.`}>Drill Set Complete!</ScreenTitle>
        <PrimaryButton title="Try Again" onPress={restart} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle="Grammar drills get progressively trickier.">Grammar Practice</ScreenTitle>
      <ProgressBar progress={index / DRILLS.length} />

      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Pill text={tier.label} color={tier.color} />
          <Text style={styles.points}>+{tier.points} pts</Text>
        </View>
        <Text style={styles.question}>{drill.question}</Text>

        {drill.options.map((opt) => {
          const chosen = selected === opt;
          const correct = opt === drill.answer;
          let bg = "#fff";
          if (selected) {
            if (correct) bg = colors.success;
            else if (chosen) bg = colors.danger;
          }
          return (
            <TouchableOpacity
              key={opt}
              onPress={() => choose(opt)}
              disabled={!!selected}
              style={[styles.option, { backgroundColor: selected ? bg : "#fff" }]}
              activeOpacity={0.8}
            >
              <Text style={[styles.optionText, selected && (correct || chosen) && { color: "#fff", fontWeight: "700" }]}>{opt}</Text>
            </TouchableOpacity>
          );
        })}

        {selected ? (
          <View style={styles.explainBox}>
            <Text style={styles.explainTitle}>{isCorrect ? "Nice work! ✅" : "Not quite 🤔"}</Text>
            <Text style={styles.explainText}>{drill.explanation}</Text>
          </View>
        ) : null}
      </View>

      {selected ? <PrimaryButton title={index + 1 >= DRILLS.length ? "Finish" : "Next Question"} onPress={next} /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  center: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  bigEmoji: { fontSize: 56, marginBottom: spacing.md },
  card: { backgroundColor: "#fff", borderRadius: radius.md, padding: spacing.md, marginTop: spacing.md, gap: 10, borderWidth: 1, borderColor: colors.border },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  points: { fontWeight: "700", color: colors.textMuted },
  question: { ...{ fontSize: 18, fontWeight: "700", color: colors.textDark }, marginVertical: 6 },
  option: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: 12 },
  optionText: { fontSize: 15, color: colors.textDark },
  explainBox: { backgroundColor: colors.background, borderRadius: radius.sm, padding: 10, marginTop: 6 },
  explainTitle: { fontWeight: "700", marginBottom: 4 },
  explainText: { color: colors.textMuted, fontSize: 13 },
});
