import Hero from "@/components/landing/hero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-primary-cream">
      {/* Design System Guideline:
          "Dont: overdecorate hero" -> We keep the layout clean, allowing typography to lead.
      */}
      <Hero />

      {/* Next Sections would be: Value Props, How it Works, Pricing */}
    </div>
  );
}
