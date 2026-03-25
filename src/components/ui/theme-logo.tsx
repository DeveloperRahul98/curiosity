"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface ThemeLogoProps {
  height?: number;
  className?: string;
}

export function ThemeLogo({ height = 36, className = "" }: ThemeLogoProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Avoid hydration mismatch — show dark logo as default (dark is default theme)
  const src = mounted && resolvedTheme === "light" ? "/light-logo.png" : "/dark-logo.png";

  return (
    <Image
      src={src}
      alt="Curiosity"
      width={Math.round(height * 3.5)}
      height={height}
      className={`w-auto ${className}`}
      style={{ height, width: "auto" }}
      priority
    />
  );
}
