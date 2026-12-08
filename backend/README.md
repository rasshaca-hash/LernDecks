# Backend AI Schreibstudio (opsional)

Browser TIDAK menyimpan/mengirim API key. Browser hanya mengirim teks ke endpoint ini; key ada di server.

1. `cd backend/cloudflare-worker`
2. Edit `ALLOWED_ORIGIN` di `wrangler.toml` (domain situsmu, tanpa slash di akhir).
3. `npx wrangler login`
4. `npx wrangler secret put OPENAI_API_KEY`  (tempel key BARU; tersimpan di Cloudflare, bukan di repo)
5. `npx wrangler deploy` -> dapat URL `https://schreibstudio-ai.xxx.workers.dev`
6. Di `schreibstudio/index.html` isi `data-ai-endpoint="URL-worker-itu"` pada `<div class="ss-page ...">`.

Kalau `data-ai-endpoint` kosong atau server gagal, situs otomatis memakai pemeriksa Jerman lokal di browser (tanpa pesan eror).
