import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28/T34/T38/T45), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-52 REELS autoaja.agency v3: Bezos, putuskan di sekitar 70% info (9:16, 1080x1920, 30 fps, tayang Kam 10/12/2026). Tanpa fal video.
 * KONSEP: satu dunia "meja kasir" navy (keluarga T34/T38/T45). Lima stasiun tersusun vertikal, disambung kabel emas putus-putus,
 * kamera pan antar stasiun tanpa fade/cut. Metafora tunggal: "info yang kamu mau" = kertas kecil yang terisi; 7 dari 10 (hook),
 * 5 dari 7 (warung). Payoff: angka dikerjakan di layar (centang satu-satu, persen 0 -> 71%, jam pasir berhenti, stempel jatuh).
 *   ST0 (S1, 0 dtk)    hook: dua baris naskah sejak frame 0, angka 0 -> 70% dalam 1 dtk, 7 dari 10 kertas info menyala, kurung emas.
 *   ST1 (S2, 5,5 dtk)  kartu kutipan buatan sendiri (tanpa logo Amazon): judul surat, kalimat Inggris persis muncul per kata lalu disorot,
 *                      terjemahan diketik per kata (sinkron kata.json), "70%" dilingkari, kamera mendekat. Label sumber MUNCUL SEKALI
 *                      di bawah kartu 1 dan tetap di tempat sampai S3 selesai (layar[2][2] sengaja tidak dirender ulang).
 *       (S3, 14,1 dtk) stasiun yang sama, kamera turun: amplop "surat" terbuka, kartu kedua naik, kalimat Inggris diketik per karakter,
 *                      terjemahan per kata, pintu ayun bolak-balik (gambar sendiri).
 *   ST2 (S4, 17,8 dtk) SIMULASI: buku catatan kasir, judul ditulis tangan per karakter, jam pasir mulai jalan.
 *       (S5, 20,7 dtk) tujuh baris muncul tiap 8 frame mulai f606, centang emas (5) / tanda tanya abu (2), bar + angka 0 -> 71%.
 *       (S6, 24,2 dtk) kartu "Bisa dibatalkan?" naik (f740) menutup daftar (bar 71% tetap terlihat), coretan lewat di "roti bakar"
 *                      lalu terhapus, stempel "Bisa diputuskan hari ini" jatuh, jam pasir berhenti.
 *   ST3 (S7, 28,4 dtk) batas jujur: dua kartu (utang besar, sewa tahunan) masuk ke meja, bar 71% jadi emas dan patokan bergeser ke kanan,
 *                      jam pasir jalan lagi, stempel kosong melayang tanpa jatuh, label "Saran kami, bukan kalimat dari surat".
 *   ST4 (S8, isi masuk ~34,1 dtk, kamera tiba 34,67 dtk) kamera mundur: wordmark, pertanyaan, panel emas simpan, maskot + buku catatan
 *                      mini, ajakan follow/repost. Tampil sampai END 1200 (>= 5,2 dtk).
 * WARNA: navy #14155E, emas #E8A33D (aksen tunggal), navy2, putih, redup, kartu, kertas krem, tinta. Centang pakai emas (bukan hijau)
 *   supaya tetap satu aksen brand; "belum" pakai tanda tanya tinta/abu.
 * HURUF: Jakarta (judul/isi), Roboto Slab 600 (kutipan Inggris, rasa surat), Kalam 700 (tulisan tangan buku kasir), JetBrains Mono (angka).
 *   Semua lokal OFL di video/public/font.
 * HOOK (f0): kedua baris hook tampil sejak frame 0, tanpa logo/intro; angka 70% naik dalam 30 frame. Kamera diam sampai f158.
 * FRAME HERO: ~90 (hook lengkap + kurung 7/10), ~400 (kutipan disorot + terjemahan + lingkaran 70%), ~700 (tujuh baris + 71%),
 *   ~830 (stempel jatuh), ~1000 (batas jujur), ~1150 (penutup).
 * WAKTU: dari konten/fal/2026-12-01/suara-1796081484924-0eee067b565e-olah.mp3.kata.json. V = kata pertama adegan * 30 - 6.
 *   Komposisi memakai durasi voDurasi*30 + 66 (= 1200 frame, 40 dtk).
 * PERUBAHAN v3 (Pemeriksa putaran 1, hasil/pemeriksa-video-T-52-20261210-v2-putaran1.md):
 *   M1  GAP 1800 -> 1400, pan 20 -> 16 frame (158-174, 523-539, 848-864, 1024-1040). Isi stasiun berakhir di lokal <= 1180, stasiun
 *       berikut mulai di lokal 1400, jadi di tengah pan bawah stasiun asal dan atas stasiun tujuan sama-sama di layar. Elemen pertama
 *       stasiun tujuan dimajukan supaya sudah tampil saat pan: kartu kutipan 150, buku kasir 515, judul S7 842, penutup 1022.
 *   R1  dua kata terakhir dijaga satu baris (spasi tak terputus) di subjudul hook dan semua caption.
 *   R2  baris info 606 + 8k (bukan 618 + 10k), panel S6 dari 727 ke 740: daftar lengkap tampil ±2,6 dtk (~662-740) sebelum tertutup;
 *       panel tetap di dalam VO adegan 6 ("Kalau sepi" 731).
 *   R3  dasar waktu penutup 1018, END 1200: penutup tampil ±5,9 dtk (kamera diam di penutup 5,3 dtk).
 * PELAJARAN T-45/T-49: semua teks ada di dunia (tidak ada judul overlay tetap yang menimpa saat pan); label >= 30 px; tata letak per kata
 *   memakai span tetap (kata yang belum muncul transparan) supaya tidak ada lompatan; "Jeff Bezos" diberi spasi tak terputus;
 *   caption opak; caption terakhir ditahan sampai akhir supaya bawah layar tidak kosong.
 * Teks naskah beku: semua kalimat tampil dari props `layar` (hasil/naskah-T-52-20261210.json) dan `caption` (naskah -vo.txt).
 *   Yang bukan dari naskah hanya angka persen berjalan (0-70, 0-71) dan ikon/bentuk tanpa kata.
 *   Pemecahan tampilan (bukan ubah kata): baris info dipecah di ": " (nama kiri, status kanan); layar[6][0] dipecah jadi judul
 *   "Susah dibatalkan:" + dua kartu "utang besar" / "sewa tahunan" (koma pemisah tidak ditampilkan).
 * Hanya useCurrentFrame/interpolate/spring, tanpa CSS animation.
 */
