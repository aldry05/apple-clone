import { useGSAP } from "@gsap/react";
import gsap from "../core/gsap";

export function useNavbarEntranceAnimation(scope) {
  useGSAP(() => {
    gsap.fromTo(
      scope.current,
      { y: -44, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" },
    );
  }, { scope });
}
