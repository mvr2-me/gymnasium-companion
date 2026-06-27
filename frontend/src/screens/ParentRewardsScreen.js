import React from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { usePoints } from "../context/PointsContext";
import { useAuth } from "../context/AuthContext";
import { PrimaryButton, ScreenTitle, Card, Pill } from "../components/UI";
import { colors, spacing, REWARD_TIERS, pointsToChf } from "../theme";

// Parent-facing view of the reward structure. Redeeming a tier only
// deducts points in-app (self-deductable) — the actual cash hand-off
// happens between parent and child outside the app. No payments are
// processed here by design.
export default function ParentRewardsScreen() {
  const { currentUser } = useAuth();
  const { balance, totalPoints, redeemedPoints, redeemPoints, history } = usePoints();

  const redeem = async (tier) => {
    try {
      await redeemPoints(tier.points);
      Alert.alert(
        "Reward unlocked! 🎁",
        `${tier.points} points redeemed for a CHF ${tier.chf} reward. Ask a parent or guardian to hand it over.`
      );
    } catch (e) {
      Alert.alert("Not enough points yet", e.message);
    }
  };

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ padding: spacing.lg }}>
      <ScreenTitle subtitle={`For ${currentUser?.parentEmail ? "parents tracking" : "tracking"} ${currentUser?.name || "this student"}'s progress.`}>
        Rewards
      </ScreenTitle>

      <Card style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Redeemable Balance</Text>
        <Text style={styles.balanceValue}>{balance} pts</Text>
        <Text style={styles.balanceSub}>≈ CHF {pointsToChf(balance).toFixed(2)} at current reward rate</Text>
        <View style={styles.row}>
          <Pill text={`Lifetime: ${totalPoints} pts`} color={colors.border} textColor={colors.textDark} />
          <Pill text={`Redeemed: ${redeemedPoints} pts`} color={colors.border} textColor={colors.textDark} />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Reward Tiers</Text>
      {REWARD_TIERS.map((tier) => (
        <Card key={tier.points} style={styles.tierRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.tierTitle}>{tier.points} points → CHF {tier.chf}</Text>
            <Text style={styles.tierSub}>Self-deductable: redeeming spends points immediately.</Text>
          </View>
          <PrimaryButton title="Redeem" onPress={() => redeem(tier)} disabled={balance < tier.points} style={{ paddingHorizontal: 16 }} />
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Recent Activity</Text>
      {history.slice(0, 10).map((h) => (
        <View key={h.id} style={styles.historyRow}>
          <Text style={styles.historyLabel}>{h.label}</Text>
          <Text style={[styles.historyAmount, { color: h.amount >= 0 ? colors.success : colors.danger }]}>
            {h.amount >= 0 ? "+" : ""}
            {h.amount}
          </Text>
        </View>
      ))}
      {history.length === 0 ? <Text style={styles.empty}>No activity yet — complete a challenge to get started!</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  balanceCard: { alignItems: "center", marginBottom: spacing.md },
  balanceLabel: { color: colors.textMuted, fontWeight: "600" },
  balanceValue: { fontSize: 36, fontWeight: "800", color: colors.primary, marginVertical: 4 },
  balanceSub: { color: colors.textMuted, fontSize: 12, marginBottom: 10 },
  row: { flexDirection: "row", gap: 8 },
  sectionTitle: { fontWeight: "800", fontSize: 16, color: colors.textDark, marginTop: spacing.md, marginBottom: spacing.sm },
  tierRow: { flexDirection: "row", alignItems: "center", marginBottom: spacing.sm, gap: 10 },
  tierTitle: { fontWeight: "700", color: colors.textDark },
  tierSub: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  historyRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  historyLabel: { color: colors.textDark, flex: 1, paddingRight: 8 },
  historyAmount: { fontWeight: "800" },
  empty: { color: colors.textMuted, textAlign: "center", marginTop: spacing.md },
});
