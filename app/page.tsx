import Link from "next/link";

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
      <section className="max-w-5xl mx-auto px-8 py-24 text-center">
        <h2 className="text-5xl font-bold leading-tight">
          Build a Job-Winning Resume in Seconds with AI
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Turn your experience into an ATS-optimized resume tailored to any job description using Gemini AI.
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

        {/* Mock preview */}
        <div className="mt-16 border rounded-2xl p-6 bg-gray-50 text-left shadow-sm">
          <p className="text-sm text-gray-500">Preview</p>
          <div className="mt-4 space-y-2">
            <div className="h-3 bg-gray-300 w-2/3 rounded" />
            <div className="h-3 bg-gray-300 w-1/2 rounded" />
            <div className="h-3 bg-gray-300 w-3/4 rounded" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-8 py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold">Why VelocityCV?</h3>
          <p className="mt-2 text-gray-600">
            Everything you need to land interviews faster.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: "AI Resume Builder",
                desc: "Generate professional resumes instantly using Gemini AI.",
              },
              {
                title: "ATS Optimization",
                desc: "Beat applicant tracking systems with keyword-rich formatting.",
              },
              {
                title: "Job Tailoring",
                desc: "Customize your resume for every job in seconds.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="p-6 bg-white border rounded-xl text-left"
              >
                <h4 className="font-semibold">{f.title}</h4>
                <p className="text-sm text-gray-600 mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO CTA */}
      <section className="px-8 py-24 text-center">
        <h3 className="text-3xl font-bold">
          Let AI write your next resume
        </h3>
        <p className="mt-3 text-gray-600">
          No formatting. No stress. Just results.
        </p>

        <Link
          href="/builder"
          className="inline-block mt-8 px-8 py-3 bg-black text-white rounded-xl"
        >
          Try Resume Builder
        </Link>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-8 py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold">Simple Pricing</h3>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="p-6 bg-white border rounded-xl">
              <h4 className="font-semibold">Free</h4>
              <p className="text-gray-600 mt-2">1 resume generation</p>
              <p className="mt-4 font-bold">$0</p>
            </div>

            <div className="p-6 bg-white border rounded-xl">
              <h4 className="font-semibold">Pro</h4>
              <p className="text-gray-600 mt-2">Unlimited resumes + ATS tools</p>
              <p className="mt-4 font-bold">$9/month</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 py-10 text-center text-sm text-gray-500 border-t">
        Built with Next.js + Gemini AI
      </footer>
    </main>
  );
}