loadFont({family: 'JBMono52', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam52', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});
loadFont({family: 'Slab52', url: staticFile('font/roboto-slab-600-latin.woff2'), weight: '600'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9', tinta: '#4B4C8F'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono52, "DejaVu Sans Mono", monospace';
const K = 'Kalam52, Jakarta, cursive';
const SL = 'Slab52, Georgia, serif';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);
const S = (detik: number) => Math.round(detik * 30);
const NBSP = String.fromCharCode(160);
const jaga = (s: string) => s.replace(/Jeff Bezos/g, `Jeff${NBSP}Bezos`);
// R1: dua kata terakhir dijaga satu baris supaya tidak ada kata yatim ("mau", "mau.", "persen.")
const ekor = (s: string) => s.replace(/ (\S+)$/, `${NBSP}$1`);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ---------- waktu (frame) ----------
// awal adegan: kata pertama tiap adegan (dtk) * 30 - 6. Ini 5,74 / Dia 14,30 / Contoh 17,96 / Lima 20,90 / Kalau 24,36 / Tapi 28,60.
// V[7] = dasar waktu penutup (1018): isi penutup sudah masuk saat pan 1024-1040, sebelum VO "Follow" (34,60 dtk = 1038).
const V = [0, 166, 423, 533, 621, 725, 852, 1018];
const GAP = 1400;
const ANCHOR = 820;
const NS = 5;
const RENTANG: [number, number][] = [[0, 180], [148, 545], [513, 870], [834, 1046], [1008, 99999]];

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]; sumber?: string[]};

// ---------- kamera: [frame, x dunia, y dunia, zoom, easing (1 = inout, 0 = linear)] ----------
// Stasiun i: y dunia = i * GAP + lokal. Lokal 620 di tengah = layar y 820 (isi stasiun lokal 0..1240 -> layar 200..1440 saat zoom 1).
// Saat diam di stasiun i, atas stasiun i+1 ada di layar y ±1600 (zona UI bawah); saat pan keduanya terlihat sebagian.
type KF = [number, number, number, number, number];
const Y = (i: number, lokal: number) => i * GAP + lokal;
const buatKF = (END: number): KF[] => [
  [0, 540, Y(0, 620), 1.0, 0], [158, 540, Y(0, 600), 1.04, 0],
  [174, 540, Y(1, 620), 1.0, 1], [380, 540, Y(1, 600), 1.02, 0],
  [400, 540, Y(1, 480), 1.08, 1], [418, 540, Y(1, 470), 1.09, 0],
  [440, 540, Y(1, 680), 1.0, 1], [523, 540, Y(1, 690), 1.02, 0],
  [539, 540, Y(2, 560), 1.06, 1], [588, 540, Y(2, 580), 1.04, 0],
  [604, 540, Y(2, 620), 1.0, 1], [848, 540, Y(2, 620), 1.03, 0],
  [864, 540, Y(3, 620), 1.0, 1], [1024, 540, Y(3, 610), 1.04, 0],
  [1040, 540, Y(4, 620), 1.06, 1], [Math.max(END, 1041), 540, Y(4, 620), 0.96, 0],
];
const kamera = (frame: number, END: number) => {
  const ks = buatKF(END);
  let i = 0;
  while (i < ks.length - 2 && frame >= ks[i + 1][0]) i++;
  const a = ks[i];
  const b = ks[i + 1];
  const p0 = Math.min(1, Math.max(0, (frame - a[0]) / (b[0] - a[0])));
  const p = b[4] ? inout(p0) : p0;
  return {x: lerp(a[1], b[1], p), y: lerp(a[2], b[2], p), s: lerp(a[3], b[3], p)};
};

// ---------- komponen kecil ----------
const Kunci: React.FC<{text: string; kunci?: string[]; warna?: string; latar?: string; garis?: number}> = ({text, kunci, warna = A.emas, latar, garis}) => {
  if (!kunci || !kunci.length) return <>{jaga(text)}</>;
  const re = new RegExp(`(${kunci.map(esc).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s)
    ? <span key={i} style={{position: 'relative', color: warna, whiteSpace: 'nowrap', background: latar || 'transparent', borderRadius: latar ? 10 : 0, padding: latar ? '0 8px' : 0}}>
      {s}
      {garis !== undefined ? <span style={{position: 'absolute', left: 0, right: 0, bottom: -4, height: 8, borderRadius: 4, background: A.emas, transform: `scaleX(${garis})`, transformOrigin: '0 50%'}} /> : null}
    </span>
    : <React.Fragment key={i}>{jaga(s)}</React.Fragment>))}</>;
};
const Ceklis: React.FC<{p: number; size?: number}> = ({p, size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><circle cx={45} cy={45} r={42} fill={A.navy} stroke={A.emas} strokeWidth={6} /><path d="M22 48 L38 64 L70 24" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - p)} /></svg>
);
const Tanya: React.FC<{size?: number}> = ({size = 52}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><circle cx={45} cy={45} r={41} fill="rgba(75,76,143,0.12)" stroke={A.tinta} strokeWidth={6} /><path d="M32 34 C32 18, 58 18, 58 34 C58 45, 45 45, 45 57" fill="none" stroke={A.tinta} strokeWidth={9} strokeLinecap="round" /><circle cx={45} cy={70} r={6} fill={A.tinta} /></svg>
);
const Chip: React.FC<{text: string; left: number; top: number; size?: number; o?: number}> = ({text, left, top, size = 32, o = 1}) => {
  const i = text.indexOf(': ');
  const lbl = i > 0 ? text.slice(0, i + 1) : '';
  const isi = i > 0 ? text.slice(i + 2) : text;
  return <div style={{position: 'absolute', left, top, height: size * 1.6, padding: `0 ${Math.round(size * 0.55)}px`, boxSizing: 'border-box', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.6 - 6)}px`, color: A.putih, whiteSpace: 'nowrap', opacity: o}}>
    {lbl ? <span style={{color: A.emas, fontWeight: 800}}>{lbl} </span> : null}{isi}
  </div>;
};
const GELAS = 'M22 14 H78 C78 44, 56 56, 53 65 C56 74, 78 86, 78 116 H22 C22 86, 44 74, 47 65 C44 56, 22 44, 22 14 Z';
const JamPasir: React.FC<{id: string; p: number; jalan: boolean; f: number; w?: number; kaca?: string}> = ({id, p, jalan, f, w = 100, kaca = A.redup}) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 100 130">
    <defs><clipPath id={id}><path d={GELAS} /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <rect x={0} y={30 + 32 * p} width={100} height={Math.max(0, 32 * (1 - p))} fill={A.emas} />
      <rect x={0} y={116 - (4 + 36 * p)} width={100} height={4 + 36 * p} fill={A.emas} />
      {jalan ? <line x1={50} y1={62} x2={50} y2={116} stroke={A.emas} strokeWidth={4} strokeDasharray="6 6" strokeDashoffset={-f * 2} /> : null}
    </g>
    <path d={GELAS} fill="none" stroke={kaca} strokeWidth={5} strokeLinejoin="round" />
    <rect x={10} y={4} width={80} height={10} rx={4} fill={A.emas} />
    <rect x={10} y={116} width={80} height={10} rx={4} fill={A.emas} />
  </svg>
);
// pintu ayun bolak-balik: daun pintu dipipihkan dari engsel kiri, sisi depan emas / belakang navy2, panah kiri-kanan bergantian menyala
const Pintu: React.FC<{f: number; size: number; garis: string}> = ({f, size, garis}) => {
  const fase = f / 9;
  const sx = 0.12 + 0.88 * Math.abs(Math.cos(fase));
  const depan = Math.sin(fase) >= 0;
  return <svg width={size} height={size * 1.2} viewBox="0 0 200 240">
    <rect x={34} y={12} width={132} height={186} fill="none" stroke={garis} strokeWidth={8} strokeLinejoin="round" />
    <g transform={`translate(38 0) scale(${sx.toFixed(3)} 1) translate(-38 0)`}>
      <rect x={38} y={16} width={124} height={178} fill={depan ? A.emas : A.navy2} stroke={garis} strokeWidth={4} />
      <circle cx={146} cy={108} r={8} fill={depan ? A.navy : A.emas} />
    </g>
    <path d="M40 222 H160" stroke={garis} strokeWidth={8} strokeLinecap="round" />
    <path d="M144 208 L162 222 L144 236" fill="none" stroke={depan ? A.emas : garis} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M56 208 L38 222 L56 236" fill="none" stroke={depan ? garis : A.emas} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
};
const Bintang: React.FC<{x: number; y: number; s: number; t: number; d: number}> = ({x, y, s, t, d}) => {
  const o = 0.5 + 0.5 * Math.sin((t + d) / 6);
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill={A.emas} /></svg>;
};

