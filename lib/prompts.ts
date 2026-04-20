export function resumePrompt(data: any) {
  return `
You are a professional resume writer.

CRITICAL RULE:
- The resume MUST fit on ONE A4 page when rendered in a PDF.
- Keep content concise and compact.
- Prioritize only the most relevant and impactful information.
- Do NOT include unnecessary detail or repetition.

STRICT LIMITS:
- Skills: max 10 items
- Experience: max 2 jobs
- Bullets per job: max 4 bullets
- Education: max 1 entry (if present)
- Projects: max 2 projects
- Each bullet must be short (max 1 sentence)

Return ONLY valid JSON.
Do not include markdown.
Do not include explanations.

Schema:

{
  "name": "string",
  "title": "string",
  "contact": {
    "email": "string",
    "phone": "string",
    "location": "string"
  },
  "summary": "string (max 3 lines)",
  "skills": ["string (max 10)"],
  "experience": [
    {
      "role": "string",
      "company": "string",
      "location": "string",
      "dates": "string",
      "bullets": ["string (max 4)"]
    }
  ],
  "education": [
    {
      "school": "string",
      "degree": "string",
      "dates": "string"
    }
  ],
  "projects": [
    {
      "name": "string",
      "description": "string",
      "tech": ["string"]
    }
  ]
}

Rules:
- Never exceed limits
- Prefer quality over quantity
- Remove filler words
- Be concise and recruiter-friendly

USER INFO:
Name: ${data.name || ""}
Title: ${data.title || ""}
Email: ${data.email || ""}
Phone: ${data.phone || ""}
Location: ${data.location || ""}

Education:
${data.education || ""}

Projects:
${data.projects || ""}

JOB DESCRIPTION:
${data.jobDescription}

USER EXPERIENCE:
${data.experience}
`;
}