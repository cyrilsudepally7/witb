"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/animations";

const navLinks = [
  { href: "/about", label: "ABOUT" },
  { href: "/board", label: "BOARD" },
  { href: "/events", label: "EVENTS" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if we're at the top
      setIsScrolled(currentScrollY > 50);
      
      // Determine scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past threshold - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled && isVisible
          ? "bg-white/80 backdrop-blur-xl border-b border-mint-100/50 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className={cn(
        "flex justify-center px-4 transition-all duration-300",
        isScrolled ? "py-3" : "py-6"
      )}>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-8 lg:gap-16">
          {/* Left nav links */}
          <div className="flex items-center gap-8 lg:gap-12">
            {navLinks.slice(0, 2).map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                isActive={pathname === link.href}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Center Logo */}
          <Link
            href="/"
            className="relative z-20"
            aria-label="WITB Home"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Image
                src="/logo.png"
                alt="WITB Logo"
                width={120}
                height={90}
                className={cn(
                  "h-auto drop-shadow-lg transition-all duration-300",
                  isScrolled ? "w-16 lg:w-20" : "w-24 lg:w-28"
                )}
                priority
              />
            </motion.div>
          </Link>

          {/* Right nav links */}
          <div className="flex items-center gap-8 lg:gap-12">
            {navLinks.slice(2).map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                isActive={pathname === link.href}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <nav className="md:hidden relative flex flex-col items-center">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="relative z-20 mb-2"
            aria-label="WITB Home"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Image
                src="/logo.png"
                alt="WITB Logo"
                width={80}
                height={60}
                className={cn(
                  "h-auto drop-shadow-md transition-all duration-300",
                  isScrolled ? "w-14" : "w-20"
                )}
                priority
              />
            </motion.div>
          </Link>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={cn(
              "p-3 rounded-full",
              "bg-white/70 backdrop-blur-xl",
              "border border-white/50",
              "shadow-[0_8px_32px_rgba(0,0,0,0.08)]",
              "transition-all duration-300"
            )}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-gray-800" />
            ) : (
              <Menu className="w-5 h-5 text-gray-800" />
            )}
          </motion.button>
        </nav>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={cn(
                "fixed top-32 left-4 right-4 z-50",
                "bg-white/85 backdrop-blur-2xl",
                "border border-white/60",
                "rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.12)]",
                "p-6"
              )}
            >
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "block py-3 px-4 rounded-xl text-lg font-medium",
                        "transition-all duration-200",
                        pathname === link.href
                          ? "bg-mint-100/60 text-mint-800"
                          : "text-gray-700 hover:bg-mint-50/60 hover:text-mint-700"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({
  href,
  children,
  isActive,
}: {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link
        href={href}
        className={cn(
          "relative py-2 text-sm font-medium tracking-wider",
          "transition-all duration-200",
          isActive
            ? "text-mint-700"
            : "text-gray-600 hover:text-gray-900 hover:-translate-y-0.5"
        )}
      >
        {children}
        {isActive && (
          <motion.div
            layoutId="activeNavLink"
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-mint-500"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </Link>
    </motion.div>
  );
}
