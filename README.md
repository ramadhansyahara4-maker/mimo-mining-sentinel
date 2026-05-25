# 🤖 MiMo AI Assistant — Multi-Tool AI Platform

A comprehensive AI-powered multi-tool assistant built with **Xiaomi MiMo V2.5** API and modern web technologies. This platform provides multiple AI capabilities in a single, beautiful interface — including intelligent chat, automated code review, content generation, and code generation.

![Homepage](screenshots_homepage.png)

## ✨ Features

### 1. 💬 AI Chat Assistant
Interactive conversational AI powered by MiMo V2.5 Reasoning model. Ask coding questions, get analysis, creative writing, math solutions, and more.

![Chat Assistant](screenshots_chat.png)

### 2. 🔍 Code Review & Analysis
Paste your code and receive comprehensive AI-powered reviews including:
- Bug detection with severity levels (🔴 Critical, 🟡 Warning, 🔵 Info)
- Security vulnerability analysis
- Performance optimization suggestions
- Best practice recommendations
- Improved code with fixes applied

Supports 15+ programming languages: JavaScript, TypeScript, Python, Java, C++, Go, Rust, PHP, Ruby, Swift, Kotlin, C#, HTML/CSS, SQL, Shell/Bash.

![Code Review](screenshots_review.png)

### 3. 📝 Content Generator
Generate high-quality content for any purpose:
- **Content Types**: Blog articles, marketing copy, social media posts, email newsletters, product descriptions, press releases, technical docs, landing page copy
- **Tone Control**: Professional, casual, friendly, formal, humorous, inspirational, persuasive, educational
- **Length Options**: Short (100-200 words), Medium (300-500 words), Long (600-1000 words)

![Content Generator](screenshots_content.png)

### 4. ⚡ Code Generator
Describe what you want to build in natural language and get production-ready code:
- Supports 14 programming languages
- Framework-specific generation (React, Next.js, Vue.js, Express.js, FastAPI, Django, Flask, Spring Boot, NestJS, Flutter, SwiftUI, Tailwind CSS)
- Quick templates for common patterns (REST API, JWT Auth, WebSocket, File Upload, Database ORM)
- Clean, well-documented output with explanations

![Code Generator](screenshots_codegen.png)

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router |
| **React 19** | UI library |
| **TypeScript** | Type-safe development |
| **Tailwind CSS 4** | Utility-first styling |
| **Xiaomi MiMo V2.5 API** | AI inference (OpenAI-compatible) |
| **Streaming SSE** | Real-time AI responses |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Xiaomi MiMo API key ([Get one here](https://platform.xiaomimimo.com))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/ramadhansyahara4-maker/mimo-ai-assistant.git
cd mimo-ai-assistant
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your MiMo API key:
```env
MIMO_API_KEY=your_mimo_api_key_here
MIMO_API_BASE_URL=https://api.xiaomimimo.com/v1
MIMO_MODEL=MiMo-V2.5-Reasoning
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
mimo-ai-assistant/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts        # Chat API endpoint
│   │   │   ├── review/route.ts      # Code review API endpoint
│   │   │   ├── content/route.ts     # Content generation API endpoint
│   │   │   └── generate/route.ts    # Code generation API endpoint
│   │   ├── chat/page.tsx            # Chat interface
│   │   ├── review/page.tsx          # Code review interface
│   │   ├── content/page.tsx         # Content generator interface
│   │   ├── generate/page.tsx        # Code generator interface
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Homepage
│   │   └── globals.css              # Global styles
│   ├── components/
│   │   └── Sidebar.tsx              # Navigation sidebar
│   └── lib/
│       └── mimo.ts                  # MiMo API client library
├── .env.example                     # Environment variables template
├── next.config.ts                   # Next.js configuration
├── postcss.config.mjs               # PostCSS configuration
├── tsconfig.json                    # TypeScript configuration
└── package.json                     # Dependencies
```

## 🔌 API Integration

This project uses the **Xiaomi MiMo V2.5 API**, which is OpenAI-compatible. The API client (`src/lib/mimo.ts`) supports:

- **Standard requests** with `callMiMoAPI()`
- **Streaming responses** with `streamMiMoAPI()` (SSE)
- Configurable model, temperature, and max tokens
- Error handling and retry logic

### Compatible with:
- Claude Code
- Cursor
- OpenClaw
- Any OpenAI-compatible client

## 🎨 Design

- **Dark theme** with glassmorphism effects
- **Gradient accents** with animated backgrounds
- **Responsive layout** with sidebar navigation
- **Smooth animations** (fade-in, slide-in, typing indicators)
- **Custom scrollbar** and focus states

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [Xiaomi MiMo](https://mimo.xiaomi.com/) — for the powerful MiMo V2.5 AI models
- [Xiaomi MiMo API Platform](https://platform.xiaomimimo.com) — for the API infrastructure
- [MiMo Orbit 100T Program](https://100t.xiaomimimo.com/) — for the token incentive program

---

**Built with ❤️ using Xiaomi MiMo V2.5 API**
