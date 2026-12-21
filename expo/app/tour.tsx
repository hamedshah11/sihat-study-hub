import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LampButton } from "@/components/brand/LampButton";
import { ProgressRose, type RosePetal } from "@/components/brand/ProgressRose";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { tempo, useReduceMotion } from "@/lib/motion";
import { symbolProps } from "@/lib/symbols";
import { brand, space } from "@/lib/theme";

const samplePetals: RosePetal[] = [0.92, 0.62, 0.72, 0.38, 0.55, 0.78].map((mastery, i) => ({
  id: `sample-${i}`,
  mastery,
}));

const steps = [
  {
    heading: "Welcome to Florence.",
    body: "Your subjects in one place: notes, flashcards and quizzes for every chapter. A few minutes a day is enough.",
  },
  {
    heading: "Start with today's review.",
    body: "Today shows the cards that are due. Florence brings each card back just before you would forget it, so a short review every day works better than a long night before the exam.",
  },
  {
    heading: "Every chapter, four ways.",
    body: "Open Subjects and pick a chapter. Read the notes first, then practise.",
  },
  {
    heading: "Stuck? Ask Florence.",
    body: "Ask a question inside any chapter. The answer comes from that chapter's notes and names the section it came from. You can ask 50 questions a day.",
  },
  {
    heading: "Each petal is a subject.",
    body: "A longer petal means you remember more of that subject's cards and do better on its quizzes. Petals can shrink if you stop reviewing, and grow back when you return.",
  },
] as const;

const chapterParts = [
  { icon: symbolProps("book"), name: "Notes", detail: "The chapter, with exam traps marked" },
  { icon: symbolProps("rectangle.stack", { android: "layers" }), name: "Flashcards", detail: "Rate each card; hard ones return sooner" },
  { icon: symbolProps("questionmark.circle"), name: "Quiz", detail: "Five questions, each one explained" },
  { icon: symbolProps("bubble.left", { android: "chat_bubble" }), name: "Ask Florence", detail: "Questions about this chapter" },
];

function TodayPreview() {
  return (
    <View className="w-full max-w-[320px] rounded-card bg-lamp p-margin">
      <Text className="font-sans-bold text-[13px] uppercase tracking-[0.5px] text-night">Today's review</Text>
      <Text className="mt-stack font-sans-semibold text-[22px] leading-[27px] text-night">10 cards and 1 quiz</Text>
      <Text className="mt-inline font-sans text-[15px] text-night/75">About 8 minutes.</Text>
      <View className="mt-inset min-h-[44px] items-center justify-center rounded-full bg-night">
        <Text className="font-sans-semibold text-[15px] text-linen">Start review</Text>
      </View>
    </View>
  );
}

function ChapterPreview() {
  return (
    <View className="w-full max-w-[340px] rounded-card bg-night-panel px-inset">
      {chapterParts.map(({ icon, name, detail }, i) => (
        <View key={name}>
          {i === 0 ? null : <View className="ml-[34px] h-hairline bg-linen/15" />}
          <View className="flex-row items-center gap-item py-item">
            <SymbolView {...icon} size={22} tintColor={brand.lamp} />
            <View className="flex-1">
              <Text className="font-sans-semibold text-[15px] text-linen">{name}</Text>
              <Text className="font-sans text-[13px] leading-[18px] text-mist">{detail}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

function AskPreview() {
  return (
    <View className="w-full max-w-[340px] gap-item">
      <View className="ml-pause rounded-card bg-lamp px-inset py-item">
        <Text className="font-sans text-[15px] leading-[21px] text-night">
          What is the difference between medical and surgical asepsis?
        </Text>
      </View>
      <View className="mr-group rounded-card bg-night-panel px-inset py-item">
        <Text className="font-sans text-[15px] leading-[21px] text-linen">
          Medical asepsis reduces the number of microorganisms. Surgical asepsis removes all of them.
        </Text>
        <Text className="mt-stack font-sans text-[13px] text-mist">From the notes: Asepsis</Text>
      </View>
    </View>
  );
}

export default function Tour() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const reduceMotion = useReduceMotion();
  // The steps fill the screen so the buttons rest at the bottom, and scroll when the text is set larger.
  const { height } = useWindowDimensions();
  const [step, setStep] = useState(0);
  const current = steps[step] ?? steps[0];
  const last = step === steps.length - 1;
  const entering = reduceMotion ? undefined : FadeInDown.springify().dampingRatio(1).duration(tempo.card);

  return (
    <ScrollView
      className="flex-1 bg-night"
      contentContainerStyle={{
        minHeight: height,
        paddingTop: insets.top + space.item,
        paddingBottom: insets.bottom + space.margin,
        paddingHorizontal: space.margin,
        ...readable,
      }}
    >
      <StatusBar style="light" />
      <View className="min-h-[44px] flex-row items-center justify-between">
        <Text className="font-sans-bold text-[13px] uppercase tracking-[0.7px] text-mist">How Florence works</Text>
        {last ? null : (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            className="min-h-[44px] min-w-[44px] items-end justify-center active:opacity-60"
          >
            <Text className="font-sans-semibold text-[15px] text-mist">Skip</Text>
          </Pressable>
        )}
      </View>

      <Animated.View key={step} entering={entering} style={{ flex: 1 }}>
        <View className="min-h-[270px] flex-1 items-center justify-center py-inset">
          {step === 0 || step === 4 ? (
            <ProgressRose petals={samplePetals} size={250} label="An example progress rose" />
          ) : step === 1 ? (
            <TodayPreview />
          ) : step === 2 ? (
            <ChapterPreview />
          ) : (
            <AskPreview />
          )}
        </View>
        <Text accessibilityRole="header" className="font-display text-[34px] leading-[40px] text-linen">
          {current.heading}
        </Text>
        <Text className="mt-item font-sans text-[17px] leading-[25px] text-linen/85">{current.body}</Text>
      </Animated.View>

      <View className="pt-group">
        <View
          accessible
          accessibilityLabel={`Step ${step + 1} of ${steps.length}`}
          className="mb-inset flex-row justify-center gap-stack"
        >
          {steps.map((s, i) => (
            <View key={s.heading} className={i === step ? "h-[6px] w-[22px] rounded-full bg-lamp" : "h-[6px] w-[6px] rounded-full bg-linen/25"} />
          ))}
        </View>
        <LampButton label={last ? "Done" : "Next"} onPress={() => (last ? router.back() : setStep(step + 1))} />
        {step === 0 ? (
          <View className="mt-stack min-h-[44px]" />
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              tick();
              setStep(step - 1);
            }}
            className="mt-stack min-h-[44px] items-center justify-center active:opacity-60"
          >
            <Text className="font-sans-semibold text-[15px] text-mist">Back</Text>
          </Pressable>
        )}
      </View>
    </ScrollView>
  );
}
