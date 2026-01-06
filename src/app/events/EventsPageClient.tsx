"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, CalendarDays, MapPin, Bell, Heart, MessageCircle, Send, Bookmark, ArrowRight, Sparkles } from "lucide-react";
import { Section, Container } from "@/components/Section";
import { ButtonLink } from "@/components/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const INSTAGRAM_URL = "https://www.instagram.com/witb.utd/";

const eventTypes = [
  {
    icon: "🎤",
    title: "Speaker Series",
    description: "Industry leaders sharing their journey and insights",
  },
  {
    icon: "💼",
    title: "Career Workshops",
    description: "Resume reviews, interview prep, and skill building",
  },
  {
    icon: "🤝",
    title: "Networking Events",
    description: "Connect with peers and professionals",
  },
  {
    icon: "🎉",
    title: "Social Mixers",
    description: "Fun events to build community and friendships",
  },
];

export default function EventsPageClient() {
  return (
    <div className="pt-32">
      {/* Hero Section */}
      <Section className="pt-0">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-2 rounded-full bg-mint-100/60 text-mint-800 text-sm font-medium mb-6"
            >
              Stay Updated
            </motion.span>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6"
            >
              Our Events
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 leading-relaxed"
            >
              From workshops to networking nights, we host events that help you 
              grow professionally and connect with amazing people.
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Instagram Focus Section */}
      <Section className="pt-0">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Card - Instagram Style */}
            <div className="max-w-2xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-xl">
                {/* Instagram-style header */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-mint-400 to-mint-600 p-0.5">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                      <Image
                        src="/logo.png"
                        alt="WITB"
                        width={32}
                        height={32}
                        className="w-7 h-7 object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">witb.utd</p>
                    <p className="text-xs text-gray-500">UT Dallas</p>
                  </div>
                  <ButtonLink
                    href={INSTAGRAM_URL}
                    variant="primary"
                    size="sm"
                    external
                    className="text-xs px-4 py-1.5"
                  >
                    Follow
                  </ButtonLink>
                </div>

                {/* Image area */}
                <div className="aspect-square bg-gradient-to-br from-mint-50 to-mint-100 relative overflow-hidden">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    {/* Floating decorations */}
                    <motion.div
                      animate={{
                        y: [-10, 10, -10],
                        rotate: [0, 5, 0],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute top-12 right-12 w-16 h-16 rounded-2xl bg-gradient-to-br from-mint-300/40 to-mint-400/30 backdrop-blur-sm border border-white/40"
                    />
                    <motion.div
                      animate={{
                        y: [10, -10, 10],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute bottom-20 left-8 w-12 h-12 rounded-full bg-gradient-to-br from-mint-200/50 to-mint-300/40 backdrop-blur-sm border border-white/40"
                    />
                    <motion.div
                      animate={{
                        y: [-8, 12, -8],
                        x: [5, -5, 5],
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute top-1/3 left-12 w-8 h-8 rounded-lg bg-gradient-to-br from-mint-400/30 to-mint-300/20 backdrop-blur-sm border border-white/30"
                    />

                    {/* Content */}
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="relative z-10 text-center"
                    >
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg mb-6">
                        <Instagram className="w-10 h-10 text-mint-600" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                        Follow Us on Instagram
                      </h3>
                      <p className="text-gray-600 max-w-sm mx-auto mb-2">
                        The easiest way to stay updated on all our events!
                      </p>
                      <p className="text-mint-600 font-medium">@witb.utd</p>
                    </motion.div>
                  </div>
                </div>

                {/* Instagram-style actions */}
                <div className="px-4 py-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <Heart className="w-6 h-6 text-gray-700 cursor-pointer hover:text-red-500 transition-colors" />
                      <MessageCircle className="w-6 h-6 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors" />
                      <Send className="w-6 h-6 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors" />
                    </div>
                    <Bookmark className="w-6 h-6 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors" />
                  </div>
                  <p className="font-semibold text-sm text-gray-900 mb-1">170+ members</p>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">witb.utd</span>{" "}
                    Your one-stop destination for event announcements, recaps, and behind-the-scenes content! 🌟
                  </p>
                </div>
              </div>

              {/* CTA below the card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center mt-8"
              >
                <ButtonLink
                  href={INSTAGRAM_URL}
                  variant="primary"
                  size="lg"
                  external
                >
                  <Instagram className="w-5 h-5 mr-2" />
                  Visit Our Instagram
                  <ArrowRight className="w-4 h-4 ml-2" />
                </ButtonLink>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* What to Expect */}
      <Section className="bg-gradient-to-b from-mint-50/30 to-transparent">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
              What to Expect
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Throughout the semester, we host a variety of events designed to help you 
              grow, connect, and have fun!
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventTypes.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{event.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {event.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why Instagram Section */}
      <Section>
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-mint-600 to-mint-700 p-12 md:p-16"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5" />
            </div>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white/90 text-sm font-medium mb-4">
                    <Bell className="w-4 h-4" />
                    Never Miss an Event
                  </div>
                  <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                    Why Follow Us on Instagram?
                  </h2>
                  <ul className="space-y-3 text-mint-100 mb-8">
                    <li className="flex items-center gap-3">
                      <CalendarDays className="w-5 h-5 flex-shrink-0" />
                      <span>Real-time event announcements</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 flex-shrink-0" />
                      <span>Location details and reminders</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 flex-shrink-0" />
                      <span>Behind-the-scenes content and recaps</span>
                    </li>
                  </ul>
                  <ButtonLink
                    href={INSTAGRAM_URL}
                    variant="secondary"
                    size="lg"
                    className="bg-white text-mint-700 hover:bg-mint-50"
                    external
                  >
                    <Instagram className="w-5 h-5 mr-2" />
                    Follow @witb.utd
                  </ButtonLink>
                </div>

                {/* Phone mockup */}
                <div className="flex-shrink-0">
                  <div className="w-48 h-80 rounded-3xl bg-black p-2 shadow-2xl">
                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-mint-100 to-mint-200 flex flex-col items-center justify-center">
                      <Instagram className="w-12 h-12 text-mint-600 mb-3" />
                      <p className="text-mint-800 font-semibold text-sm">@witb.utd</p>
                      <p className="text-mint-600 text-xs mt-1">Follow for updates!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>
    </div>
  );
}
