import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiMo AI Assistant — Multi-Tool AI Platform",
  description:
    "AI-powered multi-tool assistant built with Xiaomi MiMo V2.5. Features chat, code review, content generation, and code generation capabilities.",
  keywords: ["AI", "Xiaomi MiMo", "Code Review", "Chat", "Content Generator", "Code Generator"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
