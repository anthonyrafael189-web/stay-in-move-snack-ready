import React from "react";
import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type ProfileMetricCardProps = {
  label: string;
  value: string | number;
  icon: string;
  tone?: "green" | "cyan" | "orange";
};

const toneMap = {
  green: {
    bg: "bg-emerald-400/10",
    icon: "#34D399"
  },
  cyan: {
    bg: "bg-cyan-400/10",
    icon: "#22D3EE"
  },
  orange: {
    bg: "bg-orange-400/10",
    icon: "#FB923C"
  }
};

export function ProfileMetricCard({
  label,
  value,
  icon,
  tone = "green"
}: ProfileMetricCardProps) {
  return (
    <View className={`flex-1 rounded-3xl border border-white/10 p-4 ${toneMap[tone].bg}`}>
      <MaterialCommunityIcons name={icon as never} size={22} color={toneMap[tone].icon} />
      <Text className="mt-3 text-2xl font-black text-white">{value}</Text>
      <Text className="mt-1 text-xs font-bold uppercase tracking-wide text-zinc-500">
        {label}
      </Text>
    </View>
  );
}
