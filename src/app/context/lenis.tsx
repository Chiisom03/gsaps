"use client";

import ReactLenis from "@studio-freight/react-lenis";
import { createContext, type ReactNode } from "react";

const LenisContext = createContext<typeof ReactLenis | null>(null);

export const LenisProvider = ({ children }: { children: ReactNode }) => {
  // ReactLenis bundles its own React types causing a type mismatch
  // Using 'as any' is safe since ReactNode types are compatible
  return (
    <LenisContext.Provider value={ReactLenis}>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <ReactLenis root>{children as any}</ReactLenis>
    </LenisContext.Provider>
  );
};

export { LenisContext };
