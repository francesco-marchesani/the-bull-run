# 🐂 BULL RUN: Wall Street Adventure

A cel-shaded side-scrolling Wall Street candlestick runner spanning **100 years of financial history** (1929–2026) across **5 Historical Chapters (30 Levels)**, **5 era-specific soundtracks**, **5 unique Chapter Bosses**, standalone **Crash-style Ghost Time Trials**, **11 world languages**, and **11 playable Wall Street legends** (including the secret unlockable **Ghost**).

## Features
- **5 Historical Chapters · 30 Deterministic Levels (1929–2026)** with gradual mechanics introduction, era-themed skylines, live market ticker (keyless CoinGecko, Alpha Vantage & Frankfurter APIs + real historical crashes/rallies per era), and 5 unique Chapter Bear Bosses:
  - **CH.1 — The Classic Floor (1929–1969)** · *🎷 1920s Jazz Swing* · Normal candles, Walls (`JUMP ↑`), Margin Calls (`SLIDE ↓`) · Boss: **Iron Bear 1929**
  - **CH.2 — The Volatility Era (1973–1994)** · *🎹 80s Synthwave* · Live Moving Candles (`▲ LIVE ▼`) & Bear Traps · Boss: **Black Monday Algo**
  - **CH.3 — Dot-Com & Bubbles (1995–2008)** · *⚡ 00s Techno* · Fragile 0.45s Bubble Candles & `▲ SQUEEZE ▲` Bounce Pads · Boss: **Subprime Leviathan**
  - **CH.4 — Quant & Meme Mania (2010–2021)** · *🔥 10s Electro* · Flying Bear Drones (Stomp-Bounce!) & High/Low Split Paths · Boss: **Hedge Fund Overlord**
  - **CH.5 — The AI Super-Cycle (2022–2026)** · *🌌 Quantum AI Synth* · Full mix at apex speed · Boss: **Singularity Apex Bear**
- **Standalone `👻 GHOST` Time Trial Mode**: Pure skill races (no power-ups or medallions) against the dollar-eyed **Ghost** rival — beat all 30 Ghost trials to unlock the playable **Ghost** investor!
- **11 Playable Investors**: Intern (`$0`), Retail (`$60K`), Jim (`$220K`), Cathie (`$650K`), Michael (`$1.6M`), Mellody (`$3.2M`), Charlie (`$5.8M`), Nancy (`$10M`), Ray (`$25M`), Warren (`$100M`), and secret **Ghost** (beat all 30 Ghost trials).
- **45 Clickable Stock Medallions** with historical trivia & real market moves + **30 Achievements** (including the **100% Platinum Trophy**).
- **Coin-Based 3-Star Mastery** (compatible with `1x CASH`, `2x MARGIN`, and `5x DEGEN` Leverage), **Daily Challenge (`+$10,000` bonus)**, balanced Upgrade Shop (max `+20%`), **11 World Languages**, and a **Dev Mode** toggle in Settings (`⚙️`).

## Controls
- **Jump / Double Jump**: `Space` / `W` / `↑` (or Tap / Swipe Up)
- **Slide / Fast-Fall**: `S` / `↓` (or Swipe Down)
- **Air Dash (Buy the Dip)**: `Shift` / `D` / `→` / `E` (or Swipe Right)
- **Pause / Mute**: `P` / `Esc` · `M`

## Run Locally
```bash
python3 -m http.server 8765 --bind 127.0.0.1
```
Open [http://127.0.0.1:8765](http://127.0.0.1:8765) in your browser.
