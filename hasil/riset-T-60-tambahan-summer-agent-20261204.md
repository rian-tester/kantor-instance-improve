# Riset tambahan T-60: biaya Summer Agent, jalur prompt contoh, ruang disk, durasi build (04/12/2026)

Penggali sumber untuk Sari. Menjawab Satpam putaran 1 (B2, S1, S2, S4). Semua halaman dibuka lewat WebFetch tanggal akses **2026-12-04**. Alat fetch membatasi kutipan ±125 karakter per kutipan, jadi kalimat panjang dipotong (ditandai "..."). Kutipan di bawah adalah yang dikembalikan alat sebagai kutipan persis; yang hanya parafrase alat ditandai.

Riset dasar: `hasil/riset-T-60-summerengine-20261204.md`. Satpam: `hasil/satpam-T-60-20261213-putaran1.md`.

## Tabel jawaban

| # | Pertanyaan | Jawaban | Kalimat persis | URL | Status | Skor 1-5 |
|---|---|---|---|---|---|---|
| 1a | Apakah permintaan ke Summer Agent memakai kredit/kuota? | **Ya, memakai "AI usage" paket.** Docs pricing menyebut pemakaian AI terpakai saat memakai Summer Agent, termasuk chat dan pembuatan kode. Halaman situs juga: hosted AI = layanan berbayar Summer. | "AI usage is consumed when you use Summer Agent (chat, code generation, asset generation)" + "or cloud MCP tools like asset search." | https://docs.summerengine.com/essentials/pricing.md | DIBUKA | 5 |
| 1b | (pendukung) | Hosted AI berbayar | "Hosted AI, asset generation and cloud features are paid Summer services." | https://www.summerengine.com/claude-code-game-development.md | DIBUKA | 4 |
| 1c | (pendukung) | Yang dibayar hanya layanan hosted | "You pay only for hosted Summer services: Summer AI, asset generation and other cloud work." | https://docs.summerengine.com/knowledge-base/pricing.md | DIBUKA | 4 |
| 1d | Apa yang gratis di paket Free? (versi docs) | Kuota harian pesan AI hosted, jumlah tidak disebut, plus pembuatan aset terbatas. | Tabel, baris Free, kolom AI Usage: "A few hosted AI messages each day + limited AI asset creations" | https://docs.summerengine.com/essentials/pricing.md | DIBUKA | 5 |
| 1e | (versi docs lain, sama) | Sama | "no credit card. A few hosted AI messages each day and limited AI asset creations." | https://docs.summerengine.com/knowledge-base/pricing.md | DIBUKA | 4 |
| 1f | (versi docs quickstart agen) | Jumlah pesan harian tidak disebut | "Free accounts get a number of messages each day." | https://docs.summerengine.com/quickstarts/ai-game-dev.md | DIBUKA | 4 |
| 1g | Apa yang gratis di paket Free? (versi halaman pricing situs) | **Beda dengan docs:** kredit sambutan sekali $6 untuk hosted AI, tanpa kartu. Tidak menyebut kuota harian. | "$6 in one-time welcome credits for hosted AI" / "No credit card needed" / "Connect your engine with MCP for free" / "Use the editor to create and export games manually" | https://summerengine.com/pricing | DIBUKA | 4 |
| 1h | Yang gratis tanpa syarat | App + MCP lokal | "Yes. The app and local MCP are free. Paid plans from $20/mo raise hosted AI limits." | https://docs.summerengine.com/essentials/faq.md | DIBUKA | 5 |
| 1i | Bikin dan main game tanpa akun | Tanpa login untuk build/play manual; login perlu untuk aset AI, publish, API | "Building and playing games needs no sign-in. You need it for AI assets, publishing and the Summer API." | https://docs.summerengine.com/essentials/installation.md | DIBUKA | 4 |
| 1j | Kredit habis | Agen dapat error | "When credits run out, the agent gets the error `no_credits` with one link." | https://docs.summerengine.com/essentials/account-billing.md | DIBUKA | 3 (konteksnya agen yang disambungkan, bukan pasti Summer Agent) |
| 1k | Model premium | Minta izin dulu sebelum dipakai | "Premium models ask you before they are used." | https://docs.summerengine.com/quickstarts/ai-game-dev.md | DIBUKA | 3 |
| 2 | Prompt contoh "5 relik / penjaga batu" dipakai di jalur mana? | **Secara tata letak, contoh itu ditaruh langsung setelah kalimat jalur Sun Temple.** Kalimat Start empty dan Sun Temple ada di satu paragraf; blok kode contoh menyusul kalimat Sun Temple. Docs **tidak** menyatakan contoh itu khusus Sun Temple atau khusus Start empty (dicek 3x fetch, versi .md dan HTML). | "On **Start empty**, type what you want to play into **Describe the game you want to make…**." lalu "In the Sun Temple, type the next change into the chat. For example:" lalu "Make a third-person adventure in a desert ruin. I collect five glowing relics while stone guardians patrol. ..." | https://docs.summerengine.com/quickstarts/fresh-project.md dan https://docs.summerengine.com/quickstarts/fresh-project | DIBUKA | 4 (tata letak jelas, maksud penulis docs tidak tertulis) |
| 2b | (konteks Sun Temple) | Sun Temple = dunia jadi untuk di-remix | "a finished 3D world with lighting, characters and props that you remix into your own game" / "It downloads in the background, about 3.7 GB" / Start empty: "describe your game and Summer builds it from nothing." | https://docs.summerengine.com/quickstarts/fresh-project.md | DIBUKA | 5 |
| 3a | Ruang disk | Sekitar 2 GB untuk Summer, +3,7 GB kalau mulai dari Sun Temple | "About 2 GB for Summer, plus 3.7 GB if you start with the Sun Temple" | https://docs.summerengine.com/essentials/installation.md | DIBUKA | 5 |
| 3b | (quickstart) | "beberapa GB" | "You need:** a Windows 10 or newer PC, or a Mac with Apple silicon, and a few GB of free space." | https://docs.summerengine.com/quickstarts/fresh-project.md | DIBUKA | 4 |
| 3c | Ukuran unduhan 660 MB | Ukuran unduhan, bukan ruang terpakai. Halaman docs installation tidak menyebut ukuran unduhan. | "about 660 MB download (engine + bundled Git/runtime tools)" | https://raw.githubusercontent.com/SummerEngine/summer/main/README.md | DIBUKA (oleh riset dasar dan Satpam 04/12; tidak aku buka ulang di putaran ini) | 4 |
| 4 | Build/generasi pertama bisa beberapa menit? | Ada kalimatnya, **tapi hanya di bagian "Try a Web-only game on Windows 0.8.7"**, bukan di langkah utama "Describe your game". Untuk jalur utama durasi tidak disebut. | "The first build can take a few minutes." (di bawah judul "Try a Web-only game on Windows 0.8.7") | https://docs.summerengine.com/quickstarts/fresh-project.md | DIBUKA | 3 (konteks sempit) |

