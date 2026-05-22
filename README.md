# MiMo Mining Sentinel ⛏️🤖

> **AI-powered GPU mining operations platform built on Xiaomi MiMo**
>
> Submission for **Xiaomi MiMo Orbit 100T Token Creator Incentive Program**

![Status](https://img.shields.io/badge/status-live-22c55e) ![MiMo](https://img.shields.io/badge/powered%20by-Xiaomi%20MiMo-ff6900) ![License](https://img.shields.io/badge/license-MIT-blue)

---

## 🎯 What is this?

**MiMo Mining Sentinel** turns a fleet of GPU mining servers into an AI-augmented operations cockpit. It plugs the live data from your mining pool & your servers into **Xiaomi MiMo's** large language model so you stop reading raw logs and start asking questions like:

> *"Worker mana yang underperform hari ini?"*
> *"Hashrate gua drop, kira-kira kenapa?"*
> *"Optimasi power-nya gimana biar lebih efisien?"*

MiMo reads your live fleet state and answers in plain language — Indonesian, English, Chinese — pick yours.

---

## ✨ Features

| | |
|---|---|
| 📊 **Live Fleet Dashboard** | Balance, total paid, hashrate (1h / 24h), per-worker live stats |
| 🔍 **AI Fleet Analysis** | One-click MiMo-powered health check with anomaly detection |
| 💬 **Chat with MiMo** | Ask anything about your mining ops in natural language |
| 💰 **USD Conversion** | Real-time PRL → USD with configurable OTC price |
| 📈 **Daily Earnings Tracker** | 7-day rolling earnings chart |
| 🔔 **Auto-Refresh** | Stats refresh every 60s, no manual reload needed |
| 🌐 **i18n Native** | MiMo responds in the user's language automatically |

---

## 🏗️ Architecture

```
┌───────────────────┐
│  Browser (HTML+JS)│
│   Dashboard UI    │
└────────┬──────────┘
         │
         ▼
┌──────────────────────────┐       ┌──────────────────────┐
│  FastAPI Backend         │──────▶│  Alphapool Pool API  │
│  /api/stats              │       │  (live mining data)  │
│  /api/insights           │       └──────────────────────┘
│  /api/chat               │
│                          │       ┌──────────────────────┐
│                          │──────▶│  Xiaomi MiMo API     │
│                          │       │  (mimo-v2.5-pro)     │
└──────────────────────────┘       └──────────────────────┘
```

The backend is a thin orchestration layer: it fetches live mining metrics, compresses them into a compact context, and ships them to MiMo with each user query so MiMo's reasoning is always grounded in real fleet data — no hallucinated numbers.

---

## 🚀 Real-World Deployment

This is not a toy. The reference deployment runs against a **live 18-server RTX 5090 fleet** producing **~5 PH/s** of sustained hashrate. Snapshot at time of writing:

```
Workers online:   18 / 18
Hashrate (1h):    5.21 PH/s
Hashrate (24h):   4.75 PH/s
Total paid:       1,402.93 PRL
Daily earnings:   ~592 PRL (peak)
```

Every number you see in the dashboard is real and updates from the pool in real-time.

---

## 🔧 Setup

### 1. Clone & install
```bash
git clone https://github.com/<you>/mimo-mining-sentinel.git
cd mimo-mining-sentinel
pip install -r backend/requirements.txt
```

### 2. Configure
```bash
cp .env.example .env
# Edit .env and add your MIMO_API_KEY
```

Get your MiMo API key from **https://platform.xiaomimimo.com**

### 3. Run
```bash
cd backend
python main.py
```

Open **http://localhost:8000** — done.

### Docker (optional)
```bash
docker compose up -d
```

---

## 🌍 Why MiMo?

We chose **Xiaomi MiMo** specifically because:

1. **Multilingual reasoning** — operators in Indonesia, China, and the US use the same dashboard; MiMo handles all three natively.
2. **Cost-efficient at scale** — analytics calls fire on every dashboard refresh; MiMo's pricing makes it sustainable.
3. **Drop-in OpenAI-compatible API** — swapping providers took 5 lines.
4. **Strong reasoning on structured data** — feeding it a JSON snapshot of 18 workers and asking *"which one is the outlier?"* gets a useful answer, not a generic one.

---

## 📂 Project Structure
```
mimo-mining-sentinel/
├── backend/
│   ├── main.py              # FastAPI server + MiMo integration
│   └── requirements.txt
├── frontend/
│   └── index.html           # Single-page dashboard
├── docs/
│   └── screenshots/
├── .env.example
└── README.md
```

---

## 🛣️ Roadmap

- [ ] WebSocket-based live updates (replace polling)
- [ ] MiMo-powered alert routing to Telegram/Discord
- [ ] Multi-pool support (Pearl, NiceHash, Ethermine)
- [ ] Historical hashrate charts with anomaly highlighting
- [ ] MiMo speech model — voice status reports
- [ ] MiMo vision model — read GPU dashboards from screenshots

---

## 📜 License

MIT — fork it, ship it, mine harder.

---

## 🙏 Credits

- **[Xiaomi MiMo](https://mimo.xiaomi.com/)** — the brain
- **[Alphapool](https://pearl.alphapool.tech/)** — the pool
- **GPUHub.com** — the iron

Built for the **Xiaomi MiMo Orbit 100T Creator Incentive Program** ✨
