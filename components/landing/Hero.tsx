import Link from "next/link";
import HeroPreview from "./HeroPreview";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-8 py-24">

      {/* TOP TEXT */}
      <div className="text-center">
        <h2 className="text-5xl font-bold leading-tight">
          Build a Job-Winning Resume in Seconds with AI
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Turn your experience into an ATS-optimized resume using Gemini AI.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/builder"
            className="px-6 py-3 bg-black text-white rounded-xl hover:opacity-90"
          >
            Start Free
          </Link>

          <a
            href="#features"
            className="px-6 py-3 border rounded-xl hover:bg-gray-100"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* SPLIT DEMO */}
      <div className="mt-16 grid md:grid-cols-2 gap-8 items-stretch">

        {/* LEFT SIDE - RAW INPUT */}
        <div className="bg-gray-50 border rounded-2xl p-6">
          <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-4">
            Raw Experience
          </h3>

          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <p>
              I worked at a tech company building web apps using React and Next.js.
            </p>

            <p>
              Helped improve performance and worked with backend APIs.
            </p>

            <p>
              Studied Computer Science at Cebu Institute of Technology.
            </p>
          </div>

          {/* subtle hint */}
          <div className="mt-6 text-xs text-gray-400">
            → messy input, no structure, hard to read
          </div>
        </div>

        {/* RIGHT SIDE - AI OUTPUT */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-4">
            AI-Generated Resume
          </h3>

          <HeroPreview />

          {/* subtle hint */}
          <div className="mt-4 text-xs text-gray-400 text-center">
            polished, ATS-optimized, recruiter-ready
          </div>
        </div>

      </div>
    </section>
  );
}