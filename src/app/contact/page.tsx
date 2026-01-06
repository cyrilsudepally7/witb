import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Women in Tech & Business at UT Dallas. We would love to hear from you about membership, sponsorship, or collaboration opportunities.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
