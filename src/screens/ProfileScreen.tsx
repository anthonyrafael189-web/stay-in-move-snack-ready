import React, { useMemo, useReducer, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { FieldInput } from "../components/ui/FieldInput";
import { IconButton } from "../components/ui/IconButton";
import { NeonCard } from "../components/ui/NeonCard";
import { ScreenShell } from "../components/ui/ScreenShell";
import { SectionHeader } from "../components/ui/SectionHeader";
import { GoalCard } from "../components/profile/GoalCard";
import { PersonalRecordCard } from "../components/profile/PersonalRecordCard";
import { ProfileMetricCard } from "../components/profile/ProfileMetricCard";
import { AthleteProfile, GoalId, PersonalRecord } from "../types/sports";

type ProfileAction =
  | { type: "UPDATE_FIELD"; field: "weightKg" | "heightM" | "bodyFatPercent"; value: string }
  | { type: "SET_GOAL"; goal: GoalId }
  | { type: "ADD_PERSONAL_RECORD"; record: PersonalRecord }
  | { type: "REMOVE_PERSONAL_RECORD"; id: string };

const initialProfile: AthleteProfile = {
  id: "current-user",
  name: "Atleta",
  username: "seu_usuario",
  avatarUrl: undefined,
  level: 1,
  xp: 0,
  xpToNextLevel: 1000,
  achievementSeal: "Primeiro passo",
  weightKg: "",
  heightM: "",
  bodyFatPercent: "",
  activeGoal: "hypertrophy",
  personalRecords: []
};

const goals: Array<{
  id: GoalId;
  title: string;
  subtitle: string;
  icon: string;
}> = [
  {
    id: "weightLoss",
    title: "Emagrecimento",
    subtitle: "Redução de gordura com consistência.",
    icon: "scale-bathroom"
  },
  {
    id: "hypertrophy",
    title: "Hipertrofia",
    subtitle: "Mais volume, estética e progressão.",
    icon: "arm-flex"
  },
  {
    id: "strength",
    title: "Ganho de força",
    subtitle: "Carga, técnica e recordes nos básicos.",
    icon: "weight-lifter"
  },
  {
    id: "runningPerformance",
    title: "Performance corrida",
    subtitle: "Pace, zonas e provas mais fortes.",
    icon: "run-fast"
  },
  {
    id: "martialArtsProgress",
    title: "Arte marcial",
    subtitle: "Evolução de faixa, técnica e rounds.",
    icon: "karate"
  }
];

function profileReducer(state: AthleteProfile, action: ProfileAction): AthleteProfile {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    case "SET_GOAL":
      return { ...state, activeGoal: action.goal };
    case "ADD_PERSONAL_RECORD":
      return {
        ...state,
        personalRecords: [action.record, ...state.personalRecords]
      };
    case "REMOVE_PERSONAL_RECORD":
      return {
        ...state,
        personalRecords: state.personalRecords.filter((record) => record.id !== action.id)
      };
    default:
      return state;
  }
}

function calculateBmi(weightKg: string, heightM: string) {
  const weight = Number(weightKg.replace(",", "."));
  const height = Number(heightM.replace(",", "."));

  if (!weight || !height) {
    return { value: "--", label: "Informe peso e altura" };
  }

  const bmi = weight / (height * height);
  const rounded = bmi.toFixed(1);

  if (bmi < 18.5) return { value: rounded, label: "Abaixo do peso" };
  if (bmi < 25) return { value: rounded, label: "Faixa saudável" };
  if (bmi < 30) return { value: rounded, label: "Sobrepeso" };
  return { value: rounded, label: "Obesidade" };
}

