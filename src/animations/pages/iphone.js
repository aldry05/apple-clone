import { useGSAP } from "@gsap/react";
import gsap from "../core/gsap";

export function useIPhonePageAnimations(scope) {
  useGSAP(() => {
    gsap.fromTo(
      scope.current,
      { y: 200, opacity: 0 },
      { y: 0, opacity: 1, duration: 2, ease: "power3.out" },
    );

    gsap.fromTo(
      ".iphone-3d",
      { y: -2000 },
      {
        y: 0,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".iphone-section",
          start: "top 110%",
          once: true,
        },
      },
    );

    gsap.fromTo(
      ".iphone-card",
      { y: 200, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".iphone-card-section",
          start: "top 80%",
          once: true,
        },
      },
    );
  }, { scope });
}
