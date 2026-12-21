import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FlorenceMark } from "@/components/brand/FlorenceMark";
import { LampButton } from "@/components/brand/LampButton";
import { readable } from "@/lib/layout";
import { space } from "@/lib/theme";

// The Night welcome: the same in both appearances, as on the website.
export default function Welcome() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View
      className="flex-1 bg-night"
      style={{ paddingTop: insets.top + space.pause, paddingBottom: insets.bottom + space.margin }}
    >
      <StatusBar style="light" />
      <View className="flex-1 px-margin" style={readable}>
        <View accessible accessibilityRole="image" accessibilityLabel="Florence, powered by SIHAT">
          <FlorenceMark size={120} />
          <Text className="mt-inset font-display text-[64px] leading-[76px] tracking-[-1.3px] text-linen">florence</Text>
          <Text className="font-sans-semibold text-[13px] uppercase tracking-[2.3px] text-mist">
            Powered by <Text className="font-sans-bold text-linen">SIHAT</Text>
          </Text>
        </View>
        <View className="flex-1 justify-end pb-group">
          <Text className="font-display text-[28px] leading-[34px] text-linen">Study by lamplight.</Text>
          <Text className="mt-stack font-sans text-[17px] leading-[24px] text-mist">
            About ten minutes a day. Flashcards, questions and notes for your nursing subjects, reviewed by SIHAT
            faculty.
          </Text>
        </View>
        <LampButton label="See how Florence works" onPress={() => router.push("/tour")} />
        <Text className="mt-item text-center font-sans text-[13px] text-mist">Five short screens. About a minute.</Text>
      </View>
    </View>
  );
}
