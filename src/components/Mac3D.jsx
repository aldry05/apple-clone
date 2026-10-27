import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { useMacModelAnimation } from "../animations/three/macModel";
import ModelLoadingFallback from "./ModelLoadingFallback";

function MacModel() {
  const { scene: sourceScene } = useGLTF("/models/mac1.glb");
  const scene = useMemo(() => sourceScene.clone(true), [sourceScene]);
  const modelRef = useRef(null);

  useMacModelAnimation(modelRef);

  return (
    <primitive
      ref={modelRef}
      object={scene}
      scale={0.07}
      position={[2, -0.6, 0]}
    />
  );
}

export default function Mac3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={3} />
      <Suspense fallback={<ModelLoadingFallback />}>
        <MacModel />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />
    </Canvas>
  );
}
