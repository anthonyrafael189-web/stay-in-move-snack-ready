import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { GoalId } from "../../types/sports";

type GoalCardProps = {
  id: GoalId;
  title: string;
  subtitle: string;
  icon: string;
  selected: boolean;
  onPress: (goal: GoalId) => void;
};

export function GoalCard({
  id,
  title,
  subtitle,
  icon,
  selected,
  onPress
}: GoalCardProps) {
  return (
    <Pressable
      onPress={() => onPress(id)}
      className={`mr-3 w-48 rounded-3xl border p-4 ${
        selected
          ? "border-emerald-300 bg-emerald-400"
          : "border-white/10 bg-zinc-950"
      }`}
    >
      <View
        className={`mb-4 h-11 w-11 items-center justify-center rounded-2xl ${
          selected ? "bg-black/10" : "bg-zinc-900"
        }`}
      >
        <MaterialCommunityIcons
          name={icon as never}
          size={24}
          color={selected ? "#050505" : "#34D399"}
        />
      </View>
      <Text className={`text-base font-black ${selected ? "text-black" : "text-white"}`}>
        {title}
      </Text>
      <Text
        className={`mt-2 text-xs leading-4 ${
          selected ? "text-black/70" : "text-zinc-500"
        }`}
      >
        {subtitle}
      </Text>
    </Pressable>
  );
}
