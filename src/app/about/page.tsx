import AboutSection from "@/components/AboutSection";
import DottedDivider from "@/components/DottedDivider";

export const metadata = {
  title: "About — Vishnu Vardhan",
  description:
    "AI Automation Engineer based in Hyderabad. Bio, timeline, and current focus.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="hero-eyebrow text-muted flex flex-wrap items-center gap-3">
        <span className="counter-tick">[ /about ]</span>
        <span className="h-px w-8 bg-line" />
        <span>vishnu vardhan mandagadla</span>
      </div>

      <h1 className="hero-name mt-5 text-foreground">ABOUT</h1>

      <DottedDivider className="mt-10 mb-2" label="[ bio ]" />
      <AboutSection />
    </div>
  );
}
