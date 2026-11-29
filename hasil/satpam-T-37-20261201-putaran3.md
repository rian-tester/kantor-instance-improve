# Cek Satpam T-37 (late30_studio reels OpenGame), putaran 3 (naskah v3), 28/11/2026

Verdict: **LOLOS**. Naskah v3 beku.

## (a) Fakta demo vs README (WebFetch ulang raw README leigest519/OpenGame, 28/11)
- Enam demo ada: Marvel Avengers: Infinity Strike; Harry Potter: Arithmancy Academy; K.O.F: Celestial Showdown; Hajimi Defense; StarWars: Mandalorian Protocol; Squid Game: Red Light, Green Light. Judul tiga yang dipakai persis.
- Harry Potter: README "Cast spell cards by answering trivia correctly" cocok "duel kartu menjawab soal". K.O.F: "race to buzz in and answer physics questions" cocok "kuis tarung" (klip: soal gravitasi). Marvel: README hanya "beatdowns"; "platformer sisi" berasal dari klip (HUD, Thor, lompat), dan .md menyebut keterangan genre dari lembar kontak. Jujur, tidak menyesatkan.
- "from a single prompt": README "generated end-to-end by OpenGame from a single prompt". Cocok "dari satu prompt". Slide 7 menulis "(menurut README)".
- Catatan: fetch kali ini tidak menampilkan baris lisensi; Apache-2.0 dan 3,2k bintang sudah diverifikasi putaran 1 dari halaman repo dan tidak berubah di naskah. Tidak ada fakta baru.

## (b) IP dan kredit
- Tidak ada klaim resmi/berlisensi/berafiliasi; nama IP hanya sebagai "nama demo di README". Ya.
- Disclaimer "Nama dan karakter milik pemiliknya masing-masing; late30 tidak berafiliasi." ada di layar adegan 1, 7, 8, caption, dan kredit. Layak.
- Kredit "Demo: repo leigest519/OpenGame (Apache-2.0)" tidak mengklaim video berlisensi sendiri; catatan lisensi .md menyatakan video tidak punya lisensi terpisah, dasar = lisensi repo + keputusan owner 28/11 (risiko IP tetap). Jujur. Risiko IP tetap milik owner; sudah dicatat.

## (c) Perbaikan putaran 1-2 terbawa
Hook "Satu prompt, lalu AI membangun game ini." (7 kata) di VO/layar/caption 1; "Jadi awasi, dan coba di folder baru." tanpa klaim aman; kunci API "OpenAI atau penyedia yang kompatibel" + OPENAI_API_KEY di layar; tanpa "satu kalimat"; tanpa klaim sekali jadi/harga/terbaik/hasil Snake. Ya semua.

## (d) VO dan bahasa
`wc -w` vo.txt = 104 (cocok .md/JSON; 7+13+12+15+17+15+15+10 = 104, putaran 2 sudah dikoreksi). `python3 alat/cek-bahasa.py hasil/naskah-T-37-20261201-v3-vo.txt`: 0 temuan. Tes baca keras: lancar, register konsisten (kamu, tidak ada gaul campur). Adegan 7 "Tiga dari enam demo, dari satu prompt: platformer sisi, duel kartu menjawab soal, kuis tarung." jelas, sesuai README, tidak menjanjikan hasil mulus. Sedikit padat tapi tidak janggal. Target 41-44 dtk, batas 46 dtk, ukur dari audio jadi.

## (e) Klip dan tabel aset
Ketiga berkas ada di uploads (Marvel 10,07 MB, HP 3,09 MB, K.O.F 9,59 MB). Lembar kontak dibuka:
- Marvel (24 frame/7 dtk, ~0,3 dtk): 0-3 dtk gameplay Thor bersih, cocok hook. Awas: glitch transisi sekitar 3,5-3,8 dtk (frame pudar); potongan adegan 7 mulai 3,0 menyertakannya, mulai ~3,8 atau pangkas.
- HP (~0,45 dtk/frame): 5,6-8,2 dtk = kartu, gulungan soal logaritma, jawaban hijau. Cocok. Layar dialog pembuka dihindari. Ya.
- K.O.F (24 frame/10 dtk, ~0,42 dtk): 4-7,5 dtk = pilihan jawaban, kartu CORRECT, soal berikutnya (tekanan-volume). Cocok "kuis tarung"; adegan 7 menyebut "soal gravitasi, pilihan jawaban", soal kedua juga masuk jendela. Tidak menyesatkan, hanya perlu disesuaikan di kedit.
Tabel aset: status ADA + jalur + cadangan konsisten; adegan lain "belum dibuat" (dibuat sendiri), wajar.

## (f) Konsistensi
JSON naskah = vo.txt (identik); gabungan caption 1-8 = naskah; caption 8 = layar 8 = adegan 8 ("Follow atau repost postingan ini biar yang lain tau juga!"); tidak ada jalurB tersisa.

## SHA256 naskah beku (v3)
- hasil/naskah-T-37-20261201-v3.md: d3f68d973819d85bcacc5c420616b68c3ea854744ba84baa3717fb9d00789705
- hasil/naskah-T-37-20261201-v3.json: 5ffb3368ad4b6460819d4a92b4708342a0553a639117e8cc3fdd0947b1e9d58d
- hasil/naskah-T-37-20261201-v3-vo.txt: f848e895d8d48a17b9a919b53dc377dc6582a7ce309f0437662f69c28d148d8c
