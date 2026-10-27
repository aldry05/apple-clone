import { useRef } from "react";
import { Link } from "react-router-dom";

import Mac3D from "../components/Mac3D";

import mac1 from "../assets/mac1.jpg";
import mac2 from "../assets/mac2.jpg";
import mac3 from "../assets/mac3.jpg";

import { useMacPageAnimations } from "../animations/pages/mac";

export default function MacPage() {
  const pageRef = useRef(null);

  useMacPageAnimations(pageRef);
  return (
    <main ref={pageRef}>
      <section className="relative flex min-h-screen items-center justify-center bg-white">
        <div className="mac-card z-10 absolute h-[700px] w-full">
          <Mac3D />
        </div>

        <h1 className=" title px-10 tracking-[0.05em] flex absolute inset-0 w-170 z-0 justify-center items-center text-9xl font-light">
          Macbook Pro M3
        </h1>
      </section>
      <div className="h-16 bg-linear-to-b from-white to-gray-100"></div>

      <section className="h-200 w-full bg-gray-100"></section>
      <div className="h-16 bg-linear-to-b from-gray-100 to-white"></div>

      <section className="card-mac-section flex min-h-[50rem] flex-wrap items-center justify-center gap-5 bg-white px-6 py-16">
        <div className="card-mac h-150 w-100 flex flex-col bg-white rounded-lg">
          <img src={mac1} alt="MacBook Neo product view" className="h-100 w-full object-cover" />
          <h2 className="p-5 text-2xl font-semibold">MacBook Neo</h2>
          <Link to="/store" className="mx-5 flex h-10 w-30 items-center justify-center rounded-full bg-black text-white">Explore</Link>
        </div>
        <div className="card-mac flex flex-col h-150 w-100 bg-white ">
          <img src={mac2} alt="MacBook Air product view" className="h-100 w-full object-cover" />
          <h2 className="p-5 text-2xl font-semibold">
            {" "}
            MacBook Air 13" and 15"
          </h2>
          <Link to="/store" className="mx-5 flex h-10 w-30 items-center justify-center rounded-full bg-black text-white">Explore</Link>
        </div>
        <div className="card-mac flex flex-col h-150 w-100 bg-white rounded-lg">
          <img src={mac3} alt="MacBook Pro product view" className="h-100 w-full object-cover" />
          <h2 className="p-5 text-2xl font-semibold">MacBook Pro 14 dan 16"</h2>

          <Link to="/store" className="mx-5 flex h-10 w-30 items-center justify-center rounded-full bg-black text-white">Explore</Link>
        </div>
      </section>
    </main>
  );
}
