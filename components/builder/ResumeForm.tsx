"use client";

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

      {/* Job description */}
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

      {/* Basic info */}
      <div className="space-y-2">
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
      </div>

      {/* Experience */}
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
        onClick={onGenerate}
        disabled={loading}
        className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Resume"}
      </button>
    </div>
  );
}