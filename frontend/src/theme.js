// Shared design tokens for the Gymnasium Companion app.
// Bright, friendly palette aimed at a school-age audience while
// staying legible and "serious enough" for exam prep.

export const colors = {
  primary: "#2C3E91",
  primaryLight: "#5468C4",
  secondary: "#FF8A3D",
  accent: "#1FB6A8",
  success: "#2ECC71",
  warning: "#F4B400",
  danger: "#E74C3C",
  background: "#F6F7FB",
  card: "#FFFFFF",
  textDark: "#1B1F3B",
  textMuted: "#6B7280",
  border: "#E3E6F0",
  gold: "#FFC542",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: "800", color: colors.textDark },
  h2: { fontSize: 22, fontWeight: "700", color: colors.textDark },
  h3: { fontSize: 17, fontWeight: "700", color: colors.textDark },
  body: { fontSize: 15, color: colors.textDark },
  caption: { fontSize: 12, color: colors.textMuted },
};

export const shadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 6,
  elevation: 3,
};

// Difficulty tiers used across daily challenges, exams, drills.
export const DIFFICULTY = {
  easy: { label: "Easy", color: colors.success, points: 10 },
  medium: { label: "Medium", color: colors.warning, points: 20 },
  complex: { label: "Complex", color: colors.danger, points: 35 },
};

// Points <-> CHF conversion shown to parents. Display only — no real
// money moves through the app; a parent manually honors the reward.
export const REWARD_TIERS = [
  { points: 40, chf: 5 },
  { points: 100, chf: 15 },
];

export function pointsToChf(points) {
  // Linear interpolation between the two anchor tiers, floored.
  const rate = REWARD_TIERS[1].chf / REWARD_TIERS[1].points; // 0.15 CHF/pt
  return Math.floor(points * rate * 100) / 100;
}
