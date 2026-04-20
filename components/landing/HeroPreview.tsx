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
      <div className="w-full max-w-xl bg-[#1F2937] p-2 rounded-xl shadow-2xl border border-[#2A3344]">

        {/* document */}
        <div className="bg-[#0B0F19] rounded-lg p-8 text-left border border-[#2A3344]">

          {/* label */}
          <div className="mb-6 flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[10px] text-[#3B82F6] font-bold uppercase tracking-widest">
              AI Tailoring Resume...
            </span>
          </div>

          {/* HEADER */}
          <div className="border-b border-[#2A3344] pb-6 mb-6">
            <h3 className="text-2xl font-bold text-[#F9FAFB]">John Doe</h3>
            <p className="text-sm text-[#9CA3AF] mt-1">
              Frontend Developer • Philippines
            </p>
          </div>

          {/* SUMMARY (typing effect) */}
          <div className="mb-6">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#3B82F6] mb-3">Professional Summary</h4>

            <p className="text-sm text-[#F9FAFB] leading-relaxed">
              {stage >= 1 ? text : ""}
              {stage < 2 && <span className="inline-block w-1.5 h-4 bg-[#3B82F6] ml-1 animate-pulse"></span>}
            </p>
          </div>

          {/* SKILLS */}
          {stage >= 3 && (
            <div className="mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#3B82F6] mb-3">Core Skills</h4>

              <div className="flex flex-wrap gap-2">
                {content.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-bold border border-[#2A3344] rounded-md px-2 py-1 bg-[#111827] text-[#F9FAFB]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* EXPERIENCE */}
          {stage >= 4 && (
            <div className="mb-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#3B82F6] mb-3">Work Experience</h4>

              <div className="text-sm text-[#F9FAFB] whitespace-pre-line leading-relaxed">
                {content.experience}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}