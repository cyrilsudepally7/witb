"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Users,
  Briefcase,
  Heart,
  ArrowRight,
  Sparkles,
  CalendarDays,
  Building2,
  Award,
} from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Section, SectionHeader, Container } from "@/components/Section";
import { FeatureCard } from "@/components/Card";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const JOIN_LINK = "https://forms.office.com/pages/responsepage.aspx?id=HR0ojU2c90uxbgMtFd6fbOKnU3LOuS9Isjb5Fq7sxEtUOVgxMVVGNk05VkY2REVKWTcwNzcyTzBLRCQlQCN0PWcu&route=shorturl";

const features = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Networking",
    description:
      "Connect with like-minded women pursuing careers in technology and business. Build lasting relationships with peers, mentors, and industry professionals.",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Professional Development",
    description:
      "Gain hands-on skills through workshops, resume reviews, and mock interviews. Prepare for your career with guidance from industry experts.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Community",
    description:
      "Find your support system in a welcoming environment. Share experiences, celebrate wins, and grow together with women who understand your journey.",
  },
];

const stats = [
  { value: "170+", label: "Members", icon: Users },
  { value: "6+", label: "Events/Semester", icon: CalendarDays },
  { value: "8+", label: "Industry Partners", icon: Building2 },
  { value: "10+", label: "Years at UTD", icon: Award },
];

