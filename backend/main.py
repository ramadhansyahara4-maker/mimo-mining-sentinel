"""
MiMo Mining Sentinel — AI-Powered GPU Mining Operations Platform
Powered by Xiaomi MiMo LLM
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import httpx
import asyncio
import os
import json
from datetime import datetime
from typing import Optional, List

app = FastAPI(title="MiMo Mining Sentinel", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============= CONFIG =============
ALPHAPOOL_API = "https://pearl.alphapool.tech/api/miner"
WALLET = os.getenv("WALLET", "prl1pgqkulhnvw2e9ga5x98cmyvktefdlmnmf7ngfkqvf4wq8dr696zgqqevcuf")
MIMO_API_KEY = os.getenv("MIMO_API_KEY", "")
MIMO_BASE_URL = os.getenv("MIMO_BASE_URL", "https://platform.xiaomimimo.com/v1")
MIMO_MODEL = os.getenv("MIMO_MODEL", "mimo-v2.5-pro")
PRL_PRICE_USD = float(os.getenv("PRL_PRICE_USD", "0.5"))


# ============= MODELS =============
class ChatRequest(BaseModel):
    message: str
    context: Optional[dict] = None


class ChatResponse(BaseModel):
    reply: str
    model: str


# ============= HELPERS =============
async def fetch_pool_data() -> dict:
    """Fetch live wallet & worker data from Alphapool."""
    async with httpx.AsyncClient(timeout=10) as client:
        r = await client.get(f"{ALPHAPOOL_API}/{WALLET}")
        r.raise_for_status()
        return r.json()


def summarize_for_llm(data: dict) -> str:
    """Compress wallet data into a compact LLM context."""
    online = [w for w in data.get("workers", []) if w.get("online")]
    offline = [w for w in data.get("workers", []) if not w.get("online")]

    lines = [
        f"Wallet balance: {data.get('balance_prl', 0):.2f} PRL",
        f"Total paid: {data.get('total_paid_prl', 0):.2f} PRL",
        f"Hashrate 24h: {data.get('estHash24h', 'N/A')}",
        f"Hashrate 1h:  {data.get('estHash1h', 'N/A')}",
        f"Workers online: {len(online)} / total {len(online) + len(offline)}",
        "",
        "Online workers (top 20):",
    ]
    for w in online[:20]:
        lines.append(
            f"  - {w['name']}: live={w['hashrate_live']}, 1h={w['hashrate_1h']}"
        )
    if offline:
        lines.append("")
        lines.append(f"Offline workers: {len(offline)}")

    days = data.get("payments_by_day", [])[-7:]
    if days:
        lines.append("")
        lines.append("Recent daily earnings (PRL):")
        for d in days:
            lines.append(f"  {d['day']}: {d['amount_prl']:.2f}")

    return "\n".join(lines)


async def call_mimo(messages: list, max_tokens: int = 800) -> str:
    """Call Xiaomi MiMo API."""
    if not MIMO_API_KEY:
        return (
            "[MiMo API key not configured. Set MIMO_API_KEY env var. "
            "Demo mode: this is where MiMo's reply would appear.]"
        )
    async with httpx.AsyncClient(timeout=60) as client:
        r = await client.post(
            f"{MIMO_BASE_URL}/chat/completions",
            headers={
                "Authorization": f"Bearer {MIMO_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "model": MIMO_MODEL,
                "messages": messages,
                "max_tokens": max_tokens,
                "temperature": 0.3,
            },
        )
        r.raise_for_status()
        d = r.json()
        return d["choices"][0]["message"]["content"]


# ============= ROUTES =============
@app.get("/api/health")
async def health():
    return {"status": "ok", "ts": datetime.utcnow().isoformat()}


@app.get("/api/stats")
async def stats():
    """Live dashboard stats."""
    try:
        data = await fetch_pool_data()
    except Exception as e:
        raise HTTPException(500, f"Pool API error: {e}")

    online = [w for w in data.get("workers", []) if w.get("online")]
    offline = [w for w in data.get("workers", []) if not w.get("online")]

    return {
        "balance_prl": data.get("balance_prl", 0),
        "balance_usd": data.get("balance_prl", 0) * PRL_PRICE_USD,
        "total_paid_prl": data.get("total_paid_prl", 0),
        "total_paid_usd": data.get("total_paid_prl", 0) * PRL_PRICE_USD,
        "hashrate_24h": data.get("estHash24h", "N/A"),
        "hashrate_1h": data.get("estHash1h", "N/A"),
        "workers_online": len(online),
        "workers_total": len(online) + len(offline),
        "workers": online,
        "payments_by_day": data.get("payments_by_day", [])[-7:],
        "recent_blocks": data.get("blocks", [])[:10],
        "prl_price_usd": PRL_PRICE_USD,
        "wallet": WALLET,
        "ts": datetime.utcnow().isoformat(),
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    """Ask MiMo about your mining ops."""
    try:
        data = await fetch_pool_data()
    except Exception:
        data = {}

    context = summarize_for_llm(data) if data else "No live data available."

    system = (
        "You are MiMo Mining Sentinel, an expert AI assistant for GPU mining "
        "operations. You help analyze hashrate, diagnose issues, and optimize "
        "mining fleet performance. You answer concisely in the user's language "
        "(detect from their message). Use the live mining data context provided "
        "to give specific, data-driven advice. Be direct and practical."
    )

    user_msg = f"=== LIVE MINING DATA ===\n{context}\n\n=== USER QUESTION ===\n{req.message}"

    messages = [
        {"role": "system", "content": system},
        {"role": "user", "content": user_msg},
    ]

    try:
        reply = await call_mimo(messages, max_tokens=800)
    except Exception as e:
        raise HTTPException(500, f"MiMo API error: {e}")

    return ChatResponse(reply=reply, model=MIMO_MODEL)


@app.get("/api/insights")
async def ai_insights():
    """One-shot AI analysis of current fleet state."""
    try:
        data = await fetch_pool_data()
    except Exception as e:
        raise HTTPException(500, f"Pool API error: {e}")

    context = summarize_for_llm(data)
    prompt = (
        "Analyze this GPU mining fleet snapshot. In 4-6 short bullet points, "
        "highlight: (1) overall health, (2) any anomalies or workers underperforming, "
        "(3) one optimization tip, (4) projected daily earnings. "
        "Be specific. Use the live numbers. Reply in English."
    )

    messages = [
        {"role": "system", "content": "You are MiMo Mining Sentinel, a GPU mining ops analyst."},
        {"role": "user", "content": f"{context}\n\n{prompt}"},
    ]

    try:
        insight = await call_mimo(messages, max_tokens=500)
    except Exception as e:
        insight = f"[AI insights unavailable: {e}]"

    return {"insight": insight, "context": context, "ts": datetime.utcnow().isoformat()}


# ============= STATIC =============
FRONTEND_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "frontend")
if os.path.isdir(FRONTEND_DIR):
    app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

    @app.get("/")
    async def root():
        return FileResponse(os.path.join(FRONTEND_DIR, "index.html"))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=False)
