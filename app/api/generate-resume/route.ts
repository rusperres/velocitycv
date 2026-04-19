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
      model: "gemini-1.5-flash",
    });

    // Build prompt
    const prompt = resumePrompt(jobDescription, experience);

    // Call Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Return structured result
    return Response.json({
      resume: text,
    });
  } catch (error: any) {
    console.error("Resume generation error:", error);

    return Response.json(
      { error: "Failed to generate resume" },
      { status: 500 }
    );
  }
}