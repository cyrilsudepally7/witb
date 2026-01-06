"use client";

import { motion } from "framer-motion";
import { Users, Sparkles, Clock, Instagram, ArrowRight } from "lucide-react";
import { Section, Container } from "@/components/Section";
import { ButtonLink } from "@/components/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function BoardPageClient() {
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
              Our Team
            </motion.span>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6"
            >
              Meet the Board
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 leading-relaxed"
            >
              The dedicated leadership team behind WITB, working to create
              opportunities and empower women in tech and business at UT Dallas.
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Coming Soon Section */}
      <Section className="pt-0">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-sm border border-mint-100/50 p-12 md:p-16">
              {/* Background decorations */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-mint-100/30" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-mint-50/40" />
                <motion.div
                  animate={{
                    y: [-10, 10, -10],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-20 right-20 w-16 h-16 rounded-2xl bg-gradient-to-br from-mint-200/30 to-mint-300/20 backdrop-blur-sm border border-white/30"
                />
                <motion.div
                  animate={{
                    y: [10, -10, 10],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-32 left-16 w-10 h-10 rounded-full bg-gradient-to-br from-mint-300/30 to-mint-400/20 backdrop-blur-sm border border-white/30"
                />
              </div>

              <div className="relative z-10 text-center">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-mint-100 to-mint-200/50 mb-8"
                >
                  <Users className="w-10 h-10 text-mint-700" />
                </motion.div>

                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-600/10 text-mint-700 text-sm font-medium mb-6"
                >
                  <Clock className="w-4 h-4" />
                  Spring 2026
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4"
                >
                  New Board Coming Soon!
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-gray-600 text-lg mb-4 max-w-lg mx-auto"
                >
                  We&apos;re currently assembling an amazing team of leaders for the 
                  Spring 2026 semester.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="text-gray-500 mb-10 max-w-md mx-auto"
                >
                  Our new board members will be announced soon. Follow us on Instagram 
                  to be the first to meet the team and see what we have planned!
                </motion.p>

                {/* Decorative dots */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex justify-center gap-2 mb-10"
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                      className="w-2 h-2 rounded-full bg-mint-400"
                    />
                  ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <ButtonLink
                    href="https://www.instagram.com/witb.utd/"
                    variant="primary"
                    size="lg"
                    external
                  >
                    <Instagram className="w-5 h-5 mr-2" />
                    Follow for Updates
                  </ButtonLink>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Join the Board CTA */}
      <Section className="bg-gradient-to-b from-mint-50/30 to-transparent">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-mint-600 to-mint-700 p-12 md:p-16 text-center"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5" />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                Want to Be Part of the Team?
              </h2>
              <p className="text-mint-100 text-lg mb-8 max-w-xl mx-auto">
                We&apos;re always looking for passionate individuals who want to
                make a difference. Reach out to learn about board opportunities!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ButtonLink
                  href="mailto:witb.utd@gmail.com"
                  variant="secondary"
                  size="lg"
                  className="bg-white text-mint-700 hover:bg-mint-50"
                  external
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4 ml-2" />
                </ButtonLink>
                <ButtonLink
                  href="/about"
                  variant="ghost"
                  size="lg"
                  className="text-white hover:bg-white/10"
                >
                  Learn More About Us
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>
    </div>
  );
}
