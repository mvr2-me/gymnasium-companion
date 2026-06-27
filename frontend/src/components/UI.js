import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from "react-native";
import { colors, radius, spacing, typography, shadow } from "../theme";

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PrimaryButton({ title, onPress, disabled, color = colors.primary, style }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, { backgroundColor: disabled ? colors.border : color }, style]}
      activeOpacity={0.85}
    >
      <Text style={[styles.buttonText, disabled && { color: colors.textMuted }]}>{title}</Text>
    </TouchableOpacity>
  );
}

export function SecondaryButton({ title, onPress, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.secondaryButton, style]} activeOpacity={0.7}>
      <Text style={styles.secondaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );
}

export function LabeledInput({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, autoCapitalize = "none" }) {
  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={styles.input}
        placeholderTextColor={colors.textMuted}
      />
    </View>
  );
}

export function PointsBadge({ points, label = "pts" }) {
  return (
    <View style={styles.pointsBadge}>
      <Text style={styles.pointsBadgeText}>
        {points} {label}
      </Text>
    </View>
  );
}

export function ProgressBar({ progress = 0, color = colors.accent, height = 10 }) {
  const pct = Math.max(0, Math.min(1, progress));
  return (
    <View style={[styles.progressTrack, { height, borderRadius: height / 2 }]}>
      <View
        style={[
          styles.progressFill,
          { width: `${pct * 100}%`, backgroundColor: color, borderRadius: height / 2 },
        ]}
      />
    </View>
  );
}

export function Pill({ text, color = colors.primary, textColor = "#fff" }) {
  return (
    <View style={[styles.pill, { backgroundColor: color }]}>
      <Text style={[styles.pillText, { color: textColor }]}>{text}</Text>
    </View>
  );
}

export function ScreenTitle({ children, subtitle }) {
  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={typography.h1}>{children}</Text>
      {subtitle ? <Text style={[typography.body, { color: colors.textMuted, marginTop: 2 }]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    ...shadow,
  },
  button: {
    paddingVertical: 14,
    borderRadius: radius.md,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  secondaryButton: { paddingVertical: 12, alignItems: "center" },
  secondaryButtonText: { color: colors.primary, fontWeight: "600", fontSize: 15 },
  label: { ...typography.caption, marginBottom: 6, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: "#fff",
    color: colors.textDark,
  },
  pointsBadge: {
    backgroundColor: colors.gold,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  pointsBadgeText: { fontWeight: "800", color: colors.textDark },
  progressTrack: { backgroundColor: colors.border, width: "100%", overflow: "hidden" },
  progressFill: { height: "100%" },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill },
  pillText: { fontSize: 12, fontWeight: "700" },
});
