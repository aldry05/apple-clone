import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { useContinuousModelRotation } from "../animations/three/modelRotation";
import ModelLoadingFallback from "./ModelLoadingFallback";

function IPhoneModel() {
  const { scene: sourceScene } = useGLTF("/models/iphone 17_4.glb");
  const scene = useMemo(() => sourceScene.clone(true), [sourceScene]);
  const modelRef = useRef(null);

  useContinuousModelRotation(modelRef);

  return (
    <primitive ref={modelRef} object={scene} scale={0.7} position={[0, 0, 0]} />
  );
}

export default function IPhone3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={3} />
      <Suspense fallback={<ModelLoadingFallback />}>
        <IPhoneModel />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
