import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FieldInput } from "../ui/FieldInput";
import { IconButton } from "../ui/IconButton";
import { NeonCard } from "../ui/NeonCard";
import { SegmentedPill } from "../ui/SegmentedPill";
import {
  RunningBlock,
  RunningIntensityZone,
  RunningPhaseType,
  RunningWorkoutDraft
} from "../../types/sports";
import { WorkoutBuilderAction } from "../../screens/workoutBuilderReducer";

type RunningBuilderProps = {
  draft: RunningWorkoutDraft;
  dispatch: React.Dispatch<WorkoutBuilderAction>;
};

const phaseOptions: { label: string; value: RunningPhaseType }[] = [
  { label: "Aquecimento", value: "warmup" },
  { label: "Tiro", value: "interval" },
  { label: "Rodagem", value: "steady" },
  { label: "Principal", value: "main" },
  { label: "Desaquece", value: "cooldown" }
];

const zoneOptions: { label: string; value: RunningIntensityZone }[] = [
  { label: "Z1", value: "Z1" },
  { label: "Z2", value: "Z2" },
  { label: "Z3", value: "Z3" },
  { label: "Z4", value: "Z4" },
  { label: "Z5", value: "Z5" }
];

export function RunningBuilder({ draft, dispatch }: RunningBuilderProps) {
  return (
    <View className="gap-4">
      <NeonCard tone="cyan">
        <FieldInput
          label="Título do treino"
          value={draft.title}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_RUNNING_FIELD", field: "title", value })
          }
          placeholder="Corrida estruturada"
        />
        <FieldInput
          label="Observações"
          value={draft.notes}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_RUNNING_FIELD", field: "notes", value })
          }
          placeholder="Ex: manter cadência estável nos blocos Z3"
          multiline
        />
      </NeonCard>

      {draft.blocks.map((block, blockIndex) => (
        <RunningBlockCard
          key={block.id}
          block={block}
          blockIndex={blockIndex}
          dispatch={dispatch}
          removable={draft.blocks.length > 1}
        />
      ))}

      <IconButton
        label="Adicionar bloco de corrida"
        icon="plus-circle-outline"
        tone="cyan"
        onPress={() => dispatch({ type: "ADD_RUNNING_BLOCK" })}
      />
    </View>
  );
}

type RunningBlockCardProps = {
  block: RunningBlock;
  blockIndex: number;
  dispatch: React.Dispatch<WorkoutBuilderAction>;
  removable: boolean;
};

function RunningBlockCard({
  block,
  blockIndex,
  dispatch,
  removable
}: RunningBlockCardProps) {
  return (
    <NeonCard tone="cyan">
      <View className="mb-3 flex-row items-center justify-between">
        <View>
          <Text className="text-xs font-black uppercase text-cyan-300">
            Fase {blockIndex + 1}
          </Text>
          <Text className="mt-1 text-lg font-black text-white">{block.title}</Text>
        </View>
        {removable ? (
          <Pressable
            onPress={() =>
              dispatch({ type: "REMOVE_RUNNING_BLOCK", blockId: block.id })
            }
            className="h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900"
          >
            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#A1A1AA" />
          </Pressable>
        ) : null}
      </View>

      <Text className="mb-2 text-xs font-extrabold uppercase text-zinc-400">
        Tipo de fase
      </Text>
      <View className="mb-3 flex-row flex-wrap gap-2">
        {phaseOptions.map((option) => {
          const active = option.value === block.phase;
          return (
            <Pressable
              key={option.value}
              onPress={() =>
                dispatch({
                  type: "UPDATE_RUNNING_BLOCK",
                  blockId: block.id,
                  field: "phase",
                  value: option.value
                })
              }
              className={`rounded-full px-3 py-2 ${
                active ? "bg-cyan-400" : "bg-zinc-900"
              }`}
            >
              <Text
                className={`text-xs font-black ${
                  active ? "text-black" : "text-zinc-400"
                }`}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FieldInput
        label="Nome da fase"
        value={block.title}
        onChangeText={(value) =>
          dispatch({
            type: "UPDATE_RUNNING_BLOCK",
            blockId: block.id,
            field: "title",
            value
          })
        }
        placeholder="Trabalho principal"
      />

      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-sm font-black text-white">Targets do bloco</Text>
        <Pressable
          onPress={() => dispatch({ type: "ADD_RUNNING_TARGET", blockId: block.id })}
          className="flex-row items-center gap-1 rounded-full bg-cyan-400 px-3 py-2"
        >
          <MaterialCommunityIcons name="plus" size={16} color="#050505" />
          <Text className="text-xs font-black text-black">Adicionar target</Text>
        </Pressable>
      </View>

      {block.targets.map((target, targetIndex) => (
        <View
          key={target.id}
          className="mb-3 rounded-2xl border border-white/10 bg-black/30 p-3"
        >
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-xs font-black uppercase text-zinc-500">
              Target {targetIndex + 1}
            </Text>
            {block.targets.length > 1 ? (
              <Pressable
                onPress={() =>
                  dispatch({
                    type: "REMOVE_RUNNING_TARGET",
                    blockId: block.id,
                    targetId: target.id
                  })
                }
              >
                <MaterialCommunityIcons name="close" size={18} color="#71717A" />
              </Pressable>
            ) : null}
          </View>

          <SegmentedPill
            value={target.mode}
            options={[
              { label: "Distância", value: "distance" },
              { label: "Tempo", value: "time" }
            ]}
            onChange={(value) =>
              dispatch({
                type: "UPDATE_RUNNING_TARGET",
                blockId: block.id,
                targetId: target.id,
                field: "mode",
                value
              })
            }
          />

          <View className="mt-3 flex-row gap-2">
            {target.mode === "distance" ? (
              <FieldInput
                label="Distância km"
                value={target.distanceKm}
                onChangeText={(value) =>
                  dispatch({
                    type: "UPDATE_RUNNING_TARGET",
                    blockId: block.id,
                    targetId: target.id,
                    field: "distanceKm",
                    value
                  })
                }
                keyboardType="numeric"
                className="mb-0"
              />
            ) : (
              <FieldInput
                label="Tempo min"
                value={target.timeMinutes}
                onChangeText={(value) =>
                  dispatch({
                    type: "UPDATE_RUNNING_TARGET",
                    blockId: block.id,
                    targetId: target.id,
                    field: "timeMinutes",
                    value
                  })
                }
                keyboardType="numeric"
                className="mb-0"
              />
            )}
          </View>

          <Text className="mb-2 mt-4 text-xs font-extrabold uppercase text-zinc-400">
            Zona de intensidade
          </Text>
          <View className="flex-row gap-2">
            {zoneOptions.map((option) => {
              const active = option.value === target.zone;
              return (
                <Pressable
                  key={option.value}
                  onPress={() =>
                    dispatch({
                      type: "UPDATE_RUNNING_TARGET",
                      blockId: block.id,
                      targetId: target.id,
                      field: "zone",
                      value: option.value
                    })
                  }
                  className={`h-10 flex-1 items-center justify-center rounded-xl ${
                    active ? "bg-cyan-400" : "bg-zinc-900"
                  }`}
                >
                  <Text
                    className={`text-xs font-black ${
                      active ? "text-black" : "text-zinc-400"
                    }`}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </NeonCard>
  );
}