## Pertentangan sumber (tulis keduanya, jangan pilih salah satu)
- **Paket Free:** halaman pricing situs (https://summerengine.com/pricing) = "$6 in one-time welcome credits for hosted AI". Docs pricing + knowledge base (https://docs.summerengine.com/essentials/pricing.md, https://docs.summerengine.com/knowledge-base/pricing.md) = "A few hosted AI messages each day + limited AI asset creations". Tidak ada yang menyebut angka pesan harian.
- **Siapa yang makan kredit:** docs pricing = Summer Agent (chat, kode, aset) memakai AI usage. Halaman Claude Code situs = "Only asset generation draws on a Summer plan or top-up." Kalimat itu konteksnya jalur Claude Code (Claude dibayar ke Anthropic), jadi tidak membantah bahwa Summer Agent di aplikasi memakai kuota.
- Docs pricing juga menyebut paket "Basic" dengan $5 hosted AI usage (parafrase alat, tidak aku kutip persis); halaman pricing situs menampilkan Free/Pro/Pro+/Ultra. Jangan sebut Basic di video.

## Tidak ketemu
- Angka pasti pesan gratis per hari di paket Free.
- Berapa kuota/kredit yang habis untuk satu permintaan "bikin game" seperti contoh relik.
- Durasi build untuk jalur utama (Start empty / Sun Temple).
- Pernyataan eksplisit bahwa contoh relik khusus untuk Start empty.
- Isi jawaban FAQ di halaman pricing situs (alat cuma menampilkan pertanyaannya).

## Implikasi untuk naskah (usulan, Sari/Penulis yang memutuskan)
- B2 terjawab: agen bawaan aplikasi **memakai kuota AI hosted**. Free dapat jatah terbatas (docs: beberapa pesan per hari; situs: kredit sambutan $6 sekali). Jangan sebut $6 atau "gratis bikin game pakai agen".
- S1: contoh relik ditaruh docs setelah kalimat Sun Temple. Jangan bilang "dari proyek kosong, satu permintaan jadi game". Kalau owner merekam pakai Start empty, tulis itu sebagai pilihan rekaman tim, bukan klaim docs.
- S2: ganti "aplikasinya 660 MB" jadi "unduhan ±660 MB, butuh ruang ±2 GB (+3,7 GB kalau pakai Sun Temple)".
- S4: "beberapa menit" dari docs hanya untuk game Web-only; tetap pakai label "dipercepat" di rekaman, jangan kutip durasi.

## Usulan baris layar jujur, adegan biaya (pilih satu)
1. "Agen di aplikasi Summer pakai kuota AI. Paket gratis jatahnya terbatas, sisanya berbayar (docs Summer, 04/12/2026)"
2. "Chat ke agen Summer = pakai kuota AI berbayar. Gratis cuma jatah kecil. Cek summerengine.com/pricing"
3. "Aplikasi dan MCP lokal gratis. Agen AI dan bikin aset pakai kuota, paket berbayar mulai $20/bulan"

Label sumber kecil: "Sumber: docs.summerengine.com/essentials/pricing, summerengine.com/pricing (dibuka 04/12/2026)".

## Daftar halaman yang dibuka putaran ini (semua 2026-12-04, DIBUKA)
- https://summerengine.com/pricing
- https://docs.summerengine.com/llms.txt (indeks halaman)
- https://docs.summerengine.com/quickstarts/fresh-project.md (3x) dan https://docs.summerengine.com/quickstarts/fresh-project
- https://docs.summerengine.com/essentials/pricing.md (2x)
- https://docs.summerengine.com/knowledge-base/pricing.md
- https://docs.summerengine.com/essentials/faq.md
- https://docs.summerengine.com/essentials/account-billing.md
- https://docs.summerengine.com/quickstarts/ai-game-dev.md
- https://docs.summerengine.com/essentials/first-chat.md (tidak ada info biaya/jalur/durasi)
- https://docs.summerengine.com/essentials/installation.md
- https://www.summerengine.com/claude-code-game-development.md

Catatan: semua halaman dibaca lewat alat ringkas WebFetch; kutipan persis dibatasi ±125 karakter. Halaman docs tidak menampilkan tanggal terbit/perbarui.
