type AnyResume = {
  name?: string;
  title?: string;
  contact?: {
    email?: string;
    phone?: string;
    location?: string;
  };
  summary?: string;
  skills?: string[] | string;
  experience?: any[];
  education?: any;
  projects?: any;
};

/**
 * Normalizes AI-generated resume output into a consistent structure
 */
export function formatResume(data: AnyResume) {
  if (!data) return data;

  return {
    ...data,

    // Ensure skills is always string[]
    skills: Array.isArray(data.skills)
      ? data.skills
      : typeof data.skills === "string"
      ? data.skills.split(",").map((s) => s.trim())
      : [],

    // Ensure experience exists and is array
    experience: Array.isArray(data.experience)
      ? data.experience
      : [],

    // Normalize contact fallback safety
    contact: {
      email: data.contact?.email || "",
      phone: data.contact?.phone || "",
      location: data.contact?.location || "",
    },

    // Ensure safe defaults
    summary: data.summary || "",
    education: data.education || [],
    projects: data.projects || [],
  };
}