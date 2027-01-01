/* AltGuard — AI agent that vets altcoins from CoinMarketCap market data.
   Data: CoinMarketCap API v1 (https://pro-api.coinmarketcap.com/v1).
   Endpoints used (verified against coinmarketcap.com/api/documentation/v1/):
     GET /v1/cryptocurrency/listings/latest?start&limit&convert=USD&sort&sort_dir&aux
     GET /v1/cryptocurrency/quotes/latest?symbol&convert=USD&aux
     GET /v1/cryptocurrency/info?symbol&aux=logo,description,urls,tags,platform,date_added
   Auth: header X-CMC_PRO_API_KEY. No API key is stored in this file.
   Live mode needs the user's own free CMC Basic key, kept only in the
   browser's localStorage. Snapshot mode uses sample data modeled on the
   real listings/latest response shape (see data/snapshot.json).
   HONESTY: CMC does not publish holder concentration, liquidity-lock or
   contract data. AltGuard scores market data ONLY and never claims to
   check onchain facts. */
"use strict";

const SNAPSHOT = {"captured_at":"2026-12-02T14:30:00Z","newest":[{"circulating_supply":100000000,"cmc_rank":2840,"date_added":"2026-11-29T08:14:00.000Z","id":90001,"max_supply":1000000000,"name":"Zentro","num_market_pairs":2,"platform":null,"quote":{"USD":{"fully_diluted_market_cap":4200000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":420000,"market_cap_dominance":0,"percent_change_1h":-4.1,"percent_change_24h":-18.6,"percent_change_30d":null,"percent_change_60d":null,"percent_change_7d":-52.4,"percent_change_90d":null,"price":0.0042,"volume_24h":8500,"volume_change_24h":-61.2}},"slug":"zentro","symbol":"ZTR","tags":["memes"],"total_supply":1000000000},{"circulating_supply":200000000,"cmc_rank":512,"date_added":"2025-06-26T10:02:00.000Z","id":32185,"max_supply":10000000000,"name":"Sahara AI","num_market_pairs":12,"platform":{"id":1839,"name":"BNB Smart Chain","slug":"bnb","symbol":"BNB","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":210000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":4200000,"market_cap_dominance":0,"percent_change_1h":-1.2,"percent_change_24h":-9.8,"percent_change_30d":-71.8,"percent_change_60d":-64.0,"percent_change_7d":-33.1,"percent_change_90d":-55.5,"price":0.021,"volume_24h":380000,"volume_change_24h":-22.4}},"slug":"sahara-ai","symbol":"SAHARA","tags":["ai-big-data","defai"],"total_supply":10000000000},{"circulating_supply":164000000,"cmc_rank":312,"date_added":"2025-04-24T09:30:00.000Z","id":31241,"max_supply":1750000000,"name":"Initia","num_market_pairs":54,"platform":null,"quote":{"USD":{"fully_diluted_market_cap":490000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":46000000,"market_cap_dominance":0.01,"percent_change_1h":-0.8,"percent_change_24h":-6.4,"percent_change_30d":-58.3,"percent_change_60d":-49.2,"percent_change_7d":-21.5,"percent_change_90d":-44.0,"price":0.28,"volume_24h":9500000,"volume_change_24h":-18.9}},"slug":"initia","symbol":"INIT","tags":["layer-1","cosmos-ecosystem"],"total_supply":1750000000},{"circulating_supply":242000000,"cmc_rank":148,"date_added":"2025-02-20T11:00:00.000Z","id":35772,"max_supply":1000000000,"name":"Kaito","num_market_pairs":96,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":420000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":102000000,"market_cap_dominance":0.02,"percent_change_1h":0.4,"percent_change_24h":-3.2,"percent_change_30d":-41.6,"percent_change_60d":-38.0,"percent_change_7d":-14.2,"percent_change_90d":-29.5,"price":0.42,"volume_24h":18000000,"volume_change_24h":-12.1}},"slug":"kaito","symbol":"KAITO","tags":["ai-big-data","social-fi"],"total_supply":1000000000},{"circulating_supply":62000000,"cmc_rank":401,"date_added":"2025-02-06T14:00:00.000Z","id":24647,"max_supply":500000000,"name":"Berachain","num_market_pairs":48,"platform":null,"quote":{"USD":{"fully_diluted_market_cap":470000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":58000000,"market_cap_dominance":0.01,"percent_change_1h":-0.9,"percent_change_24h":-7.1,"percent_change_30d":-47.2,"percent_change_60d":-52.0,"percent_change_7d":-18.7,"percent_change_90d":-40.8,"price":0.94,"volume_24h":1800000,"volume_change_24h":-31.5}},"slug":"berachain","symbol":"BERA","tags":["layer-1","defi"],"total_supply":500000000},{"circulating_supply":282000000,"cmc_rank":268,"date_added":"2024-12-09T16:20:00.000Z","id":32452,"max_supply":10000000000,"name":"Movement","num_market_pairs":71,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":1100000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":31000000,"market_cap_dominance":0.01,"percent_change_1h":1.8,"percent_change_24h":12.4,"percent_change_30d":-62.1,"percent_change_60d":-58.4,"percent_change_7d":38.9,"percent_change_90d":-51.0,"price":0.11,"volume_24h":4200000,"volume_change_24h":24.6}},"slug":"movement","symbol":"MOVE","tags":["layer-2","move"],"total_supply":10000000000},{"circulating_supply":400000000,"cmc_rank":900,"date_added":"2024-02-08T12:00:00.000Z","id":90002,"max_supply":5000000000,"name":"PixelVerse","num_market_pairs":8,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":100000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":8000000,"market_cap_dominance":0,"percent_change_1h":-0.2,"percent_change_24h":-1.1,"percent_change_30d":-12.4,"percent_change_60d":-19.0,"percent_change_7d":-8.2,"percent_change_90d":-25.3,"price":0.02,"volume_24h":12000,"volume_change_24h":-44.0}},"slug":"pixelverse","symbol":"PXV","tags":["gaming","nft"],"total_supply":5000000000},{"circulating_supply":1450000000,"cmc_rank":34,"date_added":"2024-01-18T10:00:00.000Z","id":21159,"max_supply":10000000000,"name":"Ondo","num_market_pairs":210,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":6200000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":900000000,"market_cap_dominance":0.2,"percent_change_1h":0.3,"percent_change_24h":-2.1,"percent_change_30d":-28.7,"percent_change_60d":-22.0,"percent_change_7d":-9.4,"percent_change_90d":-15.6,"price":0.62,"volume_24h":88000000,"volume_change_24h":-8.7}},"slug":"ondo-finance","symbol":"ONDO","tags":["rwa","defi"],"total_supply":10000000000}],"note":"Sample data modeled on the real /v1/cryptocurrency/listings/latest response shape. Values are realistic illustrations for the snapshot demo, not a live capture. Live mode fetches real data from the CoinMarketCap API.","source":"CoinMarketCap API (market data) \u2014 SAMPLE data","top":[{"circulating_supply":547700000,"cmc_rank":6,"date_added":"2020-04-10T00:00:00.000Z","id":5426,"max_supply":null,"name":"Solana","num_market_pairs":812,"platform":null,"quote":{"USD":{"fully_diluted_market_cap":41200000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":40100000000,"market_cap_dominance":2.1,"percent_change_1h":-0.4,"percent_change_24h":1.8,"percent_change_30d":-22.4,"percent_change_60d":-30.1,"percent_change_7d":6.6,"percent_change_90d":-18.9,"price":73.2,"volume_24h":2150000000,"volume_change_24h":6.2}},"slug":"solana","symbol":"SOL","tags":["pos","smart-contracts","layer-1"],"total_supply":562100000},{"circulating_supply":657000000,"cmc_rank":19,"date_added":"2017-09-20T00:00:00.000Z","id":1975,"max_supply":1000000000,"name":"Chainlink","num_market_pairs":640,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":12800000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":8200000000,"market_cap_dominance":0.43,"percent_change_1h":0.2,"percent_change_24h":0.9,"percent_change_30d":-18.9,"percent_change_60d":-24.0,"percent_change_7d":4.1,"percent_change_90d":-12.2,"price":12.84,"volume_24h":310000000,"volume_change_24h":-4.4}},"slug":"chainlink","symbol":"LINK","tags":["oracles","defi"],"total_supply":1000000000},{"circulating_supply":608000000,"cmc_rank":26,"date_added":"2020-09-17T00:00:00.000Z","id":7083,"max_supply":1000000000,"name":"Uniswap","num_market_pairs":520,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":6400000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":3900000000,"market_cap_dominance":0.2,"percent_change_1h":0.1,"percent_change_24h":1.4,"percent_change_30d":-25.1,"percent_change_60d":-28.6,"percent_change_7d":2.1,"percent_change_90d":-20.4,"price":6.42,"volume_24h":128000000,"volume_change_24h":2.8}},"slug":"uniswap","symbol":"UNI","tags":["dex","defi"],"total_supply":1000000000},{"circulating_supply":5620000000,"cmc_rank":41,"date_added":"2023-03-23T00:00:00.000Z","id":11841,"max_supply":10000000000,"name":"Arbitrum","num_market_pairs":380,"platform":{"id":1027,"name":"Ethereum","slug":"ethereum","symbol":"ETH","token_address":"0x0000000000000000000000000000000000000000"},"quote":{"USD":{"fully_diluted_market_cap":1480000000,"last_updated":"2026-12-02T14:30:00.000Z","market_cap":820000000,"market_cap_dominance":0.04,"percent_change_1h":-0.3,"percent_change_24h":-1.6,"percent_change_30d":-31.5,"percent_change_60d":-27.0,"percent_change_7d":-6.8,"percent_change_90d":-19.8,"price":0.148,"volume_24h":95000000,"volume_change_24h":-9.3}},"slug":"arbitrum","symbol":"ARB","tags":["layer-2","scaling"],"total_supply":10000000000}]};

const I18N = {
  en: {
    tagline: "AI agent that vets altcoins from market data before you buy in.",
    mode_snapshot: "SNAPSHOT DEMO",
    mode_live: "LIVE",
    snapshot_note: "Sample snapshot data ({t}). Paste a free API key for live data.",
    run_scan: "Run agent scan",
    scanning: "Agent scanning…",
    scan_done: "Scan complete.",
    agent_log: "Agent log",
    verdicts: "Verdict board",
    new_listings: "Newest listings",
    lookup: "Investigate any altcoin",
    lookup_ph: "Type a symbol, e.g. LINK…",
    lookup_btn: "Investigate",
    watchlist: "Watchlist",
    watch_empty: "No watched coins yet. Star a coin to watch it.",
    key_title: "CoinMarketCap API key",
    key_hint: "Live mode needs your own free key. It stays in this browser only and is never sent anywhere except pro-api.coinmarketcap.com.",
    key_ph: "Paste your CoinMarketCap API key…",
    key_save: "Save key & go live",
    key_clear: "Remove key",
    key_saved: "Key saved in this browser. Live mode on.",
    key_get: "Get a free Basic API key",
    key_need: "Live mode needs an API key first.",
    key_bad: "Key rejected by the CoinMarketCap API (401/403). Check the key or get a free Basic key.",
    honesty_title: "Market-data only",
    honesty_text: "CoinMarketCap does not publish holder concentration, liquidity locks or contract data, so AltGuard cannot check those. Scores come only from market data (market cap, volume, volatility, supply, listing age). A high score means the market data looks healthy — not that the coin is safe.",
    budget: "Basic free plan: 15,000 calls/month, 30/minute",
    score: "Score",
    verdict_safe: "SAFE",
    verdict_caution: "CAUTION",
    verdict_risk: "HIGH RISK",
    verdict_nodata: "NOT ENOUGH DATA",
    reasons: "Why this score",
    market_data: "Market data",
    price: "Price",
    fdv: "FDV",
    mcap: "MCap",
    vol24: "Volume 24h",
    vol_mcap: "Vol/MCap",
    chg7d: "Chg 7d",
    chg30d: "Chg 30d",
    rank: "Rank",
    pairs: "Pairs",
    supply: "Circ/Total",
    age: "Listed",
    platform: "Chain",
    copy_report: "Copy report",
    copied: "Report copied.",
    rescan: "Re-scan",
    star: "Watch",
    unstar: "Unwatch",
    faq_title: "FAQ",
    faq1_q: "What is AltGuard?",
    faq1_a: "AltGuard is an AI agent that vets altcoins from CoinMarketCap market data before you buy in. It gives every coin a transparent 0-100 score with the reasons behind it — market data only, no onchain claims.",
    faq2_q: "Is AltGuard free?",
    faq2_a: "Yes. The demo runs on snapshot data with no account. For live data, paste your own free CoinMarketCap Basic API key — it stays in your browser only.",
    faq3_q: "How do I check an altcoin?",
    faq3_a: "Type a symbol into Investigate any altcoin, or run the agent scan. AltGuard checks market cap, trading volume, volatility, circulating supply, listing age, and market pairs, then scores the risk. A good score is not a guarantee.",
    faq4_q: "What does the score mean?",
    faq4_a: "Scores run 0-100. Higher looks healthier: SAFE, CAUTION, HIGH RISK, or NOT ENOUGH DATA when a coin is too new to verify. Every verdict lists exactly why it got that score.",
    faq5_q: "Where does the data come from?",
    faq5_a: "CoinMarketCap API market data only. CoinMarketCap does not publish holder concentration, liquidity locks, or contract data, so AltGuard cannot check those. No wallet connection is needed and AltGuard never holds your funds.",
    faq6_q: "How do I get a CoinMarketCap API key?",
    faq6_a: "Create a free Basic key on the CoinMarketCap API page, then paste it in the CoinMarketCap API key panel below to switch from snapshot to live mode.",
    foot_product: "Product", foot_build: "Build", foot_how: "How it works", foot_live: "Go live",
    disclaimer: "Not financial advice. Scores are rule-based heuristics from public market data only — no holder, liquidity-lock or contract checks exist in this data. Data by CoinMarketCap API.",
    calls: "API calls this session",
    r_mcap_tiny: "Market cap is only ${v}",
    r_mcap_small: "Market cap is only ${v}",
    r_mcap_mid: "Market cap is only ${v}",
    r_mcap_low: "Market cap is only ${v}",
    r_mcap_unknown: "Market cap unknown",
    r_vol_zero: "No trading volume in 24h",
    r_vol_tiny: "Almost no trading — volume is {v} of market cap",
    r_vol_low: "Thin trading — volume is {v} of market cap",
    r_vol_churn: "Volume is {v}x market cap in 24h — churn risk",
    r_vol_high: "Volume is {v}x market cap in 24h — unusually high",
    r_vol_unknown: "Volume data unknown",
    r_vola_extreme: "Extreme swing: {v}% in 7d/30d",
    r_vola_high: "Big swing: {v}% in 7d/30d",
    r_vola_mid: "Notable swing: {v}% in 7d/30d",
    r_vola_low: "Swing of {v}% in 7d/30d",
    r_dump: "Price fell {v}% in 24h",
    r_pump: "Price up {v}% in 24h — parabolic, profit-taking risk",
    r_supply_low: "Only {v}% of supply is circulating — big unlock overhang",
    r_supply_mid: "Only {v}% of supply is circulating",
    r_supply_half: "{v}% of supply is circulating",
    r_supply_unknown: "Total supply unknown — dilution cannot be checked",
    r_fdv_gap: "FDV is {v}x market cap — most supply not yet circulating",
    r_age_days: "Listed only {v} days ago",
    r_age_month: "Listed only {v} ago",
    r_age_year: "Listed less than a year ago",
    r_rank_low: "Ranked #{v} — deep in the long tail",
    r_rank_mid: "Ranked #{v}",
    r_rank_high: "Ranked #{v}",
    r_pairs_tiny: "Only {v} market pairs — hard to exit",
    r_pairs_low: "Only {v} market pairs",
    r_no_data: "Too new to verify — no price or market cap data yet",
    r_no_volume: "No volume at all, so this can never be called SAFE",
    log_start: "Starting scan of newest altcoin listings…",
    log_found: "Found {v} new listings.",
    log_top: "Also checking {v} top coins by market cap.",
    log_inv: "Investigating {v}…",
    log_stats: "{v}: mcap {m}, vol/mcap {r}, 7d {c}%.",
    log_verdict: "Verdict {v}: {s}/100 — {r}.",
    log_live: "Live mode: fetching fresh data from the CoinMarketCap API…",
    log_snap: "Snapshot mode: using sample data ({t}).",
    log_lookup: "Investigating {v}…",
    log_lookup_fail: "Could not fetch {v}: {e}.",
    log_done: "Scan done. {s} safe, {c} caution, {r} high risk, {n} not enough data.",
    err_fetch: "Network error. Check your connection and try again.",
    err_nokey_live: "This action needs live mode. Save an API key first.",
    err_not_found: "Symbol not found in snapshot data. Save an API key for live lookup.",
  },
  id: {
    tagline: "Agen AI yang memeriksa altcoin dari data market sebelum kamu masuk.",
    mode_snapshot: "DEMO SNAPSHOT",
    mode_live: "LIVE",
    snapshot_note: "Data contoh snapshot ({t}). Tempel API key gratis untuk data live.",
    run_scan: "Jalankan scan agen",
    scanning: "Agen lagi scan…",
    scan_done: "Scan selesai.",
    agent_log: "Log agen",
    verdicts: "Papan verdict",
    new_listings: "Listing terbaru",
    lookup: "Periksa altcoin apa pun",
    lookup_ph: "Ketik simbol, mis. LINK…",
    lookup_btn: "Periksa",
    watchlist: "Watchlist",
    watch_empty: "Belum ada koin yang dipantau. Bintangi koin untuk memantaunya.",
    key_title: "API key CoinMarketCap",
    key_hint: "Mode live butuh key gratis milikmu sendiri. Key cuma tersimpan di browser ini dan tidak dikirim ke mana pun kecuali pro-api.coinmarketcap.com.",
    key_ph: "Tempel API key CoinMarketCap…",
    key_save: "Simpan key & mode live",
    key_clear: "Hapus key",
    key_saved: "Key tersimpan di browser ini. Mode live aktif.",
    key_get: "Dapatkan API key Basic gratis",
    key_need: "Mode live butuh API key dulu.",
    key_bad: "Key ditolak CoinMarketCap API (401/403). Cek key-nya atau ambil key Basic gratis.",
    honesty_title: "Data market saja",
    honesty_text: "CoinMarketCap tidak mempublikasikan konsentrasi holder, kunci likuiditas, atau data kontrak, jadi AltGuard tidak bisa memeriksanya. Skor hanya dari data market (market cap, volume, volatilitas, suplai, umur listing). Skor tinggi artinya data market-nya kelihatan sehat — bukan berarti koinnya aman.",
    budget: "Paket Basic gratis: 15.000 call/bulan, 30/menit",
    score: "Skor",
    verdict_safe: "AMAN",
    verdict_caution: "HATI-HATI",
    verdict_risk: "RISIKO TINGGI",
    verdict_nodata: "DATA KURANG",
    reasons: "Kenapa skor ini",
    market_data: "Data market",
    price: "Harga",
    fdv: "FDV",
    mcap: "MCap",
    vol24: "Volume 24 jam",
    vol_mcap: "Vol/MCap",
    chg7d: "Perub. 7 hari",
    chg30d: "Perub. 30 hari",
    rank: "Rank",
    pairs: "Pair",
    supply: "Beredar/Total",
    age: "Listing",
    platform: "Chain",
    copy_report: "Salin laporan",
    copied: "Laporan disalin.",
    rescan: "Scan ulang",
    star: "Pantau",
    unstar: "Batal pantau",
    faq_title: "FAQ",
    faq1_q: "Apa itu AltGuard?",
    faq1_a: "AltGuard adalah agen AI yang memeriksa altcoin dari data market CoinMarketCap sebelum kamu masuk. Tiap koin dikasih skor 0-100 yang transparan lengkap dengan alasannya — data market saja, tanpa klaim onchain.",
    faq2_q: "Apakah AltGuard gratis?",
    faq2_a: "Ya. Demo-nya jalan pakai data snapshot tanpa akun. Buat data live, tempel API key Basic CoinMarketCap gratis milikmu sendiri — key-nya cuma tersimpan di browser kamu.",
    faq3_q: "Gimana cara cek altcoin?",
    faq3_a: "Ketik simbol di Periksa altcoin apa pun, atau jalankan scan agen. AltGuard cek market cap, volume trading, volatilitas, suplai beredar, umur listing, dan market pair, lalu menilai risikonya. Skor bagus bukan jaminan.",
    faq4_q: "Skornya artinya apa?",
    faq4_a: "Skor 0-100. Makin tinggi makin kelihatan sehat: AMAN, HATI-HATI, RISIKO TINGGI, atau DATA KURANG kalau koinnya terlalu baru. Tiap verdict mencantumkan persis kenapa skornya segitu.",
    faq5_q: "Datanya dari mana?",
    faq5_a: "Data market CoinMarketCap API saja. CoinMarketCap tidak mempublikasikan konsentrasi holder, kunci likuiditas, atau data kontrak, jadi AltGuard tidak bisa memeriksanya. Tidak perlu connect wallet dan AltGuard tidak pernah memegang dana kamu.",
    faq6_q: "Gimana cara dapat API key CoinMarketCap?",
    faq6_a: "Buat key Basic gratis di halaman CoinMarketCap API, lalu tempel di panel API key CoinMarketCap di bawah buat pindah dari snapshot ke mode live.",
    foot_product: "Produk", foot_build: "Build", foot_how: "Cara kerja", foot_live: "Mode live",
    disclaimer: "Bukan saran finansial. Skor adalah heuristik berbasis aturan dari data market publik saja — tidak ada pemeriksaan holder, kunci likuiditas, atau kontrak di data ini. Data by CoinMarketCap API.",
    calls: "Panggilan API sesi ini",
    r_mcap_tiny: "Market cap cuma ${v}",
    r_mcap_small: "Market cap cuma ${v}",
    r_mcap_mid: "Market cap cuma ${v}",
    r_mcap_low: "Market cap cuma ${v}",
    r_mcap_unknown: "Market cap tidak diketahui",
    r_vol_zero: "Tidak ada volume trading 24 jam",
    r_vol_tiny: "Hampir tidak ada trading — volume {v} dari market cap",
    r_vol_low: "Trading tipis — volume {v} dari market cap",
    r_vol_churn: "Volume {v}x market cap dalam 24 jam — rawan churn",
    r_vol_high: "Volume {v}x market cap dalam 24 jam — tidak biasa",
    r_vol_unknown: "Data volume tidak diketahui",
    r_vola_extreme: "Ayunan ekstrem: {v}% dalam 7/30 hari",
    r_vola_high: "Ayunan besar: {v}% dalam 7/30 hari",
    r_vola_mid: "Ayunan lumayan: {v}% dalam 7/30 hari",
    r_vola_low: "Ayunan {v}% dalam 7/30 hari",
    r_dump: "Harga turun {v}% dalam 24 jam",
    r_pump: "Harga naik {v}% dalam 24 jam — parabolik, rawan ambil untung",
    r_supply_low: "Cuma {v}% suplai yang beredar — overhang unlock besar",
    r_supply_mid: "Cuma {v}% suplai yang beredar",
    r_supply_half: "{v}% suplai beredar",
    r_supply_unknown: "Total suplai tidak diketahui — dilusi tidak bisa dicek",
    r_fdv_gap: "FDV {v}x market cap — sebagian besar suplai belum beredar",
    r_age_days: "Baru listing {v} hari lalu",
    r_age_month: "Baru listing {v} lalu",
    r_age_year: "Listing belum setahun",
    r_rank_low: "Rank #{v} — jauh di ekor panjang",
    r_rank_mid: "Rank #{v}",
    r_rank_high: "Rank #{v}",
    r_pairs_tiny: "Cuma {v} market pair — susah keluar",
    r_pairs_low: "Cuma {v} market pair",
    r_no_data: "Terlalu baru untuk diverifikasi — belum ada data harga/market cap",
    r_no_volume: "Tidak ada volume sama sekali, jadi tidak bisa disebut AMAN",
    log_start: "Mulai scan listing altcoin terbaru…",
    log_found: "Ketemu {v} listing baru.",
    log_top: "Sekalian cek {v} koin teratas berdasarkan market cap.",
    log_inv: "Memeriksa {v}…",
    log_stats: "{v}: mcap {m}, vol/mcap {r}, 7 hari {c}%.",
    log_verdict: "Verdict {v}: {s}/100 — {r}.",
    log_live: "Mode live: mengambil data segar dari CoinMarketCap API…",
    log_snap: "Mode snapshot: memakai data contoh ({t}).",
    log_lookup: "Memeriksa {v}…",
    log_lookup_fail: "Gagal mengambil {v}: {e}.",
    log_done: "Scan selesai. {s} aman, {c} hati-hati, {r} risiko tinggi, {n} data kurang.",
    err_fetch: "Error jaringan. Cek koneksi lalu coba lagi.",
    err_nokey_live: "Aksi ini butuh mode live. Simpan API key dulu.",
    err_not_found: "Simbol tidak ada di data snapshot. Simpan API key untuk lookup live.",
  }
};

const state = {
  lang: localStorage.getItem("altguard-lang") || "en",
  mode: "snapshot",
  key: localStorage.getItem("altguard-key") || "",
  snapshot: SNAPSHOT,
  results: [],
  watchlist: new Set(JSON.parse(localStorage.getItem("altguard-watch") || "[]")),
  calls: 0,
  scanning: false,
};

function t(key, vars) {
  let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  if (vars) for (const k of Object.keys(vars)) s = s.replaceAll("{" + k + "}", String(vars[k]));
  return s;
}
function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function fmtUSD(x) {
  if (x == null || isNaN(x)) return "—";
  const abs = Math.abs(x);
  if (abs >= 1e9) return "$" + (x / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return "$" + (x / 1e6).toFixed(2) + "M";
  if (abs >= 1e3) return "$" + (x / 1e3).toFixed(1) + "K";
  if (abs >= 1) return "$" + x.toFixed(2);
  return "$" + x.toFixed(4);
}
function fmtNum(x, d) {
  if (x == null || isNaN(x)) return "—";
  return Number(x).toLocaleString("en-US", { maximumFractionDigits: d == null ? 2 : d });
}
function fmtPct(x) {
  if (x == null || isNaN(x)) return "—";
  return (x >= 0 ? "+" : "") + Number(x).toFixed(1) + "%";
}
function fmtAge(iso) {
  if (!iso) return "—";
  const ms = Date.now() - new Date(iso).getTime();
  if (isNaN(ms) || ms < 0) return "—";
  const d = ms / 86400000;
  if (d < 1) return Math.max(1, Math.round(ms / 3600000)) + "h";
  if (d < 30) return Math.round(d) + "d";
  if (d < 365) return (d / 30).toFixed(1) + "mo";
  return (d / 365).toFixed(1) + "y";
}
function ageDays(iso) {
  if (!iso) return null;
  const ms = Date.now() - new Date(iso).getTime();
  return isNaN(ms) ? null : ms / 86400000;
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ---------- Scoring engine (transparent, rule-based, market data only) ----------
   Start at 100. Every rule subtracts points and records a reason.
   What this CANNOT see (CMC has no such data): holder concentration,
   liquidity locks, contract risks, team wallets. A high score is NOT a
   safety certificate — it only means the market data looks healthy. */
function scoreCoin(c) {
  let score = 100;
  const reasons = [];
  const q = c.quote || {};
  const mcap = q.market_cap;
  const vol = q.volume_24h;
  const fdv = q.fully_diluted_market_cap;

  // 1. Market-cap size (max -25)
  if (mcap == null) { score -= 10; reasons.push({ k: "r_mcap_unknown", d: -10 }); }
  else if (mcap < 1e6) { score -= 25; reasons.push({ k: "r_mcap_tiny", d: -25, v: fmtNum(mcap, 0) }); }
  else if (mcap < 1e7) { score -= 18; reasons.push({ k: "r_mcap_small", d: -18, v: fmtNum(mcap, 0) }); }
  else if (mcap < 5e7) { score -= 12; reasons.push({ k: "r_mcap_mid", d: -12, v: fmtNum(mcap, 0) }); }
  else if (mcap < 2.5e8) { score -= 6; reasons.push({ k: "r_mcap_low", d: -6, v: fmtNum(mcap, 0) }); }

  // 2. Volume / market-cap ratio (max -20)
  if (vol == null) { score -= 10; reasons.push({ k: "r_vol_unknown", d: -10 }); }
  else if (vol === 0 || mcap == null || mcap === 0) { score -= 20; reasons.push({ k: "r_vol_zero", d: -20 }); }
  else {
    const r = vol / mcap;
    if (r < 0.001) { score -= 12; reasons.push({ k: "r_vol_tiny", d: -12, v: (r * 100).toFixed(2) + "%" }); }
    else if (r < 0.01) { score -= 4; reasons.push({ k: "r_vol_low", d: -4, v: (r * 100).toFixed(2) + "%" }); }
    else if (r > 5) { score -= 12; reasons.push({ k: "r_vol_churn", d: -12, v: r.toFixed(1) }); }
    else if (r > 2) { score -= 8; reasons.push({ k: "r_vol_high", d: -8, v: r.toFixed(1) }); }
  }

  // 3. Volatility 7d/30d (max -20) + 24h extremes (max -5)
  const v7 = q.percent_change_7d, v30 = q.percent_change_30d;
  const vola = Math.max(Math.abs(v7 == null ? 0 : v7), Math.abs(v30 == null ? 0 : v30));
  const hasVola = v7 != null || v30 != null;
  if (hasVola) {
    if (vola >= 80) { score -= 20; reasons.push({ k: "r_vola_extreme", d: -20, v: vola.toFixed(0) }); }
    else if (vola >= 50) { score -= 14; reasons.push({ k: "r_vola_high", d: -14, v: vola.toFixed(0) }); }
    else if (vola >= 30) { score -= 8; reasons.push({ k: "r_vola_mid", d: -8, v: vola.toFixed(0) }); }
    else if (vola >= 15) { score -= 3; reasons.push({ k: "r_vola_low", d: -3, v: vola.toFixed(0) }); }
  }
  const p24 = q.percent_change_24h;
  if (p24 != null && p24 <= -30) { score -= 5; reasons.push({ k: "r_dump", d: -5, v: p24.toFixed(0) }); }
  else if (p24 != null && p24 >= 100) { score -= 5; reasons.push({ k: "r_pump", d: -5, v: p24.toFixed(0) }); }

  // 4. Circulating / total supply (max -15)
  if (c.total_supply == null || c.total_supply === 0) { score -= 3; reasons.push({ k: "r_supply_unknown", d: -3 }); }
  else {
    const s = (c.circulating_supply || 0) / c.total_supply;
    if (s < 0.1) { score -= 15; reasons.push({ k: "r_supply_low", d: -15, v: (s * 100).toFixed(1) }); }
    else if (s < 0.25) { score -= 10; reasons.push({ k: "r_supply_mid", d: -10, v: (s * 100).toFixed(1) }); }
    else if (s < 0.5) { score -= 5; reasons.push({ k: "r_supply_half", d: -5, v: (s * 100).toFixed(1) }); }
  }

  // 5. FDV far above market cap = unlock overhang (max -5)
  if (fdv != null && mcap != null && mcap > 0 && fdv / mcap > 5) {
    score -= 5; reasons.push({ k: "r_fdv_gap", d: -5, v: (fdv / mcap).toFixed(1) });
  }

  // 6. Listing age (max -10)
  const age = ageDays(c.date_added);
  if (age != null) {
    if (age < 7) { score -= 10; reasons.push({ k: "r_age_days", d: -10, v: Math.max(1, Math.round(age)) }); }
    else if (age < 30) { score -= 7; reasons.push({ k: "r_age_days", d: -7, v: Math.round(age) }); }
    else if (age < 90) { score -= 4; reasons.push({ k: "r_age_month", d: -4, v: (age / 30).toFixed(1) + (state.lang === "id" ? " bln" : " mo") }); }
    else if (age < 365) { score -= 2; reasons.push({ k: "r_age_year", d: -2 }); }
  }

  // 7. CMC rank (max -10)
  const rank = c.cmc_rank;
  if (rank != null) {
    if (rank > 2000) { score -= 10; reasons.push({ k: "r_rank_low", d: -10, v: rank }); }
    else if (rank > 1000) { score -= 7; reasons.push({ k: "r_rank_mid", d: -7, v: rank }); }
    else if (rank > 500) { score -= 4; reasons.push({ k: "r_rank_high", d: -4, v: rank }); }
    else if (rank > 200) { score -= 2; reasons.push({ k: "r_rank_high", d: -2, v: rank }); }
  }

  // 8. Market-pair breadth (max -5)
  const pairs = c.num_market_pairs;
  if (pairs != null) {
    if (pairs < 3) { score -= 5; reasons.push({ k: "r_pairs_tiny", d: -5, v: pairs }); }
    else if (pairs < 10) { score -= 2; reasons.push({ k: "r_pairs_low", d: -2, v: pairs }); }
  }

  score = Math.max(0, Math.min(100, score));
  const noData = (q.price == null || mcap == null) && (age == null || age < 30);
  let verdict;
  if (noData) { verdict = "nodata"; reasons.unshift({ k: "r_no_data", d: 0 }); }
  else if (score >= 70) verdict = "safe";
  else if (score >= 45) verdict = "caution";
  else verdict = "risk";
  // A coin with no trading volume at all can never be called SAFE: without
  // a market, the best honest verdict is CAUTION.
  if (verdict === "safe" && (vol == null || vol === 0)) {
    verdict = "caution";
    reasons.push({ k: "r_no_volume", d: 0 });
  }
  return { score, verdict, reasons };
}

/* ---------- Data layer ---------- */
const BASE = "https://pro-api.coinmarketcap.com/v1";
const HEADER = "X-CMC_PRO_API_KEY";
const AUX = "num_market_pairs,cmc_rank,date_added,tags,platform,max_supply,circulating_supply,total_supply,volume_7d,volume_30d";
const EXCLUDE = new Set(["BTC", "ETH", "USDT", "USDC", "DAI", "USDE", "FDUSD", "TUSD", "USDP", "PYUSD", "WBTC", "STETH", "WEETH", "WETH", "CBETH"]);
let lastCallAt = 0;

async function apiGet(path) {
  if (!state.key) throw new Error("nokey");
  const now = Date.now();
  const wait = Math.max(0, 2000 - (now - lastCallAt)); // Basic plan: 30 calls/min
  if (wait) await sleep(wait);
  const res = await fetch(BASE + path, { headers: { [HEADER]: state.key, "Accept": "application/json" } });
  lastCallAt = Date.now();
  state.calls++;
  updateCalls();
  if (res.status === 401 || res.status === 403) throw new Error("badkey");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return await res.json();
}

function normalizeListing(d) {
  const q = d.quote && d.quote.USD ? d.quote.USD : {};
  return {
    id: d.id, name: d.name, symbol: d.symbol, slug: d.slug,
    cmc_rank: d.cmc_rank, date_added: d.date_added,
    num_market_pairs: d.num_market_pairs, tags: d.tags || [],
    platform: d.platform ? d.platform.name : null,
    max_supply: d.max_supply, circulating_supply: d.circulating_supply,
    total_supply: d.total_supply,
    quote: {
      price: q.price, market_cap: q.market_cap,
      fully_diluted_market_cap: q.fully_diluted_market_cap,
      volume_24h: q.volume_24h, volume_change_24h: q.volume_change_24h,
      percent_change_1h: q.percent_change_1h, percent_change_24h: q.percent_change_24h,
      percent_change_7d: q.percent_change_7d, percent_change_30d: q.percent_change_30d,
      percent_change_60d: q.percent_change_60d, percent_change_90d: q.percent_change_90d,
      market_cap_dominance: q.market_cap_dominance, last_updated: q.last_updated,
    },
    logo: null, description: null, website: null,
  };
}

function snapshotCoin(symbol) {
  const all = [...(state.snapshot.newest || []), ...(state.snapshot.top || [])];
  const d = all.find(x => x.symbol.toUpperCase() === symbol.toUpperCase());
  return d ? normalizeListing(d) : null;
}

/* ---------- Agent log ---------- */
function logLine(text, cls) {
  const log = $("agent-log");
  const div = document.createElement("div");
  div.className = "log-line" + (cls ? " " + cls : "");
  const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  div.innerHTML = '<span class="log-time">' + time + '</span> ' + esc(text);
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

/* ---------- Agent scan ---------- */
async function runScan() {
  if (state.scanning) return;
  state.scanning = true;
  const btn = $("run-scan");
  btn.disabled = true;
  btn.textContent = t("scanning");
  $("agent-log").innerHTML = "";
  state.results = [];
  try {
    if (state.mode === "live") {
      logLine(t("log_live"));
      logLine(t("log_start"));
      const nl = await apiGet("/cryptocurrency/listings/latest?start=1&limit=10&convert=USD&sort=date_added&sort_dir=desc&aux=" + encodeURIComponent(AUX));
      const newest = (nl.data || []).filter(d => !EXCLUDE.has(d.symbol)).slice(0, 3);
      logLine(t("log_found", { v: newest.length }));
      const tl = await apiGet("/cryptocurrency/listings/latest?start=1&limit=10&convert=USD&sort=market_cap&sort_dir=desc&aux=" + encodeURIComponent(AUX));
      const top = (tl.data || []).filter(d => !EXCLUDE.has(d.symbol)).slice(0, 3);
      logLine(t("log_top", { v: top.length }));
      const seen = new Set();
      for (const d of [...newest, ...top]) {
        if (seen.has(d.symbol)) continue;
        seen.add(d.symbol);
        logLine(t("log_inv", { v: d.symbol }));
        finishCoin(normalizeListing(d));
        await sleep(150);
      }
    } else {
      logLine(t("log_snap", { t: state.snapshot.captured_at }));
      logLine(t("log_start"));
      const snap = state.snapshot;
      logLine(t("log_found", { v: (snap.newest || []).length }));
      logLine(t("log_top", { v: (snap.top || []).length }));
      const order = [];
      const seen = new Set();
      for (const d of (snap.newest || []).slice(0, 3)) {
        if (!seen.has(d.symbol)) { seen.add(d.symbol); order.push(d); }
      }
      for (const d of (snap.top || []).slice(0, 3)) {
        if (!seen.has(d.symbol)) { seen.add(d.symbol); order.push(d); }
      }
      for (const d of order) {
        logLine(t("log_inv", { v: d.symbol }));
        await sleep(350);
        finishCoin(normalizeListing(d));
      }
    }
    const counts = { safe: 0, caution: 0, risk: 0, nodata: 0 };
    for (const r of state.results) counts[r.verdict] = (counts[r.verdict] || 0) + 1;
    logLine(t("log_done", { s: counts.safe, c: counts.caution, r: counts.risk, n: counts.nodata }), "log-done");
    renderBoard();
  } catch (e) {
    logLine((e.message === "badkey" ? t("key_bad") : t("err_fetch") + " (" + e.message + ")"), "log-err");
    if (e.message === "badkey") setMode("snapshot");
  } finally {
    state.scanning = false;
    btn.disabled = false;
    btn.textContent = t("run_scan");
  }
}

function finishCoin(c) {
  const res = scoreCoin(c);
  c.score = res.score;
  c.verdict = res.verdict;
  c.reasons = res.reasons;
  state.results.push(c);
  const q = c.quote;
  const ratio = (q.volume_24h != null && q.market_cap) ? (q.volume_24h / q.market_cap).toFixed(3) : "—";
  logLine(t("log_stats", { v: c.symbol, m: fmtUSD(q.market_cap), r: ratio, c: q.percent_change_7d == null ? "—" : q.percent_change_7d.toFixed(1) }));
  logLine(t("log_verdict", { v: c.symbol, s: c.verdict === "nodata" ? "—" : c.score, r: t("verdict_" + c.verdict) }), "log-" + c.verdict);
}

/* ---------- Rendering ---------- */
const VERDICT_CLASS = { safe: "v-safe", caution: "v-caution", risk: "v-risk", nodata: "v-nodata" };

function verdictBadge(v) {
  return '<span class="badge ' + VERDICT_CLASS[v] + '">' + esc(t("verdict_" + v)) + '</span>';
}

function coinCard(c) {
  const watched = state.watchlist.has(c.symbol);
  const q = c.quote;
  const volRatio = (q.volume_24h != null && q.market_cap) ? (q.volume_24h / q.market_cap) : null;
  const supplyPct = (c.total_supply && c.circulating_supply != null) ? (c.circulating_supply / c.total_supply * 100) : null;
  const reasons = (c.reasons || []).map(r => {
    const txt = t(r.k, { v: r.v });
    const delta = r.d ? '<span class="delta">' + (r.d > 0 ? "+" : "") + r.d + '</span>' : "";
    return '<li>' + esc(txt) + " " + delta + "</li>";
  }).join("");
  const cmcUrl = "https://coinmarketcap.com/currencies/" + encodeURIComponent(c.slug || c.symbol.toLowerCase()) + "/";
  return '<article class="card" data-symbol="' + esc(c.symbol) + '">' +
    '<header><div class="tok-id">' + (c.logo ? '<img class="tok-img" src="' + esc(c.logo) + '" alt="" loading="lazy">' : "") +
    '<div><div class="tok-name">' + esc(c.symbol) + ' <span class="muted">' + esc(c.name || "") + '</span></div>' +
    '<div class="mono muted small">#' + esc(c.cmc_rank == null ? "—" : c.cmc_rank) + (c.platform ? " · " + esc(c.platform) : "") + "</div></div></div>" +
    '<div class="score-box"><div class="score-num">' + (c.verdict === "nodata" ? "—" : c.score) + '</div><div class="score-lbl">' + esc(t("score")) + "</div>" + verdictBadge(c.verdict) + "</div></header>" +
    '<div class="stats"><span><b>' + esc(t("price")) + '</b> ' + fmtUSD(q.price) + "</span>" +
    "<span><b>" + esc(t("mcap")) + "</b> " + fmtUSD(q.market_cap) + "</span>" +
    "<span><b>" + esc(t("fdv")) + "</b> " + fmtUSD(q.fully_diluted_market_cap) + "</span>" +
    "<span><b>" + esc(t("vol24")) + "</b> " + fmtUSD(q.volume_24h) + "</span>" +
    "<span><b>" + esc(t("vol_mcap")) + "</b> " + (volRatio == null ? "—" : volRatio.toFixed(3)) + "</span>" +
    "<span><b>" + esc(t("chg7d")) + "</b> " + fmtPct(q.percent_change_7d) + "</span>" +
    "<span><b>" + esc(t("chg30d")) + "</b> " + fmtPct(q.percent_change_30d) + "</span>" +
    "<span><b>" + esc(t("supply")) + "</b> " + (supplyPct == null ? "—" : supplyPct.toFixed(1) + "%") + "</span>" +
    "<span><b>" + esc(t("pairs")) + "</b> " + (c.num_market_pairs == null ? "—" : c.num_market_pairs) + "</span>" +
    "<span><b>" + esc(t("age")) + "</b> " + fmtAge(c.date_added) + "</span></div>" +
    (c.description ? '<p class="muted small">' + esc(c.description.slice(0, 240)) + (c.description.length > 240 ? "…" : "") + "</p>" : "") +
    '<details open><summary>' + esc(t("reasons")) + "</summary><ul class=\"reasons\">" + reasons + "</ul></details>" +
    '<footer><a href="' + cmcUrl + '" target="_blank" rel="noopener">CoinMarketCap</a>' +
    (c.website ? ' · <a href="' + esc(c.website) + '" target="_blank" rel="noopener">Website</a>' : "") +
    ' · <button class="link-btn" data-copy="' + esc(c.symbol) + '">' + esc(t("copy_report")) + "</button>" +
    ' · <button class="link-btn" data-watch="' + esc(c.symbol) + '">' + esc(watched ? t("unstar") : t("star")) + "</button></footer>" +
    "</article>";
}

function renderBoard() {
  const board = $("verdict-board");
  if (!state.results.length) {
    board.innerHTML = '<p class="muted">' + esc(t("scan_done")) + "</p>";
    return;
  }
  const order = { risk: 0, nodata: 1, caution: 2, safe: 3 };
  const sorted = [...state.results].sort((a, b) => (order[a.verdict] - order[b.verdict]) || ((a.score || 0) - (b.score || 0)));
  board.innerHTML = sorted.map(c => coinCard(c)).join("");
  renderWatchlist();
}

function renderListings() {
  const snap = state.snapshot;
  const rows = (snap.newest || []).slice(0, 8).map(d => {
    const c = normalizeListing(d);
    const s = scoreCoin(c);
    const q = c.quote;
    const ratio = (q.volume_24h != null && q.market_cap) ? (q.volume_24h / q.market_cap) : null;
    return "<tr><td><b>" + esc(c.symbol) + '</b><div class="muted small">' + esc(c.name) + "</div></td>" +
      "<td>#" + (c.cmc_rank == null ? "—" : c.cmc_rank) + "</td><td>" + fmtAge(c.date_added) + "</td><td>" + fmtUSD(q.price) + "</td>" +
      "<td>" + fmtUSD(q.market_cap) + "</td><td>" + fmtUSD(q.volume_24h) + "</td>" +
      "<td>" + (ratio == null ? "—" : ratio.toFixed(3)) + "</td>" +
      "<td>" + fmtPct(q.percent_change_7d) + "</td>" +
      '<td><span class="badge ' + VERDICT_CLASS[s.verdict] + '">' + (s.verdict === "nodata" ? "—" : s.score) + "</span></td></tr>";
  }).join("");
  $("new-listings-body").innerHTML = rows;
}

function renderWatchlist() {
  const el = $("watchlist");
  const items = [...state.watchlist].map(sym => {
    const c = state.results.find(r => r.symbol === sym) || snapshotCoin(sym);
    if (!c) return null;
    if (c.score == null) { const res = scoreCoin(c); c.score = res.score; c.verdict = res.verdict; c.reasons = res.reasons; }
    const label = c.verdict === "nodata" ? "—" : c.score + "/100";
    return '<div class="watch-item"><span><b>' + esc(c.symbol) + "</b> " + esc(t("score")) + " " + label + " " + verdictBadge(c.verdict) +
      '</span><button class="link-btn" data-watch="' + esc(sym) + '">' + esc(t("unstar")) + "</button></div>";
  }).filter(Boolean).join("");
  el.innerHTML = items || '<p class="muted">' + esc(t("watch_empty")) + "</p>";
}

function updateCalls() { $("api-calls").textContent = state.calls; }

function applyLang() {
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $("lang-toggle").textContent = state.lang === "en" ? "ID" : "EN";
  $("mode-badge").textContent = t(state.mode === "live" ? "mode_live" : "mode_snapshot");
  $("mode-badge").className = "mode-badge " + (state.mode === "live" ? "live" : "snapshot");
  $("snapshot-note").textContent = state.mode === "live"
    ? t("key_saved")
    : t("snapshot_note", { t: new Date(state.snapshot.captured_at).toLocaleString(state.lang === "id" ? "id-ID" : "en-GB") });
  $("run-scan").textContent = t("run_scan");
  renderListings();
  renderWatchlist();
  if (state.results.length) renderBoard();
}

function setMode(mode) {
  state.mode = mode;
  applyLang();
}

function buildReport(c) {
  const q = c.quote;
  const lines = [
    "AltGuard report — " + c.symbol + " (" + c.name + ")",
    "CMC rank: #" + (c.cmc_rank == null ? "—" : c.cmc_rank) + " | Listed: " + (c.date_added || "—"),
    "Score: " + (c.verdict === "nodata" ? "—" : c.score + "/100") + " — " + t("verdict_" + c.verdict),
    "Price: " + fmtUSD(q.price) + " | MCap: " + fmtUSD(q.market_cap) + " | FDV: " + fmtUSD(q.fully_diluted_market_cap) + " | Vol 24h: " + fmtUSD(q.volume_24h),
    "Chg 7d: " + fmtPct(q.percent_change_7d) + " | Chg 30d: " + fmtPct(q.percent_change_30d),
    "Circulating: " + fmtNum(c.circulating_supply, 0) + " / Total: " + fmtNum(c.total_supply, 0),
    "",
    "Reasons:",
  ];
  for (const r of (c.reasons || [])) lines.push("- " + t(r.k, { v: r.v }) + (r.d ? " (" + r.d + ")" : ""));
  lines.push("", "Market-data only — no holder, liquidity-lock or contract checks. Data by CoinMarketCap API. Not financial advice.");
  return lines.join("\n");
}

async function investigateLive(symbol) {
  const sym = symbol.toUpperCase();
  const qj = await apiGet("/cryptocurrency/quotes/latest?symbol=" + encodeURIComponent(sym) + "&convert=USD&aux=" + encodeURIComponent(AUX));
  const data = qj.data && qj.data[sym];
  if (!data) throw new Error("not found: " + sym);
  const c = normalizeListing(data);
  try {
    const ij = await apiGet("/cryptocurrency/info?symbol=" + encodeURIComponent(sym) + "&aux=logo,description,urls,tags,platform,date_added");
    const info = ij.data && Object.values(ij.data)[0];
    if (info) {
      c.logo = info.logo || null;
      c.description = info.description || null;
      const urls = info.urls || {};
      c.website = (urls.website && urls.website[0]) || null;
      if (info.tags) c.tags = info.tags;
    }
  } catch (e) { /* info is optional — quote is enough */ }
  return c;
}

/* ---------- Events ---------- */
function bind() {
  const themeBtn = $("theme-toggle");
  const syncThemeBtn = () => { themeBtn.textContent = document.documentElement.dataset.theme === "light" ? "Dark" : "Light"; };
  syncThemeBtn();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("altguard-theme", next); } catch (e) {}
    syncThemeBtn();
  });
  $("run-scan").addEventListener("click", runScan);
  $("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "id" : "en";
    localStorage.setItem("altguard-lang", state.lang);
    applyLang();
  });
  $("save-key").addEventListener("click", async () => {
    const v = $("api-key").value.trim();
    if (!v) { alert(t("key_need")); return; }
    state.key = v;
    localStorage.setItem("altguard-key", v);
    $("api-key").value = "";
    try {
      await apiGet("/cryptocurrency/quotes/latest?symbol=BTC&convert=USD");
      setMode("live");
      logLine(t("key_saved"), "log-done");
    } catch (e) {
      state.key = "";
      localStorage.removeItem("altguard-key");
      alert(e.message === "badkey" ? t("key_bad") : t("err_fetch") + " (" + e.message + ")");
    }
  });
  $("clear-key").addEventListener("click", () => {
    state.key = "";
    localStorage.removeItem("altguard-key");
    setMode("snapshot");
  });
  $("lookup-btn").addEventListener("click", async () => {
    const sym = $("lookup-input").value.trim().toUpperCase();
    if (!sym) return;
    const box = $("lookup-result");
    box.innerHTML = '<p class="muted">' + esc(t("log_lookup", { v: sym })) + "</p>";
    try {
      let c;
      if (state.mode === "live") c = await investigateLive(sym);
      else {
        c = snapshotCoin(sym);
        if (!c) { box.innerHTML = '<p class="muted">' + esc(t("err_not_found")) + "</p>"; return; }
      }
      const res = scoreCoin(c);
      c.score = res.score; c.verdict = res.verdict; c.reasons = res.reasons;
      box.innerHTML = coinCard(c);
    } catch (e) {
      box.innerHTML = '<p class="muted">' + esc(t("log_lookup_fail", { v: sym, e: e.message })) + "</p>";
    }
  });
  document.addEventListener("click", async (ev) => {
    const copyBtn = ev.target.closest("[data-copy]");
    if (copyBtn) {
      const sym = copyBtn.dataset.copy;
      const c = state.results.find(r => r.symbol === sym) || snapshotCoin(sym);
      if (c) {
        if (c.score == null) { const res = scoreCoin(c); c.score = res.score; c.verdict = res.verdict; c.reasons = res.reasons; }
        try { await navigator.clipboard.writeText(buildReport(c)); copyBtn.textContent = t("copied"); setTimeout(() => { copyBtn.textContent = t("copy_report"); }, 1500); } catch (e) { /* clipboard unavailable */ }
      }
      return;
    }
    const watchBtn = ev.target.closest("[data-watch]");
    if (watchBtn) {
      const sym = watchBtn.dataset.watch;
      if (state.watchlist.has(sym)) state.watchlist.delete(sym); else state.watchlist.add(sym);
      localStorage.setItem("altguard-watch", JSON.stringify([...state.watchlist]));
      renderWatchlist();
      if (state.results.length) renderBoard();
    }
  });
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  bind();
  if (state.key) setMode("live"); else setMode("snapshot");
  applyLang();
  renderListings();
  renderWatchlist();
  updateCalls();
});
