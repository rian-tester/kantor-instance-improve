import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28/T34/T38/T45), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-61 REELS autoaja.agency: Sam Walton, aturan 9 "kendalikan pengeluaran", buku kas SIMULASI untuk UMKM
 * (9:16, 1080x1920, 30 fps, tayang Sen 14/12/2026). Naskah beku: hasil/naskah-T-61-20261214-v2.md/.json (Satpam putaran 2 LOLOS DENGAN CATATAN).
 *
 * KONSEP: satu dunia "meja warung" navy (sistem desain autoaja, keluarga T34/T38/T45). Tujuh stasiun tersusun vertikal,
 * disambung kabel emas putus-putus, kamera pan antar stasiun (tanpa fade, tanpa cut). Metafora tunggal: buku kas.
 * Garis kosong buku kas di hook -> baris aturan di halaman resmi -> buku kas terisi -> kalkulator -> buku kas kosong milik penonton.
 *   S0 (A1, f0-140)    hook pertanyaan + foto Walton duotone/halftone di bingkai kertas (HANYA di sini, kredit tampil, tanpa distorsi,
 *                      tanpa miring, tidak sebingkai wordmark) + lima garis buku kas samar, satu garis emas berkedip, gunting menyusuri garis
 *   S1 (A2, f140-274)  tangkapan layar corporate.walmart.com, crop blok aturan 8-10 SAJA (lihat SHOT_KF), geser pelan dari aturan 8
 *                      ke aturan 9 + zoom, stabilo emas menyapu judul aturan 9, label sumber; kartu kutipan diketik per kata,
 *                      terjemahan sendiri, label tafsiran
 *   S2 (A3, f274-456)  kartu kutipan kedua diketik per kata + terjemahan + tiga tanda silang, garis naik (salah tapi pulih)
 *   S3 (A4+A5, f456-886) buku kas SIMULASI: lima baris diketik PER KARAKTER urutan acak, total berjalan, baris mengurut, persen muncul;
 *                      lalu gembok jatuh ke belanja barang + gaji, stabilo baris plastik, label contoh, label gaji/mutu, dua kantong plastik
 *   S4 (A6, f886-1003) baris plastik: Rp400.000 dicoret, Rp300.000 diketik; kalkulator diketik per tombol 100.000 x 12 = 1.200.000,
 *                      hasil tahan >= 2 dtk sambil kamera mendekat pelan (12 kotak bulan terisi, label muncul bertahap)
 *   S5 (A7, f1003-1105) buku kas kosong, pena menulis 1-5 di pinggir, satu baris distabilo, ikon simpan bergoyang
 *   S6 (A8, f1105-END) kamera mundur, maskot + wordmark teks + panel ajakan emas. Tanpa foto Walton, tanpa tangkapan layar.
 * WARNA: navy #14155E alas, emas #E8A33D aksen tunggal, navy2, putih, redup, kartu, kertas krem (kertas = benda di meja).
 * HURUF: Jakarta (judul/isi, lokal OFL), JetBrains Mono (angka uang/kalkulator), Kalam (angka tulisan tangan di A7). Semua lokal.
 * HOOK (f0): kalimat hook + "Sam Walton dari Walmart" + foto + kredit tampil sejak frame 0, tanpa logo/intro.
 * FRAME HERO: ~60 (hook + foto + kredit + chip tafsiran), ~235 (crop halaman resmi, aturan 9 distabilo, kutipan + terjemahan),
 *   ~630 (buku kas terurut lengkap, total + persen), ~870 (gembok + stabilo plastik + dua kantong + tiga label), ~985 (kalkulator hasil
 *   1.200.000 + label), ~1160 (penutup).
 * WAKTU: semua dari konten/fal/2026-12-04/suara-1796375481805-355828f5da6d-olah.mp3.kata.json (detik x 30).
 *   Awal adegan V = awal kalimat VO x 30 - 6. Pan kamera ~20 frame, mulai sedikit sebelum V.
 * TEKS: semua kalimat layar diambil dari props `layar` (= slide[].teks naskah .json beku) dan `caption` (kalimat VO naskah -vo.txt).
 *   Yang BUKAN dari props hanya: ikon/bentuk tanpa kata, angka berjalan menuju total naskah, kata "SIMULASI" (dipotong dari layar),
 *   "Rp300.000" dan "100.000 x 12 = 1.200.000" (ditulis persis di kolom Visual naskah adegan 6), angka 1-5 tulisan tangan (Visual adegan 7).
 * ATURAN: hanya useCurrentFrame/interpolate/spring, tanpa CSS animation, tanpa fal video, aset lewat staticFile.
 * AMAN HP: teks penting x 72-940 (kanan 140 px aman), konten stasiun berakhir <= y 1470, caption di atas zona bawah 330 px.
 */
loadFont({family: 'JBMono61', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam61', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9', tinta: '#4B4C8F'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono61, "DejaVu Sans Mono", monospace';
const K = 'Kalam61, cursive';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);
const S = (detik: number) => Math.round(detik * 30);
const fmtRp = (n: number) => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- waktu adegan (frame), dari kata.json: awal kalimat x 30 - 6 ----------
// A1 0 | A2 "Aturan" 4,88 | A3 "Menurut" 9,32 | A4 "Di" 15,40 | A5 "Tandai" 21,54 | A6 "Kalau" 29,72 | A7 "Malam" 33,62 | A8 "Follow" 37,02
const V = [0, 140, 274, 456, 640, 886, 1003, 1105];
const GAP = 1400;
const ANCHOR = 960;
const OFS = 520; // kamera y = stasiun*GAP + OFS -> tepi atas stasiun di layar y 440
const NS = 7;
const RENTANG: [number, number][] = [[0, 160], [120, 300], [262, 480], [440, 910], [868, 1040], [1000, 1130], [1090, 99999]];

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]; sumber?: string[]};

