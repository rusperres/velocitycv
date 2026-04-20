"use client";

import { useState } from "react";

type ResumeInput = {
  jobDescription: string;
  experience: string;

  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  projects: string;
};

export function useResumeGenerator() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");

  async function generateResume(input: ResumeInput) {
    const { jobDescription, experience } = input;

    if (!jobDescription || !experience) {
      setError("Please fill in job description and experience.");
      return;
    }

    setLoading(true);
    setError("");
    setPdfUrl("");

    try {
      const res = await fetch("/api/generate-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to generate resume");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      // auto download
      const a = document.createElement("a");
      a.href = url;
      a.download = "resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();

      setPdfUrl(url);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return {
    generateResume,
    loading,
    error,
    pdfUrl,
  };
}