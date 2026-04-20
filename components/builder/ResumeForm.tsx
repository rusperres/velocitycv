"use client";

import Input from "../ui/Input";
import GenerateButton from "./GenerateButton";
import Textarea from "../ui/Textarea";
import Card from "../ui/Card";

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
    <Card className="space-y-6 border-[#2A3344] bg-[#111827] shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-bold text-xl text-[#F9FAFB]">Resume Information</h2>
        <span className="text-[10px] uppercase tracking-widest text-[#3B82F6] font-bold px-2 py-1 bg-[#3B82F6]/10 rounded">
          Gemini 1.5 Flash
        </span>
      </div>

      {/* Job Description */}
      <Textarea
        label="Job Description"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Paste the job description here to tailor your resume..."
        rows={6}
        className="min-h-[120px]"
      />

      {/* Basic Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          placeholder="e.g. John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          label="Desired Title"
          placeholder="e.g. Senior Frontend Developer"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Input
          label="Email Address"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Phone Number"
          placeholder="+63 912 345 6789"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <Input
          label="Location"
          placeholder="City, Country"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <Textarea
          label="Education"
          placeholder="e.g. BS Computer Science, University Name"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          rows={2}
        />
      </div>

      <Textarea
        label="Key Projects"
        placeholder="Describe 1-2 major projects (optional)..."
        value={projects}
        onChange={(e) => setProjects(e.target.value)}
        rows={3}
      />

      {/* Experience */}
      <Textarea
        label="Work Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        placeholder="Paste your raw work experience or bullet points here..."
        rows={6}
        className="min-h-[120px]"
      />

      {/* Error Output */}
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-sm text-red-500 flex items-center gap-2">
            <span className="font-bold">Error:</span> {error}
          </p>
        </div>
      )}

      {/* Action Area */}
      <div className="pt-4 border-t border-[#2A3344]">
        <GenerateButton loading={loading} onClick={onGenerate} />
        <p className="mt-4 text-[10px] text-center text-[#4B5563]">
          By clicking generate, you agree to our Terms of Service.
        </p>
      </div>
    </Card>
  );
}