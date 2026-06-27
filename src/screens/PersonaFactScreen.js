import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import * as Speech from "expo-speech";
import { DAILY_FACTS } from "../data/sampleData";
import { useAuth } from "../context/AuthContext";
import { PrimaryButton, SecondaryButton, ScreenTitle, Pill } from "../components/UI";
import { colors, radius, spacing } from "../theme";

// "Persona" companion: a friendly daily-fact narrator that reads an
// age-appropriate, syllabus-linked fact aloud via on-device TTS so kids
// can listen while doing something else — designed to spark curiosity
// rather than feel like another worksheet.
function pickFactForToday(topics) {
  const dayIndex = Math.floor(Date.now() / 86400000);
  const pool = topics?.length ? DAILY_FACTS.filter((f) => topics.includes(f.topic)) : DAILY_FACTS;
  const list = pool.length ? pool : DAILY_FACTS;
  return list[dayIndex % list.length];
}

export default function PersonaFactScreen() {
  const { currentUser } = useAuth();
  const fact = useMemo(() => pickFactForToday(currentUser?.syllabusTopics), [currentUser]);
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`${fact.headline}. ${fact.text}`, {
      rate: 0.95,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle="Your daily curiosity boost — listen or read.">Today's Discovery</ScreenTitle>

      <View style={styles.card}>
        <Pill text={fact.topic} color={colors.accent} />
        <Text style={styles.headline}>{fact.headline}</Text>
        <Text style={styles.body}>{fact.text}</Text>

        <PrimaryButton
          title={speaking ? "⏹ Stop Reading" : "🔊 Read Aloud"}
          onPress={speak}
          color={speaking ? colors.danger : colors.secondary}
        />
      </View>

      <Text style={styles.hint}>A new fact unlocks every day, tied to the topics you picked during setup.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  card: { backgroundColor: "#fff", borderRadius: radius.lg, padding: spacing.lg, gap: 12, borderWidth: 1, borderColor: colors.border },
  headline: { fontSize: 20, fontWeight: "800", color: colors.textDark, marginTop: 6 },
  body: { fontSize: 15, color: colors.textDark, lineHeight: 22 },
  hint: { color: colors.textMuted, fontSize: 12, textAlign: "center", marginTop: spacing.md },
});
