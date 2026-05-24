import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { PersonalRecord } from "../../types/sports";

type PersonalRecordCardProps = {
  record: PersonalRecord;
  onRemove?: (id: string) => void;
};

const categoryIcon: Record<PersonalRecord["category"], string> = {
  forca: "weight-lifter",
  corrida: "run-fast",
  artesMarciais: "karate",
  cardio: "heart-pulse",
  outro: "star-four-points"
};

const categoryLabel: Record<PersonalRecord["category"], string> = {
  forca: "Força",
  corrida: "Corrida",
  artesMarciais: "Arte marcial",
  cardio: "Cardio",
  outro: "Outro"
};

export function PersonalRecordCard({ record, onRemove }: PersonalRecordCardProps) {
  return (
    <View className="mb-3 flex-row items-center rounded-3xl border border-yellow-300/20 bg-zinc-950 p-4">
      <View className="h-12 w-12 items-center justify-center rounded-2xl bg-yellow-300/15">
        <MaterialCommunityIcons
          name={categoryIcon[record.category] as never}
          size={24}
          color="#FDE047"
        />
      </View>
      <View className="ml-3 flex-1">
        <View className="mb-1 flex-row items-center gap-2">
          <Text className="text-xs font-black uppercase text-yellow-200">
            {categoryLabel[record.category]}
          </Text>
          {record.achievedAt ? (
            <Text className="text-xs font-semibold text-zinc-600">{record.achievedAt}</Text>
          ) : null}
        </View>
        <Text className="text-base font-black text-white">{record.title}</Text>
        <Text className="mt-1 text-sm font-semibold text-zinc-400">{record.value}</Text>
      </View>
      {onRemove ? (
        <Pressable
          onPress={() => onRemove(record.id)}
          className="h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900"
        >
          <MaterialCommunityIcons name="trash-can-outline" size={20} color="#A1A1AA" />
        </Pressable>
      ) : null}
    </View>
  );
}