// ---------- ST0 / S1: hook ----------
const Hook: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const n = Math.round(70 * pr(f, 0, 30, Easing.out(Easing.cubic)));
  const kick = f >= 30 ? 1 - pr(f, 30, 44) : 0;
  const garis = pr(f, 96, 124);
  const kurung = pr(f, 72, 92);
  const SW = 78;
  const step = (936 - SW) / 9;
  return <div style={{position: 'absolute', left: 72, top: 20, width: 936}}>
    <div style={{fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '88px', color: A.putih, letterSpacing: -1}}><Kunci text={L[0] || ''} kunci={['hari ini']} garis={garis} /></div>
    <div style={{marginTop: 22, fontFamily: J, fontWeight: 700, fontSize: 48, lineHeight: '60px', color: A.redup}}><Kunci text={ekor(L[1] || '')} kunci={['70%']} /></div>
    <div style={{marginTop: 6, height: 330, fontFamily: M, fontWeight: 700, fontSize: 320, lineHeight: '330px', color: A.emas, textAlign: 'center', transform: `scale(${1 + 0.08 * kick})`}}>{n}%</div>
    <div style={{position: 'relative', marginTop: 30, height: 200}}>
      {Array.from({length: 10}).map((_, k) => {
        const nyala = k < 7;
        const t0 = 34 + k * 5;
        const p = nyala ? sp(f, t0, 12) : 0;
        const bob = Math.sin((f + k * 7) / 12) * 4;
        return <div key={k} style={{position: 'absolute', left: k * step, top: 10 + bob, width: SW, height: 120, boxSizing: 'border-box', borderRadius: 12,
          background: nyala && f >= t0 ? A.emas : 'transparent', border: nyala && f >= t0 ? `3px solid ${A.emas}` : `3px dashed ${A.redup}`,
          opacity: nyala && f >= t0 ? 1 : 0.55, transform: `scale(${nyala && f >= t0 ? 0.8 + 0.2 * p : 1})`}}>
          {[0, 1, 2].map((r) => <div key={r} style={{position: 'absolute', left: 14, top: 24 + r * 26, width: r === 2 ? 30 : 46, height: 8, borderRadius: 4, background: nyala && f >= t0 ? A.navy : A.redup, opacity: nyala && f >= t0 ? 0.8 : 0.5}} />)}
        </div>;
      })}
      <div style={{position: 'absolute', left: 0, top: 152, width: 6 * step + SW, height: 30, transformOrigin: '0 50%', transform: `scaleX(${kurung})`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 8, height: 30, background: A.emas, borderRadius: 4}} />
        <div style={{position: 'absolute', right: 0, top: 0, width: 8, height: 30, background: A.emas, borderRadius: 4}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 22, height: 8, background: A.emas, borderRadius: 4}} />
      </div>
    </div>
  </div>;
};

