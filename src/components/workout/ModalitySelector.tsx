import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { WorkoutModality } from "../../types/sports";

type ModalityOption = {
  value: WorkoutModality;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
};

const options: ModalityOption[] = [
  {
    value: "strength",
    title: "Musculação",
    subtitle: "Exercícios, séries, cargas e repetições independentes.",
    icon: "weight-lifter",
    accent: "#34D399"
  },
  {
    value: "running",
    title: "Corrida",
    subtitle: "Blocos por fase, distância, tempo e zonas Z1 a Z5.",
    icon: "run-fast",
    accent: "#22D3EE"
  },
  {
    value: "martialArts",
    title: "Artes marciais",
    subtitle: "Cronograma de drills técnicos e sparring.",
    icon: "karate",
    accent: "#FB923C"
  }
];

type ModalitySelectorProps = {
  value: WorkoutModality;
  onChange: (value: WorkoutModality) => void;
};

export function ModalitySelector({ value, onChange }: ModalitySelectorProps) {
  return (
    <View className="gap-3">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className={`flex-row items-center rounded-3xl border p-4 ${
              active ? "border-emerald-300 bg-emerald-400/15" : "border-white/10 bg-zinc-950"
            }`}
          >
            <View
              className="h-12 w-12 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${option.accent}22` }}
            >
              <MaterialCommunityIcons
                name={option.icon as never}
                size={26}
                color={option.accent}
              />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-base font-black text-white">{option.title}</Text>
              <Text className="mt-1 text-xs leading-4 text-zinc-500">{option.subtitle}</Text>
            </View>
            <View
              className={`h-6 w-6 items-center justify-center rounded-full border ${
                active ? "border-emerald-300 bg-emerald-300" : "border-white/20"
              }`}
            >
              {active ? (
                <MaterialCommunityIcons name="check" size={15} color="#050505" />
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