// ---------- kamera: [frame, y dunia, zoom, easing (1 = inout, 0 = linear)] ----------
type KF = [number, number, number, number];
const cy = (i: number) => i * GAP + OFS;
const buatKF = (END: number): KF[] => [
  [0, cy(0), 1.0, 0], [126, cy(0), 1.04, 0],
  [146, cy(1), 1.0, 1], [270, cy(1), 1.02, 0],
  [290, cy(2), 1.0, 1], [452, cy(2), 1.03, 0],
  [472, cy(3), 1.0, 1], [880, cy(3), 1.02, 0],
  [900, cy(4), 1.0, 1], [948, cy(4), 1.0, 0], [1010, cy(4), 1.05, 0],
  [1030, cy(5), 1.0, 1], [1100, cy(5), 1.03, 0],
  [1122, cy(6), 1.12, 1], [Math.max(END, 1123), cy(6), 0.92, 0],
];
const kamera = (frame: number, END: number) => {
  const ks = buatKF(END);
  let i = 0;
  while (i < ks.length - 2 && frame >= ks[i + 1][0]) i++;
  const a = ks[i];
  const b = ks[i + 1];
  const p0 = Math.min(1, Math.max(0, (frame - a[0]) / (b[0] - a[0])));
  const p = b[3] ? inout(p0) : p0;
  return {y: lerp(a[1], b[1], p), s: lerp(a[2], b[2], p)};
};

// ---------- komponen kecil ----------
const Kursor: React.FC<{h: number; on: boolean}> = ({h, on}) => (
  <span style={{display: 'inline-block', width: 5, height: h, marginLeft: 3, background: A.emas, verticalAlign: 'middle', opacity: on ? 1 : 0}} />
);
// teks "Label: isi" -> label berwarna emas
const Berlabel: React.FC<{text: string; warnaLabel?: string}> = ({text, warnaLabel = A.emas}) => {
  const i = text.indexOf(': ');
  if (i < 0) return <>{text}</>;
  return <><span style={{color: warnaLabel, fontWeight: 800}}>{text.slice(0, i + 1)}</span>{text.slice(i + 1)}</>;
};
const Gembok: React.FC<{size?: number}> = ({size = 56}) => (
  <svg width={size} height={size} viewBox="0 0 56 56"><path d="M16 26 V18 a12 12 0 0 1 24 0 V26" fill="none" stroke={A.emas} strokeWidth={6} strokeLinecap="round" /><rect x={8} y={24} width={40} height={28} rx={7} fill={A.emas} stroke={A.navy} strokeWidth={3} /><circle cx={28} cy={36} r={4} fill={A.navy} /><rect x={26} y={37} width={4} height={9} rx={2} fill={A.navy} /></svg>
);
const Silang: React.FC<{size?: number}> = ({size = 64}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><circle cx={45} cy={45} r={40} fill={A.navy} stroke={A.redup} strokeWidth={6} /><path d="M28 28 L62 62 M62 28 L28 62" fill="none" stroke={A.redup} strokeWidth={10} strokeLinecap="round" /></svg>
);
const Ceklis: React.FC<{p: number; size?: number}> = ({p, size = 80}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><circle cx={45} cy={45} r={42} fill={A.navy} stroke={A.emas} strokeWidth={6} /><path d="M22 48 L38 64 L70 24" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - p)} /></svg>
);
const Simpan: React.FC<{size?: number}> = ({size = 64}) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 64 80"><path d="M8 6 H56 V74 L32 56 L8 74 Z" fill={A.emas} stroke={A.putih} strokeWidth={4} strokeLinejoin="round" /></svg>
);

// kata muncul satu per satu (diketik per kata) + kursor emas
const KataKetik: React.FC<{f: number; text: string; t0: number; step: number; size: number; warna: string; jarak?: number}> = ({f, text, t0, step, size, warna, jarak = 12}) => {
  const kata = text.split(' ').filter(Boolean);
  const aktif = Math.floor((f - t0) / step);
  const selesai = f >= t0 + kata.length * step + 12;
  return <div style={{fontFamily: J, fontWeight: 800, fontSize: size, lineHeight: `${Math.round(size * 1.27)}px`, color: warna}}>
    {kata.map((w, k) => {
      const a = t0 + k * step;
      const op = pr(f, a, a + 4);
      const kur = !selesai && k === aktif && Math.floor(f / 5) % 2 === 0;
      return <span key={k} style={{position: 'relative', display: 'inline-block', marginRight: jarak, opacity: f < a - 1 ? 0 : op, transform: `translateY(${(1 - op) * 12}px)`}}>
        {w}
        <span style={{position: 'absolute', right: -9, top: Math.round(size * 0.18), width: 5, height: Math.round(size * 1.0), background: A.emas, opacity: kur ? 1 : 0}} />
      </span>;
    })}
  </div>;
};

