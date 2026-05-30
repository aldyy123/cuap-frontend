import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonBaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

const variantStyles: Record<Variant, React.CSSProperties> = {
  primary: {
    backgroundColor: "var(--color-accent-on-light, var(--color-accent))",
    color: "#fff",
  },
  ghost: {
    backgroundColor: "transparent",
    color: "var(--color-text)",
    border: "1.5px solid var(--color-border)",
  },
};

const baseClass =
  "inline-flex items-center justify-center font-semibold rounded-full transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", style, children, ...rest } = props;
  const cls = `${baseClass} ${sizeStyles[size]} ${className}`;
  const inlineStyle = { ...variantStyles[variant], ...style };

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <a href={href} className={cls} style={inlineStyle} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} style={inlineStyle} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

export default Button;
