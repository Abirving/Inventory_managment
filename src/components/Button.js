import React from "react";
import { Text, TouchableOpacity, ActivityIndicator } from "react-native";

export default function Button({
  title,
  onPress,
  disabled,
  variant = "primary",
  loading = false,
  leftIcon,
}) {
  const baseClasses =
    "flex-row items-center justify-center rounded-md px-4 py-3.5";
  const variants = {
    primary: "bg-indigo-600 shadow-sm shadow-indigo-400/40",
    secondary: "bg-slate-200",
    outline: "border border-slate-300 bg-white",
  };
  const textVariants = {
    primary: "text-white",
    secondary: "text-slate-800",
    outline: "text-slate-900",
  };
  const opacity = disabled || loading ? "opacity-50" : "opacity-100";

  return (
    <TouchableOpacity
      className={`${baseClasses} ${variants[variant]} ${opacity}`}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
    >
      {loading && (
        <ActivityIndicator
          className="mr-2"
          size="small"
          color={variant === "primary" ? "#fff" : "#0f172a"}
        />
      )}
      {leftIcon}
      <Text className={`text-sm font-semibold ${textVariants[variant]}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