// ---------- S0 / A1: foto Walton duotone + halftone di bingkai kertas, garis buku kas kosong ----------
// Foto 768x960 (domain publik). Crop wajah: sumber x150-690, y190-865 (rasio 4:5 = rasio asli), skala seragam 0,8037 -> kotak 434x543.
const FOTO_SKALA = 434 / 540;
const Hook: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const z = 1 + 0.06 * pr(f, 0, 140, lin);
  const sweep = pr(f, 12, 70, lin);
  const garis = 0.35 + 0.65 * pr(f, 0, 14, lin);
  const kedip = Math.floor(f / 8) % 2 === 0;
  const chip = sp(f, 40, 12);
  const gun = pr(f, 82, 124, inout); // VO "dipotong" 2,74 dtk
  const bob = Math.sin(f / 16) * 3;
  const asal = `${Math.round((390 - 150) * FOTO_SKALA)}px ${Math.round((470 - 190) * FOTO_SKALA)}px`;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <div style={{position: 'absolute', left: 72, top: 80 + bob, width: 470, height: 579, background: A.kertas, boxSizing: 'border-box', padding: 18, boxShadow: '0 20px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'relative', width: 434, height: 543, overflow: 'hidden', isolation: 'isolate', background: A.navy}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 434, height: 543, transform: `scale(${z})`, transformOrigin: asal}}>
          <Img src={staticFile('T61/sam-walton-1992.jpg')} style={{position: 'absolute', left: -150 * FOTO_SKALA, top: -190 * FOTO_SKALA, width: 768 * FOTO_SKALA, height: 960 * FOTO_SKALA, filter: 'grayscale(1) contrast(1.18)'}} />
        </div>
        <div style={{position: 'absolute', inset: 0, background: A.emas, mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', inset: 0, background: A.navy, mixBlendMode: 'lighten'}} />
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(20,21,94,0.55) 1.3px, transparent 1.8px)', backgroundSize: '7px 7px', opacity: 0.45}} />
        <div style={{position: 'absolute', left: -140 + sweep * 720, top: 0, width: 110, height: 543, background: 'linear-gradient(90deg, rgba(232,163,61,0), rgba(255,255,255,0.32), rgba(232,163,61,0))', opacity: sweep > 0 && sweep < 1 ? 1 : 0}} />
      </div>
    </div>
    {/* lima garis buku kas kosong */}
    <div style={{position: 'absolute', left: 572, top: 80 - bob, width: 368, height: 579, background: A.kertas, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: garis}}>
      <div style={{position: 'absolute', left: 30, top: 34, width: 120, height: 10, borderRadius: 5, background: A.emas}} />
      {[0, 1, 2, 3, 4].map((k) => {
        const y = 120 + k * 100;
        const emas = k === 2;
        return <div key={k} style={{position: 'absolute', left: 30, top: y, width: 308, height: emas ? 6 : 4, borderRadius: 3, background: emas && kedip ? A.emas : 'rgba(20,21,94,0.25)'}} />;
      })}
      {/* garis potong + gunting menyusuri garis emas */}
      <div style={{position: 'absolute', left: 30, top: 300, width: 308 * gun, height: 0, borderTop: `4px dashed ${A.navy2}`}} />
      <div style={{position: 'absolute', left: 14 + gun * 290, top: 282, opacity: pr(f, 78, 86), transform: `rotate(${Math.sin(f / 2.2) * 8 * (gun > 0 && gun < 1 ? 1 : 0)}deg)`}}>
        <svg width={64} height={44} viewBox="0 0 64 44"><circle cx={12} cy={10} r={8} fill="none" stroke={A.navy} strokeWidth={4} /><circle cx={12} cy={34} r={8} fill="none" stroke={A.navy} strokeWidth={4} /><path d="M19 14 L60 30 M19 30 L60 14" stroke={A.navy} strokeWidth={4} strokeLinecap="round" /></svg>
      </div>
    </div>
    {/* kredit foto: wajib tampil, di bawah bingkai, terpisah dari wordmark */}
    <div style={{position: 'absolute', left: 72, top: 684, width: 868, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '36px', color: A.redup}}>{L[3]}</div>
    <div style={{position: 'absolute', left: 72, top: 784, padding: '10px 24px', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.putih, opacity: Math.min(1, chip * 1.5), transform: `scale(${0.8 + 0.2 * chip})`, transformOrigin: '0 50%'}}>{L[2]}</div>
  </div>;
};

// ---------- S1 / A2: tangkapan layar halaman resmi (crop blok aturan 8-10) ----------
// Berkas: video/public/T61/walmart-aturan-9-layar.webp, lebar dianggap 1555 px (tinggi auto, tanpa distorsi).
// Koordinat sumber (px): judul aturan 8 y~1376, judul aturan 9 x380-713 y~1454-1472, paragraf aturan 9 y~1477-1515,
// judul aturan 10 y~1544. Batas yang TIDAK boleh terlihat: paragraf aturan 7 (<=1340), tautan buku (>=1630), footer/logo/harga WMT (>=1690),
// foto atas (230-675). Viewport 840x280. Kamera di dalam tangkapan: [frame, cx, cy, skala]
//   s1,8 @ (560,1424): tampak x327-793, y1346-1502 | s2,4 @ (548,1484): tampak x373-723, y1426-1542 | s2,46: x377-719, y1427-1541
const SHOT_W = 1555;
const VW = 840;
const VH = 280;
const SHOT_KF: [number, number, number, number][] = [[140, 560, 1424, 1.8], [152, 560, 1424, 1.8], [198, 548, 1484, 2.4], [272, 548, 1484, 2.46]];
const shotKam = (f: number) => {
  let i = 0;
  while (i < SHOT_KF.length - 2 && f >= SHOT_KF[i + 1][0]) i++;
  const a = SHOT_KF[i];
  const b = SHOT_KF[i + 1];
  const p0 = Math.min(1, Math.max(0, (f - a[0]) / (b[0] - a[0])));
  const p = i === 1 ? inout(p0) : p0;
  return {x: lerp(a[1], b[1], p), y: lerp(a[2], b[2], p), s: lerp(a[3], b[3], p)};
};
const STABILO = {left: 376, top: 1452, width: 342, height: 24}; // judul "9. Control your expenses better than your competition"
const Halaman: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const k = shotKam(f);
  const tx = VW / 2 - k.x * k.s;
  const ty = VH / 2 - k.y * k.s;
  const st = pr(f, 198, 226, lin); // VO "kendalikan" 6,54 dtk
  const redam = pr(f, 200, 216);
  const lbl = pr(f, 150, 162);
  const terj = pr(f, 222, 234);
  const tafs = sp(f, 240, 12);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <div style={{position: 'absolute', left: 72, top: 0, width: 868, height: 308, boxSizing: 'border-box', padding: 14, background: A.kertas, boxShadow: '0 20px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'absolute', left: 40, top: -14, width: 90, height: 30, background: A.emas, opacity: 0.85, transform: 'rotate(-6deg)'}} />
      <div style={{position: 'absolute', right: 40, top: -14, width: 90, height: 30, background: A.emas, opacity: 0.85, transform: 'rotate(5deg)'}} />
      <div style={{position: 'relative', width: VW, height: VH, overflow: 'hidden', background: '#FFFFFF'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: SHOT_W, height: 2000, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${k.s})`}}>
          <Img src={staticFile('T61/walmart-aturan-9-layar.webp')} style={{position: 'absolute', left: 0, top: 0, width: SHOT_W}} />
          <div style={{position: 'absolute', left: STABILO.left, top: STABILO.top, width: STABILO.width, height: STABILO.height, background: A.emas, opacity: 0.72, mixBlendMode: 'multiply', borderRadius: 4, transformOrigin: '0 50%', transform: `scaleX(${st})`}} />
          {/* aturan 8 dan 10 diredam (bukan disorot) supaya mata ke aturan 9 */}
          <div style={{position: 'absolute', left: 0, top: 1300, width: SHOT_W, height: 146, background: '#FFFFFF', opacity: 0.55 * redam}} />
          <div style={{position: 'absolute', left: 0, top: 1522, width: SHOT_W, height: 130, background: '#FFFFFF', opacity: 0.55 * redam}} />
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 72, top: 322, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '36px', color: A.redup, opacity: lbl}}>{L[4]}</div>
    <div style={{position: 'absolute', left: 72, top: 380, width: 868, boxSizing: 'border-box', padding: '22px 30px', background: A.kertas, borderRadius: 22, boxShadow: '0 16px 0 rgba(0,0,0,0.28)', opacity: pr(f, 198, 206)}}>
      <KataKetik f={f} text={L[1]} t0={200} step={3} size={42} warna={A.navy} />
    </div>
    <div style={{position: 'absolute', left: 72, top: 566, width: 868, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '43px', color: A.putih, opacity: terj, transform: `translateY(${(1 - terj) * 20}px)`}}><Berlabel text={L[2]} /></div>
    <div style={{position: 'absolute', left: 72, top: 676, maxWidth: 868, boxSizing: 'border-box', padding: '10px 24px', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '39px', color: A.putih, opacity: Math.min(1, tafs * 1.5), transform: `scale(${0.85 + 0.15 * tafs})`, transformOrigin: '0 50%'}}>{L[3]}</div>
  </div>;
};

// ---------- S2 / A3: kartu kutipan kedua + salah tapi pulih ----------
const Pulih: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const src = pr(f, 300, 312);
  const terj = pr(f, 335, 347);
  const turun = pr(f, 380, 412, lin);
  const naik = pr(f, 413, 445, inout);
  const X = [[220, 130, 387], [420, 180, 399], [620, 230, 411]];
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <div style={{position: 'absolute', left: 72, top: 0, width: 868, boxSizing: 'border-box', padding: '28px 34px 22px 34px', background: A.kertas, borderRadius: 24, boxShadow: '0 18px 0 rgba(0,0,0,0.28)', opacity: pr(f, 280, 290)}}>
      <KataKetik f={f} text={L[0]} t0={284} step={3} size={42} warna={A.navy} />
      <div style={{marginTop: 12, fontFamily: J, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: A.tinta, opacity: src}}>{L[3]}</div>
    </div>
    <div style={{position: 'absolute', left: 72, top: 318, width: 868, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '43px', color: A.putih, opacity: terj, transform: `translateY(${(1 - terj) * 20}px)`}}><Berlabel text={L[1]} /></div>
    <svg width={868} height={300} viewBox="0 0 868 300" style={{position: 'absolute', left: 72, top: 440, overflow: 'visible'}}>
      <path d="M40 70 L220 130 L300 105 L420 180 L500 155 L620 230" fill="none" stroke={A.redup} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - turun} />
      <path d="M620 230 L700 160 L760 120 L830 40" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - naik} />
      <path d="M800 36 L834 36 L834 70" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={pr(f, 443, 449)} />
    </svg>
    {X.map(([x, y, t0], i) => {
      const p = sp(f, t0, 10);
      return <div key={i} style={{position: 'absolute', left: 72 + x - 32, top: 440 + y - 32, opacity: Math.min(1, p * 1.6), transform: `scale(${0.4 + 0.6 * p})`}}><Silang size={64} /></div>;
    })}
  </div>;
};

// ---------- S3 / A4 + A5: buku kas SIMULASI ----------
type Pos = {nama: string; rp: string; pct: string; nilai: number};
const urai = (s: string): Pos => {
  const m = s.match(/^(.*?)\s+(Rp[\d.]+)(?:\s+\((\d+%)\))?$/);
  return m ? {nama: m[1], rp: m[2], pct: m[3] ? `(${m[3]})` : '', nilai: Number(m[2].replace(/\D/g, ''))} : {nama: s, rp: '', pct: '', nilai: 0};
};
const ORD = [3, 0, 4, 1, 2]; // urutan ketik acak: listrik, belanja, plastik, gaji, sewa (slot awal = urutan ketik)
const RS = [466, 480, 494, 508, 522]; // awal ketik tiap slot
const CPF = 1.4; // karakter per frame
const SORT = [552, 576]; // baris mengurut (VO "belanja barang" 18,5 dtk)
const PT = [576, 584, 592, 600, S(20.66)]; // persen muncul; 4% pas VO "empat persen"
const LOCK = [660, 669]; // gembok jatuh ke belanja barang dan gaji (sebelum plastik dipilih)
const STAB = [S(23.1), S(23.1) + 15]; // stabilo plastik, VO "plastik"
const SLOT_A = S(23.9); // "Contoh: ..." (VO "Memang terkecil")
const SLOT_B = S(26.5); // "Gaji dan mutu ..." (VO "gaji atau mutu")
const SLOT_C = S(27.84); // "Ukurannya pas atau kebesaran?" + kantong
const ROW_TOP = 64;
const PITCH = 84;
const slotY = (k: number) => ROW_TOP + k * PITCH;
const Kantong: React.FC<{w: number; h: number; p: number; isi: number}> = ({w, h, p, isi}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{overflow: 'visible'}}>
    <path d={`M${w * 0.3} ${h * 0.2} Q${w * 0.3} 2 ${w * 0.42} 2 Q${w * 0.5} 2 ${w * 0.5} ${h * 0.2} M${w * 0.5} ${h * 0.2} Q${w * 0.5} 2 ${w * 0.6} 2 Q${w * 0.72} 2 ${w * 0.72} ${h * 0.2}`} fill="none" stroke={A.redup} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    <path d={`M4 ${h * 0.2} H${w - 4} L${w - 12} ${h - 4} H12 Z`} fill="rgba(201,203,239,0.08)" stroke={A.redup} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    <rect x={w / 2 - 28} y={h - 4 - 44 * isi} width={56} height={40} rx={6} fill={A.emas} opacity={isi > 0 ? 1 : 0} />
  </svg>
);
const BukuKas: React.FC<{f: number; L3: string[]; L4: string[]}> = ({f, L3, L4}) => {
  const P = L3.slice(1, 6).map(urai);
  const tot = urai(L3[6]);
  const sim = L3[0].split(':')[0];
  const sortP = pr(f, SORT[0], SORT[1], inout);
  const kedip = Math.floor(f / 6) % 2 === 0;
  const done = P.map((r, i) => RS[ORD.indexOf(i)] + Math.ceil((r.nama.length + r.rp.length) / CPF));
  const jalan = P.reduce((acc, r, i) => acc + r.nilai * pr(f, done[i], done[i] + 8, lin), 0);
  const totSelesai = f >= Math.max(...done) + 8;
  const stab = pr(f, STAB[0], STAB[1], lin);
  const denyut = (t0: number) => (f >= t0 && f < t0 + 16 ? Math.sin(((f - t0) / 16) * Math.PI) : 0);
  const a = sp(f, SLOT_A, 12);
  const b = sp(f, SLOT_B, 12);
  const c = pr(f, SLOT_C, SLOT_C + 12);
  const kant1 = pr(f, SLOT_C, SLOT_C + 15, lin);
  const kant2 = pr(f, SLOT_C + 12, SLOT_C + 27, lin);
  const isi = sp(f, SLOT_C + 30, 10);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <div style={{position: 'absolute', left: 72, top: 0, width: 868, height: 630, background: A.kertas, borderRadius: 18, boxShadow: '0 18px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'absolute', left: 28, top: 26, width: 220, height: 10, borderRadius: 5, background: A.emas}} />
      <div style={{position: 'absolute', right: 24, top: 12, padding: '2px 16px', border: `3px solid ${A.emas}`, borderRadius: 10, background: A.navy, fontFamily: J, fontWeight: 800, fontSize: 28, lineHeight: '36px', color: A.emas}}>{sim}</div>
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{position: 'absolute', left: 28, top: slotY(k) + PITCH - 8, width: 812, height: 0, borderTop: '3px dashed rgba(20,21,94,0.18)'}} />)}
      {/* stabilo baris plastik (baris ke-5 setelah urut) */}
      <div style={{position: 'absolute', left: 16, top: slotY(4) + 6, width: 752, height: 64, background: A.emas, opacity: 0.6, borderRadius: 8, transformOrigin: '0 50%', transform: `scaleX(${stab})`}} />
      {P.map((r, i) => {
        const k = ORD.indexOf(i);
        const t0 = RS[k];
        if (f < t0) return null;
        const full = r.nama + r.rp;
        const n = Math.max(0, Math.min(full.length, Math.floor((f - t0) * CPF)));
        const nama = full.slice(0, Math.min(n, r.nama.length));
        const rp = n > r.nama.length ? full.slice(r.nama.length, n) : '';
        const ketik = n < full.length;
        const y = lerp(slotY(k), slotY(i), sortP);
        const geser = Math.sin(sortP * Math.PI) * (slotY(i) < slotY(k) ? 26 : -10);
        const pp = sp(f, PT[i], 11);
        const pulsa = i === 4 ? denyut(PT[4]) : 0;
        return <div key={i} style={{position: 'absolute', left: 28 + geser, top: y, width: 812, height: 76, display: 'flex', alignItems: 'center'}}>
          <div style={{width: 402, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy, whiteSpace: 'pre'}}>{nama}{ketik && n <= r.nama.length ? <Kursor h={36} on={kedip} /> : null}</div>
          <div style={{width: 240, fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy2, whiteSpace: 'pre'}}>{rp}{ketik && n > r.nama.length ? <Kursor h={36} on={kedip} /> : null}</div>
          <div style={{width: 110, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '40px', color: A.navy, opacity: f >= PT[i] ? Math.min(1, pp * 1.5) : 0, transform: `scale(${0.6 + 0.4 * pp + 0.25 * pulsa})`, transformOrigin: '0 50%'}}>{r.pct}</div>
        </div>;
      })}
      {/* gembok: belanja barang (baris 1) dan gaji (baris 2) */}
      {LOCK.map((t0, i) => {
        const p = sp(f, t0, 9);
        if (f < t0) return null;
        const pulsa = denyut(SLOT_B);
        return <div key={i} style={{position: 'absolute', left: 776, top: slotY(i) + 10 - (1 - p) * 90, opacity: Math.min(1, p * 2), transform: `scale(${1 + 0.2 * pulsa})`}}><Gembok size={56} /></div>;
      })}
      <div style={{position: 'absolute', left: 28, top: 492, width: 812, height: 0, borderTop: `4px solid ${A.navy}`, opacity: pr(f, 470, 480)}} />
      <div style={{position: 'absolute', left: 28, top: 502, width: 812, height: 60, display: 'flex', alignItems: 'center', opacity: pr(f, 470, 480)}}>
        <div style={{width: 402, fontFamily: J, fontWeight: 800, fontSize: 38, lineHeight: '48px', color: A.navy}}>{tot.nama}</div>
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 38, lineHeight: '48px', color: A.navy, transform: `scale(${1 + 0.12 * denyut(Math.max(...done) + 8)})`, transformOrigin: '0 50%'}}>{totSelesai ? tot.rp : fmtRp(jalan)}</div>
      </div>
      <div style={{position: 'absolute', left: 28, top: 582, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '34px', color: A.tinta, opacity: pr(f, 476, 490)}}>{L3[7]}</div>
    </div>
    {/* A5: tiga label bertahap di bawah buku kas */}
    <div style={{position: 'absolute', left: 72, top: 650, maxWidth: 868, boxSizing: 'border-box', padding: '10px 22px', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: A.putih, opacity: f >= SLOT_A ? Math.min(1, a * 1.5) : 0, transform: `translateY(${(1 - a) * 24}px)`}}><Berlabel text={L4[2]} /></div>
    <div style={{position: 'absolute', left: 72, top: 778, width: 868, display: 'flex', alignItems: 'center', opacity: f >= SLOT_B ? Math.min(1, b * 1.5) : 0, transform: `translateY(${(1 - b) * 24}px)`}}>
      <Gembok size={52} />
      <div style={{marginLeft: 16, flex: 1, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.putih}}>{L4[4]}</div>
    </div>
    <div style={{position: 'absolute', left: 72, top: 900, width: 480, fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '50px', color: A.emas, opacity: c, transform: `translateX(${(1 - c) * -24}px)`}}>{L4[3]}</div>
    <div style={{position: 'absolute', left: 590, top: 860, transform: `rotate(${Math.sin(f / 7) * 2 * kant1}deg)`, transformOrigin: '50% 100%'}}><Kantong w={170} h={150} p={kant1} isi={isi} /></div>
    <div style={{position: 'absolute', left: 790, top: 920, transform: `rotate(${Math.sin(f / 7 + 1) * 2 * kant2}deg)`, transformOrigin: '50% 100%'}}><Kantong w={100} h={90} p={kant2} isi={isi} /></div>
  </div>;
};

// ---------- S4 / A6: coretan + kalkulator per tombol ----------
// Angka di bawah ditulis persis di kolom Visual naskah adegan 6 ("Rp300.000 diketik", "100.000 x 12 = 1.200.000").
const BARU = 'Rp300.000';
const EKSPR = '100.000 × 12 =';
const HASIL = '1.200.000';
const T_CORET = [898, 912]; // VO "plastiknya turun" 29,94-30,58
const T_BARU = 914;
const T_KALK = 918; // 2 frame per karakter
const T_HASIL = 948; // hasil tahan sampai pan 1010 (>= 2 dtk), kamera zoom 1,00 -> 1,05
const TOMBOL = [['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '−'], ['C', '0', '=', '+']];
const Kalkulator: React.FC<{f: number; L3: string[]; L5: string[]}> = ({f, L3, L5}) => {
  const pl = urai(L3[5]);
  const coret = pr(f, T_CORET[0], T_CORET[1], lin);
  const nb = Math.max(0, Math.min(BARU.length, Math.floor((f - T_BARU) / 2)));
  const ne = Math.max(0, Math.min(EKSPR.length, Math.floor((f - T_KALK) / 2)));
  const tekan = ne > 0 && ne <= EKSPR.length && f < T_KALK + EKSPR.length * 2 + 2 ? EKSPR[ne - 1] : '';
  const tTekan = T_KALK + (ne - 1) * 2;
  const hp = sp(f, T_HASIL, 10);
  const kedip = Math.floor(f / 6) % 2 === 0;
  const r1 = sp(f, 962, 12);
  const r2 = sp(f, 978, 12);
  const r3 = pr(f, 990, 1002);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <div style={{position: 'absolute', left: 72, top: 0, width: 848, height: 100, background: A.kertas, borderRadius: 16, boxShadow: '0 14px 0 rgba(0,0,0,0.28)', display: 'flex', alignItems: 'center'}}>
      <div style={{position: 'absolute', left: 28, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy}}>{pl.nama}</div>
      <div style={{position: 'absolute', left: 430, fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy2, opacity: 1 - 0.45 * coret}}>
        {pl.rp}
        <div style={{position: 'absolute', left: -6, top: 20, width: (pl.rp.length * 20.4 + 12) * coret, height: 6, borderRadius: 3, background: A.emas}} />
      </div>
      <div style={{position: 'absolute', left: 646, fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy, whiteSpace: 'pre'}}>{BARU.slice(0, nb)}{f >= T_BARU && nb < BARU.length ? <Kursor h={34} on={kedip} /> : null}</div>
    </div>
    {/* kalkulator */}
    <div style={{position: 'absolute', left: 72, top: 140, width: 470, height: 590, borderRadius: 34, background: A.navy2, border: `4px solid ${A.redup}`, boxShadow: '0 18px 0 rgba(0,0,0,0.3)', opacity: pr(f, 886, 900)}}>
      <div style={{position: 'absolute', left: 22, top: 22, width: 418, height: 150, borderRadius: 18, background: A.kertas, boxSizing: 'border-box', padding: '14px 20px', textAlign: 'right'}}>
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: A.tinta, whiteSpace: 'pre', minHeight: 42}}>{EKSPR.slice(0, ne)}{f >= T_KALK && ne < EKSPR.length ? <Kursor h={32} on={kedip} /> : null}</div>
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 56, lineHeight: '66px', color: A.navy, opacity: f >= T_HASIL ? Math.min(1, hp * 1.5) : 0, transform: `scale(${0.7 + 0.3 * hp})`, transformOrigin: '100% 50%'}}>{HASIL}</div>
      </div>
      {TOMBOL.map((baris, r) => baris.map((t, c) => {
        const aktif = t === tekan && f - tTekan < 2 ? 1 : 0;
        const hasilKedip = t === '=' && f >= T_HASIL && f < T_HASIL + 4 ? 1 : 0;
        const on = Math.max(aktif, hasilKedip);
        return <div key={`${r}-${c}`} style={{position: 'absolute', left: 22 + c * 108, top: 196 + r * 94, width: 96, height: 80, borderRadius: 16, background: on ? A.emas : A.kartu, border: `3px solid ${on ? A.putih : 'rgba(201,203,239,0.35)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: M, fontWeight: 700, fontSize: 36, color: on ? A.navy : A.putih, transform: `translateY(${on * 4}px)`}}>{t}</div>;
      }))}
    </div>
    {/* 12 kotak bulan terisi satu-satu (x 12) */}
    {Array.from({length: 12}).map((_, i) => {
      const p = sp(f, T_HASIL + 6 + i * 2, 12);
      return <div key={i} style={{position: 'absolute', left: 580 + (i % 3) * 112, top: 200 + Math.floor(i / 3) * 112, width: 92, height: 92, borderRadius: 16, border: `3px solid ${A.redup}`, boxSizing: 'border-box', background: f >= T_HASIL + 6 + i * 2 ? A.emas : 'transparent', opacity: 0.4 + 0.6 * Math.min(1, p), transform: `scale(${0.8 + 0.2 * Math.min(1, p)})`}}>
        <div style={{position: 'absolute', left: 30, top: 30, width: 26, height: 26, borderRadius: 13, background: A.navy, opacity: f >= T_HASIL + 6 + i * 2 ? 1 : 0.25}} />
      </div>;
    })}
    <div style={{position: 'absolute', left: 72, top: 760, width: 848, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '54px', color: A.putih, opacity: f >= 962 ? Math.min(1, r1 * 1.5) : 0, transform: `translateY(${(1 - r1) * 24}px)`}}>
      {(() => {
        const s = L5[1];
        const i = s.indexOf('= ');
        return i < 0 ? s : <>{s.slice(0, i + 2)}<span style={{color: A.emas}}>{s.slice(i + 2)}</span></>;
      })()}
    </div>
    <div style={{position: 'absolute', left: 72, top: 884, padding: '8px 22px', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: A.putih, opacity: f >= 978 ? Math.min(1, r2 * 1.5) : 0, transform: `scale(${0.85 + 0.15 * r2})`, transformOrigin: '0 50%'}}>{L5[2]}</div>
    <div style={{position: 'absolute', left: 72, top: 950, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '34px', color: A.redup, opacity: r3}}>{L5[3]}</div>
  </div>;
};

// ---------- S5 / A7: buku kas kosong milik penonton ----------
const DT = [S(34.4), S(34.7), S(35.0), S(35.3), S(35.6)]; // pena menulis 1-5 (VO "urutkan pengeluaranmu")
const T_TANDAI = S(35.92); // VO "tandai satu"
const T_SIMPAN = T_TANDAI + 12;
const Tugas: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const masuk = sp(f, 1004, 14);
  const lineY = (k: number) => 110 + k * 90;
  const iAktif = DT.reduce((acc, t, k) => (f >= t ? k : acc), -1);
  const penX = iAktif < 0 ? 60 : iAktif >= 4 && f > DT[4] + 8 ? lerp(60, 420, pr(f, DT[4] + 8, T_TANDAI + 14, inout)) : 60;
  const penY = (() => {
    if (iAktif < 0) return lineY(0) - 70;
    const nxt = Math.min(4, iAktif + 1);
    const p = iAktif < 4 ? pr(f, DT[iAktif] + 5, DT[nxt], inout) : 0;
    const base = lerp(lineY(iAktif), lineY(nxt), p) - 70;
    return iAktif >= 4 ? lerp(base, lineY(2) - 70, pr(f, DT[4] + 8, T_TANDAI, inout)) : base;
  })();
  const stab = pr(f, T_TANDAI, T_TANDAI + 14, lin);
  const sv = sp(f, T_SIMPAN, 8);
  const goyang = f >= T_SIMPAN && f < T_SIMPAN + 24 ? Math.sin((f - T_SIMPAN) * 0.9) * 12 * (1 - (f - T_SIMPAN) / 24) : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <div style={{position: 'absolute', left: 72, top: 40, width: 848, height: 560, background: A.kertas, borderRadius: 18, boxShadow: '0 18px 0 rgba(0,0,0,0.28)', opacity: Math.min(1, masuk * 1.5), transform: `translateY(${(1 - masuk) * 60}px)`}}>
      <div style={{position: 'absolute', left: 110, top: 30, width: 0, height: 500, borderLeft: `3px solid ${A.emas}`, opacity: 0.6}} />
      <div style={{position: 'absolute', left: 130, top: lineY(2) - 58, width: 680, height: 56, background: A.emas, opacity: 0.6, borderRadius: 8, transformOrigin: '0 50%', transform: `scaleX(${stab})`}} />
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{position: 'absolute', left: 130, top: lineY(k), width: 680, height: 4, borderRadius: 2, background: 'rgba(20,21,94,0.25)'}} />)}
      {DT.map((t, k) => {
        const w = pr(f, t, t + 7, lin);
        return <div key={k} style={{position: 'absolute', left: 44, top: lineY(k) - 62, width: 54 * w, height: 64, overflow: 'hidden'}}>
          <div style={{fontFamily: K, fontWeight: 700, fontSize: 50, lineHeight: '64px', color: A.navy, width: 54, textAlign: 'center'}}>{k + 1}</div>
        </div>;
      })}
      {/* pena */}
      <div style={{position: 'absolute', left: penX, top: penY, transform: 'rotate(28deg)', transformOrigin: '0 100%', opacity: pr(f, 1018, 1028)}}>
        <svg width={26} height={120} viewBox="0 0 26 120"><rect x={3} y={0} width={20} height={92} rx={6} fill={A.navy2} stroke={A.navy} strokeWidth={3} /><rect x={3} y={18} width={20} height={8} fill={A.emas} /><path d="M3 92 L13 118 L23 92 Z" fill={A.emas} stroke={A.navy} strokeWidth={3} strokeLinejoin="round" /></svg>
      </div>
    </div>
    <div style={{position: 'absolute', left: 72, top: 640, display: 'flex', alignItems: 'center', opacity: f >= T_SIMPAN ? Math.min(1, sv * 1.5) : 0}}>
      <div style={{transform: `rotate(${goyang}deg) scale(${0.7 + 0.3 * sv})`, transformOrigin: '50% 0%'}}><Simpan size={56} /></div>
      <div style={{marginLeft: 18, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.redup}}>{L[2]}</div>
    </div>
  </div>;
};

