import React from "react";
import { Text, View } from "react-native";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <View className="mb-4">
      {eyebrow ? (
        <Text className="mb-1 text-xs font-extrabold uppercase tracking-wide text-emerald-300">
          {eyebrow}
        </Text>
      ) : null}
      <Text className="text-2xl font-black text-white">{title}</Text>
      {subtitle ? <Text className="mt-2 text-sm leading-5 text-zinc-400">{subtitle}</Text> : null}
    </View>
  );
}
