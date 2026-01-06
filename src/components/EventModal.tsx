"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/animations";
import type { Event } from "@/data/events";

interface EventModalProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EventModal({ event, isOpen, onClose }: EventModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  const typeColors: Record<string, string> = {
    workshop: "bg-blue-100 text-blue-700",
    networking: "bg-purple-100 text-purple-700",
    speaker: "bg-amber-100 text-amber-700",
    social: "bg-pink-100 text-pink-700",
    career: "bg-mint-100 text-mint-700",
  };

  return (
    <AnimatePresence>
      {isOpen && event && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 md:w-full md:max-w-lg"
          >
            <div
              className={cn(
                "h-full md:h-auto",
                "bg-white/95 backdrop-blur-xl",
                "rounded-2xl",
                "shadow-[0_24px_80px_rgba(0,0,0,0.15)]",
                "overflow-hidden"
              )}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Header */}
              <div className="relative p-6 pb-4 border-b border-gray-100">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>

                <span
                  className={cn(
                    "inline-block px-3 py-1 rounded-full text-xs font-medium capitalize mb-3",
                    typeColors[event.type] || "bg-gray-100 text-gray-700"
                  )}
                >
                  {event.type}
                </span>

                <h2
                  id="modal-title"
                  className="text-xl font-semibold text-gray-900 pr-8"
                >
                  {event.title}
                </h2>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Calendar className="w-5 h-5 text-mint-600" />
                  <span className="text-sm">{event.date}</span>
                </div>

                <div className="flex items-center gap-3 text-gray-600">
                  <Clock className="w-5 h-5 text-mint-600" />
                  <span className="text-sm">{event.time}</span>
                </div>

                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="w-5 h-5 text-mint-600" />
                  <span className="text-sm">{event.location}</span>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Footer */}
              {!event.isPast && (
                <div className="p-6 pt-0">
                  <button
                    className={cn(
                      "w-full py-3 rounded-xl font-medium",
                      "bg-mint-600 text-white",
                      "hover:bg-mint-700 transition-colors"
                    )}
                  >
                    Add to Calendar
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
