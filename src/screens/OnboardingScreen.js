import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import { SYLLABUS_TOPICS } from "../data/sampleData";
import { PrimaryButton, ScreenTitle } from "../components/UI";
import { colors, radius, spacing } from "../theme";

export default function OnboardingScreen() {
  const { updateCurrentUser } = useAuth();
  const [selected, setSelected] = useState([]);

  const toggle = (topic) => {
    setSelected((prev) => (prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]));
  };

  const finish = async () => {
    await updateCurrentUser({ syllabusTopics: selected, onboarded: true });
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={styles.container}>
      <ScreenTitle subtitle="Pick the topics on your entrance-exam syllabus. You can change these later in your profile.">
        Build Your Syllabus
      </ScreenTitle>

      <View style={styles.grid}>
        {SYLLABUS_TOPICS.map((topic) => {
          const active = selected.includes(topic);
          return (
            <TouchableOpacity
              key={topic}
              onPress={() => toggle(topic)}
              style={[styles.chip, active && styles.chipActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{topic}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <PrimaryButton
        title={selected.length ? `Start with ${selected.length} topic${selected.length > 1 ? "s" : ""}` : "Select at least one topic"}
        onPress={finish}
        disabled={selected.length === 0}
        style={{ marginTop: spacing.lg }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.lg, paddingTop: spacing.xl },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textDark, fontWeight: "600" },
  chipTextActive: { color: "#fff" },
});
