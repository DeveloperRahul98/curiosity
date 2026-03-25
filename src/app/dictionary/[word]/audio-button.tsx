"use client";

import { useRef } from "react";
import { Volume2 } from "lucide-react";

export function AudioButton({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  return (
    <>
      <audio ref={audioRef} src={src} preload="none" />
      <button
        onClick={() => audioRef.current?.play()}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 border border-accent/20 text-accent hover:bg-accent/20 transition-colors shrink-0"
        aria-label="Play pronunciation"
      >
        <Volume2 className="h-5 w-5" />
      </button>
    </>
  );
}
