import React from "react";
import { Pressable, Text, View } from "react-native";

export type SegmentedOption<T extends string> = {
  label: string;
  value: T;
};

type SegmentedPillProps<T extends string> = {
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
};

export function SegmentedPill<T extends string>({
  value,
  options,
  onChange
}: SegmentedPillProps<T>) {
  return (
    <View className="flex-row rounded-2xl border border-white/10 bg-zinc-900 p-1">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className={`flex-1 rounded-xl px-3 py-3 ${
              active ? "bg-emerald-400" : "bg-transparent"
            }`}
          >
            <Text
              className={`text-center text-xs font-extrabold ${
                active ? "text-black" : "text-zinc-400"
              }`}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
