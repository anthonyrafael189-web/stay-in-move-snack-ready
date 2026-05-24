import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FieldInput } from "../ui/FieldInput";
import { IconButton } from "../ui/IconButton";
import { NeonCard } from "../ui/NeonCard";
import { MartialArtsBlock, MartialArtsDiscipline, MartialArtsWorkoutDraft } from "../../types/sports";
import { WorkoutBuilderAction } from "../../screens/workoutBuilderReducer";

type MartialArtsBuilderProps = {
  draft: MartialArtsWorkoutDraft;
  dispatch: React.Dispatch<WorkoutBuilderAction>;
};

const disciplines: { label: string; value: MartialArtsDiscipline; icon: string }[] = [
  { label: "Jiu-Jitsu", value: "jiuJitsu", icon: "karate" },
  { label: "Boxe", value: "boxing", icon: "boxing-glove" },
  { label: "Muay Thai", value: "muayThai", icon: "boxing-glove" },
  { label: "MMA", value: "mma", icon: "mixed-martial-arts" }
];

export function MartialArtsBuilder({ draft, dispatch }: MartialArtsBuilderProps) {
  return (
    <View className="gap-4">
      <NeonCard tone="orange">
        <FieldInput
          label="Título do treino"
          value={draft.title}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_MARTIAL_FIELD", field: "title", value })
          }
          placeholder="Treino técnico"
        />
        <Text className="mb-2 text-xs font-extrabold uppercase text-zinc-400">
          Disciplina
        </Text>
        <View className="mb-3 flex-row flex-wrap gap-2">
          {disciplines.map((discipline) => {
            const active = draft.discipline === discipline.value;
            return (
              <Pressable
                key={discipline.value}
                onPress={() =>
                  dispatch({
                    type: "UPDATE_MARTIAL_FIELD",
                    field: "discipline",
                    value: discipline.value
                  })
                }
                className={`flex-row items-center gap-2 rounded-full px-3 py-2 ${
                  active ? "bg-orange-400" : "bg-zinc-900"
                }`}
              >
                <MaterialCommunityIcons
                  name={discipline.icon as never}
                  size={17}
                  color={active ? "#050505" : "#FB923C"}
                />
                <Text
                  className={`text-xs font-black ${
                    active ? "text-black" : "text-zinc-400"
                  }`}
                >
                  {discipline.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <FieldInput
          label="Observações"
          value={draft.notes}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_MARTIAL_FIELD", field: "notes", value })
          }
          placeholder="Ex: finalizar com sparring leve"
          multiline
        />
      </NeonCard>

      {draft.blocks.map((block, blockIndex) => (
        <MartialArtsBlockCard
          key={block.id}
          block={block}
          blockIndex={blockIndex}
          dispatch={dispatch}
          removable={draft.blocks.length > 1}
        />
      ))}

      <IconButton
        label="Adicionar bloco técnico"
        icon="plus-circle-outline"
        tone="orange"
        onPress={() => dispatch({ type: "ADD_MARTIAL_BLOCK" })}
      />
    </View>
  );
}

type MartialArtsBlockCardProps = {
  block: MartialArtsBlock;
  blockIndex: number;
  dispatch: React.Dispatch<WorkoutBuilderAction>;
  removable: boolean;
};

function MartialArtsBlockCard({
  block,
  blockIndex,
  dispatch,
  removable
}: MartialArtsBlockCardProps) {
  return (
    <NeonCard tone="orange">
      <View className="mb-3 flex-row items-center justify-between">
        <View>
          <Text className="text-xs font-black uppercase text-orange-300">
            Bloco {blockIndex + 1}
          </Text>
          <Text className="mt-1 text-lg font-black text-white">
            {block.minutes || "0"} min
          </Text>
        </View>
        {removable ? (
          <Pressable
            onPress={() =>
              dispatch({ type: "REMOVE_MARTIAL_BLOCK", blockId: block.id })
            }
            className="h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900"
          >
            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#A1A1AA" />
          </Pressable>
        ) : null}
      </View>

      <View className="flex-row gap-2">
        <FieldInput
          label="Número"
          value={block.blockNumber}
          onChangeText={(value) =>
            dispatch({
              type: "UPDATE_MARTIAL_BLOCK",
              blockId: block.id,
              field: "blockNumber",
              value
            })
          }
          keyboardType="numeric"
          className="mb-0"
        />
        <FieldInput
          label="Tempo min"
          value={block.minutes}
          onChangeText={(value) =>
            dispatch({
              type: "UPDATE_MARTIAL_BLOCK",
              blockId: block.id,
              field: "minutes",
              value
            })
          }
          keyboardType="numeric"
          className="mb-0"
        />
      </View>

      <Text className="mb-2 mt-4 text-xs font-extrabold uppercase text-zinc-400">
        Intensidade
      </Text>
      <View className="mb-3 flex-row gap-2">
        {["leve", "moderada", "alta"].map((intensity) => {
          const active = block.intensity === intensity;
          return (
            <Pressable
              key={intensity}
              onPress={() =>
                dispatch({
                  type: "UPDATE_MARTIAL_BLOCK",
                  blockId: block.id,
                  field: "intensity",
                  value: intensity
                })
              }
              className={`h-10 flex-1 items-center justify-center rounded-xl ${
                active ? "bg-orange-400" : "bg-zinc-900"
              }`}
            >
              <Text
                className={`text-xs font-black capitalize ${
                  active ? "text-black" : "text-zinc-400"
                }`}
              >
                {intensity}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FieldInput
        label="Descrição livre da técnica"
        value={block.description}
        onChangeText={(value) =>
          dispatch({
            type: "UPDATE_MARTIAL_BLOCK",
            blockId: block.id,
            field: "description",
            value
          })
        }
        placeholder="Refino técnico de Guarda Laço"
        multiline
      />
    </NeonCard>
  );
}
