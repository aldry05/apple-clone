import { useGSAP } from "@gsap/react";
import gsap from "../core/gsap";

export function useMacPageAnimations(scope) {
  useGSAP(() => {
    gsap.from(".mac-card", {
      y: -40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    });

    gsap.from(".title", {
      opacity: 0,
      duration: 1,
      delay: 1,
      x: 200,
      ease: "power3.out",
    });

    gsap.from(".card-mac", {
      y: 200,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".card-mac-section",
        start: "top 50%",
        once: true,
      },
    });
  }, { scope });
}