// ---------- S6 / A8: penutup ----------
const Bintang: React.FC<{x: number; y: number; s: number; t: number; d: number}> = ({x, y, s, t, d}) => {
  const o = 0.5 + 0.5 * Math.sin((t + d) / 6);
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill={A.emas} /></svg>;
};
const Mini: React.FC<{x: number; y: number; t: number; d: number; children: React.ReactNode}> = ({x, y, t, d, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 130, height: 110, borderRadius: 20, border: `3px solid ${A.redup}`, background: A.kartu, opacity: pr(t, d, d + 14) * 0.75, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
);
const Penutup: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, 4, 11);
  const bob = Math.sin(t / 8) * 12;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1030}}>
    <Mini x={90} y={140} t={t} d={0}><svg width={70} height={90} viewBox="0 0 70 90"><rect x={6} y={4} width={58} height={82} rx={8} fill="none" stroke={A.emas} strokeWidth={6} /><rect x={18} y={24} width={34} height={6} rx={3} fill={A.redup} /><rect x={18} y={40} width={34} height={6} rx={3} fill={A.redup} /><rect x={18} y={56} width={34} height={6} rx={3} fill={A.redup} /></svg></Mini>
    <Mini x={820} y={140} t={t} d={6}><svg width={60} height={84} viewBox="0 0 60 84"><rect x={4} y={4} width={52} height={76} rx={10} fill="none" stroke={A.redup} strokeWidth={5} /><rect x={12} y={12} width={36} height={18} rx={4} fill={A.emas} /><circle cx={18} cy={46} r={5} fill={A.redup} /><circle cx={30} cy={46} r={5} fill={A.redup} /><circle cx={42} cy={46} r={5} fill={A.redup} /><circle cx={18} cy={62} r={5} fill={A.redup} /><circle cx={30} cy={62} r={5} fill={A.redup} /><circle cx={42} cy={62} r={5} fill={A.emas} /></svg></Mini>
    <Mini x={90} y={790} t={t} d={12}><Gembok size={64} /></Mini>
    <Mini x={820} y={790} t={t} d={18}><Ceklis p={1} size={76} /></Mini>
    <div style={{position: 'absolute', left: 300, top: 880, width: 480, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 120})`}} />
    <Img src={maskot} style={{position: 'absolute', left: 190, top: 160 + bob, width: 700, height: 700, transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -12}deg)`, opacity: Math.min(1, p * 1.6)}} />
    <Bintang x={250} y={330} s={64} t={t} d={0} />
    <Bintang x={790} y={300} s={72} t={t} d={20} />
    <Bintang x={800} y={640} s={52} t={t} d={40} />
    <Bintang x={240} y={660} s={56} t={t} d={60} />
  </div>;
};

