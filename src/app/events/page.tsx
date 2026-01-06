import type { Metadata } from "next";
import EventsPageClient from "./EventsPageClient";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover upcoming and past events from Women in Tech & Business at UT Dallas. Join us for workshops, networking events, speaker sessions, and more.",
};

export default function EventsPage() {
  return <EventsPageClient />;
}
