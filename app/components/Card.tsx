import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function Card({ children, className = "", style, ...props }: CardProps) {
  return (
    <div
      className={`rounded-[var(--radius-xl)] p-[var(--space-xl)] transition-shadow hover:shadow-md ${className}`}
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
