import React, { useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";
import { usePoints } from "../context/PointsContext";
import { SYLLABUS_TOPICS } from "../data/sampleData";
import { PrimaryButton, ScreenTitle, LabeledInput } from "../components/UI";
import { colors, radius, spacing } from "../theme";

function nextSevenDays() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function StudyPlanScreen() {
  const { currentUser } = useAuth();
  const { studyPlan, setStudyPlanForWeek, toggleStudyPlanItem, logStudyHours } = usePoints();
  const days = useMemo(nextSevenDays, []);
  const topics = currentUser?.syllabusTopics?.length ? currentUser.syllabusTopics : SYLLABUS_TOPICS;

  const [pickerDay, setPickerDay] = useState(null);
  const [time, setTime] = useState("");

  const addItem = async (dateISO, topic) => {
    const existing = studyPlan[dateISO] || [];
    const item = { id: `${Date.now()}`, topic, time: time || "Flexible", done: false };
    await setStudyPlanForWeek({ [dateISO]: [...existing, item] });
    setTime("");
    setPickerDay(null);
  };

  const logHour = async (dateISO, item) => {
    await toggleStudyPlanItem(dateISO, item.id);
    if (!item.done) {
      await logStudyHours(1);
      Alert.alert("Logged!", "+10 points for 1 study hour.");
    }
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle="Build your week, then check off sessions as you study (each completed session logs 1 study hour = 10 pts).">
        Make My Week
      </ScreenTitle>

      {days.map((d) => {
        const iso = d.toISOString().slice(0, 10);
        const items = studyPlan[iso] || [];
        const label = `${DAY_NAMES[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;
        return (
          <View key={iso} style={styles.dayCard}>
            <Text style={styles.dayLabel}>{label}</Text>

            {items.map((item) => (
              <TouchableOpacity key={item.id} style={styles.itemRow} onPress={() => logHour(iso, item)} activeOpacity={0.7}>
                <Text style={styles.checkbox}>{item.done ? "☑" : "☐"}</Text>
                <Text style={[styles.itemText, item.done && { textDecorationLine: "line-through", color: colors.textMuted }]}>
                  {item.topic} · {item.time}
                </Text>
              </TouchableOpacity>
            ))}

            {pickerDay === iso ? (
              <View style={styles.addBox}>
                <LabeledInput label="Time (e.g. 5pm)" value={time} onChangeText={setTime} placeholder="5:00 PM" />
                <View style={styles.topicGrid}>
                  {topics.map((t) => (
                    <TouchableOpacity key={t} style={styles.topicChip} onPress={() => addItem(iso, t)}>
                      <Text style={styles.topicChipText}>{t}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : (
              <TouchableOpacity onPress={() => setPickerDay(iso)}>
                <Text style={styles.addLink}>+ Add study session</Text>
              </TouchableOpacity>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  dayCard: { backgroundColor: "#fff", borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  dayLabel: { fontWeight: "800", fontSize: 15, color: colors.primary, marginBottom: 6 },
  itemRow: { flexDirection: "row", alignItems: "center", paddingVertical: 6, gap: 8 },
  checkbox: { fontSize: 18, color: colors.accent },
  itemText: { fontSize: 14, color: colors.textDark },
  addLink: { color: colors.primary, fontWeight: "600", marginTop: 4 },
  addBox: { marginTop: 8, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 },
  topicGrid: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  topicChip: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 6 },
  topicChipText: { fontSize: 12, color: colors.textDark },
});
