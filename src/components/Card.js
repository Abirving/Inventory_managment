import React from "react";
import { View } from "react-native";

export default function Card({ children }) {
  return (
    <View className="mb-4 rounded-xl bg-white p-4 shadow-sm shadow-slate-300/40">
      {children}
    </View>
  );
}
