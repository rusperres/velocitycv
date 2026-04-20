import Link from "next/link";
import HeroPreview from "./HeroPreview";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-8 py-24">

      {/* TOP TEXT */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-extrabold leading-tight text-[#F9FAFB] tracking-tight">
          Build a Job-Winning Resume <span className="text-[#3B82F6]">in Seconds</span> with AI
        </h2>

        <p className="mt-6 text-lg text-[#9CA3AF]">
          Turn your experience into an ATS-optimized resume using Gemini AI. 
          Stop struggling with formatting and start landing interviews.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link href="/builder">
            <Button className="px-8 py-4 text-base">
              Get Started Free
            </Button>
          </Link>

          <a href="#features">
            <Button variant="secondary" className="px-8 py-4 text-base">
              See How It Works
            </Button>
          </a>
        </div>
      </div>

      {/* SPLIT DEMO */}
      <div className="mt-20 grid md:grid-cols-2 gap-8 items-stretch">

        {/* LEFT SIDE - RAW INPUT */}
        <div className="bg-[#111827] border border-[#2A3344] rounded-[24px] p-8">
          <h3 className="text-xs uppercase tracking-widest text-[#3B82F6] font-bold mb-6">
            Raw Input
          </h3>

          <div className="space-y-6 text-sm text-[#9CA3AF] leading-relaxed">
            <div className="p-4 bg-[#1F2937] rounded-[12px] border border-[#2A3344]/50">
              <p>
                "I worked at a tech company building web apps using React and Next.js. 
                Helped improve performance and worked with backend APIs."
              </p>
            </div>

            <div className="p-4 bg-[#1F2937] rounded-[12px] border border-[#2A3344]/50">
              <p>
                "Studied Computer Science at Cebu Institute of Technology. 
                Graduated in 2022."
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-[#4B5563]">
            <span className="flex h-2 w-2 rounded-full bg-red-500"></span>
            Messy input, no structure, hard for recruiters to scan.
          </div>
        </div>

        {/* RIGHT SIDE - AI OUTPUT */}
        <div className="bg-[#111827] border border-[#3B82F6]/30 rounded-[24px] p-8 shadow-2xl shadow-blue-500/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="bg-[#3B82F6] text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full">
              AI Optimized
            </span>
          </div>

          <h3 className="text-xs uppercase tracking-widest text-[#9CA3AF] mb-6">
            Recruiter-Ready Output
          </h3>

          <HeroPreview />

          <div className="mt-6 flex items-center gap-2 text-xs text-[#3B82F6]">
            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            Polished, structured, and optimized for ATS systems.
          </div>
        </div>

      </div>
    </section>
  );
}