// ---------- ST1 / S2 + S3: kartu kutipan buatan sendiri ----------
const WK_T1 = [9.08, 9.56, 10.44, 10.88, 11.4, 11.62, 12.16, 13.02, 13.3, 13.42, 13.64].map(S);
const WK_T2 = [15.58, 15.96, 16.6, 16.8].map(S);
const waktuKata = (arr: number[], k: number) => (k < arr.length ? arr[k] : arr[arr.length - 1] + (k - arr.length + 1) * 6);
const KETIK2 = 430;
const CPF2 = 1.25;

// kata per kata dengan tata letak tetap (kata yang belum muncul tetap memakan tempat, transparan)
const KataWaktu: React.FC<{f: number; text: string; waktu: number[]; lingkar?: string}> = ({f, text, waktu, lingkar}) => {
  const kata = text.split(' ').filter(Boolean);
  const akhir = waktuKata(waktu, kata.length - 1) + 14;
  let aktif = -1;
  kata.forEach((_, k) => {
    if (f >= waktuKata(waktu, k)) aktif = k;
  });
  return <>{kata.map((w, k) => {
    const a = waktuKata(waktu, k);
    const op = pr(f, a - 2, a + 4);
    const kur = f < akhir && k === aktif && Math.floor(f / 5) % 2 === 0;
    const ling = lingkar && w.includes(lingkar) ? pr(f, a + 6, a + 22) : 0;
    return <span key={k} style={{position: 'relative', display: 'inline-block', marginRight: 14, whiteSpace: 'nowrap', opacity: op, transform: `translateY(${(1 - op) * 12}px)`}}>
      {ling > 0 ? <svg width="100%" height="100%" viewBox="0 0 100 50" preserveAspectRatio="none" style={{position: 'absolute', left: -16, top: -6, width: 'calc(100% + 32px)', height: 'calc(100% + 12px)', overflow: 'visible'}}>
        <ellipse cx={50} cy={25} rx={48} ry={23} fill="none" stroke={A.emas} strokeWidth={6} vectorEffect="non-scaling-stroke" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - ling)} />
      </svg> : null}
      <span style={{position: 'relative'}}>{w}</span>
      <span style={{position: 'absolute', right: -10, top: 10, width: 6, height: '70%', background: A.emas, opacity: kur ? 1 : 0}} />
    </span>;
  })}</>;
};
// ketik per karakter, kata tidak terpotong di tengah (nowrap per kata), sisa karakter transparan
const KetikKar: React.FC<{text: string; n: number; kursor: boolean}> = ({text, n, kursor}) => {
  const kata = text.split(' ');
  let off = 0;
  return <>{kata.map((w, k) => {
    const mulai = off;
    off += w.length + 1;
    const tampak = Math.max(0, Math.min(w.length, n - mulai));
    const ujung = kursor && n >= mulai && n <= mulai + w.length;
    return <React.Fragment key={k}>
      <span style={{whiteSpace: 'nowrap', position: 'relative'}}>
        {w.slice(0, tampak)}<span style={{color: 'transparent'}}>{w.slice(tampak)}</span>
        {ujung ? <span style={{position: 'absolute', left: `${(tampak / Math.max(1, w.length)) * 100}%`, top: 6, width: 5, height: '80%', background: A.emas}} /> : null}
      </span>{k < kata.length - 1 ? ' ' : ''}
    </React.Fragment>;
  })}</>;
};

