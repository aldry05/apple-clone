import { useFrame } from "@react-three/fiber";

export function useContinuousModelRotation(modelRef, speed = 0.15) {
  useFrame((_, delta) => {
    if (modelRef.current) modelRef.current.rotation.y += delta * speed;
  });
}
