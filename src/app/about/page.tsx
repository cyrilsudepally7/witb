import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Women in Tech & Business at UT Dallas - our mission, values, and what makes our community special.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
