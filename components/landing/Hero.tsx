import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-8 py-24 text-center">
      <h2 className="text-5xl font-bold leading-tight">
        Build a Job-Winning Resume in Seconds with AI
      </h2>

      <p className="mt-6 text-lg text-gray-600">
        Turn your experience into an ATS-optimized resume tailored to any job
        description using Gemini AI.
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
  );
}