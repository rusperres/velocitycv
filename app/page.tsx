import Link from "next/link";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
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

      <Hero />

      <Features />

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