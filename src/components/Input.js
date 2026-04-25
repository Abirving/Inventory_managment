import React, { useState } from "react";
import { TextInput, View, Text } from "react-native";

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  secureTextEntry = false,
  error,
  autoCapitalize = "none",
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="mb-4">
      {label ? (
        <Text className="mb-1 text-sm font-medium text-slate-700">
          {label}
        </Text>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 ${
          error
            ? "border-rose-500"
            : isFocused
            ? "border-indigo-500"
            : "border-slate-200"
        }`}
        placeholderTextColor="#9ca3af"
      />
      {error ? (
        <Text className="mt-1 text-xs text-rose-600">{error}</Text>
      ) : null}
    </View>
  );
}