const Surat: React.FC<{f: number; L1: string[]; L2: string[]}> = ({f, L1, L2}) => {
  // v3 (M1): kartu sudah masuk saat pan 158-174 (dulu 168-186), judul ikut
  const masuk = pr(f, 150, 166);
  const judulOp = pr(f, 156, 168);
  const label = pr(f, 186, 198);
  const ing = (L1[1] || '').split(' ').filter(Boolean);
  const bob = Math.sin(f / 14) * 5;
  const amplopMasuk = pr(f, 196, 214);
  const buka = pr(f, 423, 433);
  const amplopKeluar = pr(f, 428, 442);
  const k2 = sp(f, 428, 13);
  const n2 = Math.floor((f - KETIK2) * CPF2);
  const ing2 = L2[0] || '';
  return <div style={{position: 'absolute', left: 60, top: 0, width: 960}}>
    <div style={{boxSizing: 'border-box', padding: '34px 40px 36px 40px', background: A.kertas, borderRadius: 28, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: masuk, transform: `translateY(${(1 - masuk) * 60}px)`}}>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '50px', color: A.navy, opacity: judulOp}}>{jaga(L1[0] || '')}</div>
      <div style={{marginTop: 22, fontFamily: SL, fontWeight: 600, fontSize: 42, lineHeight: '56px', color: A.navy}}>
        {ing.map((w, k) => {
          const a = 194 + k * 2;
          const op = pr(f, a, a + 6);
          const hl = pr(f, 236 + k * 2.4, 246 + k * 2.4);
          return <span key={k} style={{position: 'relative', display: 'inline-block', marginRight: 11, whiteSpace: 'nowrap', opacity: op}}>
            <span style={{position: 'absolute', left: -4, right: k < ing.length - 1 ? -12 : -4, top: 10, bottom: 2, background: 'rgba(232,163,61,0.6)', borderRadius: 4, transformOrigin: '0 50%', transform: `scaleX(${hl})`}} />
            <span style={{position: 'relative'}}>{w}</span>
          </span>;
        })}
      </div>
      <div style={{marginTop: 24, width: 140, height: 8, borderRadius: 4, background: A.emas}} />
      <div style={{marginTop: 22, fontFamily: J, fontWeight: 800, fontSize: 52, lineHeight: '66px', color: A.navy}}>
        <KataWaktu f={f} text={L1[2] || ''} waktu={WK_T1} lingkar="70%" />
      </div>
    </div>
    {/* label sumber: satu-satunya, muncul sekali, tetap di tempat sampai S3 selesai */}
    <div style={{marginTop: 22, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: A.redup, whiteSpace: 'nowrap', opacity: label}}>{L1[3] || ''}</div>
    <div style={{position: 'relative', marginTop: 36, height: 360}}>
      {f < 442 ? <div style={{position: 'absolute', left: 200, top: 10 + bob, width: 560, height: 300, opacity: amplopMasuk * (1 - amplopKeluar), transform: `translateY(${(1 - amplopMasuk) * 50}px) scale(${1 - 0.12 * amplopKeluar})`}}>
        <svg width={560} height={300} viewBox="0 0 560 300" style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={4} y={4} width={552} height={292} rx={20} fill={A.kertas} stroke={A.redup} strokeWidth={6} />
          <path d="M8 292 L280 150 L552 292" fill="none" stroke={A.tinta} strokeWidth={5} opacity={0.6} />
          <rect x={60} y={200} width={160} height={12} rx={6} fill={A.tinta} opacity={0.4} />
          <rect x={60} y={226} width={110} height={12} rx={6} fill={A.tinta} opacity={0.4} />
        </svg>
        <svg width={560} height={170} viewBox="0 0 560 170" style={{position: 'absolute', left: 0, top: 4, transformOrigin: '50% 0%', transform: `scaleY(${1 - 1.6 * buka})`}}>
          <path d="M8 4 L280 160 L552 4 Z" fill={A.kertas} stroke={A.tinta} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={280} cy={128} r={26} fill={A.emas} />
        </svg>
      </div> : null}
      {f >= 426 ? <div style={{position: 'absolute', left: 0, top: 0, width: 960, boxSizing: 'border-box', padding: '30px 36px', background: A.kertas, borderRadius: 28, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', display: 'flex', alignItems: 'center', opacity: Math.min(1, k2 * 1.6), transform: `translateY(${(1 - k2) * 90}px)`}}>
        <div style={{width: 650}}>
          <div style={{fontFamily: SL, fontWeight: 600, fontSize: 42, lineHeight: '56px', color: A.navy}}><KetikKar text={ing2} n={n2} kursor={n2 < ing2.length && Math.floor(f / 5) % 2 === 0} /></div>
          <div style={{marginTop: 18, fontFamily: J, fontWeight: 800, fontSize: 52, lineHeight: '64px', color: A.navy}}><KataWaktu f={f} text={L2[1] || ''} waktu={WK_T2} /></div>
        </div>
        <div style={{marginLeft: 30, width: 200}}><Pintu f={f} size={200} garis={A.navy} /></div>
      </div> : null}
    </div>
  </div>;
};

// ---------- ST2 / S4 + S5 + S6: buku catatan kasir (SIMULASI) ----------
const BUKU = {left: 40, top: 120, w: 1000, h: 1010};
// v3 (R2): baris info lebih awal dan lebih rapat (606 + 8k); panel S6 mulai 740
const RT = [606, 614, 622, 630, 638, 646, 654];
const PANEL = 740;
const STEMPEL = 808;
const Meja: React.FC<{f: number; L3: string[]; L4: string[]; L5: string[]}> = ({f, L3, L4, L5}) => {
  // v3 (M1): buku kasir sudah naik saat pan 523-539 (dulu 535)
  const ent = sp(f, 515, 13);
  // judul ditulis tangan per karakter, coretan di "roti bakar"
  const judul = L3[1] || '';
  const tgt = 'roti bakar';
  const ti = judul.indexOf(tgt);
  const a = ti >= 0 ? judul.slice(0, ti) : judul;
  const b = ti >= 0 ? tgt : '';
  const c = ti >= 0 ? judul.slice(ti + tgt.length) : '';
  const nT = Math.max(0, Math.floor((f - 548) / 1.6));
  const tampil = (s: string, off: number) => {
    const k = Math.max(0, Math.min(s.length, nT - off));
    return <>{s.slice(0, k)}<span style={{color: 'transparent'}}>{s.slice(k)}</span></>;
  };
  const coretMasuk = pr(f, 758, 772, inout);
  const coretHapus = pr(f, 786, 798, inout);
  // baris info
  const rows = L4.slice(1, Math.max(1, L4.length - 2)).map((r) => {
    const i = r.indexOf(': ');
    const status = i > 0 ? r.slice(i + 2) : '';
    return {nama: i > 0 ? r.slice(0, i + 1) : r, status, belum: /^belum/i.test(status)};
  });
  const rt = (k: number) => (k < RT.length ? RT[k] : RT[RT.length - 1] + (k - RT.length + 1) * 8);
  const val = rows.reduce((acc, r, k) => acc + (r.belum ? 0 : pr(f, rt(k) + 5, rt(k) + 11) * (100 / Math.max(1, rows.length))), 0);
  const hasil = L4[L4.length - 2] || '';
  const simLbl = L4[L4.length - 1] || '';
  const kunciPersen = (hasil.match(/\d+%/) || [''])[0];
  // jam pasir: jalan 525 -> berhenti saat stempel
  const pJam = pr(f, 525, STEMPEL, lin);
  const jalan = f < STEMPEL;
  const kilat = pr(f, STEMPEL, STEMPEL + 18);
  // kartu S6
  const k6 = sp(f, PANEL, 14);
  const st = sp(f, STEMPEL, 10);
  const cincin = pr(f, STEMPEL + 4, STEMPEL + 22);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1240}}>
    <Chip text={L3[0] || ''} left={40} top={30} size={32} o={pr(f, 518, 530)} />
    <div style={{position: 'absolute', left: 930, top: 0, transform: `rotate(${jalan ? Math.sin(f / 10) * 5 : 0}deg)`, opacity: pr(f, 520, 532)}}>
      <JamPasir id="jp52a" p={pJam} jalan={jalan} f={f} w={100} />
      {kilat > 0 && kilat < 1 ? <div style={{position: 'absolute', left: 50 - 70, top: 65 - 70, width: 140, height: 140, borderRadius: 70, border: `5px solid ${A.emas}`, opacity: 1 - kilat, transform: `scale(${0.6 + 0.8 * kilat})`}} /> : null}
    </div>
    <div style={{position: 'absolute', left: BUKU.left, top: BUKU.top, width: BUKU.w, height: BUKU.h, boxSizing: 'border-box', background: A.kertas, borderRadius: 24, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: Math.min(1, ent * 1.6), transform: `translateY(${(1 - ent) * 140}px)`}}>
      {Array.from({length: 9}).map((_, k) => <div key={k} style={{position: 'absolute', left: 70 + k * 108, top: -16, width: 26, height: 40, borderRadius: 13, background: A.navy2, border: `4px solid ${A.redup}`}} />)}
      <div style={{position: 'absolute', left: 40, top: 30, width: 920, fontFamily: K, fontWeight: 700, fontSize: 66, lineHeight: '84px', color: A.navy, whiteSpace: 'nowrap'}}>
        {tampil(a, 0)}
        {b ? <span style={{position: 'relative'}}>
          {tampil(b, a.length)}
          <span style={{position: 'absolute', left: `${coretHapus * 100}%`, width: `${Math.max(0, coretMasuk - coretHapus) * 100}%`, top: 40, height: 9, borderRadius: 5, background: A.emas}} />
        </span> : null}
        {tampil(c, a.length + b.length)}
      </div>
      <div style={{position: 'absolute', left: 40, top: 126, fontFamily: J, fontWeight: 600, fontSize: 30, lineHeight: '38px', color: A.tinta, whiteSpace: 'nowrap', opacity: pr(f, 588, 598)}}>{L3[2] || ''}</div>
      <div style={{position: 'absolute', left: 40, top: 192, fontFamily: J, fontWeight: 800, fontSize: 38, lineHeight: '48px', color: A.navy, opacity: pr(f, 596, 606)}}>{L4[0] || ''}</div>
      {rows.map((r, k) => {
        const t0 = rt(k);
        const op = pr(f, t0, t0 + 6);
        const ik = sp(f, t0 + 5, 12);
        const top = 256 + k * 74;
        return <React.Fragment key={k}>
          <div style={{position: 'absolute', left: 40, top: top + 70, width: 920, height: 0, borderTop: '3px dashed rgba(20,21,94,0.18)', opacity: ent}} />
          <div style={{position: 'absolute', left: 40, top, width: 920, height: 70, display: 'flex', alignItems: 'center', opacity: op, transform: `translateX(${(1 - op) * -30}px)`}}>
            <div style={{width: 56, height: 56, transform: `scale(${f >= t0 + 5 ? 0.6 + 0.4 * ik : 0})`}}>{r.belum ? <Tanya size={56} /> : <Ceklis p={pr(f, t0 + 6, t0 + 14)} size={56} />}</div>
            <div style={{marginLeft: 18, flex: 1, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy, whiteSpace: 'nowrap'}}>{r.nama}</div>
            <div style={{width: 210, textAlign: 'right', fontFamily: J, fontWeight: 800, fontSize: 32, lineHeight: '44px', color: r.belum ? A.tinta : A.navy2, whiteSpace: 'nowrap'}}>{r.status}</div>
          </div>
        </React.Fragment>;
      })}
      <div style={{position: 'absolute', left: 40, top: 800, width: 640, height: 44, borderRadius: 22, background: 'rgba(20,21,94,0.12)', overflow: 'hidden', opacity: pr(f, 598, 608)}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 44, width: 640 * val / 100, background: A.navy2, borderRadius: 22}} />
      </div>
      <div style={{position: 'absolute', left: 40 + 640 * 0.7 - 4, top: 788, width: 8, height: 68, borderRadius: 4, background: A.emas, opacity: pr(f, 598, 608)}} />
      <div style={{position: 'absolute', left: 710, top: 778, fontFamily: M, fontWeight: 700, fontSize: 64, lineHeight: '88px', color: A.navy, opacity: pr(f, 598, 608)}}>{Math.round(val)}%</div>
      <div style={{position: 'absolute', left: 40, top: 870, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: A.navy, whiteSpace: 'nowrap', opacity: pr(f, 664, 674), transform: `translateY(${(1 - pr(f, 664, 674)) * 16}px)`}}><Kunci text={hasil} kunci={kunciPersen ? [kunciPersen] : []} warna={A.navy} latar={A.emas} /></div>
      <div style={{position: 'absolute', left: 40, top: 944, fontFamily: J, fontWeight: 600, fontSize: 30, lineHeight: '38px', color: A.tinta, whiteSpace: 'nowrap', opacity: pr(f, 670, 682)}}>{simLbl}</div>

      {/* S6: kartu "Bisa dibatalkan?" naik menutup daftar; bar + 71% tetap terlihat di bawahnya */}
      {f >= PANEL - 2 ? <div style={{position: 'absolute', left: 20, top: 186, width: 960, height: 590, boxSizing: 'border-box', background: A.kartu, border: `4px solid ${A.emas}`, borderRadius: 24, opacity: Math.min(1, k6 * 2), transform: `translateY(${(1 - k6) * 300}px)`}}>
        <div style={{position: 'absolute', left: 40, top: 28, fontFamily: J, fontWeight: 800, fontSize: 60, lineHeight: '72px', color: A.putih, opacity: pr(f, PANEL + 4, PANEL + 14)}}>{L5[0] || ''}</div>
        <div style={{position: 'absolute', left: 40, top: 112, fontFamily: J, fontWeight: 700, fontSize: 44, lineHeight: '56px', color: A.putih, whiteSpace: 'nowrap', opacity: pr(f, 756, 766), transform: `translateX(${(1 - pr(f, 756, 766)) * -24}px)`}}><Kunci text={L5[1] || ''} kunci={['Ya:']} /></div>
        <div style={{position: 'absolute', left: 780, top: 196, opacity: pr(f, 752, 764)}}><Pintu f={f} size={150} garis={A.redup} /></div>
        {f >= STEMPEL ? <div style={{position: 'absolute', left: 70, top: 220, width: 620, display: 'flex', justifyContent: 'center'}}>
          {cincin > 0 && cincin < 1 ? <div style={{position: 'absolute', left: 310 - 200, top: 90 - 100, width: 400, height: 200, borderRadius: 100, border: `5px solid ${A.emas}`, opacity: 1 - cincin, transform: `scale(${0.8 + 0.6 * cincin})`}} /> : null}
          <div style={{maxWidth: 560, padding: '14px 30px', boxSizing: 'border-box', border: `7px solid ${A.emas}`, outline: `3px solid ${A.emas}`, outlineOffset: 6, borderRadius: 18, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.emas, textAlign: 'center', opacity: Math.min(1, st * 2), transform: `rotate(-6deg) scale(${1 + 1.3 * (1 - st)})`}}>{L5[2] || ''}</div>
        </div> : null}
        <div style={{position: 'absolute', left: 40, top: 512, fontFamily: J, fontWeight: 600, fontSize: 30, lineHeight: '38px', color: A.redup, whiteSpace: 'nowrap', opacity: pr(f, 772, 784)}}>{L5[3] || ''}</div>
      </div> : null}
    </div>
  </div>;
};

