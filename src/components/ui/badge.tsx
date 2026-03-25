interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  variant?: "default" | "outline";
}

export function Badge({
  children,
  color = "#6366f1",
  variant = "default",
}: BadgeProps) {
  if (variant === "outline") {
    return (
      <span
        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"
        style={{ borderColor: color, color }}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
      style={{ backgroundColor: `${color}dd` }}
    >
      {children}
    </span>
  );
}
