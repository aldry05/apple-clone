import { useRef } from "react";
import iklan from "../assets/iklan.mp4";
import { useHomePageAnimations } from "../animations/pages/home";

export default function HomePage() {
  const pageRef = useRef(null);

  useHomePageAnimations(pageRef);

  return (
    <main ref={pageRef} className="animate-home">
      <section className="h-200 flex justify-center items-center bg-white">
        <h1 className="iphone-title px-6 pt-10 text-center text-6xl font-light sm:text-8xl">
          welcome to Apple site
        </h1>
      </section>

      <div className="h-20 bg-gradient-to-b from-white to-gray-100" />

      <section className="h-200 bg-gray-100">
        <video
          className="h-full w-full object-cover"
          src={iklan}
          autoPlay
          muted
          loop
          playsInline
        />
      </section>
      <div className="h-16 bg-gradient-to-b from-white to-gray-100" />
    </main>
  );
}
