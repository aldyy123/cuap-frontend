import { HTMLAttributes } from "react";

type BadgeVariant = "live" | "default";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

export default function Badge({ variant = "default", children, className = "", style, ...props }: BadgeProps) {
  const isLive = variant === "live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}
      style={{
        backgroundColor: isLive ? "var(--color-live)" : "var(--color-surface-alt)",
        color: isLive ? "#fff" : "var(--color-text)",
        ...style,
      }}
      {...props}
    >
      {isLive && (
        <span
          className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: "#fff" }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
