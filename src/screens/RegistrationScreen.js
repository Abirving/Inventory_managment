import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import Input from "../components/Input";
import Button from "../components/Button";
import { useInventory } from "../hooks/useInventory";

function getEmailError(email) {
  if (!email) {
    return "Email is required";
  }
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) {
    return "Please enter a valid email address";
  }
  return "";
}

export default function RegistrationScreen() {
  const { user, registerUser } = useInventory();
  const [email, setEmail] = useState(user.email);
  const [fullName, setFullName] = useState(user.fullName);
  const [touched, setTouched] = useState(false);

  const emailError = getEmailError(email);
  const nameError = !fullName ? "Full name is required" : "";
  const hasError = !!emailError || !!nameError;

  function handleSubmit() {
    setTouched(true);
    if (hasError) {
      return;
    }
    registerUser({ email, fullName });
  }

  const behavior = Platform.OS === "ios" ? "padding" : "height";

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={behavior}
      keyboardVerticalOffset={64}
    >
      <ScrollView
        className="flex-1 bg-slate-50 p-4"
        contentContainerStyle={{ paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Registration
        </Text>
        <Text className="mb-4 text-lg font-bold text-slate-900">
          Tell us who is managing inventory
        </Text>
        <View>
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@company.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={touched ? emailError : ""}
          />
          <Input
            label="Full name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Hailegebriel"
            autoCapitalize="words"
            error={touched ? nameError : ""}
          />
          <Button
            title={user.email ? "Update profile" : "Create profile"}
            onPress={handleSubmit}
            disabled={hasError}
          />
          {user.email ? (
            <Text className="mt-3 text-xs text-slate-500">
              Registered as {user.fullName} ({user.email})
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
