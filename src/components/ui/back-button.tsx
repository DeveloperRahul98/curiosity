"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  label?: string;
  className?: string;
}

export function BackButton({
  label = "Back",
  className = "flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/70 backdrop-blur-sm text-sm font-medium hover:bg-background/90 transition-colors",
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    // Check if there's meaningful navigation history within the site
    if (window.history.length > 1 && document.referrer.includes(window.location.origin)) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button onClick={handleBack} className={className}>
      <ArrowLeft className="h-4 w-4" />
      {label}
    </button>
  );
}
