"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ReactMarkdown from "react-markdown";
import { FiCode, FiSearch, FiCopy, FiCheck } from "react-icons/fi";

const languages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "C#",
  "HTML/CSS",
  "SQL",
  "Shell/Bash",
];

export default function ReviewPage() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleReview = async () => {
    if (!code.trim() || loading) return;

    setLoading(true);
    setReview("");

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setReview(data.review);
    } catch (error) {
      setReview(
        `Error: ${error instanceof Error ? error.message : "Failed to review code. Please check your API configuration."}`
      );
    } finally {
      setLoading(false);
    }
  };

  const copyReview = () => {
    navigator.clipboard.writeText(review);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#00b894]/20 flex items-center justify-center">
              <FiCode className="text-[#00b894] text-lg" />
            </div>
            <h1 className="text-2xl font-bold">Code Review & Analysis</h1>
          </div>
          <p className="text-[var(--text-secondary)] ml-13">
            Paste your code below for a comprehensive AI-powered review with bug
            detection, security analysis, and optimization suggestions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Your Code</h2>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="input-field w-auto text-sm"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Paste your ${language} code here...`}
              className="input-field font-mono text-sm min-h-[400px]"
              spellCheck={false}
            />

            <button
              onClick={handleReview}
              disabled={loading || !code.trim()}
              className="btn-primary w-full mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <FiSearch />
                  <span>Review Code</span>
                </>
              )}
            </button>
          </div>

          {/* Output Panel */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Review Results</h2>
              {review && (
                <button
                  onClick={copyReview}
                  className="flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                >
                  {copied ? <FiCheck className="text-[var(--success)]" /> : <FiCopy />}
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              )}
            </div>

            <div className="min-h-[400px] overflow-y-auto">
              {review ? (
                <div className="prose prose-invert prose-sm max-w-none animate-fade-in">
                  <ReactMarkdown>{review}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[400px] text-center">
                  <FiCode className="text-4xl text-[var(--text-secondary)] mb-4" />
                  <p className="text-[var(--text-secondary)]">
                    Paste your code and click &quot;Review Code&quot; to get
                    started
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
