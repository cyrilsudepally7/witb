"use client";

import { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/animations";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", children, className, ...props },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary:
        "bg-mint-600 text-white hover:bg-mint-700 shadow-lg shadow-mint-500/20 hover:shadow-mint-500/30",
      secondary:
        "bg-mint-100 text-mint-800 hover:bg-mint-200 shadow-md shadow-mint-200/30",
      outline:
        "border-2 border-mint-300 text-mint-700 hover:bg-mint-50 hover:border-mint-400",
      ghost: "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-2.5 text-sm",
      lg: "px-8 py-3 text-base",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };

// Link Button variant for Next.js Link
import Link from "next/link";

interface ButtonLinkProps {
  href: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  external = false,
}: ButtonLinkProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-400 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-mint-600 text-white hover:bg-mint-700 shadow-lg shadow-mint-500/20 hover:shadow-mint-500/30 hover:-translate-y-0.5",
    secondary:
      "bg-mint-100 text-mint-800 hover:bg-mint-200 shadow-md shadow-mint-200/30 hover:-translate-y-0.5",
    outline:
      "border-2 border-mint-300 text-mint-700 hover:bg-mint-50 hover:border-mint-400 hover:-translate-y-0.5",
    ghost:
      "text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:-translate-y-0.5",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3 text-base",
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseStyles, variants[variant], sizes[size], className)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}
