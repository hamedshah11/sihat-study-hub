import Svg, { Circle, G, Path } from "react-native-svg";

import { markGeometry, ROSE_STROKE } from "@/lib/rose-geometry";
import { brand } from "@/lib/theme";

// Colour versions from the brand book: "night" on Night ward, "paper" on Linen or white.
const colours = {
  night: { petal: brand.linen, lit: brand.lamp },
  paper: { petal: brand.night, lit: brand.deepAmber },
} as const;

export function FlorenceMark({
  size = 32,
  variant = "night",
  label,
}: {
  size?: number;
  variant?: keyof typeof colours;
  /** Accessible name; leave out when the mark sits beside the wordmark. */
  label?: string;
}) {
  const { petals, centreRadius } = markGeometry(size <= 24);
  const { petal, lit } = colours[variant];
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size} accessible={!!label} accessibilityLabel={label}>
      <G strokeWidth={ROSE_STROKE} strokeLinejoin="round">
        <Path d={petals[0]} fill={lit} stroke={lit} />
        {petals.slice(1).map((d) => (
          <Path key={d} d={d} fill={petal} stroke={petal} />
        ))}
      </G>
      <Circle cx={50} cy={50} r={centreRadius} fill={lit} />
    </Svg>
  );
}
