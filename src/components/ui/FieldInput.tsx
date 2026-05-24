import React from "react";
import {
  KeyboardTypeOptions,
  Text,
  TextInput,
  TextInputProps,
  View
} from "react-native";

type FieldInputProps = TextInputProps & {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  helper?: string;
  keyboardType?: KeyboardTypeOptions;
};

export function FieldInput({
  label,
  value,
  onChangeText,
  helper,
  keyboardType = "default",
  multiline,
  className = "",
  ...props
}: FieldInputProps & { className?: string }) {
  return (
    <View className={`mb-3 flex-1 ${className}`}>
      <Text className="mb-2 text-xs font-extrabold uppercase tracking-wide text-zinc-400">
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        placeholderTextColor="#71717A"
        className={`rounded-2xl border border-white/10 bg-zinc-900 px-4 text-base font-semibold text-white ${
          multiline ? "min-h-[96px] py-3" : "h-12"
        }`}
        textAlignVertical={multiline ? "top" : "center"}
        {...props}
      />
      {helper ? <Text className="mt-2 text-xs text-zinc-500">{helper}</Text> : null}
    </View>
  );
}
