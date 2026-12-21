import Svg, { Circle, G, Path } from "react-native-svg";

import { petalPath, ROSE_CENTRE, ROSE_FULL, ROSE_INNER, ROSE_STROKE, rosePetalLength } from "@/lib/rose-geometry";
import { brand, petals as petalColours } from "@/lib/theme";

export type RosePetal = {
  id: string;
  /** 0 to 1, or null when the subject has not been started. */
  mastery: number | null;
};

/** The Nightingale rose on a Night ground: one petal per subject, longer as the student remembers more. */
export function ProgressRose({ petals, size, label }: { petals: RosePetal[]; size: number; label: string }) {
  const halfAngle = 180 / petals.length;
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size} accessible accessibilityRole="image" accessibilityLabel={label}>
      <G strokeWidth={ROSE_STROKE} strokeLinejoin="round">
        {petals.map((petal, i) => {
          const angle = i * halfAngle * 2;
          const colour = petalColours[i % petalColours.length] ?? brand.lamp;
          return (
            <G key={petal.id}>
              <Path
                d={petalPath({ angle, halfAngle, inner: ROSE_INNER, outer: ROSE_FULL, gap: 3 })}
                fill={brand.roseRing}
                stroke={brand.roseRing}
              />
              {petal.mastery == null ? null : (
                <Path
                  d={petalPath({ angle, halfAngle, inner: ROSE_INNER, outer: rosePetalLength(petal.mastery), gap: 3 })}
                  fill={colour}
                  stroke={colour}
                />
              )}
            </G>
          );
        })}
      </G>
      <Circle cx={50} cy={50} r={ROSE_CENTRE} fill={brand.lamp} />
    </Svg>
  );
}
