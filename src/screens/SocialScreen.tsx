import React, { useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NeonCard } from "../components/ui/NeonCard";
import { ScreenShell } from "../components/ui/ScreenShell";
import { SectionHeader } from "../components/ui/SectionHeader";
import { SegmentedPill } from "../components/ui/SegmentedPill";
import { SocialSection } from "../types/sports";

const feedItems: Array<{
  id: string;
  athlete: string;
  title: string;
  detail: string;
  xp: number;
}> = [];

const rankingItems: Array<{
  id: string;
  name: string;
  xp: number;
  level: number;
  scope: "global" | "friends";
}> = [];

export function SocialScreen() {
  const [section, setSection] = useState<SocialSection>("feed");

  const ranking = useMemo(() => {
    const scope = section === "friendsRanking" ? "friends" : "global";
    return rankingItems.filter((item) => item.scope === scope).sort((a, b) => b.xp - a.xp);
  }, [section]);

  return (
    <ScreenShell scroll={false}>
      <SectionHeader
        eyebrow="Social"
        title="Comunidade"
        subtitle="Feed, ranking global e ranking de amigos vivem dentro da mesma aba."
      />

      <SegmentedPill<SocialSection>
        value={section}
        options={[
          { label: "Feed", value: "feed" },
          { label: "Global", value: "globalRanking" },
          { label: "Amigos", value: "friendsRanking" }
        ]}
        onChange={setSection}
      />

      <View className="mt-5 flex-1">
        {section === "feed" ? (
          <FlatList
            data={feedItems}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <NeonCard tone="green" className="mb-3">
                <Text className="text-sm font-bold text-emerald-300">{item.athlete}</Text>
                <Text className="mt-2 text-lg font-black text-white">{item.title}</Text>
                <Text className="mt-1 text-sm leading-5 text-zinc-400">{item.detail}</Text>
                <Text className="mt-3 text-xs font-black uppercase text-zinc-500">
                  +{item.xp} XP
                </Text>
              </NeonCard>
            )}
            ListEmptyComponent={
              <EmptySocialState
                icon="newspaper-variant-outline"
                title="Feed vazio"
                description="Registre treinos e siga atletas para começar a ver publicações."
              />
            }
          />
        ) : (
          <FlatList
            data={ranking}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item, index }) => (
              <NeonCard tone={index < 3 ? "gold" : "cyan"} className="mb-3">
                <View className="flex-row items-center">
                  <View className="h-11 w-11 items-center justify-center rounded-2xl bg-yellow-300/15">
                    <Text className="text-lg font-black text-yellow-200">{index + 1}</Text>
                  </View>
                  <View className="ml-3 flex-1">
                    <Text className="text-base font-black text-white">{item.name}</Text>
                    <Text className="mt-1 text-xs font-semibold text-zinc-500">
                      Nível {item.level}
                    </Text>
                  </View>
                  <Text className="text-sm font-black text-emerald-300">{item.xp} XP</Text>
                </View>
              </NeonCard>
            )}
            ListEmptyComponent={
              <EmptySocialState
                icon="trophy-outline"
                title="Ranking vazio"
                description="Quando os atletas acumularem XP, o ranking aparecerá aqui."
              />
            }
          />
        )}
      </View>
    </ScreenShell>
  );
}

function EmptySocialState({
  icon,
  title,
  description
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <NeonCard tone="neutral" className="mt-5 items-center">
      <MaterialCommunityIcons name={icon as never} size={34} color="#34D399" />
      <Text className="mt-3 text-lg font-black text-white">{title}</Text>
      <Text className="mt-2 text-center text-sm leading-5 text-zinc-500">
        {description}
      </Text>
    </NeonCard>
  );
}
