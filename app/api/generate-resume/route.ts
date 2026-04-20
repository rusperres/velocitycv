import { GoogleGenerativeAI } from "@google/generative-ai";
import { resumePrompt } from "@/lib/prompts";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    const {
      jobDescription,
      experience,
      name,
      title,
      email,
      phone,
      location,
      education,
      projects
    } = await req.json();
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
    const prompt = resumePrompt({
      jobDescription,
      experience,
      name,
      title,
      email,
      phone,
      location,
      education,
      projects
    });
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
      <head>
        <style>
          body {
            font-family: Arial;
            padding: 24px;
            line-height: 1.3;
            font-size: 11px;
          }

          h1 {
            font-size: 20px;
            margin: 0;
          }

          h3 {
            font-size: 12px;
            margin: 10px 0 4px 0;
          }

          p {
            margin: 2px 0;
          }

          ul {
            margin: 4px 0 8px 18px;
            padding: 0;
          }

          li {
            margin-bottom: 2px;
          }

          div {
            margin-bottom: 8px;
          }

          hr {
            margin: 8px 0;
          }

          * {
            page-break-inside: avoid;
          }
        </style>
      </head>

      <body>
        <h1 style="margin-bottom: 0;">${name || data.name}</h1>
        <p style="color: gray; margin-top: 0;">${title || data.title}</p>

        <p style="margin-top: 5px; color: #555;">
          ${email || data.contact?.email || ""}
          ${phone ? " • " + phone : ""}
          ${location ? " • " + location : ""}
        </p>

        <hr />

        <h3>Summary</h3>
        <p>${data.summary}</p>

        <h3>Skills</h3>
        <p>${skills}</p>

        <h3>Experience</h3>
        ${(Array.isArray(data.experience) ? data.experience : [])
          .map((exp: any) => `
            <div>
              <strong>${exp.role}</strong> at <em>${exp.company}</em>
              <ul>
                ${(Array.isArray(exp.bullets) ? exp.bullets : [])
                  .map((b: string) => `<li>${b}</li>`)
                  .join("")}
              </ul>
            </div>
          `).join("")}

        ${
          education ? `
          <h3>Education</h3>
          <p>${education}</p>
          ` : ""
        }

        ${
          projects ? `
          <h3>Projects</h3>
          <p>${projects}</p>
          ` : ""
        }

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

