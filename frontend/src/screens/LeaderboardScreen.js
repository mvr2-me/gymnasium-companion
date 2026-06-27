import React, { useMemo } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SAMPLE_LEADERBOARD } from "../data/sampleData";
import { usePoints } from "../context/PointsContext";
import { useAuth } from "../context/AuthContext";
import { ScreenTitle, Pill } from "../components/UI";
import { colors, radius, spacing } from "../theme";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function LeaderboardScreen() {
  const { balance } = usePoints();
  const { currentUser } = useAuth();

  const ranked = useMemo(() => {
    const withYou = SAMPLE_LEADERBOARD.map((entry) =>
      entry.isCurrentUser ? { ...entry, name: currentUser?.name || "You", points: balance } : entry
    );
    return [...withYou].sort((a, b) => b.points - a.points);
  }, [balance, currentUser]);

  return (
    <View style={styles.flex}>
      <View style={{ padding: spacing.lg, paddingBottom: 0 }}>
        <ScreenTitle subtitle="Friendly competition — see how your points stack up this week.">Leaderboard</ScreenTitle>
      </View>
      <FlatList
        data={ranked}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: spacing.sm }}
        renderItem={({ item, index }) => (
          <View style={[styles.row, item.isCurrentUser && styles.rowHighlight]}>
            <Text style={styles.rank}>{MEDALS[index] || `#${index + 1}`}</Text>
            <Text style={[styles.name, item.isCurrentUser && { fontWeight: "800" }]}>{item.name}</Text>
            <Pill text={`${item.points} pts`} color={item.isCurrentUser ? colors.primary : colors.border} textColor={item.isCurrentUser ? "#fff" : colors.textDark} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowHighlight: { borderColor: colors.primary, borderWidth: 2 },
  rank: { fontSize: 18, width: 36 },
  name: { flex: 1, fontSize: 15, color: colors.textDark },
});
