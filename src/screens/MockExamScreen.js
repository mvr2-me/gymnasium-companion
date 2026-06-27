import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { MOCK_EXAM_PAPERS } from "../data/sampleData";
import { usePoints } from "../context/PointsContext";
import { PrimaryButton, ScreenTitle, ProgressBar, Pill } from "../components/UI";
import { colors, radius, spacing } from "../theme";

const paper = MOCK_EXAM_PAPERS[0];

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function MockExamScreen() {
  const { recordPaperScore } = usePoints();
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(paper.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (started && !submitted) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(timerRef.current);
            handleSubmit(true);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [started, submitted]);

  const selectAnswer = (qid, option) => {
    if (submitted) return;
    setAnswers((a) => ({ ...a, [qid]: option }));
  };

  const handleSubmit = async (auto = false) => {
    clearInterval(timerRef.current);
    let marksScored = 0;
    paper.questions.forEach((q) => {
      if (answers[q.id] === q.answer) marksScored += q.marks;
    });
    setSubmitted(true);
    const pointsEntry = await recordPaperScore(marksScored, paper.totalMarks, paper.title);
    setResult({ marksScored, points: marksScored });
    if (auto) Alert.alert("Time's up!", "Your paper was auto-submitted.");
  };

  const restart = () => {
    setStarted(false);
    setSubmitted(false);
    setAnswers({});
    setSecondsLeft(paper.durationMinutes * 60);
    setResult(null);
  };

  if (!started) {
    return (
      <View style={[styles.flex, styles.center]}>
        <Text style={styles.bigEmoji}>📝</Text>
        <ScreenTitle subtitle={`${paper.questions.length} questions · ${paper.totalMarks} marks · ${paper.durationMinutes} min timed`}>
          {paper.title}
        </ScreenTitle>
        <Text style={styles.note}>Marks convert straight to points: 100 marks = 100 points.</Text>
        <PrimaryButton title="Start Timed Paper" onPress={() => setStarted(true)} />
      </View>
    );
  }

  if (submitted) {
    return (
      <ScrollView style={styles.flex} contentContainerStyle={styles.center}>
        <Text style={styles.bigEmoji}>{result.marksScored >= paper.totalMarks * 0.7 ? "🏆" : "📈"}</Text>
        <ScreenTitle subtitle={`${result.marksScored}/${paper.totalMarks} marks → +${result.points} points`}>Paper Submitted</ScreenTitle>
        <PrimaryButton title="Try Another Attempt" onPress={restart} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={styles.rowBetween}>
        <ScreenTitle subtitle={paper.title}>Time Left: {formatTime(secondsLeft)}</ScreenTitle>
        <Pill text={`${Object.keys(answers).length}/${paper.questions.length} answered`} color={colors.primaryLight} />
      </View>
      <ProgressBar progress={secondsLeft / (paper.durationMinutes * 60)} color={secondsLeft < 60 ? colors.danger : colors.accent} />

      {paper.questions.map((q, i) => (
        <View key={q.id} style={styles.card}>
          <Text style={styles.questionLabel}>
            Q{i + 1} · {q.marks} marks
          </Text>
          <Text style={styles.question}>{q.prompt}</Text>
          {q.options.map((opt) => {
            const chosen = answers[q.id] === opt;
            return (
              <TouchableOpacity
                key={opt}
                onPress={() => selectAnswer(q.id, opt)}
                style={[styles.option, chosen && { backgroundColor: colors.primary, borderColor: colors.primary }]}
                activeOpacity={0.8}
              >
                <Text style={[styles.optionText, chosen && { color: "#fff", fontWeight: "700" }]}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}

      <PrimaryButton title="Submit Paper" onPress={() => handleSubmit(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  center: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  bigEmoji: { fontSize: 56, marginBottom: spacing.md },
  note: { color: colors.textMuted, marginBottom: spacing.md, textAlign: "center" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  card: { backgroundColor: "#fff", borderRadius: radius.md, padding: spacing.md, marginVertical: spacing.sm, gap: 8, borderWidth: 1, borderColor: colors.border },
  questionLabel: { color: colors.textMuted, fontWeight: "700", fontSize: 12 },
  question: { fontSize: 16, fontWeight: "700", color: colors.textDark, marginBottom: 4 },
  option: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: 10 },
  optionText: { fontSize: 14, color: colors.textDark },
});
