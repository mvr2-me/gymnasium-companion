import React, { useState } from "react";
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";
import { PrimaryButton, SecondaryButton, LabeledInput, ScreenTitle } from "../components/UI";
import { colors, spacing } from "../theme";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setSubmitting(true);
    try {
      await login({ email, password });
    } catch (e) {
      Alert.alert("Couldn't sign in", e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.logo}>🎓 Gymnasium Companion</Text>
        <ScreenTitle subtitle="Welcome back — log in to keep your streak going.">Log In</ScreenTitle>

        <LabeledInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" />
        <LabeledInput label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />

        <PrimaryButton title={submitting ? "Signing in..." : "Log In"} onPress={handleLogin} disabled={submitting || !email || !password} />

        <SecondaryButton title="New here? Create an account" onPress={() => navigation.navigate("Register")} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: "center", padding: spacing.lg },
  logo: { fontSize: 22, fontWeight: "800", color: colors.primary, textAlign: "center", marginBottom: spacing.lg },
});
