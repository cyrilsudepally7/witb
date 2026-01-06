"use client";

import { motion } from "framer-motion";
import { Mail, Instagram, Linkedin, MapPin, Send, MessageCircle, Heart, ArrowRight } from "lucide-react";
import { Section, Container } from "@/components/Section";
import { ButtonLink } from "@/components/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const EMAIL = "witb.utd@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/witb.utd/";
const LINKEDIN_URL = "https://www.linkedin.com/company/witbutd/";
const JOIN_LINK = "https://forms.office.com/pages/responsepage.aspx?id=HR0ojU2c90uxbgMtFd6fbOKnU3LOuS9Isjb5Fq7sxEtUOVgxMVVGNk05VkY2REVKWTcwNzcyTzBLRCQlQCN0PWcu&route=shorturl";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Have questions or want to collaborate? Send us an email and we'll get back to you soon!",
    action: `mailto:${EMAIL}`,
    actionLabel: "Send Email",
    highlight: EMAIL,
    color: "from-mint-500 to-mint-600",
  },
  {
    icon: Instagram,
    title: "Instagram",
    description: "Follow us for event updates, behind-the-scenes content, and to stay connected with our community!",
    action: INSTAGRAM_URL,
    actionLabel: "Follow Us",
    highlight: "@witb.utd",
    color: "from-pink-500 to-purple-600",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description: "Connect with us professionally and stay updated on career opportunities and industry insights.",
    action: LINKEDIN_URL,
    actionLabel: "Connect",
    highlight: "WITB at UTD",
    color: "from-blue-500 to-blue-700",
  },
];

export default function ContactPageClient() {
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
              Get in Touch
            </motion.span>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 mb-6"
            >
              Let&apos;s Connect!
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Whether you have a question, want to collaborate, or just want to say hi — 
              we&apos;d love to hear from you!
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Contact Methods */}
      <Section className="pt-0">
        <Container>
          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="h-full p-8 rounded-3xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-xl transition-all duration-300">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${method.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <method.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {method.title}
                  </h3>
                  <p className="text-mint-600 font-medium text-sm mb-3">
                    {method.highlight}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {method.description}
                  </p>

                  {/* Action Button */}
                  <a
                    href={method.action}
                    target={method.action.startsWith("mailto") ? undefined : "_blank"}
                    rel={method.action.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="inline-flex items-center gap-2 text-mint-600 font-medium text-sm hover:text-mint-700 transition-colors group/link"
                  >
                    {method.actionLabel}
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Email CTA - Primary Action */}
      <Section className="bg-gradient-to-b from-transparent to-mint-50/30">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-sm border border-mint-100 p-12 md:p-16"
          >
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-mint-100/40" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-mint-50/60" />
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
                className="absolute top-16 right-16 w-12 h-12 rounded-xl bg-gradient-to-br from-mint-200/40 to-mint-300/30 backdrop-blur-sm border border-white/40"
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
                className="absolute bottom-20 left-12 w-8 h-8 rounded-full bg-gradient-to-br from-mint-300/40 to-mint-400/30 backdrop-blur-sm border border-white/40"
              />
            </div>

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-mint-500 to-mint-600 mb-6 shadow-lg shadow-mint-500/30"
              >
                <Send className="w-10 h-10 text-white" />
              </motion.div>

              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
                Drop Us a Line
              </h2>
              <p className="text-gray-600 mb-2 max-w-lg mx-auto">
                For any questions, partnership inquiries, or just to say hello — 
                email is the best way to reach us!
              </p>
              <p className="text-mint-600 font-semibold text-lg mb-8">
                {EMAIL}
              </p>

              <ButtonLink
                href={`mailto:${EMAIL}`}
                variant="primary"
                size="lg"
                external
              >
                <Mail className="w-5 h-5 mr-2" />
                Send Us an Email
              </ButtonLink>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Location & Join CTA */}
      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/60 backdrop-blur-sm border border-mint-100/50"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-mint-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-mint-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Find Us on Campus
                  </h3>
                  <p className="text-gray-600 mb-4">
                    The University of Texas at Dallas<br />
                    800 W Campbell Rd<br />
                    Richardson, TX 75080
                  </p>
                  <p className="text-sm text-gray-500">
                    We host events across campus — follow our Instagram for specific locations!
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Join CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-mint-600 to-mint-700 text-white"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    Want to Join WITB?
                  </h3>
                  <p className="text-mint-100 mb-6">
                    Become part of our community and connect with amazing women in tech and business!
                  </p>
                  <ButtonLink
                    href={JOIN_LINK}
                    variant="secondary"
                    className="bg-white text-mint-700 hover:bg-mint-50"
                    external
                  >
                    Join Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </ButtonLink>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Social Links Footer */}
      <Section className="bg-gradient-to-b from-mint-50/30 to-transparent">
        <Container size="sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-gray-600 mb-6">Connect with us on social media</p>
            <div className="flex justify-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6 text-mint-600" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6 text-mint-600" />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-mint-100/50 hover:border-mint-200/70 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-6 h-6 text-mint-600" />
              </a>
            </div>
          </motion.div>
        </Container>
      </Section>
    </div>
  );
}
