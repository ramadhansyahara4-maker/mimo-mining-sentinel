"use client";

import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import {
  FiMessageSquare,
  FiCode,
  FiFileText,
  FiCpu,
  FiArrowRight,
  FiZap,
  FiGlobe,
  FiShield,
} from "react-icons/fi";

const features = [
  {
    href: "/chat",
    icon: FiMessageSquare,
    title: "AI Chat Assistant",
    description:
      "Interactive conversational AI powered by MiMo V2.5 Reasoning model. Ask anything, get intelligent answers.",
    color: "#6c5ce7",
    tag: "Reasoning",
  },
  {
    href: "/review",
    icon: FiCode,
    title: "Code Review & Analysis",
    description:
      "Paste your code and get detailed reviews with bug detection, optimization suggestions, and best practices.",
    color: "#00b894",
    tag: "Analysis",
  },
  {
    href: "/content",
    icon: FiFileText,
    title: "Content Generator",
    description:
      "Generate high-quality articles, marketing copy, social media posts, and more with AI assistance.",
    color: "#fd79a8",
    tag: "Creative",
  },
  {
    href: "/generate",
    icon: FiCpu,
    title: "Code Generator",
    description:
      "Describe what you want to build in natural language and get production-ready code generated instantly.",
    color: "#fdcb6e",
    tag: "Generator",
  },
];

const stats = [
  { icon: FiZap, label: "Response Time", value: "< 2s" },
  { icon: FiGlobe, label: "Languages", value: "50+" },
  { icon: FiShield, label: "Models", value: "MiMo V2.5" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto mb-16 pt-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 mb-6">
              <FiZap className="text-[var(--accent-secondary)]" />
              <span className="text-sm text-[var(--accent-secondary)] font-medium">
                Powered by Xiaomi MiMo V2.5
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Your AI-Powered
              <br />
              <span className="gradient-text">Development Toolkit</span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
              A comprehensive multi-tool AI assistant leveraging Xiaomi MiMo
              V2.5 models for chat, code review, content generation, and code
              generation — all in one beautiful interface.
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 mb-16">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card px-6 py-4 flex items-center gap-3"
              >
                <stat.icon className="text-[var(--accent-secondary)] text-xl" />
                <div>
                  <p className="text-xl font-bold text-[var(--text-primary)]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="group glass-card glow-border p-8 transition-all duration-300 hover:translate-y-[-4px] no-underline block"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <feature.icon
                      className="text-2xl"
                      style={{ color: feature.color }}
                    />
                  </div>
                  <span
                    className="text-xs font-medium px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: `${feature.color}15`,
                      color: feature.color,
                    }}
                  >
                    {feature.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <div className="flex items-center gap-2 text-[var(--accent-secondary)] text-sm font-medium group-hover:gap-3 transition-all">
                  <span>Get Started</span>
                  <FiArrowRight />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="max-w-5xl mx-auto mb-8">
          <div className="glass-card p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-[var(--text-secondary)] mb-6">
              This project integrates Xiaomi MiMo V2.5 API with a modern web
              stack for seamless AI experiences.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              {[
                "Next.js 16",
                "TypeScript",
                "Tailwind CSS",
                "MiMo V2.5 API",
                "Streaming SSE",
                "React 19",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
