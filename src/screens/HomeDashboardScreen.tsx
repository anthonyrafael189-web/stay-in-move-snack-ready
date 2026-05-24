import React from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NavigationProp } from "@react-navigation/native";
import { NeonCard } from "../components/ui/NeonCard";
import { ScreenShell } from "../components/ui/ScreenShell";
import { SectionHeader } from "../components/ui/SectionHeader";
import { DashboardShortcut, TabParamList } from "../types/sports";

const shortcuts: DashboardShortcut[] = [
  {
    id: "start-workout",
    title: "Executar treino",
    subtitle: "Timer e treino do dia",
    icon: "timer-outline",
    tone: "green"
  },
  {
    id: "builder",
    title: "Criar planilha",
    subtitle: "Construtor avançado",
    icon: "playlist-plus",
    tone: "cyan"
  },
  {
    id: "profile",
    title: "Atualizar perfil",
    subtitle: "Metas, IMC e RPs",
    icon: "account-edit-outline",
    tone: "orange"
  },
  {
    id: "social",
    title: "Comunidade",
    subtitle: "Feed e rankings",
    icon: "account-group-outline",
    tone: "purple"
  }
];

const toneMap = {
  green: { bg: "bg-emerald-400/10", icon: "#34D399" },
  cyan: { bg: "bg-cyan-400/10", icon: "#22D3EE" },
  orange: { bg: "bg-orange-400/10", icon: "#FB923C" },
  purple: { bg: "bg-violet-400/10", icon: "#A78BFA" }
};

export function HomeDashboardScreen() {
  const navigation = useNavigation<NavigationProp<TabParamList>>();

  function handleShortcut(shortcutId: string) {
    const routeByShortcut: Record<string, keyof TabParamList> = {
      "start-workout": "Treino",
      builder: "Planilhas",
      profile: "Perfil",
      social: "Social"
    };

    navigation.navigate(routeByShortcut[shortcutId]);
  }

  return (
    <ScreenShell>
      <View className="mb-6">
        <Text className="text-xs font-black uppercase tracking-wide text-emerald-300">
          Home
        </Text>
        <Text className="mt-2 text-4xl font-black text-white">Dashboard</Text>
        <Text className="mt-2 text-sm leading-5 text-zinc-500">
          Visão principal de performance com RPs, atalhos e progresso semanal.
        </Text>
      </View>

      <NeonCard tone="green" className="mb-5">
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-lg font-black text-white">Progresso semanal</Text>
            <Text className="mt-1 text-sm text-zinc-500">
              0 de 5 sessões concluídas nesta semana.
            </Text>
          </View>
          <Text className="text-3xl font-black text-emerald-300">0%</Text>
        </View>
        <View className="mt-5 h-3 overflow-hidden rounded-full bg-zinc-900">
          <View className="h-full w-[0%] rounded-full bg-emerald-400" />
        </View>
        <View className="mt-5 flex-row gap-3">
          <SmallMetric label="Minutos" value="0" />
          <SmallMetric label="XP" value="0" />
          <SmallMetric label="RPs" value="0" />
        </View>
      </NeonCard>

      <SectionHeader title="Atalhos" subtitle="Ações rápidas para o fluxo diário." />
      <View className="mb-5 flex-row flex-wrap gap-3">
        {shortcuts.map((shortcut) => (
          <Pressable
            key={shortcut.id}
            onPress={() => handleShortcut(shortcut.id)}
            className="w-[48%] rounded-3xl border border-white/10 bg-zinc-950 p-4"
          >
            <View
              className={`h-12 w-12 items-center justify-center rounded-2xl ${
                toneMap[shortcut.tone].bg
              }`}
            >
              <MaterialCommunityIcons
                name={shortcut.icon as never}
                size={25}
                color={toneMap[shortcut.tone].icon}
              />
            </View>
            <Text className="mt-4 text-base font-black text-white">{shortcut.title}</Text>
            <Text className="mt-1 text-xs leading-4 text-zinc-500">{shortcut.subtitle}</Text>
          </Pressable>
        ))}
      </View>

      <SectionHeader title="Próximos treinos" subtitle="Conecte com sua coleção de planilhas." />
      <NeonCard tone="cyan" className="mb-5">
        <Text className="text-base font-black text-white">Nenhum treino agendado</Text>
        <Text className="mt-2 text-sm leading-5 text-zinc-500">
          Ao salvar uma planilha com data ou rotina ativa, ela aparecerá aqui.
        </Text>
      </NeonCard>

      <SectionHeader title="Eventos futuros" subtitle="Provas, campeonatos e metas com data." />
      <NeonCard tone="orange">
        <Text className="text-base font-black text-white">Nenhum evento cadastrado</Text>
        <Text className="mt-2 text-sm leading-5 text-zinc-500">
          Use essa seção para provas de 10 km, campeonatos de Jiu-Jitsu, avaliações
          físicas e desafios.
        </Text>
      </NeonCard>
    </ScreenShell>
  );
}

function SmallMetric({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1 rounded-2xl bg-zinc-900 p-3">
      <Text className="text-xl font-black text-white">{value}</Text>
      <Text className="mt-1 text-xs font-bold uppercase text-zinc-600">{label}</Text>
    </View>
  );
}
