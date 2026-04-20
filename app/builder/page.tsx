"use client";

import { useState } from "react";

export default function BuilderPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [experience, setExperience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [education, setEducation] = useState("");
  const [projects, setProjects] = useState("");
  async function generateResume() {
    if (!jobDescription || !experience) {
      setError("Please fill in both fields.");
      return;
    }

    setError("");
    setLoading(true);
    setPdfUrl("");
    try {
        const res = await fetch("/api/generate-resume", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
              jobDescription,
              experience,
              name,
              title,
              email,
              phone,
              location,
              education,
              projects
            })
          });

        if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to generate PDF");
        }
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();

        setPdfUrl(url);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold">AI Resume Builder</h1>
        <p className="text-gray-600 mt-1">
          Paste your job description and experience. Let AI do the rest.
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        {/* INPUT PANEL */}
        <div className="bg-white border rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="font-semibold text-lg">Input</h2>

          <div>
            <label className="text-sm text-gray-600">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full mt-1 h-40 border rounded-lg p-3 text-sm"
              placeholder="Paste job description here..."
            />
          </div>

          <div>
            <input
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-2"
            />

            <input
              placeholder="Job Title (e.g. Frontend Developer)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-2"
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-2"
            />

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded-lg p-2"
            />

            <input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border rounded-lg p-2"
            />

            <textarea
              placeholder="Education"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className="w-full border rounded-lg p-2"
            />

            <textarea
              placeholder="Projects (optional)"
              value={projects}
              onChange={(e) => setProjects(e.target.value)}
              className="w-full border rounded-lg p-2"
            />
            <label className="text-sm text-gray-600">
              Your Experience
            </label>
            <textarea
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full mt-1 h-40 border rounded-lg p-3 text-sm"
              placeholder="Describe your experience..."
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            onClick={generateResume}
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Resume"}
          </button>
        </div>
        {/* OUTPUT PANEL */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm overflow-hidden">
          <h2 className="font-semibold text-lg mb-4">AI Output</h2>

          {loading && (
             <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-[400px] bg-gray-100 rounded"></div>
             </div>
          )}

          {!pdfUrl && !loading && (
            <p className="text-gray-500 text-sm">Your generated resume will appear here.</p>
          )}

          {pdfUrl && (
            <div className="flex flex-col h-full">
              <p className="text-green-600 text-sm font-medium mb-2">✓ Resume Ready & Downloaded!</p>
              <iframe 
                src={pdfUrl} 
                className="w-full flex-grow border rounded-lg min-h-[500px]" 
                title="Resume Preview"
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}