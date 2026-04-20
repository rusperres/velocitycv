import Link from "next/link";

export default function CTA() {
  return (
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
  );
}