import React from "react";
import { SafeAreaView, ScrollView, View } from "react-native";

type ScreenShellProps = {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
};

export function ScreenShell({ children, scroll = true, padded = true }: ScreenShellProps) {
  if (!scroll) {
    return (
      <SafeAreaView className="flex-1 bg-black">
        <View className={`flex-1 ${padded ? "px-5 pt-4" : ""}`}>{children}</View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 128 }}
        className={padded ? "px-5 pt-4" : ""}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
