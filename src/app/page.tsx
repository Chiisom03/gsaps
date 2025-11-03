"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import SplitType from "split-type";

gsap.registerPlugin(SplitType);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const heroText = new SplitType('#hero-text h1', { types: "chars" });
    gsap.set(heroText.chars, { opacity: 0, y: 400 });

    gsap.to(heroText.chars, {
      y: 0,
      duration: 1,
      stagger: 0.075,
      ease: "power4.out",
      opacity: 1,
      delay: 1
    })
  }, { scope: containerRef });

  return (
    <div id="hero-text" ref={containerRef} className="w-screen h-svh flex items-center justify-center bg-background text-center">
      <h1 className="hero-text w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase text-white text-[20vw] font-extrabold tracking-[0.5rem] leading-none clip-path-polygon">
        I&apos;m iris
      </h1>
    </div>
  );
}