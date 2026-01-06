"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Heart, Users, Lightbulb, Shield, ArrowRight } from "lucide-react";
import { Section, SectionHeader, Container } from "@/components/Section";
import { ButtonLink } from "@/components/Button";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";

const values = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Inclusivity",
    description:
      "We welcome all women, regardless of background, experience level, or field of study. Everyone has a place in our community.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Collaboration",
    description:
      "We believe in the power of working together. Through collaboration, we achieve more than we could alone.",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Growth",
    description:
      "We are committed to continuous learning and development, both personally and professionally.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Empowerment",
    description:
      "We strive to give every member the confidence and resources to pursue their goals fearlessly.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Excellence",
    description:
      "We hold ourselves to high standards in everything we do, from events to mentorship programs.",
  },
];

export default function AboutPageClient() {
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
              About Us
            </motion.span>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6"
            >
              Empowering Women in Tech & Business
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Women in Tech & Business at UT Dallas is dedicated to creating a
              supportive community where women can thrive in their academic and
              professional journeys. We bridge the gap between education and
              industry through meaningful connections and hands-on experiences.
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Mission Section */}
      <Section className="bg-gradient-to-b from-transparent to-mint-50/30">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-mint-600 font-medium text-sm uppercase tracking-wider mb-4 block">
                Our Mission
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">
                Building Tomorrow&apos;s Leaders Today
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Our mission is to empower women pursuing careers in technology
                  and business by providing access to professional development
                  opportunities, industry connections, and a supportive peer
                  network.
                </p>
                <p>
                  We believe that diversity in leadership drives innovation. By
                  equipping our members with the skills, confidence, and
                  connections they need to succeed, we are helping to shape a
                  more inclusive future for the tech and business industries.
                </p>
                <p>
                  Through workshops, networking events, mentorship programs, and
                  industry partnerships, we create pathways for our members to
                  explore their interests, develop their skills, and launch
                  successful careers.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              {/* Community Photo */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/community.png"
                  alt="WITB Community Members"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-mint-200/30 -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-mint-100/50 -z-10" />
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Values Section */}
      <Section>
        <Container>
          <SectionHeader
            title="Our Values"
            subtitle="These core values guide everything we do and shape our community culture."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.slice(0, 3).map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mint-100 to-mint-200/50 flex items-center justify-center mb-4 text-mint-700 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
          {/* Centered row for Empowerment and Excellence */}
          <div className="flex justify-center gap-6 mt-6">
            {values.slice(3).map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                className="group p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-lg transition-all duration-300 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mint-100 to-mint-200/50 flex items-center justify-center mb-4 text-mint-700 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why WITB Section */}
      <Section className="bg-gradient-to-b from-mint-50/30 to-transparent">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              {/* Event Photo */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/events-photo.png"
                  alt="WITB Event"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl bg-mint-200/30 -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-mint-600 font-medium text-sm uppercase tracking-wider mb-4 block">
                Why WITB?
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">
                More Than Just a Student Organization
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
                <p>
                  WITB is more than meetings and events. It is a community of
                  driven women supporting each other through the challenges of
                  academia and career development.
                </p>
                <p>
                  When you join WITB, you gain access to exclusive networking
                  opportunities with industry professionals, hands-on workshops
                  that build practical skills, and a supportive network of peers
                  who understand your journey.
                </p>
                <p>
                  Our alumni have gone on to work at top companies including
                  Google, Amazon, Microsoft, Goldman Sachs, and many more. Many
                  credit their WITB experience as instrumental in their career
                  success.
                </p>
              </div>
              <ButtonLink href="/contact" variant="primary">
                Become a Member
                <ArrowRight className="w-4 h-4 ml-2" />
              </ButtonLink>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section>
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center p-12 rounded-3xl bg-white/60 backdrop-blur-sm border border-mint-100/50"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
              Ready to Learn More?
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Meet our leadership team and see the faces behind WITB.
            </p>
            <ButtonLink href="/board" variant="outline">
              Meet the Board
              <ArrowRight className="w-4 h-4 ml-2" />
            </ButtonLink>
          </motion.div>
        </Container>
      </Section>
    </div>
  );
}
