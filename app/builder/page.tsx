"use client";

import ResumeForm from "@/components/builder/ResumeForm";
import ResumePreview from "@/components/builder/ResumePreview";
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
        <ResumeForm
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
          experience={experience}
          setExperience={setExperience}
          name={name}
          setName={setName}
          title={title}
          setTitle={setTitle}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          location={location}
          setLocation={setLocation}
          education={education}
          setEducation={setEducation}
          projects={projects}
          setProjects={setProjects}
          loading={loading}
          error={error}
          onGenerate={generateResume}
        />
        {/* OUTPUT PANEL */}
        <ResumePreview loading={loading} pdfUrl={pdfUrl} />
      </div>
    </main>
  );
}