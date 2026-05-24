import React, { useEffect, useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { IconButton } from "../components/ui/IconButton";
import { NeonCard } from "../components/ui/NeonCard";
import { ScreenShell } from "../components/ui/ScreenShell";
import { SectionHeader } from "../components/ui/SectionHeader";

function formatSeconds(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export function DailyWorkoutScreen() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;

    const interval = setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const timerLabel = useMemo(() => formatSeconds(seconds), [seconds]);

  return (
    <ScreenShell>
      <SectionHeader
        eyebrow="Treino"
        title="Execução do dia"
        subtitle="Área preparada para rodar planilhas salvas, controlar timer e registrar conclusão."
      />

      <NeonCard tone="green" className="mb-5 items-center">
        <View className="mb-5 h-28 w-28 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-400/10">
          <MaterialCommunityIcons name="timer-outline" size={44} color="#34D399" />
        </View>
        <Text className="text-6xl font-black text-white">{timerLabel}</Text>
        <Text className="mt-2 text-sm font-semibold text-zinc-500">
          Timer de sessão
        </Text>
        <View className="mt-6 flex-row gap-3">
          <Pressable
            onPress={() => setRunning((current) => !current)}
            className="h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400"
          >
            <MaterialCommunityIcons
              name={running ? "pause" : "play"}
              size={28}
              color="#050505"
            />
          </Pressable>
          <Pressable
            onPress={() => {
              setRunning(false);
              setSeconds(0);
            }}
            className="h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900"
          >
            <MaterialCommunityIcons name="refresh" size={26} color="#F4F4F5" />
          </Pressable>
        </View>
      </NeonCard>

      <SectionHeader title="Treino carregado" subtitle="Nenhuma rotina em execução." />
      <NeonCard tone="neutral" className="mb-5">
        <Text className="text-base font-black text-white">Sem treino selecionado</Text>
        <Text className="mt-2 text-sm leading-5 text-zinc-500">
          Ao tocar em Play em uma planilha, os exercícios/blocos entram nesta tela
          para execução.
        </Text>
      </NeonCard>

      <IconButton
        label="Finalizar treino"
        icon="check-circle-outline"
        tone="green"
        onPress={() => setRunning(false)}
      />
    </ScreenShell>
  );
}
