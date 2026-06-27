import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, TextInput } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../context/AuthContext";
import { PrimaryButton, ScreenTitle } from "../components/UI";
import { colors, radius, spacing } from "../theme";

const FEEDBACK_KEY = "gc_feedback_v1";

export default function FeedbackScreen() {
  const { currentUser } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submittedCount, setSubmittedCount] = useState(0);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(FEEDBACK_KEY);
      const list = raw ? JSON.parse(raw) : [];
      setSubmittedCount(list.length);
    })();
  }, []);

  const submit = async () => {
    if (rating === 0) {
      Alert.alert("Add a rating", "Tap a star to rate your experience first.");
      return;
    }
    const raw = await AsyncStorage.getItem(FEEDBACK_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.push({
      id: `${Date.now()}`,
      userId: currentUser?.id,
      rating,
      comment,
      dateISO: new Date().toISOString(),
    });
    await AsyncStorage.setItem(FEEDBACK_KEY, JSON.stringify(list));
    setSubmittedCount(list.length);
    setRating(0);
    setComment("");
    Alert.alert("Thank you! 🙌", "Your feedback helps make the app better.");
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle="Tell us what's working and what could be more fun.">Feedback</ScreenTitle>

      <View style={styles.card}>
        <Text style={styles.label}>How are you enjoying the app?</Text>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity key={n} onPress={() => setRating(n)}>
              <Text style={[styles.star, n <= rating && styles.starActive]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Anything you'd like to share?</Text>
        <TextInput
          value={comment}
          onChangeText={setComment}
          placeholder="More flashcards, harder challenges, fewer bugs..."
          multiline
          numberOfLines={4}
          style={styles.textArea}
          placeholderTextColor={colors.textMuted}
        />

        <PrimaryButton title="Submit Feedback" onPress={submit} />
      </View>

      {submittedCount > 0 ? (
        <Text style={styles.note}>You've submitted {submittedCount} piece(s) of feedback so far. Thank you!</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  card: { backgroundColor: "#fff", borderRadius: radius.lg, padding: spacing.lg, gap: 10, borderWidth: 1, borderColor: colors.border },
  label: { fontWeight: "700", color: colors.textDark, marginTop: 6 },
  stars: { flexDirection: "row", gap: 6, marginVertical: 6 },
  star: { fontSize: 32, color: colors.border },
  starActive: { color: colors.gold },
  textArea: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: 12,
    minHeight: 90,
    textAlignVertical: "top",
    color: colors.textDark,
  },
  note: { textAlign: "center", color: colors.textMuted, marginTop: spacing.md, fontSize: 12 },
});
