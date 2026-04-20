export default function HeroPreview() {
  return (
    <div className="mt-16 border rounded-2xl p-8 bg-white shadow-sm text-left">
      {/* Header */}
      <div className="border-b pb-4 mb-4">
        <h3 className="text-xl font-bold">John Doe</h3>
        <p className="text-sm text-gray-600">
          Frontend Developer • john@example.com • +63 912 345 6789 • Philippines
        </p>
      </div>

      {/* Summary */}
      <div className="mb-4">
        <h4 className="font-semibold text-sm mb-1">Summary</h4>
        <p className="text-sm text-gray-700">
          Frontend developer with experience building responsive web applications
          using React and Next.js. Passionate about UI/UX and performance optimization.
        </p>
      </div>

      {/* Skills */}
      <div className="mb-4">
        <h4 className="font-semibold text-sm mb-1">Skills</h4>
        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "Next.js",
            "TypeScript",
            "TailwindCSS",
            "Node.js",
          ].map((skill) => (
            <span
              key={skill}
              className="text-xs border rounded-full px-2 py-1 bg-gray-50"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="mb-4">
        <h4 className="font-semibold text-sm mb-1">Experience</h4>

        <div className="mb-2">
          <p className="text-sm font-medium">
            Frontend Developer — Tech Company
          </p>
          <ul className="text-sm text-gray-700 list-disc ml-5">
            <li>Built responsive dashboards using React</li>
            <li>Improved performance by 40%</li>
            <li>Collaborated with backend team on APIs</li>
          </ul>
        </div>
      </div>

      {/* Education */}
      <div>
        <h4 className="font-semibold text-sm mb-1">Education</h4>
        <p className="text-sm text-gray-700">
          BS Computer Science — Cebu Institute of Technology
        </p>
      </div>
    </div>
  );
}