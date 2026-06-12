import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/styles";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md";

type CommonButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type ButtonAsButton = CommonButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLink = CommonButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClassNames: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-amber-300 to-cyan-300 text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.24)] hover:scale-[1.02]",
  secondary:
    "border border-white/15 bg-white/[0.04] text-white backdrop-blur hover:border-amber-300/60 hover:bg-amber-300/10",
  ghost:
    "border border-white/15 text-slate-200 hover:border-cyan-300/60 hover:text-cyan-100",
};

const sizeClassNames: Record<ButtonSize, string> = {
  sm: "h-10 px-4",
  md: "h-12 px-5",
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "inline-flex items-center justify-center rounded-md text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
    variantClassNames[variant],
    sizeClassNames[size],
    className,
  );
}

function isLinkButton(props: ButtonProps): props is ButtonAsLink {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps) {
  if (isLinkButton(props)) {
    const {
      children,
      className,
      variant = "primary",
      size = "md",
      ...rest
    } = props;

    const mergedClassName = buttonClassName({ variant, size, className });
    return (
      <a {...rest} className={mergedClassName}>
        {children}
      </a>
    );
  }

  const {
    children,
    className,
    variant = "primary",
    size = "md",
    ...rest
  } = props;

  const mergedClassName = buttonClassName({ variant, size, className });

  return (
    <button {...rest} className={mergedClassName}>
      {children}
    </button>
  );
}
