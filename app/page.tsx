import Link from "next/link";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CTA from "@/components/landing/CTA";
import Pricing from "@/components/landing/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0F19] text-[#F9FAFB]">
      {/* NAV */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-[#2A3344] bg-[#0B0F19]/80 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-xl font-bold tracking-tight">VelocityCV</h1>

        <nav className="flex items-center gap-8 text-sm">
          <a href="#features" className="text-[#9CA3AF] hover:text-[#F9FAFB] transition-colors">Features</a>
          <a href="#pricing" className="text-[#9CA3AF] hover:text-[#F9FAFB] transition-colors">Pricing</a>
          <Link href="/builder" className="bg-[#3B82F6] text-white px-5 py-2 rounded-[10px] font-medium hover:bg-[#2563EB] transition-all">
            Get Started
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <Hero />

      {/* FEATURES */}
      <div id="features" className="bg-[#111827] border-y border-[#2A3344]">
        <Features />
      </div>

      {/* CTA */}
      <CTA />

      {/* PRICING */}
      <div id="pricing" className="bg-[#111827] border-y border-[#2A3344]">
        <Pricing />
      </div>

      {/* FOOTER */}
      <footer className="px-8 py-12 text-center text-sm text-[#9CA3AF] border-t border-[#2A3344]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2024 VelocityCV. Built with Next.js + Gemini AI.</p>
          <div className="flex gap-6">
            <a href="https://github.com/rusperres" target="_blank" rel="noopener noreferrer" className="hover:text-[#F9FAFB] transition-colors">Github</a>
            <a href="https://www.linkedin.com/in/jairus-jasper-colindres-0a1a4024a/" target="_blank" rel="noopener noreferrer" className="hover:text-[#F9FAFB] transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </main>
  );
}