"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import SplitType from "split-type";

gsap.registerPlugin(useGSAP);

const Info = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const infoText = new SplitType('#info-text p', {
      types: "lines",
      tagName: "div",
      lineClass: "line"
    });

    const spans: HTMLElement[] = [];

    infoText.lines?.forEach((line: HTMLElement | null) => {
      if (!line) return;

      const content = line.innerHTML;
      line.innerHTML = `<span>${content}</span>`;

      const span = line.querySelector('span');
      if (span) spans.push(span as HTMLElement);
    });

    if (spans.length > 0) {
      gsap.set(spans, { y: 400, display: "block" });
      gsap.to(spans, {
        y: 0,
        duration: 2,
        stagger: 0.075,
        ease: "power4.out",
        delay: 0.25,
      });
    }

    return () => {
      if (infoText) infoText.revert();
    }
  }, { scope: containerRef });


  return (
    <div ref={containerRef} className="w-screen h-full min-h-svh bg-background flex">
      <div className="flex-1 nth-[2]:flex nth-[2]:items-center nth-[2]:justify-center nth-[2]:p-[2em]">
        <img src="/iris2.jpg" alt="iris" />
      </div>

      <div id="info-text" className="flex-1 nth-[2]:flex nth-[2]:items-center nth-[2]:justify-center nth-[2]:p-[2em]">
        <p className="font-bold text-[2rem] text-white text-center clip-path-polygon">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat, maxime. Nemo necessitatibus ducimus quos quod. Nam animi totam placeat saepe reiciendis expedita officia quo ipsum reprehenderit ducimus, omnis, at commodi.
        </p>
      </div>
    </div>);
};

export default Info;