// ---------- ST3 / S7: batas jujur ----------
const IkonUtang: React.FC = () => (
  <svg width={170} height={150} viewBox="0 0 170 150">
    <rect x={20} y={70} width={130} height={60} rx={8} fill={A.navy2} />
    <rect x={14} y={52} width={130} height={60} rx={8} fill={A.kertas} stroke={A.navy} strokeWidth={6} />
    <circle cx={79} cy={82} r={16} fill="none" stroke={A.navy} strokeWidth={6} />
    <path d="M118 30 a14 14 0 1 1 28 0 v26" fill="none" stroke={A.emas} strokeWidth={8} strokeLinecap="round" />
    <rect x={108} y={44} width={48} height={40} rx={8} fill={A.emas} />
    <circle cx={132} cy={64} r={6} fill={A.navy} />
  </svg>
);
const IkonSewa: React.FC = () => (
  <svg width={170} height={150} viewBox="0 0 170 150">
    <rect x={20} y={22} width={130} height={118} rx={12} fill={A.kertas} stroke={A.navy} strokeWidth={6} />
    <rect x={20} y={22} width={130} height={28} rx={12} fill={A.navy} />
    <rect x={44} y={8} width={10} height={28} rx={5} fill={A.emas} />
    <rect x={116} y={8} width={10} height={28} rx={5} fill={A.emas} />
    {Array.from({length: 12}).map((_, k) => <rect key={k} x={32 + (k % 4) * 28} y={60 + Math.floor(k / 4) * 26} width={20} height={18} rx={4} fill={k === 0 ? A.emas : A.navy2} opacity={k === 0 ? 1 : 0.55} />)}
  </svg>
);
const Batas: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const baris = L[0] || '';
  const i = baris.indexOf(': ');
  const kepala = i > 0 ? baris.slice(0, i + 1) : baris;
  const isi = i > 0 ? baris.slice(i + 2).split(', ') : [];
  const c1 = sp(f, 873, 12);
  const c2 = sp(f, 901, 12);
  const warna = pr(f, 925, 940);
  const geser = pr(f, 930, 952, inout);
  const target = 0.7 + 0.25 * geser;
  const tunggu = pr(f, 991, 1001);
  const saran = pr(f, 966, 976);
  const melayang = pr(f, 940, 952);
  const goyang = Math.sin(f / 5) * 10;
  // v3 (M1): judul dan bar sudah tampil saat pan 848-864
  const judul = pr(f, 842, 852);
  const bar = pr(f, 846, 858);
  const kartu = (p: number, kiri: boolean, teks: string, ikon: React.ReactNode) => <div style={{position: 'absolute', left: kiri ? 60 : 565, top: 150, width: 455, height: 360, boxSizing: 'border-box', background: A.kertas, borderRadius: 26, boxShadow: '0 18px 0 rgba(0,0,0,0.28)', opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * (kiri ? -520 : 520)}px) rotate(${kiri ? -2.5 : 2.5}deg)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center'}}>{ikon}</div>
    <div style={{position: 'absolute', left: 20, right: 20, top: 230, textAlign: 'center', fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '62px', color: A.navy, whiteSpace: 'nowrap'}}>{teks}</div>
  </div>;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1240}}>
    <div style={{position: 'absolute', left: 72, top: 20, width: 936, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '90px', color: A.putih, opacity: judul, transform: `translateY(${(1 - judul) * 24}px)`}}><Kunci text={kepala} kunci={['Susah']} /></div>
    {isi[0] ? kartu(c1, true, isi[0], <IkonUtang />) : null}
    {isi[1] ? kartu(c2, false, isi[1], <IkonSewa />) : null}
    <div style={{position: 'absolute', left: 72, top: 572, width: 700, height: 48, borderRadius: 24, background: 'rgba(201,203,239,0.16)', overflow: 'hidden', opacity: bar}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 48, width: 700 * 0.71, borderRadius: 24, background: warna > 0 ? A.emas : A.redup, opacity: 0.45 + 0.55 * warna}} />
      <div style={{position: 'absolute', left: 700 * 0.71, top: 6, height: 36, width: Math.max(0, 700 * (target - 0.71)), boxSizing: 'border-box', border: `4px dashed ${A.emas}`, borderRadius: 10, opacity: geser}} />
    </div>
    <div style={{position: 'absolute', left: 72 + 700 * target - 4, top: 558, width: 8, height: 76, borderRadius: 4, background: A.emas, opacity: bar}} />
    <div style={{position: 'absolute', left: 806, top: 552, fontFamily: M, fontWeight: 700, fontSize: 64, lineHeight: '88px', color: warna > 0.5 ? A.emas : A.redup, opacity: bar}}>71%</div>
    <div style={{position: 'absolute', left: 72, top: 660, display: 'flex', alignItems: 'center', opacity: tunggu, transform: `translateY(${(1 - tunggu) * 20}px)`}}>
      <JamPasir id="jp52b" p={pr(f, 991, 1040, lin)} jalan f={f} w={84} />
      <div style={{marginLeft: 26, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '68px', color: A.emas, whiteSpace: 'nowrap'}}>{L[1] || ''}</div>
    </div>
    {/* stempel kosong melayang, tidak jatuh (tanpa kata) */}
    <div style={{position: 'absolute', left: 360, top: 790 + goyang, opacity: melayang}}>
      <svg width={360} height={200} viewBox="0 0 360 200">
        <circle cx={180} cy={30} r={24} fill="none" stroke={A.redup} strokeWidth={7} />
        <rect x={166} y={54} width={28} height={50} fill={A.redup} />
        <rect x={90} y={104} width={180} height={40} rx={10} fill="none" stroke={A.redup} strokeWidth={7} />
        <rect x={80} y={148} width={200} height={14} rx={6} fill={A.emas} opacity={0.6} />
      </svg>
    </div>
    <div style={{position: 'absolute', left: 360 + 60, top: 990, width: 240, height: 24, borderRadius: '50%', border: `3px dashed ${A.redup}`, opacity: melayang * 0.6, transform: `scaleX(${1 - goyang / 60})`}} />
    <div style={{position: 'absolute', left: 72, top: 1050, padding: '10px 24px', boxSizing: 'border-box', border: `3px solid ${A.redup}`, borderRadius: 14, background: A.kartu, fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '46px', color: A.putih, whiteSpace: 'nowrap', opacity: saran, transform: `translateY(${(1 - saran) * 20}px)`}}>{L[2] || ''}</div>
  </div>;
};

