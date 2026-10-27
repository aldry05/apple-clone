import { useGSAP } from "@gsap/react";
import gsap from "../core/gsap";

export function useHomePageAnimations(scope) {
  useGSAP(() => {
    gsap.fromTo(
      scope.current,
      { y: 200, opacity: 0 },
      { y: 0, opacity: 1, duration: 2, ease: "power3.out" },
    );
  }, { scope });
}
