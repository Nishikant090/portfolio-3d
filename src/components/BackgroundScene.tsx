import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Environment, Lightformer } from "@react-three/drei";
import { CosmicField } from "./three/CosmicField";
import { FloatingCrystal } from "./three/FloatingCrystal";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { useMediaQuery, usePrefersReducedMotion } from "../lib/hooks";

export function BackgroundScene() {
  const reducedMotion = usePrefersReducedMotion();
  const mobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className="bg-canvas" aria-hidden="true">
      <SceneErrorBoundary fallback={<div className="bg-fallback" />}>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 42 }}
          dpr={[1, mobile ? 1.4 : 1.8]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <fogExp2 attach="fog" args={["#05060a", 0.045]} />
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <directionalLight position={[4, 6, 3]} intensity={1.4} color="#f0e9ff" />
            <pointLight position={[-5, -2, -4]} intensity={2} decay={0} color="#22d3ee" />

            <group
              position={mobile ? [0.5, 2.8, -2.2] : [2.9, 0.15, -1]}
              scale={mobile ? 0.5 : 1.05}
            >
              <FloatingCrystal reducedMotion={reducedMotion} />
            </group>

            <CosmicField reducedMotion={reducedMotion} mobile={mobile} />

            <Environment resolution={128}>
              <Lightformer intensity={2.2} color="#a78bfa" position={[0, 3, -5]} scale={[10, 10, 1]} />
              <Lightformer
                intensity={1.6}
                color="#22d3ee"
                position={[-5, -2, 3]}
                scale={[6, 6, 1]}
              />
              <Lightformer
                intensity={0.8}
                color="#f5f3ff"
                position={[5, 1, 2]}
                scale={[4, 4, 1]}
              />
            </Environment>

            <AdaptiveDpr pixelated />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