// ---------- judul overlay (teks layar dari props), atas aman y 215 ----------
type Ln = {txt: string; size: number; d?: number; kunci?: string[]; warna?: string};
type Blok = {a: number; b: number; lines: Ln[]};
const buatBlok = (L: string[][]): Blok[] => [
  {a: 0, b: 134, lines: [{txt: L[0][0], size: 54, kunci: ['dipotong']}, {txt: L[0][1], size: 40, warna: A.redup}]},
  {a: 146, b: 346, lines: [{txt: L[1][0], size: 54, kunci: ['Aturan ke-9']}]},
  {a: 352, b: 452, lines: [{txt: L[2][2], size: 64, kunci: ['gak boros']}]}, // VO "alias gak boros" 11,76 dtk
  {a: 460, b: 640, lines: [{txt: L[3][0], size: 52, kunci: ['SIMULASI']}]},
  {a: 646, b: 884, lines: [{txt: L[4][0], size: 52, kunci: ['tanpa turun kualitas']}, {txt: L[4][5], size: 34, d: 110, warna: A.emas}]},
  {a: 894, b: 1008, lines: [{txt: L[5][0], size: 52, kunci: ['SIMULASI']}]},
  {a: 1026, b: 1104, lines: [{txt: L[6][0], size: 52, kunci: ['Malam ini:']}, {txt: L[6][1], size: 36, d: Math.max(0, T_TANDAI - 1026), warna: A.redup}]},
];
const Kunci: React.FC<{text: string; kunci?: string[]}> = ({text, kunci}) => {
  if (!kunci || !kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};
const Judul: React.FC<{frame: number; blok: Blok}> = ({frame, blok}) => {
  if (frame < blok.a - 2 || frame >= blok.b) return null;
  const t = frame - blok.a;
  const keluar = pr(frame, blok.b - 7, blok.b - 1, Easing.in(Easing.quad));
  return <div style={{position: 'absolute', left: 72, width: 936, top: 215, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`}}>
    {blok.lines.map((ln, n) => {
      const d = ln.d ?? 0;
      const p = blok.a === 0 ? 1 : pr(t, d, d + 9);
      return <div key={n} style={{marginTop: n ? 12 : 0, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
        <div style={{fontFamily: J, fontWeight: ln.warna ? 700 : 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.2)}px`, color: ln.warna || A.putih}}><Kunci text={ln.txt} kunci={ln.kunci} /></div>
      </div>;
    })}
  </div>;
};
const Tutup: React.FC<{frame: number; L: string[]}> = ({frame, L}) => {
  const t = frame - V[7];
  if (t < -2) return null;
  const merek = L[0];
  const kM = merek.indexOf('aja');
  const p1 = pr(t, 0, 10);
  const p2 = pr(t, 8, 20);
  return <>
    <div style={{position: 'absolute', left: 72, width: 936, top: 215, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 30}px)`}}>{kM >= 0 ? <>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</> : merek}</div>
    <div style={{position: 'absolute', left: 72, width: 868, top: 310, padding: '24px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 52, lineHeight: '62px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{L[1]}</div>
  </>;
};

// caption VO kecil: bawah 330 (di atas zona UI bawah), kanan 150
const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 330, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '42px', opacity: pr(f, 0, 4)}}>{text}</div>;
};

// ---------- komponen utama ----------
export const VideoT61: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  // caption yang sama persis dengan judul besar (hook, ajakan penutup) tidak diulang di kotak kecil
  const cap = (Array.isArray(caption) ? caption : []).filter((c) => c.kalimat !== layar[0][0] && c.kalimat !== layar[7][1]);
  const bloks = buatBlok(layar);
  const ada = (i: number) => frame >= RENTANG[i][0] && frame <= RENTANG[i][1];
  const st = (i: number, node: React.ReactNode) => (ada(i) ? <div key={i} style={{position: 'absolute', left: 0, top: i * GAP, width: 1080, height: 1030}}>{node}</div> : null);
  const m = (((cam.y - OFS) % GAP) + GAP) % GAP;
  const kabel = interpolate(Math.min(m, GAP - m), [20, 200], [0.12, 0.8], clamp);
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: NS * GAP + 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(-540px, ${-cam.y}px)`}}>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: i * GAP + 1040, width: 8, height: GAP - 1060, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: kabel}} />)}
      {st(0, <Hook f={frame} L={layar[0]} />)}
      {st(1, <Halaman f={frame} L={layar[1]} />)}
      {st(2, <Pulih f={frame} L={layar[2]} />)}
      {st(3, <BukuKas f={frame} L3={layar[3]} L4={layar[4]} />)}
      {st(4, <Kalkulator f={frame} L3={layar[3]} L5={layar[5]} />)}
      {st(5, <Tugas f={frame} L={layar[6]} />)}
      {st(6, <Penutup t={frame - V[7]} />)}
    </div>
    {bloks.map((b, i) => <Judul key={i} frame={frame} blok={b} />)}
    <Tutup frame={frame} L={layar[7]} />
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : Math.ceil(c.akhir * 30) + 6;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
