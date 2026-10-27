import { useGSAP } from "@gsap/react";
import gsap from "../core/gsap";

export function useIPadPageAnimations(scope) {
  useGSAP(() => {
    gsap.fromTo(
      ".animate-home",
      { x: -200 },
      { x: 0, duration: 2, ease: "power3.inOut" },
    );

    gsap.fromTo(
      ".ipad-card",
      { y: 200, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".ipad-section",
          start: "top 80%",
          once: true,
        },
      },
    );
  }, { scope });
}
