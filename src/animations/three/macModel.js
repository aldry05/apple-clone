import { useGSAP } from "@gsap/react";
import gsap from "../core/gsap";

export function useMacModelAnimation(modelRef) {
  useGSAP(() => {
    if (!modelRef.current) return;

    gsap.set(modelRef.current.rotation, { x: 0, y: 0, z: 0 });
    gsap.to(modelRef.current.rotation, {
      x: 0.8,
      y: -0.25,
      z: -0.12,
      duration: 2,
      ease: "power3.inOut",
    });
  });
}
