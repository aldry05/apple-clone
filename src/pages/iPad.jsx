import { useRef } from "react";

import Ipad3D from "../components/Ipad3D";
import { useIPadPageAnimations } from "../animations/pages/ipad";

export default function IPadPage() {
  const pageRef = useRef(null);

  useIPadPageAnimations(pageRef);

  return (
    <main ref={pageRef}>
      <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white">
        <div className="animate-home sm:h-140 md:h-160 lg:h-170 absolute z-10 h-100 w-full">
          <Ipad3D />
        </div>

        <h1 className="font-light sm:text-5xl md:text-6xl lg:text-7xl text-3xl absolute inset-0 z-0 flex items-center justify-center whitespace-nowrap text-center px-5 tracking-[0.2em]">
          Apple iPad Pro <br /> with apple pencil
        </h1>
      </section>
      <div className="h-16 bg-linear-to-b from-white to-gray-100"></div>
      <section className="ipad-section flex min-h-[50rem] flex-col gap-7 bg-gray-100 p-6 sm:p-10 lg:flex-row">
        <article className="ipad-card flex min-h-80 flex-1 flex-col justify-end rounded-3xl bg-white p-8">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            iPad Pro
          </p>
          <h2 className="mt-2 text-3xl font-semibold">Made for big ideas.</h2>
          <p className="mt-3 text-gray-600">
            A space for creativity, work, and everyday projects.
          </p>
        </article>

        <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
          {[
            ["iPad Air", "A light, versatile category for everyday use."],
            ["iPad mini", "A compact format for reading and taking along."],
            [
              "Apple Pencil",
              "Explore creative tools for compatible iPad models.",
            ],
            ["Compare iPad", "Review the product lineup before choosing."],
          ].map(([title, description]) => (
            <article
              key={title}
              className="ipad-card flex min-h-40 flex-col justify-end rounded-3xl bg-white p-6"
            >
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
