import Card from "../ui/Card";

export default function Features() {
  const features = [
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
  ];

  return (
    <section id="features" className="px-8 py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold">Why VelocityCV?</h3>

        <p className="mt-2 text-gray-600">
          Everything you need to land interviews faster.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {features.map((f) => (
            <Card
              key={f.title}
              className="text-left"
            >
              <h4 className="font-semibold">{f.title}</h4>
              <p className="text-sm text-gray-600 mt-2">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}