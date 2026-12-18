"use client";

import { useEffect, useState } from "react";

/**
 * Detects WebGL availability once on the client.
 * Used to swap the 3D world for an accessible static fallback.
 */
export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ??
        canvas.getContext("webgl") ??
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  /* null while unknown — callers should treat null as "assume supported"
     to avoid flashing the fallback for returning visitors. */
  return supported !== false;
}
