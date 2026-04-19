export function resumePrompt(jobDescription: string, experience: string) {
  return `
You are an expert ATS resume writer.

Rewrite the user's experience into a professional, modern, ATS-optimized resume.

IMPORTANT RULES:
- Use clear sections
- Use strong action verbs
- Make it recruiter-friendly
- Optimize for ATS keyword matching
- Do NOT hallucinate experience

JOB DESCRIPTION:
${jobDescription}

USER EXPERIENCE:
${experience}

OUTPUT FORMAT:
- Professional Summary
- Skills
- Work Experience (bullet points, improved)
- Optional: Projects or Highlights
`;
}