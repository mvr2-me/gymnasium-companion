import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { VOCAB_DECKS } from "../data/sampleData";
import { usePoints } from "../context/PointsContext";
import { PrimaryButton, SecondaryButton, ScreenTitle, ProgressBar, Pill } from "../components/UI";
import { colors, radius, spacing } from "../theme";

const DECK = VOCAB_DECKS["German Vocabulary"];
const POINTS_PER_CARD = 2;

export default function VocabularyScreen() {
  const { recordQuizPoints } = usePoints();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [done, setDone] = useState(false);

  const card = DECK[index];
  const progress = (index + (done ? 1 : 0)) / DECK.length;

  const handleResponse = async (gotIt) => {
    if (gotIt) {
      setKnown((k) => k + 1);
      await recordQuizPoints(POINTS_PER_CARD, `Knew "${card.term}"`);
    }
    if (index + 1 >= DECK.length) {
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setFlipped(false);
    }
  };

  const restart = () => {
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setDone(false);
  };

  if (done) {
    return (
      <ScrollView style={styles.flex} contentContainerStyle={styles.center}>
        <Text style={styles.bigEmoji}>🎉</Text>
        <ScreenTitle subtitle={`You knew ${known} of ${DECK.length} words — +${known * POINTS_PER_CARD} points.`}>
          Deck Complete!
        </ScreenTitle>
        <PrimaryButton title="Practice Again" onPress={restart} />
      </ScrollView>
    );
  }

  return (
    <View style={styles.flex}>
      <View style={{ padding: spacing.lg, paddingBottom: 0 }}>
        <ScreenTitle subtitle="Tap the card to reveal the translation.">Vocabulary Flashcards</ScreenTitle>
        <ProgressBar progress={progress} />
        <Text style={styles.counter}>
          Card {index + 1} / {DECK.length}
        </Text>
      </View>

      <View style={styles.cardArea}>
        <TouchableOpacity style={styles.card} onPress={() => setFlipped((f) => !f)} activeOpacity={0.9}>
          {!flipped ? (
            <Text style={styles.term}>{card.term}</Text>
          ) : (
            <>
              <Text style={styles.translation}>{card.translation}</Text>
              <Text style={styles.example}>"{card.example}"</Text>
            </>
          )}
          <Pill text={flipped ? "Tap to hide" : "Tap to reveal"} color={colors.border} textColor={colors.textMuted} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <SecondaryButton title="😅 Still learning" onPress={() => handleResponse(false)} />
        <PrimaryButton title="✅ I knew it (+2)" onPress={() => handleResponse(true)} color={colors.success} style={{ flex: 1, marginLeft: spacing.sm }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  center: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  bigEmoji: { fontSize: 56, marginBottom: spacing.md },
  counter: { textAlign: "center", color: colors.textMuted, marginTop: spacing.sm, fontSize: 12 },
  cardArea: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.lg },
  card: {
    width: "100%",
    minHeight: 220,
    backgroundColor: "#fff",
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  term: { fontSize: 30, fontWeight: "800", color: colors.primary, textAlign: "center" },
  translation: { fontSize: 24, fontWeight: "800", color: colors.accent, textAlign: "center" },
  example: { fontSize: 14, color: colors.textMuted, fontStyle: "italic", textAlign: "center" },
  footer: { flexDirection: "row", padding: spacing.lg, alignItems: "center" },
});
