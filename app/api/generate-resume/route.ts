export const runtime = "nodejs";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { Groq } from "groq-sdk";
import { resumePrompt } from "@/lib/prompts";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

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
      projects,
    } = await req.json();

    if (!jobDescription || !experience) {
      return Response.json(
        { error: "Missing job description or experience" },
        { status: 400 }
      );
    }

    const prompt = resumePrompt({
      jobDescription,
      experience,
      name,
      title,
      email,
      phone,
      location,
      education,
      projects,
    });

    let data;
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
      const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
      });

      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        },
      });
      const text = await result.response.text();
      data = JSON.parse(text);
    } catch (geminiError) {
      console.error("Gemini failed, falling back to Groq:", geminiError);
      
      const groq = new Groq({ apiKey: process.env.GROQ_CLOUD_API_KEY });
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" },
      });

      const text = completion.choices[0]?.message?.content || "{}";
      data = JSON.parse(text);
    }

    const skills = Array.isArray(data.skills)
      ? data.skills
      : (data.skills || "").split(",").map((s: string) => s.trim());

    // ----------------------------
    // AUTO DENSITY CONTROL (IMPORTANT FIX)
    // ----------------------------
    const expCount = data.experience?.length || 0;
    const bulletCount =
      data.experience?.reduce(
        (sum: number, e: any) => sum + (e.bullets?.length || 0),
        0
      ) || 0;

    const totalScore = expCount * 3 + bulletCount;

    let fontSize = 14;
    let lineHeight = 1.35;
    let sectionGap = 12;

    if (totalScore < 10) {
      fontSize = 15; // make SMALL resumes fill page
      lineHeight = 1.45;
      sectionGap = 16;
    } else if (totalScore < 18) {
      fontSize = 14;
      lineHeight = 1.35;
      sectionGap = 12;
    } else {
      fontSize = 13;
      lineHeight = 1.25;
      sectionGap = 10;
    }

    // ----------------------------
    // HTML (SINGLE COLUMN — FIXED)
    // ----------------------------
    const resumeHTML = `
<html>
<head>
<style>
  @page {
    size: A4;
    margin: 14mm;
  }

  body {
    font-family: Arial;
    font-size: ${fontSize}px;
    line-height: ${lineHeight};
    color: #111;
  }

  h1 {
    font-size: 24px;
    margin: 0;
  }

  h3 {
    font-size: 13px;
    margin: 10px 0 6px;
    border-bottom: 1px solid #ddd;
    padding-bottom: 2px;
  }

  p {
    margin: 3px 0;
  }

  ul {
    margin: 5px 0 10px 18px;
  }

  li {
    margin-bottom: 3px;
  }

  .contact {
    font-size: 11px;
    color: #444;
    margin-top: 4px;
  }

  .section {
    margin-bottom: ${sectionGap}px;
  }

  .job {
    margin-bottom: 10px;
  }

  .skills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .skill {
    font-size: 11px;
    padding: 2px 6px;
    border: 1px solid #ddd;
    border-radius: 3px;
  }
</style>
</head>

<body>

  <h1>${name || data.name}</h1>

  <div class="contact">
    ${title || data.title} • 
    ${email || data.contact?.email || ""} • 
    ${phone || ""} • 
    ${location || ""}
  </div>

  <div class="section">
    <h3>Summary</h3>
    <p>${data.summary}</p>
  </div>

  <div class="section">
    <h3>Skills</h3>
    <div class="skills">
      ${skills.map((s: string) => `<span class="skill">${s}</span>`).join("")}
    </div>
  </div>

  <div class="section">
    <h3>Experience</h3>
    ${(Array.isArray(data.experience) ? data.experience : [])
      .map(
        (exp: any) => `
        <div class="job">
          <strong>${exp.role}</strong> — ${exp.company}
          <ul>
            ${(exp.bullets || [])
              .map((b: string) => `<li>${b}</li>`)
              .join("")}
          </ul>
        </div>
      `
      )
      .join("")}
  </div>

  ${
    education
      ? `
    <div class="section">
      <h3>Education</h3>
      <p>${education}</p>
    </div>
  `
      : ""
  }

  ${
    projects
      ? `
    <div class="section">
      <h3>Projects</h3>
      <p>${projects}</p>
    </div>
  `
      : ""
  }

</body>
</html>
`;

    // ----------------------------
    // PDF GENERATION
    // ----------------------------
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
      margin: {
        top: "14px",
        right: "14px",
        bottom: "14px",
        left: "14px",
      },
    });

    await browser.close();

    const safeName = (data.name || "resume").replace(/\s+/g, "_");

    return new Response(Buffer.from(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=${safeName}_Resume.pdf`,
      },
    });
  } catch (error: any) {
    console.error("Error:", error);
    return Response.json({ error: "Generation failed" }, { status: 500 });
  }
}