// Company logos for "Organizations We've Partnered With" carousel
const companies = [
  { name: "AWS", logo: "/companies/aws.png" },
  { name: "Capital One", logo: "/companies/capital-one.png" },
  { name: "Deloitte", logo: "/companies/deloitte.png" },
  { name: "IBM", logo: "/companies/ibm.png" },
  { name: "Gartner", logo: "/companies/gartner.png" },
  { name: "Southwest", logo: "/companies/southwest.png" },
  { name: "7-Eleven", logo: "/companies/7-eleven.png" },
  { name: "Armanino", logo: "/companies/armanino.png" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Gradient orbs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ duration: 1 }}
            className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-mint-200/40 to-mint-300/20 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-mint-100/30 to-mint-200/20 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-mint-100/20 to-transparent blur-3xl"
          />

          {/* Floating shapes - More variety */}
          <motion.div
            animate={{
              y: [-20, 20, -20],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/4 right-1/4 w-16 h-16 rounded-2xl bg-gradient-to-br from-mint-200/30 to-mint-300/20 backdrop-blur-sm border border-white/30"
          />
          <motion.div
            animate={{
              y: [20, -20, 20],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/3 left-1/4 w-12 h-12 rounded-full bg-gradient-to-br from-mint-100/40 to-mint-200/30 backdrop-blur-sm border border-white/30"
          />
          <motion.div
            animate={{
              y: [-15, 15, -15],
              x: [-10, 10, -10],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/3 left-1/3 w-8 h-8 rounded-lg bg-gradient-to-br from-mint-300/20 to-mint-200/10 backdrop-blur-sm border border-white/20"
          />
          {/* Additional floating shapes */}
          <motion.div
            animate={{
              y: [15, -25, 15],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[20%] left-[15%] w-20 h-20 rounded-3xl bg-gradient-to-br from-mint-200/25 to-mint-300/15 backdrop-blur-sm border border-white/25"
          />
          <motion.div
            animate={{
              y: [-10, 20, -10],
              x: [5, -5, 5],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1/4 right-1/3 w-10 h-10 rounded-full bg-gradient-to-br from-mint-300/30 to-mint-400/20 backdrop-blur-sm border border-white/30"
          />
          <motion.div
            animate={{
              y: [25, -15, 25],
              rotate: [0, -8, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-2/3 right-[18%] w-14 h-14 rounded-2xl bg-gradient-to-br from-mint-100/35 to-mint-200/25 backdrop-blur-sm border border-white/30"
          />
          <motion.div
            animate={{
              y: [-20, 10, -20],
              x: [-8, 8, -8],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-[12%] w-6 h-6 rounded-lg bg-gradient-to-br from-mint-400/20 to-mint-300/10 backdrop-blur-sm border border-white/20"
          />
          <motion.div
            animate={{
              y: [10, -30, 10],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[22%] left-2/3 w-[72px] h-[72px] rounded-full bg-gradient-to-br from-mint-200/20 to-mint-100/10 backdrop-blur-sm border border-white/25"
          />
          <motion.div
            animate={{
              y: [-18, 22, -18],
              x: [12, -12, 12],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-3/4 right-1/4 w-9 h-9 rounded-xl bg-gradient-to-br from-mint-300/25 to-mint-200/15 backdrop-blur-sm border border-white/30"
          />
        </div>

        <Container className="relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-100/60 backdrop-blur-sm border border-mint-200/50 text-mint-800 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Student Organization at UT Dallas
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-gray-900 mb-6 leading-tight tracking-tight"
            >
              Women in Tech & Business
              <span className="block text-mint-600">at UT Dallas</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              A community empowering women through career growth, technical
              exploration, and business leadership. Join us in shaping the
              future of technology and business together.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <ButtonLink href={JOIN_LINK} variant="primary" size="lg" external>
                Join WITB
                <ArrowRight className="w-4 h-4 ml-2" />
              </ButtonLink>
              <ButtonLink href="/events" variant="outline" size="lg">
                View Events
              </ButtonLink>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeInUp}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-mint-100/60 text-mint-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <p className="text-2xl md:text-3xl font-semibold text-mint-600 mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs md:text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </Container>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-mint-300/50 flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-mint-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* Organizations We've Partnered With - Company Carousel */}
      <Section className="bg-gradient-to-b from-transparent to-mint-50/30 overflow-hidden">
        <Container>
          <SectionHeader
            title="Organizations We've Partnered With"
            subtitle="We've partnered with leading organizations across tech, finance, and consulting to support professional development and career growth for our members."
          />

          {/* Infinite scrolling carousel */}
          <div className="relative">
            {/* Gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-cream-100 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-cream-100 to-transparent z-10 pointer-events-none" />

            {/* Scrolling container */}
            <div className="overflow-hidden">
              <motion.div
                animate={{
                  x: ["0%", "-50%"],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex gap-12 items-center"
              >
                {/* Double the logos for seamless loop */}
                {[...companies, ...companies].map((company, index) => (
                  <div
                    key={`${company.name}-${index}`}
                    className="flex-shrink-0 w-32 h-20 flex items-center justify-center opacity-80 hover:opacity-100 transition-all duration-300"
                  >
                    <Image
                      src={company.logo}
                      alt={company.name}
                      width={120}
                      height={60}
                      className="w-auto h-auto max-w-full max-h-full object-contain"
                      onError={(e) => {
                        // Fallback to text if image fails
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.parentElement!.innerHTML = `<span class="text-gray-400 font-medium text-sm">${company.name}</span>`;
                      }}
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </Container>
      </Section>

      {/* What We Do Section */}
      <Section>
        <Container>
          <SectionHeader
            title="What We Do"
            subtitle="We provide opportunities for women to grow professionally, build meaningful connections, and develop the skills needed to succeed in tech and business."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Upcoming Events Section */}
      <Section className="bg-gradient-to-b from-mint-50/30 to-transparent">
        <Container>
          <SectionHeader
            title="Upcoming Events"
            subtitle="Stay connected with us to be the first to know about our exciting events."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-sm border border-mint-100/50 p-12 md:p-16 text-center">
              {/* Background decoration */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-mint-100/30" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-mint-50/40" />
              </div>

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-mint-100/60 text-mint-600 mb-6">
                  <CalendarDays className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Events Coming Soon!
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  We&apos;re planning exciting events for this semester. Follow us on social media and check back here to stay updated on workshops, networking events, and more!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <ButtonLink
                    href="https://www.instagram.com/witb.utd/"
                    variant="outline"
                    external
                  >
                    Follow on Instagram
                  </ButtonLink>
                  <ButtonLink href="/events" variant="secondary">
                    View All Events
                  </ButtonLink>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section>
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
              <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                Ready to Join Our Community?
              </h2>
              <p className="text-mint-100 text-lg mb-8 max-w-xl mx-auto">
                Become a part of WITB and connect with a supportive community of
                women in technology and business at UT Dallas.
              </p>
              <ButtonLink
                href={JOIN_LINK}
                variant="secondary"
                size="lg"
                className="bg-white text-mint-700 hover:bg-mint-50"
                external
              >
                Join WITB Today
                <ArrowRight className="w-4 h-4 ml-2" />
              </ButtonLink>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
}
