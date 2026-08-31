import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
import type { Group } from "three";
import { pointer } from "../../lib/hooks";

type Props = { reducedMotion: boolean; mobile: boolean };

export function CosmicField({ reducedMotion, mobile }: Props) {
  const group = useRef<Group>(null);

  useFrame((_state, delta) => {
    const g = group.current;
    if (!g || reducedMotion) return;
    const d = Math.min(delta, 0.05);
    g.rotation.y += d * 0.012;
    g.rotation.x += (pointer.y * 0.05 - g.rotation.x) * 0.02;
    g.position.x += (pointer.x * 0.4 - g.position.x) * 0.015;
  });

  return (
    <group ref={group}>
      <Stars
        radius={60}
        depth={45}
        count={mobile ? 1800 : 4200}
        factor={4}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.35}
      />
      <Sparkles
        count={mobile ? 24 : 55}
        scale={[15, 9, 11]}
        size={2.4}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.55}
        color="#a9b6ff"
      />
      <Sparkles
        count={mobile ? 12 : 26}
        scale={[17, 11, 9]}
        size={3.6}
        speed={reducedMotion ? 0 : 0.2}
        opacity={0.4}
        color="#67e8f9"
      />
    </group>
  );
}
