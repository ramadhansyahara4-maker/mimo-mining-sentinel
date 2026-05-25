"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ReactMarkdown from "react-markdown";
import { FiFileText, FiEdit3, FiCopy, FiCheck } from "react-icons/fi";

const contentTypes = [
  "Blog Article",
  "Marketing Copy",
  "Social Media Post",
  "Email Newsletter",
  "Product Description",
  "Press Release",
  "Technical Documentation",
  "Landing Page Copy",
];

const tones = [
  "Professional",
  "Casual",
  "Friendly",
  "Formal",
  "Humorous",
  "Inspirational",
  "Persuasive",
  "Educational",
];

const lengths = ["Short (100-200 words)", "Medium (300-500 words)", "Long (600-1000 words)"];

export default function ContentPage() {
  const [type, setType] = useState("Blog Article");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium (300-500 words)");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim() || loading) return;

    setLoading(true);
    setContent("");

    try {
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, topic, tone, length }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setContent(data.content);
    } catch (error) {
      setContent(
        `Error: ${error instanceof Error ? error.message : "Failed to generate content. Please check your API configuration."}`
      );
    } finally {
      setLoading(false);
    }
  };

  const copyContent = () => {
    navigator.clipboard.writeText(content);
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
            <div className="w-10 h-10 rounded-xl bg-[#fd79a8]/20 flex items-center justify-center">
              <FiFileText className="text-[#fd79a8] text-lg" />
            </div>
            <h1 className="text-2xl font-bold">Content Generator</h1>
          </div>
          <p className="text-[var(--text-secondary)] ml-13">
            Generate high-quality content for any purpose — articles, marketing copy, social posts, and more.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold mb-4">Configuration</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-2 block">
                  Content Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="input-field"
                >
                  {contentTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-2 block">
                  Topic / Description
                </label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Describe what you want to write about..."
                  className="input-field min-h-[120px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[var(--text-secondary)] mb-2 block">
                    Tone
                  </label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="input-field"
                  >
                    {tones.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm text-[var(--text-secondary)] mb-2 block">
                    Length
                  </label>
                  <select
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="input-field"
                  >
                    {lengths.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <FiEdit3 />
                    <span>Generate Content</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Generated Content</h2>
              {content && (
                <button
                  onClick={copyContent}
                  className="flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                >
                  {copied ? <FiCheck className="text-[var(--success)]" /> : <FiCopy />}
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              )}
            </div>

            <div className="min-h-[400px] overflow-y-auto">
              {content ? (
                <div className="prose prose-invert prose-sm max-w-none animate-fade-in">
                  <ReactMarkdown>{content}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[400px] text-center">
                  <FiFileText className="text-4xl text-[var(--text-secondary)] mb-4" />
                  <p className="text-[var(--text-secondary)]">
                    Configure your content and click &quot;Generate Content&quot; to
                    get started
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
