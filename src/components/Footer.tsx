"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, ExternalLink } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/board", label: "Board" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.instagram.com/witb.utd/",
    icon: Instagram,
    label: "Instagram",
  },
  {
    href: "https://www.linkedin.com/company/witbutd/",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "mailto:witb.utd@gmail.com",
    icon: Mail,
    label: "Email",
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-mint-100/50">
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-mint-50/30 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12"
        >
          {/* Brand Column */}
          <motion.div variants={fadeInUp} className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="WITB Logo"
                width={60}
                height={45}
                className="w-14 h-auto"
              />
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm mb-6">
              Women in Tech & Business is a student organization at The
              University of Texas at Dallas dedicated to empowering women
              through career development, technical exploration, and business
              leadership opportunities.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-mint-50 text-mint-700 hover:bg-mint-100 hover:text-mint-800 transition-all duration-200 hover:-translate-y-0.5"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-mint-700 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp}>
            <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:witb.utd@gmail.com"
                  className="text-gray-600 hover:text-mint-700 transition-colors duration-200 text-sm flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  witb.utd@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://utdallas.edu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-mint-700 transition-colors duration-200 text-sm flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  UT Dallas
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-mint-100/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>
              © {new Date().getFullYear()} Women in Tech & Business at UT
              Dallas. All rights reserved.
            </p>
            <p className="text-xs text-gray-400">
              WITB is a registered student organization at The University of
              Texas at Dallas.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
