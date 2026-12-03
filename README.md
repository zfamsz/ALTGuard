# AltGuard — Altcoin Safety Agent (CoinMarketCap)

Agen AI yang memeriksa altcoin dari **data market CoinMarketCap** sebelum kamu masuk.
Saudara dari [TailGuard](https://github.com/zfamsz/tailguard) (yang pakai CoinGecko
onchain untuk token Solana baru). AltGuard pakai CoinMarketCap API v1 untuk
altcoin umum: market cap, volume, volatilitas, suplai, umur listing.

Author: **zfamsz** · License: MIT

## Jujur dulu: apa yang TIDAK bisa dicek

CoinMarketCap **tidak mempublikasikan** data holder, kunci likuiditas, atau
data kontrak. Jadi AltGuard **tidak bisa** memeriksa:

- konsentrasi holder / top holder
- liquidity lock
- risiko kontrak (mint, honeypot, dll)
- dompet tim / insider

Skor AltGuard hanya dari **data market**. Skor tinggi artinya data market-nya
kelihatan sehat — **bukan** berarti koinnya aman. Peringatan ini juga tampil
di aplikasi (banner "Market-data only").

## Cara pakai

1. Buka `index.html` di browser (atau serve folder ini).
2. Tanpa key: mode **SNAPSHOT DEMO** jalan dengan data contoh (11 altcoin).
3. Klik **Run agent scan** — agen memeriksa 3 listing terbaru + 3 koin
   teratas berdasarkan market cap, lalu menampilkan verdict board.
4. **Investigate any altcoin**: ketik simbol (mis. `LINK`) untuk memeriksa
   satu koin. Di mode snapshot hanya simbol yang ada di data contoh.
5. Bintang (★) untuk masuk watchlist. **Copy report** menyalin laporan teks.
6. Toggle **ID/EN** untuk bahasa Indonesia/Inggris.

## Mode live (BYOK)

1. Daftar key gratis di https://coinmarketcap.com/api/ (paket **Basic gratis**:
   15.000 call/bulan, 30/menit — jatah akun famsz).
2. Tempel key di panel "CoinMarketCap API key" → **Save key & go live**.
3. Key hanya tersimpan di `localStorage` browser ini, tidak dikirim ke mana
   pun kecuali `pro-api.coinmarketcap.com`. **Jangan pernah menempel key di
   chat, file, atau repo.**

Mode live memakai 2 call per scan + 1–2 call per lookup. Aplikasi menahan
jeda 2 detik antar call (batas 30/menit) dan menampilkan penghitung call sesi.

## Endpoint (terverifikasi dari dokumentasi resmi CMC)

Base: `https://pro-api.coinmarketcap.com/v1` · Header: `X-CMC_PRO_API_KEY`

| Endpoint | Dipakai untuk |
|---|---|
| `GET /v1/cryptocurrency/listings/latest?start&limit&convert=USD&sort=date_added&sort_dir=desc&aux=...` | 3 listing terbaru |
| `GET /v1/cryptocurrency/listings/latest?sort=market_cap&sort_dir=desc&aux=...` | 3 koin teratas by market cap |
| `GET /v1/cryptocurrency/quotes/latest?symbol=X&convert=USD&aux=...` | Lookup satu koin + validasi key (pakai `symbol=BTC`) |
| `GET /v1/cryptocurrency/info?symbol=X&aux=logo,description,urls,tags,platform,date_added` | Logo, deskripsi, website (lookup live) |

`aux` yang dipakai: `num_market_pairs,cmc_rank,date_added,tags,platform,max_supply,circulating_supply,total_supply,volume_7d,volume_30d`.
BTC/ETH dan stablecoin/wrapped (USDT/USDC/DAI/USDE/FDUSD/TUSD/USDP/PYUSD/
WBTC/stETH/weETH/WETH/cbETH) dikecualikan dari scan — ini alat vetting
altcoin, bukan top-10.

Catatan: preflight CORS ke `pro-api.coinmarketcap.com` mengembalikan
`Access-Control-Allow-Origin: *` dan mengizinkan header `X-CMC_PRO_API_KEY`,
jadi panggilan langsung dari browser bisa jalan (dicek 2 Des 2026).

## Aturan skor (0–100, transparan)

Mulai dari 100, tiap aturan mengurangi poin dan mencatat alasannya di kartu:

| Aturan | Pengurangan |
|---|---|
| Market cap < $1 jt / < $10 jt / < $50 jt / < $250 jt | −25 / −18 / −12 / −6 |
| Volume 24 jam = 0 | −20 |
| Volume < 0,1% dari market cap | −12 |
| Volume < 1% dari market cap | −4 |
| Volume > 5x / > 2x market cap (churn) | −12 / −8 |
| Ayunan 7/30 hari ≥ 80% / ≥ 50% / ≥ 30% / ≥ 15% | −20 / −14 / −8 / −3 |
| Turun ≥ 30% dalam 24 jam, atau naik ≥ 100% dalam 24 jam | −5 |
| Suplai beredar < 10% / < 25% / < 50% dari total | −15 / −10 / −5 |
| FDV > 5x market cap (overhang unlock) | −5 |
| Listing < 7 hari / < 30 hari / < 90 hari / < 1 tahun | −10 / −7 / −4 / −2 |
| Rank > 2000 / > 1000 / > 500 / > 200 | −10 / −7 / −4 / −2 |
| Market pair < 3 / < 10 | −5 / −2 |

Verdict: **≥ 70 SAFE**, **45–69 CAUTION**, **< 45 HIGH RISK**.
Koin tanpa data harga/market cap dan berumur < 30 hari → **NOT ENOUGH DATA**.
Koin tanpa volume sama sekali tidak pernah bisa SAFE (maksimal CAUTION).

## Data snapshot

`data/snapshot.json` berisi 11 altcoin contoh (SOL, LINK, UNI, ARB, ONDO,
KAITO, INIT, MOVE, BERA, SAHARA, plus 2 contoh listing kecil) dalam bentuk
respons `listings/latest` yang asli. Nilainya ilustrasi yang realistis untuk
demo, bukan tangkapan live — tertulis jelas di file dan di aplikasi.
Hasil scan snapshot: 3 SAFE, 1 CAUTION, 2 HIGH RISK.

## File

- `index.html` — struktur aplikasi
- `app.js` — logika (skor, API, i18n ID/EN, watchlist, copy report)
- `styles.css` — tema gelap
- `data/snapshot.json` — data contoh
- `tools/verify.mjs` — verifikasi headless Chrome (CDP): scan, lookup,
  watchlist, toggle bahasa, screenshot
- `verify-shot.png` — screenshot hasil verifikasi

## Verifikasi (2 Des 2026)

- `node --check app.js` — OK
- Verifikasi CDP (`tools/verify.mjs`): scan snapshot jalan, 6 kartu verdict
  (ZTR 21 HIGH RISK, SAHARA 44 HIGH RISK, INIT 52 CAUTION, SOL/LINK/UNI 97
  SAFE), lookup `LINK` → 97, watchlist jalan, toggle ID/EN jalan,
  **tanpa error console**.
- Tidak ada API key di file mana pun. Author/lisensi/pemilik: `zfamsz`.
- Belum di-deploy ke mana pun (lokal saja, sesuai instruksi).

## Yang masih butuh famsz

- **API key CMC gratis** untuk tes mode live dari HP: daftar di
  https://coinmarketcap.com/api/ (akun CMC sudah ada sejak 2021), lalu
  tempel key di aplikasi. Jangan kirim key lewat chat.
