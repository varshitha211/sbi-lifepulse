# SBI LifePulse 🏦

> Agentic AI for Digital Engagement — SBI Hackathon @ GFF 2026

SBI LifePulse is an agentic AI system that monitors customer financial behaviour and life events in real-time, then proactively generates personalised engagement nudges — helping SBI engage customers at exactly the right moment with exactly the right offer.

## 🎯 Problem Statement

**Theme 3 — Digital Engagement**  
Create AI-driven engagement models that proactively interact with customers based on behaviours, financial patterns, and life events.

## 💡 Solution

LifePulse detects life events (new baby, home purchase, child graduating) and financial signals (FD maturing, declining savings, low digital adoption) to generate hyper-personalised nudges via an Agentic AI engine — not generic push notifications.

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **AI Engine**: Claude Sonnet (Anthropic API) — Agentic AI nudge generation
- **Data Layer**: Mock customer profiles (production: SBI core banking integration)

## ⚙️ Setup & Run

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/sbi-lifepulse.git
cd sbi-lifepulse
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your API key
```bash
cp .env.example .env
```
Open `.env` and replace with your Anthropic API key:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### 4. Run locally
```bash
npm run dev
```
Open http://localhost:5173

## 🏗️ Architecture

```
Customer Profile + Life Event Signals
          ↓
  LifePulse Signal Detector
  (Behavioural pattern analysis)
          ↓
  Agentic AI Engine (Claude Sonnet)
  (Contextual nudge generation)
          ↓
  Personalised Engagement Nudge
  → Delivered via YONO / SMS / Branch
```

## 📁 Project Structure

```
src/
├── data/
│   └── customers.js       # Mock customer profiles
├── components/
│   ├── CustomerCard.jsx   # Customer selector
│   └── NudgePanel.jsx     # AI nudge engine UI
└── App.jsx                # Main layout
```

## 👤 Team

**Krupa Varshitha Amara**  
B.Tech AI & Data Science — Vishnu Institute of Technology  
AI & Backend Intern — Sparkable Digital Solutions

---

*Built for SBI Hackathon @ Global Fintech Fest 2026*
