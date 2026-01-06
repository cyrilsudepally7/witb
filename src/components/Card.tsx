"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/animations";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "bg-white/70 backdrop-blur-sm rounded-2xl",
        "border border-mint-100/50",
        "shadow-[0_4px_24px_rgba(0,0,0,0.04)]",
        hover &&
          "hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:border-mint-200/60",
        "transition-shadow duration-300",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={cn("p-6 pb-2", className)}>{children}</div>;
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn("p-6 pt-2", className)}>{children}</div>;
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn("p-6 pt-0 flex items-center gap-4", className)}>
      {children}
    </div>
  );
}

// Feature Card for the "What We Do" section
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

export function FeatureCard({
  icon,
  title,
  description,
  index,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative p-8 rounded-2xl",
        "bg-white/60 backdrop-blur-sm",
        "border border-mint-100/50",
        "shadow-[0_4px_24px_rgba(0,0,0,0.04)]",
        "hover:shadow-[0_12px_48px_rgba(0,0,0,0.08)]",
        "hover:border-mint-200/70",
        "transition-all duration-300"
      )}
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mint-100 to-mint-200/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        <div className="text-mint-700">{icon}</div>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

// Event Card
interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: string;
  index: number;
  onClick?: () => void;
}

export function EventCard({
  title,
  date,
  time,
  location,
  description,
  type,
  index,
  onClick,
}: EventCardProps) {
  const typeColors: Record<string, string> = {
    workshop: "bg-blue-100 text-blue-700",
    networking: "bg-purple-100 text-purple-700",
    speaker: "bg-amber-100 text-amber-700",
    social: "bg-pink-100 text-pink-700",
    career: "bg-mint-100 text-mint-700",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={cn(
        "group p-6 rounded-2xl cursor-pointer",
        "bg-white/60 backdrop-blur-sm",
        "border border-mint-100/50",
        "shadow-[0_4px_24px_rgba(0,0,0,0.04)]",
        "hover:shadow-[0_12px_48px_rgba(0,0,0,0.08)]",
        "hover:border-mint-200/70",
        "transition-all duration-300"
      )}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <span
          className={cn(
            "px-3 py-1 rounded-full text-xs font-medium capitalize",
            typeColors[type] || "bg-gray-100 text-gray-700"
          )}
        >
          {type}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-mint-700 transition-colors">
        {title}
      </h3>
      <div className="space-y-1 mb-3">
        <p className="text-sm text-mint-700 font-medium">{date}</p>
        <p className="text-sm text-gray-500">
          {time} • {location}
        </p>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
        {description}
      </p>
    </motion.div>
  );
}
