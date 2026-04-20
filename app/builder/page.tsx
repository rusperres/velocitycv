"use client";

import ResumeForm from "@/components/builder/ResumeForm";
import ResumePreview from "@/components/builder/ResumePreview";
import { useResumeGenerator } from "@/hooks/useResumeGenerator";
import { useState } from "react";

export default function BuilderPage() {
  const [jobdescription, setJobDescription] = useState("");
  const [experience, setExperience] = useState("");
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [education, setEducation] = useState("");
  const [projects, setProjects] = useState("");

  const { generateResume, loading, error, pdfUrl } = useResumeGenerator();
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold">AI Resume Builder</h1>
        <p className="text-gray-600 mt-1">
          Paste your job description and experience. Let AI do the rest.
        </p>
      </div>

      {/* grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        <ResumeForm
          jobDescription={jobdescription}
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
          onGenerate={() =>
            generateResume({
              jobDescription: jobdescription,
              experience: experience,
              name: name,
              title: title,
              email: email,
              phone: phone,
              location: location,
              education: education,
              projects: projects,
            })
          }
        />
        {/* output panel */}
        <ResumePreview loading={loading} pdfUrl={pdfUrl} />
      </div>
    </main>
  );
}