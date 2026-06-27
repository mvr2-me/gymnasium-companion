import React, { useState } from "react";
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";
import { PrimaryButton, SecondaryButton, LabeledInput, ScreenTitle } from "../components/UI";
import { colors, spacing } from "../theme";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    setSubmitting(true);
    try {
      await register({ name, email, password, age, parentEmail });
    } catch (e) {
      Alert.alert("Couldn't create account", e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <ScreenTitle subtitle="Set up your study profile in under a minute.">Create Account</ScreenTitle>

        <LabeledInput label="Your name" value={name} onChangeText={setName} placeholder="e.g. Lina" autoCapitalize="words" />
        <LabeledInput label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" />
        <LabeledInput label="Password" value={password} onChangeText={setPassword} placeholder="••••••••" secureTextEntry />
        <LabeledInput label="Age" value={age} onChangeText={setAge} placeholder="e.g. 11" keyboardType="number-pad" />
        <LabeledInput
          label="Parent / guardian email (optional)"
          value={parentEmail}
          onChangeText={setParentEmail}
          placeholder="parent@example.com"
          keyboardType="email-address"
        />
        <Text style={styles.note}>
          A parent email lets a guardian view your points and honor reward milestones — no payment info is collected.
        </Text>

        <PrimaryButton
          title={submitting ? "Creating..." : "Create Account"}
          onPress={handleRegister}
          disabled={submitting || !email || !password}
        />

        <SecondaryButton title="Already have an account? Log in" onPress={() => navigation.navigate("Login")} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: "center", padding: spacing.lg },
  note: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.md, lineHeight: 17 },
});
