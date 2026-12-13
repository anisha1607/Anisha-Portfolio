import type { Metadata } from "next";
import { ExperienceBoard } from "@/components/ExperienceBoard";
import "./experience.css";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where Anisha Gupta has worked: Amazon, Shell, Contlo, Jio Platforms, Schneider Electric and research at Columbia University Irving Medical Center.",
};

export default function ExperiencePage() {
  return (
    <section className="wrap experience-wrap pt-6 sm:pt-8">
      <ExperienceBoard />
    </section>
  );
}
