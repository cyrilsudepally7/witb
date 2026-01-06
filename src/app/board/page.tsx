import type { Metadata } from "next";
import BoardPageClient from "./BoardPageClient";

export const metadata: Metadata = {
  title: "Board",
  description:
    "Meet the leadership team behind Women in Tech & Business at UT Dallas. Our dedicated board members work to create opportunities and build community.",
};

export default function BoardPage() {
  return <BoardPageClient />;
}
