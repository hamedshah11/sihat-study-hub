import { Pressable, Text } from "react-native";

import { tick } from "@/lib/haptics";

/** The one main action on a Night screen: Lamplight fill, Night label. */
export function LampButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        tick();
        onPress();
      }}
      className="min-h-[52px] items-center justify-center rounded-full bg-lamp px-margin active:opacity-80"
    >
      <Text className="font-sans-semibold text-[17px] text-night">{label}</Text>
    </Pressable>
  );
}
