# AltGuard — Altcoin Safety Agent (CoinMarketCap)

An AI agent that vets altcoins from **CoinMarketCap market data** before you buy in.
Sibling of [TailGuard](https://github.com/zfamsz/tailguard) (which uses CoinGecko
onchain data for new Solana tokens). AltGuard uses the CoinMarketCap API v1 for
general altcoins: market cap, volume, volatility, supply, listing age.

Author: **zfamsz** · License: MIT

## Honest first: what it CANNOT check

CoinMarketCap does **not publish** holder data, liquidity locks, or contract
data. So AltGuard **cannot** check:

- holder concentration / top holders
- liquidity lock
- contract risk (mint, honeypot, etc.)
- team / insider wallets

AltGuard scores from **market data only**. A high score means the market data
looks healthy — it does **not** mean the coin is safe. This warning also shows
in the app (the "Market-data only" banner).

## How to use

1. Open `index.html` in a browser (or serve this folder).
2. Without a key: **SNAPSHOT DEMO** mode runs on sample data (11 altcoins).
3. Click **Run agent scan** — the agent checks the 3 newest listings + the
   top 3 coins by market cap, then shows the verdict board.
4. **Investigate any altcoin**: type a symbol (e.g. `LINK`) to check one coin.
   In snapshot mode only symbols present in the sample data work.
5. Star (★) to add to the watchlist. **Copy report** copies a text report.
6. The **ID/EN** toggle switches between Indonesian and English.

## Live mode (BYOK)

1. Get a free key at https://coinmarketcap.com/api/ (free **Basic plan**:
   15,000 calls/month, 30/minute — the famsz account's allowance).
2. Paste the key in the "CoinMarketCap API key" panel → **Save key & go live**.
3. The key is stored only in this browser's `localStorage`, and is never sent
   anywhere except `pro-api.coinmarketcap.com`. **Never paste a key in chat,
   in a file, or in a repo.**

Live mode uses 2 calls per scan + 1–2 calls per lookup. The app waits 2 seconds
between calls (the 30/minute limit) and shows a session call counter.

## Endpoints (verified from the official CMC docs)

Base: `https://pro-api.coinmarketcap.com/v1` · Header: `X-CMC_PRO_API_KEY`

| Endpoint | Used for |
|---|---|
| `GET /v1/cryptocurrency/listings/latest?start&limit&convert=USD&sort=date_added&sort_dir=desc&aux=...` | 3 newest listings |
| `GET /v1/cryptocurrency/listings/latest?sort=market_cap&sort_dir=desc&aux=...` | Top 3 coins by market cap |
| `GET /v1/cryptocurrency/quotes/latest?symbol=X&convert=USD&aux=...` | Single-coin lookup + key validation (using `symbol=BTC`) |
| `GET /v1/cryptocurrency/info?symbol=X&aux=logo,description,urls,tags,platform,date_added` | Logo, description, website (live lookup) |

`aux` fields used: `num_market_pairs,cmc_rank,date_added,tags,platform,max_supply,circulating_supply,total_supply,volume_7d,volume_30d`.
BTC/ETH and stablecoins/wrapped tokens (USDT/USDC/DAI/USDE/FDUSD/TUSD/USDP/PYUSD/
WBTC/stETH/weETH/WETH/cbETH) are excluded from scans — this is an altcoin
vetting tool, not a top-10 list.

Note: a CORS preflight to `pro-api.coinmarketcap.com` returns
`Access-Control-Allow-Origin: *` and allows the `X-CMC_PRO_API_KEY` header,
so direct calls from the browser work (checked 2 Dec 2026).

## Scoring rules (0–100, transparent)

Starts at 100; each rule deducts points and records its reason on the card:

| Rule | Deduction |
|---|---|
| Market cap < $1M / < $10M / < $50M / < $250M | −25 / −18 / −12 / −6 |
| 24h volume = 0 | −20 |
| Volume < 0.1% of market cap | −12 |
| Volume < 1% of market cap | −4 |
| Volume > 5x / > 2x market cap (churn) | −12 / −8 |
| 7/30-day swing ≥ 80% / ≥ 50% / ≥ 30% / ≥ 15% | −20 / −14 / −8 / −3 |
| Down ≥ 30% in 24h, or up ≥ 100% in 24h | −5 |
| Circulating supply < 10% / < 25% / < 50% of total | −15 / −10 / −5 |
| FDV > 5x market cap (unlock overhang) | −5 |
| Listed < 7 days / < 30 days / < 90 days / < 1 year | −10 / −7 / −4 / −2 |
| Rank > 2000 / > 1000 / > 500 / > 200 | −10 / −7 / −4 / −2 |
| Market pairs < 3 / < 10 | −5 / −2 |

Verdict: **≥ 70 SAFE**, **45–69 CAUTION**, **< 45 HIGH RISK**.
A coin with no price/market-cap data and younger than 30 days → **NOT ENOUGH DATA**.
A coin with no volume at all can never be SAFE (CAUTION at most).

## Snapshot data

`data/snapshot.json` holds 11 sample altcoins (SOL, LINK, UNI, ARB, ONDO,
KAITO, INIT, MOVE, BERA, SAHARA, plus 2 small-listing examples) as genuine
`listings/latest` responses. The values are realistic illustrations for the
demo, not a live capture — stated clearly in the file and in the app.
Snapshot scan result: 3 SAFE, 1 CAUTION, 2 HIGH RISK.

## Files

- `index.html` — app structure
- `app.js` — logic (scoring, API, ID/EN i18n, watchlist, copy report)
- `styles.css` — dark theme
- `data/snapshot.json` — sample data
- `tools/verify.mjs` — headless Chrome verification (CDP): scan, lookup,
  watchlist, language toggle, screenshot
- `verify-shot.png` — verification screenshot

## Verification (2 Dec 2026)

- `node --check app.js` — OK
- CDP verification (`tools/verify.mjs`): snapshot scan works, 6 verdict cards
  (ZTR 21 HIGH RISK, SAHARA 44 HIGH RISK, INIT 52 CAUTION, SOL/LINK/UNI 97
  SAFE), lookup `LINK` → 97, watchlist works, ID/EN toggle works,
  **no console errors**.
- No API key in any file. Author/license/owner: `zfamsz`.
- Live demo: https://zfamsz.github.io/ALTGuard/ (GitHub Pages, same as the demo video). Alternative: https://altguard.pages.dev (Cloudflare Pages).

## Live mode verified (3 Dec 2026)

Live mode was verified with a screen recording from the phone: key saved,
"Live mode on", fresh CMC data fetched — BNB 97 SAFE, XRP 92 SAFE, SOL 92 SAFE,
ZTR 21 HIGH RISK; scan result 3 safe, 3 high risk. Demo video:
https://youtube.com/shorts/n2f_xFtmKyI
