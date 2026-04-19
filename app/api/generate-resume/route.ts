import { GoogleGenerativeAI } from "@google/generative-ai";
import { resumePrompt } from "@/lib/prompts";


export async function POST(req: Request) {
  try {
    const { jobDescription, experience } = await req.json();

    if (!jobDescription || !experience) {
      return Response.json(
        { error: "Missing job description or experience" },
        { status: 400 }
      );
    }

    // Init Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        generationConfig: {responseMimeType: "application/json"}
    });

    // Build prompt
    const prompt = resumePrompt(jobDescription, experience);

    // Call Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const data = JSON.parse(result.response.text());

    const resumeHTML = `
        <html>
        <body style="font-family: Arial; padding: 40px; line-height: 1.6;">
          <h1 style="margin-bottom: 0;">${data.name}</h1>
          <p style="color: gray; margin-top: 0;">${data.title}</p>
          <hr />
          <h3>Summary</h3>
          <p>${data.summary}</p>
          <h3>Skills</h3>
          <p>${data.skills.join(", ")}</p>
          <h3>Experience</h3>
          ${data.experience.map((exp: any) => `
            <div style="margin-bottom: 15px;">
              <strong>${exp.role}</strong> at <em>${exp.company}</em>
              <ul>${exp.bullets.map((b: string) => `<li>${b}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </body>
      </html>
    `;

    
    
    // Return structured result
    return Response.json({
        html: resumeHTML,
        filename: `${data.name.replace(/\s+/g, '_')}_Resume.html`
    });
    }catch (error: any) {
    console.error("Error:", error);
    return Response.json({ error: "Generation failed" }, { status: 500 });
    } 
} 

