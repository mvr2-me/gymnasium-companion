import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useAuth } from "../context/AuthContext";
import { usePoints } from "../context/PointsContext";
import { Card, Pill, PointsBadge } from "../components/UI";
import { colors, radius, spacing } from "../theme";

const QUICK_LINKS = [
  { key: "DailyChallenge", emoji: "🎯", title: "Daily Challenge", subtitle: "Easy, medium or complex" },
  { key: "Vocabulary", emoji: "🃏", title: "Vocabulary", subtitle: "Flashcard practice" },
  { key: "Grammar", emoji: "📘", title: "Grammar Drills", subtitle: "Sharpen your structures" },
  { key: "MockExam", emoji: "📝", title: "Mock Exam", subtitle: "Timed practice paper" },
  { key: "PersonaFact", emoji: "🔊", title: "Today's Discovery", subtitle: "Listen to a fun fact" },
  { key: "Feedback", emoji: "💬", title: "Feedback", subtitle: "Tell us what you think" },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function HomeScreen({ navigation }) {
  const { currentUser } = useAuth();
  const { balance, streakDays, completedChallenges } = usePoints();
  const today = new Date().toISOString().slice(0, 10);
  const challengeDone = !!completedChallenges[today];

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.greeting}>{greeting()}, {currentUser?.name?.split(" ")[0] || "Student"} 👋</Text>
          <Text style={styles.streak}>{streakDays} day streak {streakDays > 0 ? "🔥" : ""}</Text>
        </View>
        <PointsBadge points={balance} />
      </View>

      <Card style={styles.challengeCard}>
        <Text style={styles.challengeTitle}>{challengeDone ? "Today's challenge: done ✅" : "Today's challenge is waiting"}</Text>
        <Text style={styles.challengeSub}>
          {challengeDone ? "Great job — come back tomorrow for a new one." : "Pick easy, medium, or complex and earn points."}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate("DailyChallenge")} style={styles.challengeButton}>
          <Text style={styles.challengeButtonText}>{challengeDone ? "View Challenge" : "Start Now →"}</Text>
        </TouchableOpacity>
      </Card>

      <Text style={styles.sectionTitle}>Practice</Text>
      <View style={styles.grid}>
        {QUICK_LINKS.map((link) => (
          <TouchableOpacity key={link.key} style={styles.tile} onPress={() => navigation.navigate(link.key)} activeOpacity={0.85}>
            <Text style={styles.tileEmoji}>{link.emoji}</Text>
            <Text style={styles.tileTitle}>{link.title}</Text>
            <Text style={styles.tileSubtitle}>{link.subtitle}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.md },
  greeting: { fontSize: 20, fontWeight: "800", color: colors.textDark },
  streak: { color: colors.textMuted, marginTop: 2 },
  challengeCard: { backgroundColor: colors.primary, marginBottom: spacing.lg },
  challengeTitle: { color: "#fff", fontWeight: "800", fontSize: 16 },
  challengeSub: { color: "rgba(255,255,255,0.85)", marginTop: 4, marginBottom: 12, fontSize: 13 },
  challengeButton: { backgroundColor: "rgba(255,255,255,0.2)", paddingVertical: 10, borderRadius: radius.sm, alignItems: "center" },
  challengeButtonText: { color: "#fff", fontWeight: "700" },
  sectionTitle: { fontWeight: "800", fontSize: 16, color: colors.textDark, marginBottom: spacing.sm },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, justifyContent: "space-between" },
  tile: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tileEmoji: { fontSize: 26, marginBottom: 6 },
  tileTitle: { fontWeight: "700", color: colors.textDark, fontSize: 14 },
  tileSubtitle: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
});
