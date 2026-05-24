import React, { useEffect, useMemo, useReducer } from "react";
import { Alert, LayoutAnimation, Platform, Text, UIManager, View } from "react-native";
import { ModalitySelector } from "../components/workout/ModalitySelector";
import { StrengthBuilder } from "../components/workout/StrengthBuilder";
import { RunningBuilder } from "../components/workout/RunningBuilder";
import { MartialArtsBuilder } from "../components/workout/MartialArtsBuilder";
import { WorkoutDraftPreview } from "../components/workout/WorkoutDraftPreview";
import { IconButton } from "../components/ui/IconButton";
import { ScreenShell } from "../components/ui/ScreenShell";
import { SectionHeader } from "../components/ui/SectionHeader";
import {
  initialWorkoutBuilderState,
  selectCurrentWorkoutDraft,
  workoutBuilderReducer
} from "./workoutBuilderReducer";
import { WorkoutModality } from "../types/sports";

export function WorkoutBuilderScreen() {
  const [state, dispatch] = useReducer(
    workoutBuilderReducer,
    initialWorkoutBuilderState
  );

  useEffect(() => {
    if (Platform.OS === "android") {
      UIManager.setLayoutAnimationEnabledExperimental?.(true);
    }
  }, []);

  const currentDraft = useMemo(() => selectCurrentWorkoutDraft(state), [state]);

  function changeModality(modality: WorkoutModality) {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    dispatch({ type: "SELECT_MODALITY", modality });
  }

  function saveTemplate() {
    Alert.alert(
      "Planilha pronta",
      "A estrutura está montada e tipada. Conecte este ponto ao Firestore ou ao serviço local de rotinas."
    );
  }

  return (
    <ScreenShell>
      <SectionHeader
        eyebrow="Criador avançado"
        title="Construtor de planilhas"
        subtitle="Fluxo dinâmico estilo EVO/MFit para musculação, corrida e artes marciais."
      />

      <View className="mb-5">
        <ModalitySelector
          value={state.selectedModality}
          onChange={changeModality}
        />
      </View>

      <View className="mb-5">
        {state.selectedModality === "strength" ? (
          <StrengthBuilder draft={state.strength} dispatch={dispatch} />
        ) : null}

        {state.selectedModality === "running" ? (
          <RunningBuilder draft={state.running} dispatch={dispatch} />
        ) : null}

        {state.selectedModality === "martialArts" ? (
          <MartialArtsBuilder draft={state.martialArts} dispatch={dispatch} />
        ) : null}
      </View>

      <SectionHeader
        eyebrow="Revisão"
        title="Como o atleta verá"
        subtitle="Prévia estruturada em tempo real, preservando todos os campos ao alternar modalidade."
      />
      <WorkoutDraftPreview draft={currentDraft} />

      <View className="mt-5 gap-3">
        <IconButton
          label="Salvar planilha"
          icon="content-save-outline"
          tone="green"
          onPress={saveTemplate}
        />
        <IconButton
          label="Limpar formulário"
          icon="refresh"
          tone="neutral"
          onPress={() => dispatch({ type: "RESET_BUILDER" })}
        />
      </View>

      <Text className="mt-5 text-center text-xs leading-5 text-zinc-600">
        Cada modalidade mantém seu próprio estado. Você pode trocar de fluxo rapidamente
        sem perder séries, blocos, zonas ou drills já digitados.
      </Text>
    </ScreenShell>
  );
}
