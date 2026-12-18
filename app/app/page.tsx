import type { Metadata } from "next";
import { Dashboard } from "@/components/webapp/Workspace";

export const metadata: Metadata = {
  title: "Free CBT Tools for Women — Mood & Anxiety",
  description:
    "Free CBT tools for women: mood tracking, anxiety check-ins, thought journals, guided breathing and cycle reflections. Save privately on your device without an account.",
  alternates: { canonical: "/app" },
  openGraph: {
    title: "Free CBT Tools for Women — Mood & Anxiety",
    description:
      "CBT tools for women, including anxiety check-ins, mood tracking and cycle-aware reflection. Your progress stays on your device.",
    url: "/app",
    type: "website",
  },
};

export default function AppPage() {
  return <Dashboard />;
}
