import Link from "next/link";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CTA from "@/components/landing/CTA";
import Pricing from "@/components/landing/Pricing";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* NAV */}
      <header className="flex items-center justify-between px-8 py-6 border-b">
        <h1 className="text-xl font-bold">VelocityCV</h1>

        <nav className="flex gap-6 text-sm">
          <a href="#features" className="hover:opacity-70">Features</a>
          <a href="#pricing" className="hover:opacity-70">Pricing</a>
          <Link href="/builder" className="font-medium">
            Try Builder →
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <Hero />

      {/* FEATURES (add spacing wrapper) */}
      <div className="bg-gray-50">
        <Features />
      </div>

      {/* CTA */}
      <CTA />

      {/* PRICING (alternate background for contrast) */}
      <div className="bg-gray-50">
        <Pricing />
      </div>

      {/* FOOTER */}
      <footer className="px-8 py-10 text-center text-sm text-gray-500 border-t">
        Built with Next.js + Gemini AI
      </footer>
    </main>
  );
}