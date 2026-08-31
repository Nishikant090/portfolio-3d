import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type { Group, Mesh } from "three";
import { pointer } from "../../lib/hooks";

type Props = { reducedMotion: boolean };

export function FloatingCrystal({ reducedMotion }: Props) {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const shell = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    const d = Math.min(delta, 0.05);

    if (group.current) {
      const tx = pointer.x * 0.22;
      const ty = pointer.y * 0.16;
      group.current.rotation.y += (tx - group.current.rotation.y) * 0.04;
      group.current.rotation.x += (ty - group.current.rotation.x) * 0.04;
    }

    if (!reducedMotion) {
      if (core.current) core.current.rotation.y += d * 0.1;
      if (shell.current) {
        shell.current.rotation.y -= d * 0.07;
        shell.current.rotation.x += d * 0.035;
      }
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1}
      rotationIntensity={reducedMotion ? 0 : 0.3}
      floatIntensity={reducedMotion ? 0 : 0.6}
    >
      <group ref={group}>
        {/* faceted gem core */}
        <mesh ref={core}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#7c3aed"
            emissive="#3b0f8f"
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.7}
            flatShading
            envMapIntensity={1.6}
          />
        </mesh>

        {/* wireframe containment shell */}
        <mesh ref={shell} scale={1.34}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.12} />
        </mesh>

        {/* inner glow */}
        <mesh scale={0.55}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color="#c4b5fd" transparent opacity={0.35} />
        </mesh>
      </group>
    </Float>
  );
}
