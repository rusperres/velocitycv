export function resumePrompt(job: string, exp: string) {
  return `
You are a professional resume writer.

Return ONLY valid JSON in this format:

{
  "name": "",
  "title": "",
  "summary": "",
  "skills": [],
  "experience": [
    {
      "role": "",
      "company": "",
      "bullets": []
    }
  ]
}

Rules:
- Do not include markdown
- Do not include explanations
- Only return JSON

JOB:
${job}

EXPERIENCE:
${exp}
`;
}