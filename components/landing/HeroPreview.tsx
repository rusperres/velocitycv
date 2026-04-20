"use client";

import { useEffect, useState } from "react";

export default function HeroPreview() {
  const [text, setText] = useState("");
  const [stage, setStage] = useState(0);

  const content = {
    summary:
      "Frontend developer with experience building responsive web applications using React and Next.js. Passionate about UI/UX and performance optimization.",

    skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Node.js"],

    experience:
      "Frontend Developer — Tech Company\n- Built responsive dashboards using React\n- Improved performance by 40%\n- Collaborated with backend team on APIs",
  };
useEffect(() => {
  let i = 0;
  let interval: NodeJS.Timeout;

  const run = () => {
    setStage(1);

    interval = setInterval(() => {
      // ✅ HARD STOP CONDITION (correct boundary)
      if (i < content.summary.length) {
        setText(content.summary.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);

        // ensure final full text is set
        setText(content.summary);

        setTimeout(() => {
          setStage(2);
          typeSkills();
        }, 300);
      }
    }, 10);
  };

  const typeSkills = () => {
    setTimeout(() => {
      setStage(3);

      setTimeout(() => {
        setStage(4);
      }, 600);
    }, 400);
  };

  run();

  return () => {
    clearInterval(interval);
  };
}, []);
  return (
    <div className="w-full flex justify-center">
      {/* outer frame */}
      <div className="w-full max-w-xl bg-gray-100 p-4 rounded-xl shadow-lg">

        {/* document */}
        <div className="bg-white rounded-lg p-8 text-left border">

          {/* label */}
          <div className="mb-4 text-xs text-gray-400 uppercase tracking-widest">
            AI Generating Resume...
          </div>

          {/* HEADER */}
          <div className="border-b pb-4 mb-4">
            <h3 className="text-xl font-bold">John Doe</h3>
            <p className="text-sm text-gray-600">
              Frontend Developer • john@example.com • +63 912 345 6789 • Philippines
            </p>
          </div>

          {/* SUMMARY (typing effect) */}
          <div className="mb-4">
            <h4 className="font-semibold text-sm mb-1">Summary</h4>

            <p className="text-sm text-gray-700">
              {stage >= 1 ? text : ""}
              {stage < 2 && <span className="animate-pulse">|</span>}
            </p>
          </div>

          {/* SKILLS */}
          {stage >= 3 && (
            <div className="mb-4 transition-all duration-500 opacity-100">
              <h4 className="font-semibold text-sm mb-1">Skills</h4>

              <div className="flex flex-wrap gap-2">
                {content.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs border rounded-full px-2 py-1 bg-gray-50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* EXPERIENCE */}
          {stage >= 4 && (
            <div className="mb-4 transition-all duration-500 opacity-100">
              <h4 className="font-semibold text-sm mb-1">Experience</h4>

              <div className="text-sm text-gray-700 whitespace-pre-line">
                {content.experience}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}