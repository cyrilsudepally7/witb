"use client";

import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { cn } from "@/lib/animations";
import type { BoardMember } from "@/data/board";

interface BoardMemberCardProps {
  member: BoardMember;
  index: number;
}

export function BoardMemberCard({ member, index }: BoardMemberCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "relative overflow-hidden rounded-2xl",
          "bg-white/60 backdrop-blur-sm",
          "border border-mint-100/50",
          "shadow-[0_4px_24px_rgba(0,0,0,0.04)]",
          "hover:shadow-[0_12px_48px_rgba(0,0,0,0.08)]",
          "hover:border-mint-200/70",
          "transition-all duration-300"
        )}
      >
        {/* Image placeholder */}
        <div className="relative aspect-[4/5] bg-gradient-to-br from-mint-100 to-mint-200/50 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
              <span className="text-3xl font-semibold text-mint-700">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-mint-900/90 via-mint-800/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/30 transition-colors flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                Connect
              </a>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <p className="text-xs font-medium text-mint-600 uppercase tracking-wider mb-1">
            {member.title}
          </p>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {member.name}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            {member.major} • {member.year}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
            {member.tagline}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
