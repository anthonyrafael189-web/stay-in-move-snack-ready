import React from "react";
import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NeonCard } from "../ui/NeonCard";
import {
  MartialArtsWorkoutDraft,
  RunningWorkoutDraft,
  StrengthWorkoutDraft,
  WorkoutBuilderResult
} from "../../types/sports";

type WorkoutDraftPreviewProps = {
  draft: WorkoutBuilderResult;
};

export function WorkoutDraftPreview({ draft }: WorkoutDraftPreviewProps) {
  if (draft.modality === "strength") {
    return <StrengthPreview draft={draft} />;
  }

  if (draft.modality === "running") {
    return <RunningPreview draft={draft} />;
  }

  return <MartialArtsPreview draft={draft} />;
}

function StrengthPreview({ draft }: { draft: StrengthWorkoutDraft }) {
  return (
    <NeonCard tone="green">
      <PreviewHeader icon="weight-lifter" title="Prévia da musculação" />
      {draft.exercises.map((exercise, exerciseIndex) => (
        <View key={exercise.id} className="mt-3 rounded-2xl bg-black/30 p-3">
          <Text className="font-black text-white">
            Exercício {exerciseIndex + 1}: {exercise.name || "Sem nome"}
          </Text>
          {exercise.sets.map((set) => (
            <Text key={set.id} className="mt-2 text-sm font-semibold text-zinc-400">
              Série {set.setNumber || "-"}: {set.loadKg || "0"} kg x{" "}
              {set.reps || "0"} reps
            </Text>
          ))}
        </View>
      ))}
    </NeonCard>
  );
}

function RunningPreview({ draft }: { draft: RunningWorkoutDraft }) {
  return (
    <NeonCard tone="cyan">
      <PreviewHeader icon="run-fast" title="Prévia da corrida" />
      {draft.blocks.map((block, index) => (
        <View key={block.id} className="mt-3 rounded-2xl bg-black/30 p-3">
          <Text className="font-black text-white">
            Fase {index + 1}: {block.title || "Sem título"}
          </Text>
          <Text className="mt-1 text-xs font-bold uppercase text-cyan-300">
            {block.phase}
          </Text>
          {block.targets.map((target) => (
            <Text key={target.id} className="mt-2 text-sm font-semibold text-zinc-400">
              {target.mode === "distance"
                ? `${target.distanceKm || "0"} km`
                : `${target.timeMinutes || "0"} min`}{" "}
              em {target.zone}
            </Text>
          ))}
        </View>
      ))}
    </NeonCard>
  );
}

function MartialArtsPreview({ draft }: { draft: MartialArtsWorkoutDraft }) {
  return (
    <NeonCard tone="orange">
      <PreviewHeader icon="karate" title="Prévia das artes marciais" />
      {draft.blocks.map((block) => (
        <View key={block.id} className="mt-3 rounded-2xl bg-black/30 p-3">
          <Text className="font-black text-white">
            Bloco {block.blockNumber || "-"}: {block.minutes || "0"} min
          </Text>
          <Text className="mt-2 text-sm font-semibold leading-5 text-zinc-400">
            {block.description || "Sem descrição"}
          </Text>
        </View>
      ))}
    </NeonCard>
  );
}

function PreviewHeader({ icon, title }: { icon: string; title: string }) {
  return (
    <View className="flex-row items-center gap-2">
      <MaterialCommunityIcons name={icon as never} size={22} color="#34D399" />
      <Text className="text-lg font-black text-white">{title}</Text>
    </View>
  );
}
