import { GoogleGenerativeAI } from "@google/generative-ai";
import { resumePrompt } from "@/lib/prompts";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import { headers } from "next/headers";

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
    const text = await result.response.text();
    const data = JSON.parse(text);
    const skills =
    Array.isArray(data.skills)
        ? data.skills.join(", ")
        : data.skills;
    const resumeHTML = `
        <html>
        <body style="font-family: Arial; padding: 40px; line-height: 1.6;">
          <h1 style="margin-bottom: 0;">${data.name}</h1>
          <p style="color: gray; margin-top: 0;">${data.title}</p>
          <hr />
          <h3>Summary</h3>
          <p>${data.summary}</p>
          <h3>Skills</h3>
          <p>${skills}</p>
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

    const browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });

    const page = await browser.newPage();
    await page.setContent(resumeHTML, { waitUntil: "networkidle0" });
    
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "20px", right: "20px", bottom: "20px", left: "20px" }
    });

    await browser.close()
    
    // Return structured result
    return new Response(Buffer.from(pdfBuffer), {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=${data.name.replace(/\s+/g, "_")}_Resume.pdf`,
        },
    });
    }catch (error: any) {
    console.error("Error:", error);
    return Response.json({ error: "Generation failed" }, { status: 500 });
    } 
} 

