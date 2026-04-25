// Root application shell with wide dashboard layout and top navigation.
import "./global.css";
import React, { useState } from "react";
import { SafeAreaView, View, Text, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { InventoryProvider } from "./src/context/InventoryContext";
import RegistrationScreen from "./src/screens/RegistrationScreen";
import ProductScreen from "./src/screens/ProductScreen";
import HistoryScreen from "./src/screens/HistoryScreen";
import { Ionicons } from "@expo/vector-icons";

function TabButton({ label, isActive, onPress, icon }) {
  return (
    <Pressable
      className={`flex-1 flex-row items-center justify-center rounded-lg px-4 py-3 ${
        isActive ? "bg-indigo-600" : "bg-slate-100"
      }`}
      onPress={onPress}
      android_ripple={{ color: "#cbd5e1" }}
    >
      <Ionicons
        name={icon}
        size={16}
        color={isActive ? "#fff" : "#334155"}
        style={{ marginRight: 8 }}
      />
      <Text
        className={`text-sm font-semibold ${
          isActive ? "text-white" : "text-slate-700"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default function App() {
  const [tab, setTab] = useState("register");

  return (
    <InventoryProvider>
      <SafeAreaView className="flex-1 w-full items-center justify-center bg-slate-100">
        <StatusBar style="dark" />
        <View className="flex-1 w-full max-w-5xl px-4 py-4 md:px-8">
          <View className="flex-1 w-full rounded-2xl border border-slate-200 bg-slate-50 shadow-sm shadow-slate-300/40">
            <View className="w-full border-b border-slate-200 px-4 py-5 md:px-8">
              <Text className="mb-4 text-2xl font-bold text-slate-900">
                Inventory Manager
              </Text>
              <View className="w-full flex-row gap-2">
                <TabButton
                  label="User"
                  icon="person-outline"
                  isActive={tab === "register"}
                  onPress={() => setTab("register")}
                />
                <TabButton
                  label="Product"
                  icon="cube-outline"
                  isActive={tab === "product"}
                  onPress={() => setTab("product")}
                />
                <TabButton
                  label="History"
                  icon="time-outline"
                  isActive={tab === "history"}
                  onPress={() => setTab("history")}
                />
              </View>
            </View>
            <View className="flex-1 w-full px-2 py-2 md:px-6 md:py-4">
              {tab === "register" && <RegistrationScreen />}
              {tab === "product" && <ProductScreen />}
              {tab === "history" && <HistoryScreen />}
            </View>
          </View>
        </View>
      </SafeAreaView>
    </InventoryProvider>
  );
}

