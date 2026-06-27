import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";
import { usePoints } from "../context/PointsContext";
import { SYLLABUS_TOPICS } from "../data/sampleData";
import { PrimaryButton, SecondaryButton, ScreenTitle, Card, Pill } from "../components/UI";
import { colors, radius, spacing } from "../theme";

export default function ProfileScreen() {
  const { currentUser, updateCurrentUser, logout } = useAuth();
  const { totalPoints, balance, streakDays } = usePoints();
  const [editing, setEditing] = useState(false);
  const [topics, setTopics] = useState(currentUser?.syllabusTopics || []);

  const toggleTopic = (t) => setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const save = async () => {
    await updateCurrentUser({ syllabusTopics: topics });
    setEditing(false);
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle="Your account and syllabus preferences.">Profile</ScreenTitle>

      <Card style={styles.profileCard}>
        <Text style={styles.avatar}>🧑‍🎓</Text>
        <Text style={styles.name}>{currentUser?.name}</Text>
        <Text style={styles.email}>{currentUser?.email}</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{totalPoints}</Text>
            <Text style={styles.statLabel}>Lifetime pts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{balance}</Text>
            <Text style={styles.statLabel}>Balance</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{streakDays}🔥</Text>
            <Text style={styles.statLabel}>Streak</Text>
          </View>
        </View>
      </Card>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Syllabus Topics</Text>
        <TouchableOpacity onPress={() => (editing ? save() : setEditing(true))}>
          <Text style={styles.editLink}>{editing ? "Save" : "Edit"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {(editing ? SYLLABUS_TOPICS : currentUser?.syllabusTopics || []).map((t) => {
          const active = editing ? topics.includes(t) : true;
          return (
            <TouchableOpacity
              key={t}
              onPress={() => editing && toggleTopic(t)}
              style={[styles.chip, active && styles.chipActive]}
              disabled={!editing}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{t}</Text>
            </TouchableOpacity>
          );
        })}
        {!editing && (currentUser?.syllabusTopics || []).length === 0 ? (
          <Text style={styles.empty}>No topics selected yet — tap Edit to add some.</Text>
        ) : null}
      </View>

      <SecondaryButton title="Log Out" onPress={logout} style={{ marginTop: spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  profileCard: { alignItems: "center", marginBottom: spacing.lg },
  avatar: { fontSize: 48 },
  name: { fontSize: 20, fontWeight: "800", color: colors.textDark, marginTop: 4 },
  email: { color: colors.textMuted, marginBottom: 12 },
  statsRow: { flexDirection: "row", gap: spacing.lg },
  stat: { alignItems: "center" },
  statValue: { fontSize: 18, fontWeight: "800", color: colors.primary },
  statLabel: { fontSize: 11, color: colors.textMuted },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  sectionTitle: { fontWeight: "800", fontSize: 16, color: colors.textDark },
  editLink: { color: colors.primary, fontWeight: "700" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: "#fff" },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textDark, fontWeight: "600", fontSize: 13 },
  chipTextActive: { color: "#fff" },
  empty: { color: colors.textMuted, fontSize: 13 },
});
