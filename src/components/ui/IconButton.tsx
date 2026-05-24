import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type IconButtonProps = {
  label: string;
  icon: string;
  onPress: () => void;
  tone?: "green" | "cyan" | "orange" | "neutral";
  disabled?: boolean;
};

const toneClasses = {
  green: "bg-emerald-400",
  cyan: "bg-cyan-400",
  orange: "bg-orange-400",
  neutral: "bg-zinc-800"
};

export function IconButton({
  label,
  icon,
  onPress,
  tone = "green",
  disabled
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`h-12 flex-row items-center justify-center gap-2 rounded-2xl px-4 ${
        toneClasses[tone]
      } ${disabled ? "opacity-50" : "opacity-100"}`}
    >
      <MaterialCommunityIcons
        name={icon as never}
        size={20}
        color={tone === "neutral" ? "#F4F4F5" : "#050505"}
      />
      <Text
        className={`text-sm font-extrabold ${
          tone === "neutral" ? "text-zinc-100" : "text-black"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
