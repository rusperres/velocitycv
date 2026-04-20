import Card from "../ui/Card";

export default function Features() {
  const features = [
    {
      title: "AI Analysis",
      desc: "Our Gemini-powered engine extracts key achievements from your raw experience.",
      icon: "🧠",
    },
    {
      title: "ATS-Ready Format",
      desc: "Every resume is structured to bypass automated filtering systems.",
      icon: "🚀",
    },
    {
      title: "One-Click PDF",
      desc: "Instant professional formatting. No more fighting with Microsoft Word margins.",
      icon: "📄",
    },
  ];

  return (
    <section className="px-8 py-24 bg-transparent">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-3xl font-extrabold text-[#F9FAFB]">Why VelocityCV?</h3>

        <p className="mt-3 text-lg text-[#9CA3AF] max-w-2xl mx-auto">
          Built by developers, for professionals. Everything you need to beat the job market.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((f) => (
            <Card
              key={f.title}
              className="text-left border-[#2A3344] hover:border-[#3B82F6]/50 transition-colors group"
            >
              <div className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all">{f.icon}</div>
              <h4 className="font-bold text-[#F9FAFB] text-lg">{f.title}</h4>
              <p className="text-sm text-[#9CA3AF] mt-3 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}