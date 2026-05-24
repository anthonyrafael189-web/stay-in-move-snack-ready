import React from "react";
import { View, ViewProps } from "react-native";

type NeonCardProps = ViewProps & {
  children: React.ReactNode;
  tone?: "green" | "cyan" | "orange" | "gold" | "neutral";
  padded?: boolean;
};

const toneClasses: Record<NonNullable<NeonCardProps["tone"]>, string> = {
  green: "border-emerald-400/25 bg-zinc-950",
  cyan: "border-cyan-400/25 bg-zinc-950",
  orange: "border-orange-400/25 bg-zinc-950",
  gold: "border-yellow-300/30 bg-zinc-950",
  neutral: "border-white/10 bg-zinc-950"
};

export function NeonCard({
  children,
  tone = "neutral",
  padded = true,
  className = "",
  ...props
}: NeonCardProps & { className?: string }) {
  return (
    <View
      className={`rounded-3xl border ${toneClasses[tone]} ${
        padded ? "p-4" : ""
      } shadow-lg shadow-black/30 ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