export function ProfileScreen() {
  const [profile, dispatch] = useReducer(profileReducer, initialProfile);
  const [recordTitle, setRecordTitle] = useState("");
  const [recordValue, setRecordValue] = useState("");
  const [recordCategory, setRecordCategory] = useState<PersonalRecord["category"]>("forca");

  const bmi = useMemo(
    () => calculateBmi(profile.weightKg, profile.heightM),
    [profile.weightKg, profile.heightM]
  );

  const xpPercent = Math.min(100, Math.round((profile.xp / profile.xpToNextLevel) * 100));

  function addRecord() {
    if (!recordTitle.trim() || !recordValue.trim()) return;

    dispatch({
      type: "ADD_PERSONAL_RECORD",
      record: {
        id: `rp-${Date.now()}`,
        title: recordTitle.trim(),
        value: recordValue.trim(),
        category: recordCategory,
        achievedAt: new Date().toLocaleDateString("pt-BR")
      }
    });

    setRecordTitle("");
    setRecordValue("");
  }

  return (
    <ScreenShell>
      <View className="mb-6 flex-row items-center justify-between">
        <View>
          <Text className="text-xs font-black uppercase tracking-wide text-emerald-300">
            Perfil
          </Text>
          <Text className="mt-1 text-3xl font-black text-white">Atleta</Text>
        </View>
        <Pressable className="h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950">
          <MaterialCommunityIcons name="cog-outline" size={24} color="#A1A1AA" />
        </Pressable>
      </View>

      <NeonCard tone="green" className="mb-5">
        <View className="flex-row items-center">
          <View className="h-20 w-20 overflow-hidden rounded-3xl bg-zinc-900">
            {profile.avatarUrl ? (
              <Image source={{ uri: profile.avatarUrl }} className="h-full w-full" />
            ) : (
              <View className="h-full w-full items-center justify-center">
                <MaterialCommunityIcons name="account" size={36} color="#34D399" />
              </View>
            )}
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-2xl font-black text-white">{profile.name}</Text>
            <Text className="mt-1 text-sm font-semibold text-zinc-500">
              @{profile.username}
            </Text>
            <View className="mt-3 flex-row items-center gap-2">
              <View className="rounded-full bg-emerald-400 px-3 py-1">
                <Text className="text-xs font-black text-black">Nível {profile.level}</Text>
              </View>
              <View className="flex-row items-center gap-1 rounded-full bg-yellow-300/10 px-3 py-1">
                <MaterialCommunityIcons name="medal-outline" size={15} color="#FDE047" />
                <Text className="text-xs font-black text-yellow-200">
                  {profile.achievementSeal}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="mt-5">
          <View className="mb-2 flex-row justify-between">
            <Text className="text-xs font-bold text-zinc-500">XP atual</Text>
            <Text className="text-xs font-black text-emerald-300">
              {profile.xp} / {profile.xpToNextLevel}
            </Text>
          </View>
          <View className="h-3 overflow-hidden rounded-full bg-zinc-900">
            <View className="h-full rounded-full bg-emerald-400" style={{ width: `${xpPercent}%` }} />
          </View>
        </View>
      </NeonCard>

      <View className="mb-5 flex-row gap-3">
        <ProfileMetricCard label="Nível" value={profile.level} icon="trending-up" tone="green" />
        <ProfileMetricCard label="XP" value={profile.xp} icon="lightning-bolt" tone="cyan" />
        <ProfileMetricCard label="RPs" value={profile.personalRecords.length} icon="trophy" tone="orange" />
      </View>

      <SectionHeader
        eyebrow="Antropometria"
        title="Dados físicos"
        subtitle="Peso, altura e percentual de gordura atualizados com IMC em tempo real."
      />
      <NeonCard tone="cyan" className="mb-5">
        <View className="flex-row gap-3">
          <FieldInput
            label="Peso kg"
            value={profile.weightKg}
            onChangeText={(value) =>
              dispatch({ type: "UPDATE_FIELD", field: "weightKg", value })
            }
            keyboardType="numeric"
            placeholder="82.5"
          />
          <FieldInput
            label="Altura m"
            value={profile.heightM}
            onChangeText={(value) =>
              dispatch({ type: "UPDATE_FIELD", field: "heightM", value })
            }
            keyboardType="numeric"
            placeholder="1.78"
          />
        </View>
        <FieldInput
          label="Percentual de gordura"
          value={profile.bodyFatPercent}
          onChangeText={(value) =>
            dispatch({ type: "UPDATE_FIELD", field: "bodyFatPercent", value })
          }
          keyboardType="numeric"
          placeholder="12"
          helper="Campo opcional para acompanhar composição corporal."
        />
        <View className="mt-1 rounded-3xl bg-cyan-400/10 p-4">
          <Text className="text-xs font-black uppercase tracking-wide text-cyan-300">
            IMC calculado
          </Text>
          <View className="mt-2 flex-row items-end justify-between">
            <Text className="text-4xl font-black text-white">{bmi.value}</Text>
            <Text className="pb-1 text-sm font-bold text-zinc-400">{bmi.label}</Text>
          </View>
        </View>
      </NeonCard>

      <SectionHeader
        eyebrow="Objetivo"
        title="Metas e objetivos"
        subtitle="Selecione o foco principal. Isso pode personalizar treinos, métricas e ranking."
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-5"
        contentContainerStyle={{ paddingRight: 24 }}
      >
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            id={goal.id}
            title={goal.title}
            subtitle={goal.subtitle}
            icon={goal.icon}
            selected={profile.activeGoal === goal.id}
            onPress={(nextGoal) => dispatch({ type: "SET_GOAL", goal: nextGoal })}
          />
        ))}
      </ScrollView>

      <SectionHeader
        eyebrow="Recordes"
        title="Mural de RPs"
        subtitle="Cadastre conquistas de força, corrida, cardio e artes marciais."
      />
      <NeonCard tone="gold" className="mb-4">
        <FieldInput
          label="Nome do recorde"
          value={recordTitle}
          onChangeText={setRecordTitle}
          placeholder="Supino reto"
        />
        <FieldInput
          label="Resultado"
          value={recordValue}
          onChangeText={setRecordValue}
          placeholder="123 kg - 5 RM"
        />
        <View className="mb-3 flex-row flex-wrap gap-2">
          {[
            ["forca", "Força"],
            ["corrida", "Corrida"],
            ["artesMarciais", "Arte marcial"],
            ["cardio", "Cardio"],
            ["outro", "Outro"]
          ].map(([value, label]) => {
            const active = recordCategory === value;
            return (
              <Pressable
                key={value}
                onPress={() => setRecordCategory(value as PersonalRecord["category"])}
                className={`rounded-full px-3 py-2 ${
                  active ? "bg-yellow-300" : "bg-zinc-900"
                }`}
              >
                <Text
                  className={`text-xs font-black ${
                    active ? "text-black" : "text-zinc-400"
                  }`}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <IconButton
          label="Adicionar RP"
          icon="trophy-outline"
          tone="orange"
          onPress={addRecord}
        />
      </NeonCard>

      {profile.personalRecords.length ? (
        profile.personalRecords.map((record) => (
          <PersonalRecordCard
            key={record.id}
            record={record}
            onRemove={(id) => dispatch({ type: "REMOVE_PERSONAL_RECORD", id })}
          />
        ))
      ) : (
        <NeonCard tone="neutral">
          <Text className="text-base font-black text-white">Nenhum RP cadastrado</Text>
          <Text className="mt-2 text-sm leading-5 text-zinc-500">
            Seus recordes pessoais aparecerão aqui com badge dourada assim que forem
            cadastrados.
          </Text>
        </NeonCard>
      )}
    </ScreenShell>
  );
}