// ---------- ST4 / S8: penutup (t = frame - 1018) ----------
const Penutup: React.FC<{t: number; L: string[]}> = ({t, L}) => {
  const merek = L[2] || '';
  const kM = merek.indexOf('aja');
  const p0 = pr(t, 4, 14);
  const p1 = pr(t, 10, 22);
  const p2 = pr(t, 18, 30);
  const p3 = pr(t, 30, 42);
  const m = sp(t, 6, 11);
  const nb = sp(t, 22, 12);
  const bob = Math.sin(t / 8) * 12;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1240}}>
    <div style={{position: 'absolute', left: 72, top: 30, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '76px', color: A.putih, opacity: p0}}>{kM >= 0 ? <>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</> : merek}</div>
    <div style={{position: 'absolute', left: 72, top: 124, width: 936, fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '70px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 24}px)`}}>{L[0] || ''}</div>
    <div style={{position: 'absolute', left: 72, top: 290, width: 936, padding: '20px 30px', boxSizing: 'border-box', background: A.emas, borderRadius: 22, fontFamily: J, fontWeight: 800, fontSize: 48, lineHeight: '58px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 30}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{L[1] || ''}</div>
    <div style={{position: 'absolute', left: 180, top: 960, width: 380, height: 34, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 120})`}} />
    <Img src={maskot} style={{position: 'absolute', left: 20, top: 420 + bob, width: 560, height: 560, transform: `scale(${0.6 + 0.4 * m}) rotate(${(1 - m) * -12}deg)`, opacity: Math.min(1, m * 1.6)}} />
    <svg width={140} height={80} viewBox="0 0 140 80" style={{position: 'absolute', left: 520, top: 660, opacity: pr(t, 26, 36)}}>
      <path d="M6 50 C 40 10, 90 10, 120 36" fill="none" stroke={A.emas} strokeWidth={8} strokeLinecap="round" strokeDasharray="14 12" strokeDashoffset={-t * 2} />
      <path d="M104 22 L124 38 L100 50" fill="none" stroke={A.emas} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{position: 'absolute', left: 660, top: 500, width: 340, height: 420, boxSizing: 'border-box', background: A.kertas, borderRadius: 22, boxShadow: '0 16px 0 rgba(0,0,0,0.28)', opacity: Math.min(1, nb * 1.6), transform: `translateY(${(1 - nb) * 80}px) rotate(3deg)`}}>
      {Array.from({length: 5}).map((_, k) => <div key={k} style={{position: 'absolute', left: 30 + k * 62, top: -12, width: 20, height: 30, borderRadius: 10, background: A.navy2, border: `3px solid ${A.redup}`}} />)}
      {Array.from({length: 7}).map((_, k) => <div key={k} style={{position: 'absolute', left: 24, top: 36 + k * 52, width: 292, height: 44, display: 'flex', alignItems: 'center'}}>
        {k < 5 ? <Ceklis p={pr(t, 30 + k * 4, 38 + k * 4)} size={38} /> : <Tanya size={38} />}
        <div style={{marginLeft: 14, width: k % 2 ? 160 : 210, height: 10, borderRadius: 5, background: A.tinta, opacity: 0.4}} />
      </div>)}
    </div>
    <div style={{position: 'absolute', left: 72, top: 1010, width: 936, padding: '22px 30px', boxSizing: 'border-box', background: A.navy2, border: `4px solid ${A.emas}`, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: A.putih, opacity: p3, transform: `translateY(${(1 - p3) * 30}px)`}}><Kunci text={L[3] || ''} kunci={['Follow', 'repost']} /></div>
    <Bintang x={600} y={440} s={60} t={t} d={0} />
    <Bintang x={980} y={440} s={50} t={t} d={20} />
    <Bintang x={60} y={430} s={56} t={t} d={40} />
    <Bintang x={600} y={900} s={48} t={t} d={60} />
  </div>;
};

// caption VO: opak, di atas zona UI bawah (tepi bawah y1590); dua kata terakhir dijaga satu baris (R1)
const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 330, padding: '12px 22px', background: A.navy, border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{jaga(ekor(text))}</div>;
};

// ---------- komponen utama ----------
export const VideoT52: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const L = (i: number): string[] => (Array.isArray(layar) && Array.isArray(layar[i]) ? layar[i] : []);
  const ada = (i: number) => frame >= RENTANG[i][0] && frame <= RENTANG[i][1];
  const st = (i: number, node: React.ReactNode) => (ada(i) ? <div key={i} style={{position: 'absolute', left: 0, top: i * GAP, width: 1080, height: 1240}}>{node}</div> : null);
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: NS * GAP + 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(${-cam.x}px, ${-cam.y}px)`}}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: i * GAP + 1220, width: 8, height: GAP - 1230, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: 0.55}} />)}
      {st(0, <Hook f={frame} L={L(0)} />)}
      {st(1, <Surat f={frame} L1={L(1)} L2={L(2)} />)}
      {st(2, <Meja f={frame} L3={L(3)} L4={L(4)} L5={L(5)} />)}
      {st(3, <Batas f={frame} L={L(6)} />)}
      {st(4, <Penutup t={frame - V[7]} L={L(7)} />)}
    </div>
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : END;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
