"use client";

import { useState } from "react";

export default function BuilderPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [experience, setExperience] = useState("");
  const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateResume() {
    if (!jobDescription || !experience) {
      setError("Please fill in both fields.");
      return;
    }

    setError("");
    setLoading(true);
    setResume("");

    try {
      const res = await fetch("/api/generate-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobDescription,
          experience,
        }),
      });

      const { html, filename } = await res.json();
      const blob = new Blob([html], { type: "text/html" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      if (!res.ok) {
        throw new Error(html?.error || "Failed to generate resume");
      }

      setResume(html);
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
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="font-semibold text-lg mb-4">AI Output</h2>

          {!resume && !loading && (
            <p className="text-gray-500 text-sm">
              Your generated resume will appear here.
            </p>
          )}

          {loading && (
            <div className="space-y-2 animate-pulse">
              <div className="h-3 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-3 bg-gray-200 rounded w-5/6" />
            </div>
          )}

          {resume && (
            <pre className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed">
              {resume}
            </pre>
          )}
        </div>
      </div>
    </main>
  );
}