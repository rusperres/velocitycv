"use client";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import GenerateButton from "./GenerateButton";

type Props = {
  jobDescription: string;
  setJobDescription: (v: string) => void;
  experience: string;
  setExperience: (v: string) => void;

  name: string;
  setName: (v: string) => void;
  title: string;
  setTitle: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  location: string;
  setLocation: (v: string) => void;
  education: string;
  setEducation: (v: string) => void;
  projects: string;
  setProjects: (v: string) => void;

  loading: boolean;
  error: string;
  onGenerate: () => void;
};

export default function ResumeForm({
  jobDescription,
  setJobDescription,
  experience,
  setExperience,
  name,
  setName,
  title,
  setTitle,
  email,
  setEmail,
  phone,
  setPhone,
  location,
  setLocation,
  education,
  setEducation,
  projects,
  setProjects,
  loading,
  error,
  onGenerate,
}: Props) {
  return (
    <div className="bg-white border rounded-2xl p-6 space-y-4 shadow-sm">
      <h2 className="font-semibold text-lg">Input</h2>

      {/* Job Description */}
      <Textarea
        label="Job Description"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Paste job description here..."
        rows={8}
      />

      {/* Basic Info */}
      <div className="space-y-2">
        <Input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Job Title (e.g. Frontend Developer)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <Input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <Textarea
          placeholder="Education"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          rows={3}
        />

        <Textarea
          placeholder="Projects (optional)"
          value={projects}
          onChange={(e) => setProjects(e.target.value)}
          rows={3}
        />
      </div>

      {/* Experience */}
      <Textarea
        label="Your Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        placeholder="Describe your experience..."
        rows={8}
      />

      {/* Error */}
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {/* Generate Button */}
      <GenerateButton loading={loading} onClick={onGenerate} />
    </div>
  );
}