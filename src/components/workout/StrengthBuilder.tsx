import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FieldInput } from "../ui/FieldInput";
import { IconButton } from "../ui/IconButton";
import { NeonCard } from "../ui/NeonCard";
import { StrengthExercise, StrengthWorkoutDraft } from "../../types/sports";
import { WorkoutBuilderAction } from "../../screens/workoutBuilderReducer";

type StrengthBuilderProps = {
  draft: StrengthWorkoutDraft;
  dispatch: React.Dispatch<WorkoutBuilderAction>;
};

export function StrengthBuilder({ draft, dispatch }: StrengthBuilderProps) {
  return (
    <View className="gap-4">
      <NeonCard tone="green">
        <FieldInput
          label="Título do treino"
          value={draft.title}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_STRENGTH_FIELD", field: "title", value })
          }
          placeholder="Treino A - Peito"
        />
        <FieldInput
          label="Letra da ficha"
          value={draft.splitLetter}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_STRENGTH_FIELD", field: "splitLetter", value })
          }
          placeholder="A"
        />
        <FieldInput
          label="Observações da planilha"
          value={draft.notes}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_STRENGTH_FIELD", field: "notes", value })
          }
          placeholder="Ex: foco em progressão de carga"
          multiline
        />
      </NeonCard>

      {draft.exercises.map((exercise, exerciseIndex) => (
        <StrengthExerciseCard
          key={exercise.id}
          exercise={exercise}
          exerciseIndex={exerciseIndex}
          dispatch={dispatch}
          removable={draft.exercises.length > 1}
        />
      ))}

      <IconButton
        label="Adicionar exercício"
        icon="plus-circle-outline"
        tone="green"
        onPress={() => dispatch({ type: "ADD_STRENGTH_EXERCISE" })}
      />
    </View>
  );
}

type StrengthExerciseCardProps = {
  exercise: StrengthExercise;
  exerciseIndex: number;
  dispatch: React.Dispatch<WorkoutBuilderAction>;
  removable: boolean;
};

function StrengthExerciseCard({
  exercise,
  exerciseIndex,
  dispatch,
  removable
}: StrengthExerciseCardProps) {
  return (
    <NeonCard tone="green">
      <View className="mb-3 flex-row items-center justify-between">
        <View>
          <Text className="text-xs font-black uppercase text-emerald-300">
            Exercício {exerciseIndex + 1}
          </Text>
          <Text className="mt-1 text-lg font-black text-white">
            {exercise.name || "Novo exercício"}
          </Text>
        </View>
        {removable ? (
          <Pressable
            onPress={() =>
              dispatch({
                type: "REMOVE_STRENGTH_EXERCISE",
                exerciseId: exercise.id
              })
            }
            className="h-10 w-10 items-center justify-center rounded-2xl bg-zinc-900"
          >
            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#A1A1AA" />
          </Pressable>
        ) : null}
      </View>

      <FieldInput
        label="Nome do exercício"
        value={exercise.name}
        onChangeText={(value) =>
          dispatch({
            type: "UPDATE_STRENGTH_EXERCISE",
            exerciseId: exercise.id,
            field: "name",
            value
          })
        }
        placeholder="Supino reto"
      />
      <FieldInput
        label="Descanso entre séries (segundos)"
        value={exercise.restSeconds}
        onChangeText={(value) =>
          dispatch({
            type: "UPDATE_STRENGTH_EXERCISE",
            exerciseId: exercise.id,
            field: "restSeconds",
            value
          })
        }
        keyboardType="numeric"
        placeholder="90"
      />

      <View className="mb-2 mt-1 flex-row items-center justify-between">
        <Text className="text-sm font-black text-white">Séries independentes</Text>
        <Pressable
          onPress={() =>
            dispatch({ type: "ADD_STRENGTH_SET", exerciseId: exercise.id })
          }
          className="flex-row items-center gap-1 rounded-full bg-emerald-400 px-3 py-2"
        >
          <MaterialCommunityIcons name="plus" size={16} color="#050505" />
          <Text className="text-xs font-black text-black">Adicionar série</Text>
        </Pressable>
      </View>

      {exercise.sets.map((set, setIndex) => (
        <View
          key={set.id}
          className="mb-3 rounded-2xl border border-white/10 bg-black/30 p-3"
        >
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-xs font-black uppercase text-zinc-500">
              Série {setIndex + 1}
            </Text>
            {exercise.sets.length > 1 ? (
              <Pressable
                onPress={() =>
                  dispatch({
                    type: "REMOVE_STRENGTH_SET",
                    exerciseId: exercise.id,
                    setId: set.id
                  })
                }
              >
                <MaterialCommunityIcons name="close" size={18} color="#71717A" />
              </Pressable>
            ) : null}
          </View>
          <View className="flex-row gap-2">
            <FieldInput
              label="Nº"
              value={set.setNumber}
              onChangeText={(value) =>
                dispatch({
                  type: "UPDATE_STRENGTH_SET",
                  exerciseId: exercise.id,
                  setId: set.id,
                  field: "setNumber",
                  value
                })
              }
              keyboardType="numeric"
              className="mb-0"
            />
            <FieldInput
              label="Carga kg"
              value={set.loadKg}
              onChangeText={(value) =>
                dispatch({
                  type: "UPDATE_STRENGTH_SET",
                  exerciseId: exercise.id,
                  setId: set.id,
                  field: "loadKg",
                  value
                })
              }
              keyboardType="numeric"
              className="mb-0"
            />
            <FieldInput
              label="Reps"
              value={set.reps}
              onChangeText={(value) =>
                dispatch({
                  type: "UPDATE_STRENGTH_SET",
                  exerciseId: exercise.id,
                  setId: set.id,
                  field: "reps",
                  value
                })
              }
              keyboardType="numeric"
              className="mb-0"
            />
          </View>
          <Text className="mt-2 text-xs font-semibold text-zinc-500">
            Prévia: {set.loadKg || "0"} kg x {set.reps || "0"} reps
          </Text>
        </View>
      ))}
    </NeonCard>
  );
}
