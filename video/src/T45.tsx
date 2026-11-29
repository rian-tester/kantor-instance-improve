import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28/T34/T38), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-45 REELS autoaja.agency: Echigoya, harga dipasang jelas, jawab "Berapa, Kak?" sekali (9:16, 1080x1920, 30 fps, tayang 8/12/2026).
 * KONSEP: satu dunia "meja" navy (sistem desain autoaja, sama keluarga dengan T34/T38) dengan catatan HP dan kertas. Enam stasiun tersusun
 * vertikal, disambung kabel emas putus-putus, kamera pan antar stasiun tanpa fade dan tanpa cut. Metafora tunggal: daftar harga
 * yang ditulis sekali (HP) lalu disalin ke kertas/papan dan story/bio, jadi pertanyaan "Berapa, Kak?" tak perlu dijawab satu-satu.
 *   S1 gambar Hokusai duotone di bingkai kertas (HANYA di sini, tanpa distorsi, tanpa miring; seluruh blok diskala seragam 1,14) + hook + kredit kecil di pojok bingkai
 *   S2 kartu catatan sumber: dua baris diketik per kata (sinkron kata.json), "harga yang dipasang" disorot, chip Edo, label sumber
 *   S3 SIMULASI: tiga gelembung "Berapa, Kak?" masuk satu per satu + penghitung naik
 *   S4 SIMULASI: catatan HP, lima baris diketik PER KARAKTER (jarak awal antar baris 45 frame = 1,5 dtk)
 *   S5 (stasiun yang sama dengan S4, kamera TIDAK digeser, hanya zoom 1,04 supaya ponsel + papan utuh): kertas kosong menyusul di meja,
 *      lima baris terbang dari HP ke papan harga (baris asli di HP langsung hilang saat chip lepas, HP lalu redup),
 *      lalu dua kartu besar "story" dan "bio" (kolom kiri, bekas HP) memuat tiga baris daftar yang sama, tahan >= 1,5 dtk, lalu seluruh meja redup ke 0
 *      sebelum judul S6 masuk
 *   S6 bandingan dua sisi: tumpukan gelembung (kiri) vs papan harga (kanan); gelembung digeser keluar, papan ke tengah, ikon mata + centang
 *   S7 kamera mundur, maskot (diperbesar) + wordmark + ajakan. Tanpa gambar Edo.
 * WARNA: navy #14155E, emas #E8A33D (aksen tunggal), navy2, putih, redup, kartu, kertas krem. Tanpa warna lain.
 * HURUF: Jakarta (judul/isi), JetBrains Mono (harga/penghitung). Lokal OFL.
 * GAMBAR: video/public/T45/edo.jpg (lebar 1600, dari masuk/media/A_sketch_of_the_Mitsui_shop_in_Suruga_street_in_Edo.jpg, domain publik).
 *   Ditampilkan 832x553 (rasio asli 1,503, hanya diskala seragam + geser pelan).
 * HOOK (f0): kedua baris hook + gambar tampil sejak frame 0, tanpa logo.
 * FRAME HERO: ~75 (hook + gambar + sorot "Berapa, Kak?"), ~440 (kartu catatan lengkap), ~820 (lima baris di HP), ~880 (papan + kartu story/bio),
 *   ~975 (bandingan: papan di tengah, centang).
 * Waktu: semua dari konten/fal/2026-11-29/suara-1795932465019-76b4fc729220-olah.mp3.kata.json (detik * 30). Pan = V - 12, tiba = V + 8.
 * Hanya useCurrentFrame/interpolate/spring, tanpa CSS animation, tanpa fal video.
 * Teks naskah beku: semua kalimat tampil diambil dari props `layar` (hasil/naskah-T-45-20261208.json, slide[].teks) dan `caption`
 * (kalimat VO dari naskah -vo.txt); yang bukan dari naskah hanya ikon/bentuk tanpa kata, angka penghitung 1-2-3, kata "SIMULASI"
 * (dipotong dari "SIMULASI: contoh ..." di layar) dan kata "story"/"bio" yang dipotong dari kalimat "Atau pasang di story dan bio".
 */
loadFont({family: 'JBMono45', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9', tinta: '#4B4C8F'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono45, "DejaVu Sans Mono", monospace';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);
const S = (detik: number) => Math.round(detik * 30);

// ---------- waktu (frame) ----------
// V = awal adegan (mulai kalimat VO * 30 - 6). Pan mulai V-12, tiba V+8.
const V = [0, 189, 453, 605, 892, 996];
const GAP = 1500;
const ANCHOR = 960;
const NS = 6;
// rentang stasiun dipasang (frame). Meja (S4+S5) hilang total di 906 (MEJA_KELUAR), jadi berakhir 910 sebelum judul S6 (908).
const RENTANG: [number, number][] = [[0, 215], [150, 480], [420, 650], [570, 910], [880, 1035], [960, 99999]];
// S4: awal ketik tiap baris (jarak 45 frame = 1,5 dtk), kecepatan 1,2 frame/karakter
const RS = [621, 666, 711, 756, 801];
const CPF = 1 / 1.2;
// S5: awal terbang tiap baris, lama terbang (dimajukan dari 832-856 agar HP kosong lebih awal dan kartu story/bio tahan >= 1,5 dtk)
const FS = [824, 829, 834, 839, 844];
const FD = 22;
// S5: kartu story/bio masuk (VO "story" 28,52 dtk = 855, "bio" 29,08 dtk = 872); seluruh meja redup keluar
const KARTU_MASUK = [852, 854];
const MEJA_KELUAR = [898, 906];

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]; sumber?: string[]};

// ---------- kamera: [frame, x dunia, y dunia, zoom, easing (1 = inout, 0 = linear)] ----------
type KF = [number, number, number, number, number];
const buatKF = (END: number): KF[] => [
  [0, 540, 400, 1.0, 0], [177, 540, 400, 1.05, 0],
  [197, 540, 1900, 1.0, 1], [441, 540, 1900, 1.04, 0],
  [461, 540, 3400, 1.0, 1], [593, 540, 3400, 1.03, 0],
  [613, 540, 4900, 1.0, 1], [826, 540, 4900, 1.04, 0],
  [900, 540, 4900, 1.04, 0],
  [918, 540, 6400, 1.0, 1], [984, 540, 6400, 1.04, 0],
  [1004, 540, 7900, 1.12, 1], [Math.max(END, 1005), 540, 7900, 0.9, 0],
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
const Kursor: React.FC<{h: number; on: boolean}> = ({h, on}) => (
  <span style={{display: 'inline-block', width: 5, height: h, marginLeft: 3, background: A.emas, verticalAlign: 'middle', opacity: on ? 1 : 0}} />
);
const Ceklis: React.FC<{p: number; size?: number}> = ({p, size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><circle cx={45} cy={45} r={42} fill={A.navy} stroke={A.emas} strokeWidth={6} /><path d="M22 48 L38 64 L70 24" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - p)} /></svg>
);
const Silang: React.FC<{size?: number}> = ({size = 80}) => (
  <svg width={size} height={size} viewBox="0 0 90 90"><circle cx={45} cy={45} r={42} fill={A.navy} stroke={A.redup} strokeWidth={6} /><path d="M28 28 L62 62 M62 28 L28 62" fill="none" stroke={A.redup} strokeWidth={10} strokeLinecap="round" /></svg>
);
const Avatar: React.FC<{size: number; warna: string}> = ({size, warna}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><circle cx={50} cy={50} r={48} fill={A.kartu} stroke={warna} strokeWidth={5} /><circle cx={50} cy={40} r={16} fill={warna} /><path d="M20 84 C 24 62, 76 62, 80 84" fill={warna} /></svg>
);
const Chip: React.FC<{text: string; left: number; top: number; size?: number; o?: number; gold?: boolean}> = ({text, left, top, size = 28, o = 1, gold = false}) => {
  const i = gold ? -1 : text.indexOf(': ');
  const lbl = i > 0 ? text.slice(0, i + 1) : '';
  const isi = i > 0 ? text.slice(i + 2) : text;
  return <div style={{position: 'absolute', left, top, height: size * 1.6, padding: `0 ${Math.round(size * 0.55)}px`, boxSizing: 'border-box', background: A.kartu, border: `3px solid ${A.emas}`, borderRadius: 14, fontFamily: J, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.6 - 6)}px`, color: A.putih, whiteSpace: 'nowrap', opacity: o}}>
    {lbl ? <span style={{color: A.emas, fontWeight: 800}}>{lbl} </span> : null}{gold ? <span style={{color: A.emas, fontWeight: 800}}>{isi}</span> : isi}
  </div>;
};

// satu baris daftar: nama kiri, harga kanan (kolom harga tetap), ketik per karakter lewat n
const Baris: React.FC<{text: string; n?: number; size: number; w: number; h: number; kursor?: boolean; on?: boolean}> = ({text, n, size, w, h, kursor = false, on = true}) => {
  const idx = text.indexOf('Rp') < 0 ? text.length : text.indexOf('Rp');
  const k = n === undefined ? text.length : n;
  const nama = text.slice(0, Math.min(k, idx));
  const harga = k > idx ? text.slice(idx, k) : '';
  const ch = Math.round(size * 1.05);
  return <div style={{display: 'flex', alignItems: 'center', width: w, height: h}}>
    <div style={{flex: 1, fontFamily: J, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.3)}px`, color: A.navy, whiteSpace: 'pre'}}>{nama}{kursor && k <= idx ? <Kursor h={ch} on={on} /> : null}</div>
    <div style={{width: Math.round(size * 5), fontFamily: M, fontWeight: 700, fontSize: Math.round(size * 0.94), lineHeight: `${Math.round(size * 1.3)}px`, color: A.navy2, whiteSpace: 'pre'}}>{harga}{kursor && k > idx ? <Kursor h={ch} on={on} /> : null}</div>
  </div>;
};

// papan harga / kertas: baris dengan opacity op[k]
const Papan: React.FC<{left: number; top: number; size: number; w: number; lines: string[]; op: number[]; pop?: number[]; masuk?: number}> = ({left, top, size, w, lines, op, pop, masuk = 1}) => {
  const pitch = Math.round(size * 2.85);
  const head = Math.round(size * 2.7);
  const padX = 22;
  const h = head + lines.length * pitch + 30;
  return <div style={{position: 'absolute', left, top, width: w, height: h, boxSizing: 'border-box', background: A.kertas, borderRadius: 18, boxShadow: '0 18px 0 rgba(0,0,0,0.28)', opacity: masuk, transform: `translateX(${(1 - masuk) * 220}px)`}}>
    <div style={{position: 'absolute', left: 40, top: -14, width: 90, height: 32, background: A.emas, opacity: 0.85, transform: 'rotate(-6deg)'}} />
    <div style={{position: 'absolute', right: 40, top: -14, width: 90, height: 32, background: A.emas, opacity: 0.85, transform: 'rotate(5deg)'}} />
    <div style={{position: 'absolute', left: padX, top: 34, width: Math.round(w * 0.32), height: 10, borderRadius: 5, background: A.emas}} />
    {lines.map((ln, k) => {
      const y = head + k * pitch;
      const po = pop ? pop[k] : 0;
      return <React.Fragment key={k}>
        <div style={{position: 'absolute', left: padX, top: y + pitch - 6, width: w - padX * 2, height: 0, borderTop: `3px dashed rgba(20,21,94,0.22)`}} />
        <div style={{position: 'absolute', left: padX, top: y, opacity: op[k], transform: `scale(${1 + 0.08 * po})`, transformOrigin: '0 50%'}}><Baris text={ln} size={size} w={w - padX * 2} h={pitch - 6} /></div>
      </React.Fragment>;
    })}
  </div>;
};
const papanH = (size: number, n: number) => Math.round(size * 2.7) + n * Math.round(size * 2.85) + 30;

// ---------- S1: gambar Hokusai duotone di bingkai kertas + hook ----------
// Seluruh blok diskala seragam 1,14 (asal atas-tengah) supaya sepertiga bawah tidak kosong; gambar tetap tanpa distorsi.
const Hook: React.FC<{f: number; sumber: string}> = ({f, sumber}) => {
  const z = 1.0 + 0.07 * pr(f, 0, 190, lin);
  const dx = -22 * pr(f, 0, 190, lin);
  const sweep = pr(f, 12, 70, lin);
  const tag = sp(f, 105, 11);
  const ayun = Math.sin(f / 9) * 7 * tag;
  const bob = Math.sin(f / 16) * 4;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, transform: 'scale(1.14)', transformOrigin: '50% 0%'}}>
    <div style={{position: 'absolute', left: 100, top: 60 + bob, width: 880, height: 655, background: A.kertas, boxSizing: 'border-box', padding: '24px 24px 0 24px', boxShadow: '0 22px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'relative', width: 832, height: 553, overflow: 'hidden', isolation: 'isolate', background: A.navy}}>
        <Img src={staticFile('T45/edo.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 832, height: 553, objectFit: 'cover', filter: 'grayscale(1) contrast(1.15)', transform: `translateX(${dx}px) scale(${z})`, transformOrigin: '60% 50%'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.emas, mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.navy, mixBlendMode: 'lighten'}} />
        <div style={{position: 'absolute', left: -140 + sweep * 1100, top: 0, width: 120, height: 553, background: 'linear-gradient(90deg, rgba(232,163,61,0), rgba(255,255,255,0.35), rgba(232,163,61,0))', opacity: sweep > 0 && sweep < 1 ? 1 : 0}} />
      </div>
      <div style={{position: 'absolute', right: 28, bottom: 24, fontFamily: J, fontWeight: 600, fontSize: 24, lineHeight: '30px', color: A.tinta, whiteSpace: 'nowrap'}}>{sumber}</div>
    </div>
    <div style={{position: 'absolute', left: 836, top: 18, width: 130, height: 190, transformOrigin: '50% 0%', transform: `rotate(${ayun}deg) scale(${tag})`, opacity: Math.min(1, tag * 1.5)}}>
      <svg width={130} height={190} viewBox="0 0 130 190"><path d="M65 4 L65 40" stroke={A.putih} strokeWidth={5} /><path d="M20 44 L110 44 L122 70 L122 176 L8 176 L8 70 Z" fill={A.emas} stroke={A.putih} strokeWidth={4} /><circle cx={65} cy={64} r={9} fill={A.navy} /><rect x={30} y={96} width={70} height={10} rx={5} fill={A.navy} /><rect x={30} y={120} width={52} height={10} rx={5} fill={A.navy} /><rect x={30} y={144} width={62} height={10} rx={5} fill={A.navy} /></svg>
    </div>
  </div>;
};

// ---------- S2: kartu catatan sumber, diketik per kata ----------
const WK1 = [6.9, 7.68, 8.0, 8.3, 8.54, 8.82, 8.98].map(S);
const WK2 = [12.1, 12.52, 12.98, 13.54, 13.82, 14.14, 14.26].map(S);
const waktuKata = (arr: number[], k: number) => (k < arr.length ? arr[k] : arr[arr.length - 1] + (k - arr.length + 1) * 6);
const Kartu: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const baris = [L[0].split(' ').filter(Boolean), L[1].split(' ').filter(Boolean)];
  const wk = [WK1, WK2];
  const masuk = pr(f, 189, 205);
  const aktif = (b: number) => {
    let a = -1;
    baris[b].forEach((_, k) => {
      if (f >= waktuKata(wk[b], k)) a = k;
    });
    return a;
  };
  const selesai = (b: number) => f >= waktuKata(wk[b], baris[b].length - 1) + 14;
  const edo = pr(f, S(9.9), S(9.9) + 12);
  const src = pr(f, S(10.34), S(10.34) + 12);
  return <div style={{position: 'absolute', left: 90, top: 40, width: 900}}>
    <div style={{boxSizing: 'border-box', padding: '40px 44px 34px 44px', background: A.kertas, borderRadius: 28, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: masuk, transform: `translateY(${(1 - masuk) * 50}px)`}}>
      {[0, 1].map((b) => <div key={b} style={{fontFamily: J, fontWeight: 800, fontSize: 54, lineHeight: '68px', color: A.navy, marginTop: b ? 22 : 0, minHeight: 136}}>
        {baris[b].map((w, k) => {
          const a = waktuKata(wk[b], k);
          const op = pr(f, a, a + 4);
          if (f < a - 1) return null;
          const kur = !selesai(b) && k === aktif(b) && Math.floor(f / 5) % 2 === 0;
          const hi = b === 1 && k >= baris[b].length - 3;
          const sorot = pr(f, a + 4, a + 14);
          return <span key={k} style={{position: 'relative', display: 'inline-block', marginRight: 14, opacity: op, transform: `translateY(${(1 - op) * 14}px)`}}>
            {hi ? <span style={{position: 'absolute', left: -7, right: -7, top: 14, bottom: 6, background: A.emas, borderRadius: 8, transformOrigin: '0 50%', transform: `scaleX(${sorot})`}} /> : null}
            <span style={{position: 'relative'}}>{w}</span>
            <span style={{position: 'absolute', right: -10, top: 12, width: 6, height: 54, background: A.emas, opacity: kur ? 1 : 0}} />
          </span>;
        })}
      </div>)}
      <div style={{marginTop: 18, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: A.tinta, opacity: src}}>{L[3]}</div>
    </div>
    <div style={{marginTop: 34, display: 'inline-block', padding: '12px 28px', boxSizing: 'border-box', border: `3px solid ${A.emas}`, borderRadius: 16, background: A.kartu, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '42px', color: A.emas, opacity: edo, transform: `translateY(${(1 - edo) * 24}px)`}}>{L[2]}</div>
  </div>;
};

// ---------- S3: chat SIMULASI, tiga gelembung + penghitung ----------
const T3 = [S(15.5), S(17.0), S(18.5)];
const Chat: React.FC<{f: number; L: string[]}> = ({f, L}) => {
  const bub = L[1].replace(/\s*\(.*\)\s*$/, '');
  const ket = (L[1].match(/\(([^)]*)\)/) || ['', ''])[1];
  const n = T3.filter((x) => f >= x).length;
  const warna = [A.redup, A.emas, A.putih];
  const ent = pr(f, 453, 469);
  const capek = pr(f, S(18.42), S(18.42) + 6);
  const goyang = f >= S(18.42) && f < S(18.42) + 40 ? Math.sin(f * 1.1) * 6 * (1 - (f - S(18.42)) / 40) : 0;
  const bonus = n > 0 ? sp(f, T3[n - 1], 9) : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 90, top: 20, width: 900, height: 790, boxSizing: 'border-box', borderRadius: 44, background: A.kartu, border: `4px solid ${A.redup}`, opacity: ent, transform: `translateY(${(1 - ent) * 40}px)`}}>
      {T3.map((t0, k) => {
        const p = sp(f, t0, 12);
        const kiri = k % 2 === 0;
        return <div key={k} style={{position: 'absolute', left: 0, top: 50 + k * 190, width: 900, height: 140, opacity: Math.min(1, p * 1.6), transform: `translateX(${goyang * (kiri ? 1 : -1)}px) scale(${0.7 + 0.3 * p})`, transformOrigin: kiri ? '0 50%' : '100% 50%'}}>
          <div style={{position: 'absolute', left: kiri ? 40 : 790, top: 35, width: 70, height: 70}}><Avatar size={70} warna={warna[k]} /></div>
          <div style={{position: 'absolute', left: kiri ? 130 : 200, top: 8, width: 570, height: 124, boxSizing: 'border-box', background: A.kertas, borderRadius: kiri ? '30px 30px 30px 8px' : '30px 30px 8px 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '70px', color: A.navy}}>{bub}</div>
        </div>;
      })}
      <div style={{position: 'absolute', left: 40, top: 640, width: 820, height: 110, display: 'flex', alignItems: 'center'}}>
        <div style={{width: 104, height: 104, borderRadius: 52, background: A.emas, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: M, fontWeight: 700, fontSize: 62, color: A.navy, transform: `scale(${1 + 0.18 * Math.max(0, 1 - bonus) + 0.0 * capek})`, opacity: n > 0 ? 1 : 0.35}}>{n}</div>
        <div style={{marginLeft: 26, fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: A.putih, opacity: pr(f, T3[2] + 4, T3[2] + 16), transform: `translateX(${(1 - pr(f, T3[2] + 4, T3[2] + 16)) * -20}px)`}}>{ket}</div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 100, top: 836, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '40px', color: A.redup, whiteSpace: 'nowrap', opacity: pr(f, 470, 486)}}>{L[2]}</div>
  </div>;
};

// ---------- S4 + S5: catatan HP diketik, kertas/papan, kartu story dan bio ----------
const PH = {left: 40, top: 70, w: 560, rowTop: 180, pitch: 118, size: 36, padX: 32};
const PAP = {left: 640, top: 70, size: 26, w: 400};
const Meja45: React.FC<{f: number; L3: string[]; L4: string[]}> = ({f, L3, L4}) => {
  const daftar = L3.slice(2, 7);
  const ent = sp(f, 605, 13);
  const pn = daftar.map((ln, k) => Math.max(0, Math.min(ln.length, Math.floor((f - RS[k]) * CPF))));
  const aktifK = RS.reduce((acc, r, k) => (f >= r ? k : acc), -1);
  const blink = Math.floor(f / 6) % 2 === 0;
  const kertasMasuk = pr(f, S(25.3), S(25.3) + 18);
  const fp = FS.map((s) => pr(f, s, s + FD, inout));
  const landed = FS.map((s) => (f >= s + FD ? 1 : 0));
  const pop = FS.map((s) => (f >= s + FD ? Math.max(0, 1 - (f - s - FD) / 8) : 0));
  const kata = L4[1].split(' ');
  const story = kata.find((w) => w === 'story') || '';
  const bio = (kata[kata.length - 1] || '').replace(/[^\p{L}]/gu, '');
  const simHP = L3[1].split(':')[0];
  const simPapan = L4[2].split(':')[0];
  const pHP = (k: number) => (aktifK === k && pn[k] < daftar[k].length) || (k === 4 && pn[4] >= daftar[4].length && f < FS[4]);
  // baris asli di HP langsung hilang saat chip lepas; HP lalu redup setelah chip terakhir lepas
  const rowOp = (k: number) => 1 - pr(f, FS[k], FS[k] + 3, lin);
  const phoneOut = 1 - pr(f, FS[4] + 2, FS[4] + 14, lin);
  const mejaOut = 1 - pr(f, MEJA_KELUAR[0], MEJA_KELUAR[1], lin);
  const cardP = (t0: number) => sp(f, t0, 12);
  const kartu = (t0: number, jenis: 'story' | 'bio', label: string, top: number) => {
    const p = cardP(t0);
    return <div key={jenis} style={{position: 'absolute', left: 40, top, width: 560, height: 340, boxSizing: 'border-box', background: A.kartu, border: `4px solid ${A.emas}`, borderRadius: 28, opacity: Math.min(1, p * 1.5), transform: `scale(${0.75 + 0.25 * p})`, transformOrigin: '50% 50%'}}>
      <svg width={56} height={56} viewBox="0 0 56 56" style={{position: 'absolute', left: 18, top: 12}}>
        {jenis === 'story'
          ? <><circle cx={28} cy={28} r={22} fill="none" stroke={A.emas} strokeWidth={5} /><circle cx={28} cy={28} r={12} fill={A.redup} /></>
          : <><circle cx={28} cy={28} r={24} fill={A.redup} /><circle cx={28} cy={22} r={9} fill={A.kartu} /><path d="M12 46 C 16 34, 40 34, 44 46" fill={A.kartu} /></>}
      </svg>
      <div style={{position: 'absolute', left: 86, top: 12, fontFamily: J, fontWeight: 800, fontSize: 42, lineHeight: '56px', color: A.emas}}>{label}</div>
      <Chip text={simPapan} gold left={330} top={10} size={28} />
      <div style={{position: 'absolute', left: 18, top: 78, width: 516, height: 238, boxSizing: 'border-box', background: A.kertas, borderRadius: 16}}>
        {[0, 1, 2].map((k) => {
          const o = pr(f, t0 + 8 + k * 4, t0 + 14 + k * 4);
          return <div key={k} style={{position: 'absolute', left: 18, top: 8 + k * 76, opacity: o}}><Baris text={daftar[k]} size={34} w={480} h={72} /></div>;
        })}
      </div>
    </div>;
  };
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: mejaOut}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: phoneOut}}>
      <Chip text={simHP} gold left={40} top={2} size={34} o={pr(f, 610, 624)} />
      <div style={{position: 'absolute', left: PH.left, top: PH.top, width: PH.w, height: 750, boxSizing: 'border-box', borderRadius: 60, border: `8px solid ${A.redup}`, background: A.kertas, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: Math.min(1, ent * 1.6), transform: `translateY(${(1 - ent) * 120}px)`}}>
        <div style={{position: 'absolute', left: 190, top: 16, width: 160, height: 18, borderRadius: 9, background: A.navy, opacity: 0.85}} />
        <svg width={500} height={50} style={{position: 'absolute', left: 24, top: 56}}><path d="M16 12 L4 26 L16 40" fill="none" stroke={A.navy2} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><circle cx={440} cy={26} r={5} fill={A.navy2} /><circle cx={460} cy={26} r={5} fill={A.navy2} /><circle cx={480} cy={26} r={5} fill={A.navy2} /></svg>
      </div>
      {daftar.map((ln, k) => {
        const top = PH.rowTop + k * PH.pitch;
        return <React.Fragment key={k}>
          <div style={{position: 'absolute', left: PH.left + PH.padX, top: top + PH.pitch - 10, width: PH.w - PH.padX * 2, height: 0, borderTop: `3px solid rgba(20,21,94,0.14)`, opacity: ent}} />
          {f >= RS[k] ? <div style={{position: 'absolute', left: PH.left + PH.padX, top, opacity: rowOp(k)}}><Baris text={ln} n={pn[k]} size={PH.size} w={PH.w - PH.padX * 2} h={PH.pitch - 10} kursor={pHP(k)} on={blink} /></div> : null}
        </React.Fragment>;
      })}
      <div style={{position: 'absolute', left: 40, top: 830, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '40px', color: A.redup, whiteSpace: 'nowrap', opacity: pr(f, 630, 646)}}>{L3[7]}</div>
    </div>

    <Chip text={simPapan} gold left={640} top={2} size={34} o={kertasMasuk} />
    <Papan left={PAP.left} top={PAP.top} size={PAP.size} w={PAP.w} lines={daftar} op={landed} pop={pop} masuk={kertasMasuk} />
    {kartu(KARTU_MASUK[0], 'story', story, 70)}
    {kartu(KARTU_MASUK[1], 'bio', bio, 440)}
    <div style={{position: 'absolute', left: 640, top: 572, width: 400, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: A.redup, opacity: pr(f, 860, 876)}}>{L4[3]}</div>

    {daftar.map((ln, k) => {
      const p = fp[k];
      if (f < FS[k] || p >= 1) return null;
      const x = lerp(PH.left + PH.padX, PAP.left + 22, p);
      const y0 = PH.rowTop + k * PH.pitch;
      const y1 = PAP.top + Math.round(PAP.size * 2.7) + k * Math.round(PAP.size * 2.85);
      const y = lerp(y0, y1, p) - Math.sin(p * Math.PI) * 80;
      const size = lerp(PH.size, PAP.size, p);
      const w = lerp(PH.w - PH.padX * 2, PAP.w - 44, p);
      const h = lerp(PH.pitch - 10, Math.round(PAP.size * 2.85) - 6, p);
      return <div key={k} style={{position: 'absolute', left: x, top: y, zIndex: 5, filter: `drop-shadow(0 ${Math.round(14 * Math.sin(p * Math.PI))}px 0 rgba(0,0,0,0.3))`}}>
        <div style={{background: A.kertas, borderRadius: 10, padding: '0 6px', marginLeft: -6}}><Baris text={ln} size={Math.round(size)} w={w} h={h} /></div>
      </div>;
    })}
  </div>;
};

// ---------- S6: bandingan dua sisi ----------
const Bandingan: React.FC<{f: number; L2: string[]; L3: string[]; L5: string[]}> = ({f, L2, L3, L5}) => {
  const daftar = L3.slice(2, 7);
  const bub = L2[1].replace(/\s*\(.*\)\s*$/, '');
  const ent = pr(f, 896, 916);
  const tb = [914, 922, 930];
  const keluar = pr(f, 944, 970, inout);
  const tengah = pr(f, 948, 976, inout);
  const baris = daftar.map((_, k) => pr(f, 926 + k * 4, 934 + k * 4));
  const mata = sp(f, 968, 10);
  const cek = pr(f, 976, 990);
  const SZ = 30;
  const pw = 460;
  const left0 = 560;
  const bx = lerp(left0, 310, tengah);
  const sc = 1 + 0.08 * tengah;
  const ph = papanH(SZ, 5);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <Chip text={L5[2]} left={40} top={0} size={32} o={ent} />
    <div style={{position: 'absolute', left: 30, top: 74, width: 480, height: 630, boxSizing: 'border-box', border: `4px dashed ${A.redup}`, borderRadius: 30, opacity: ent * (1 - keluar), transform: `translateX(${-keluar * 640}px)`}} />
    {tb.map((t0, k) => {
      const p = sp(f, t0, 12);
      return <div key={k} style={{position: 'absolute', left: 60, top: 120 + k * 150, width: 420, height: 110, boxSizing: 'border-box', background: A.kertas, borderRadius: '28px 28px 28px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: A.navy, opacity: Math.min(1, p * 1.6) * (1 - keluar), transform: `translateX(${-keluar * 640 - (k % 2 ? -20 : 0)}px) scale(${0.7 + 0.3 * p})`, transformOrigin: '0 50%'}}>{bub}</div>;
    })}
    <div style={{position: 'absolute', left: 235, top: 596, opacity: pr(f, 934, 946) * (1 - keluar), transform: `translateX(${-keluar * 640}px)`}}><Silang size={80} /></div>
    <div style={{position: 'absolute', left: 530, top: 74, width: 500, height: 630, boxSizing: 'border-box', border: `4px dashed ${A.emas}`, borderRadius: 30, opacity: ent * (1 - tengah)}} />
    <div style={{position: 'absolute', left: bx, top: 104, width: pw, transform: `scale(${sc})`, transformOrigin: '50% 0%'}}>
      <Papan left={0} top={0} size={SZ} w={pw} lines={daftar} op={baris} masuk={pr(f, 900, 918)} />
      <div style={{position: 'absolute', right: -26, top: ph - 50, opacity: cek, transform: `scale(${0.6 + 0.4 * cek})`}}><Ceklis p={cek} size={96} /></div>
    </div>
    <svg width={190} height={120} viewBox="0 0 190 120" style={{position: 'absolute', left: 445, top: 710, opacity: Math.min(1, mata * 1.6), transform: `scale(${0.5 + 0.5 * mata})`}}>
      <path d="M10 60 C 50 8, 140 8, 180 60 C 140 112, 50 112, 10 60 Z" fill={A.kartu} stroke={A.emas} strokeWidth={8} /><circle cx={95} cy={60} r={26} fill={A.emas} /><circle cx={95} cy={60} r={11} fill={A.navy} />
    </svg>
  </div>;
};

// ---------- S7: penutup ----------
const Bintang: React.FC<{x: number; y: number; s: number; t: number; d: number}> = ({x, y, s, t, d}) => {
  const o = 0.5 + 0.5 * Math.sin((t + d) / 6);
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill={A.emas} /></svg>;
};
const Mini: React.FC<{x: number; y: number; t: number; d: number; children: React.ReactNode}> = ({x, y, t, d, children}) => {
  const o = pr(t, d, d + 14) * 0.75;
  return <div style={{position: 'absolute', left: x, top: y, width: 130, height: 110, borderRadius: 20, border: `3px solid ${A.redup}`, background: A.kartu, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
};
// maskot diperbesar 660 -> 780 dan turun ke tengah-bawah supaya sepertiga bawah terisi (di luar zona caption)
const Penutup: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, 4, 11);
  const bob = Math.sin(t / 8) * 12;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <Mini x={110} y={40} t={t} d={0}><svg width={70} height={90} viewBox="0 0 70 90"><rect x={6} y={4} width={58} height={82} rx={12} fill="none" stroke={A.emas} strokeWidth={6} /><rect x={18} y={24} width={34} height={6} rx={3} fill={A.redup} /><rect x={18} y={40} width={34} height={6} rx={3} fill={A.redup} /><rect x={18} y={56} width={34} height={6} rx={3} fill={A.redup} /></svg></Mini>
    <Mini x={760} y={40} t={t} d={6}><svg width={90} height={80} viewBox="0 0 90 80"><path d="M8 8 H82 V56 H34 L16 72 V56 H8 Z" fill="none" stroke={A.redup} strokeWidth={6} strokeLinejoin="round" /></svg></Mini>
    <Mini x={110} y={730} t={t} d={12}><svg width={80} height={80} viewBox="0 0 80 80"><rect x={8} y={8} width={64} height={64} rx={8} fill="none" stroke={A.emas} strokeWidth={6} /><rect x={22} y={26} width={36} height={6} rx={3} fill={A.redup} /><rect x={22} y={44} width={36} height={6} rx={3} fill={A.redup} /></svg></Mini>
    <Mini x={760} y={730} t={t} d={18}><Ceklis p={1} size={80} /></Mini>
    <div style={{position: 'absolute', left: 310, top: 810, width: 460, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 120})`}} />
    <Img src={maskot} style={{position: 'absolute', left: 150, top: 50 + bob, width: 780, height: 780, transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -12}deg)`, opacity: Math.min(1, p * 1.6)}} />
    <Bintang x={130} y={230} s={70} t={t} d={0} />
    <Bintang x={840} y={210} s={80} t={t} d={20} />
    <Bintang x={860} y={600} s={56} t={t} d={40} />
    <Bintang x={120} y={620} s={60} t={t} d={60} />
  </div>;
};

// ---------- judul overlay (teks layar dari props), atas aman: mulai y 215 ----------
type Ln = {txt: string; size: number; d?: number; kunci?: string[]};
type Blok = {a: number; b: number; lines: Ln[]};
// Judul S6 ditunda ke 908 (VO "Harganya" 892) supaya meja S5 sudah hilang (opasitas 0 di 906); judul S5 diperpanjang sampai 906.
const buatBlok = (L: string[][]): Blok[] => [
  {a: 0, b: 183, lines: [{txt: L[0][0], size: 64, kunci: ['Berapa, Kak?']}, {txt: L[0][1], size: 50}]},
  {a: 450, b: 599, lines: [{txt: L[2][0], size: 54, kunci: ['SIMULASI']}]},
  {a: 599, b: 759, lines: [{txt: L[3][0], size: 54, kunci: ['5 barang terlaris']}]},
  {a: 759, b: 906, lines: [{txt: L[4][0], size: 54, kunci: ['kertas']}, {txt: L[4][1], size: 54, d: 77, kunci: ['story', 'bio']}]},
  {a: 908, b: 994, lines: [{txt: L[5][0], size: 64, kunci: ['duluan']}, {txt: L[5][1], size: 44, d: 30}]},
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
        <div style={{fontFamily: J, fontWeight: 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.2)}px`, color: A.putih}}><Kunci text={ln.txt} kunci={ln.kunci} /></div>
      </div>;
    })}
  </div>;
};
const Tutup: React.FC<{frame: number; L: string[]}> = ({frame, L}) => {
  const t = frame - V[5];
  if (t < -2) return null;
  const merek = L[0];
  const kM = merek.indexOf('aja');
  const p1 = pr(t, 0, 10);
  const p2 = pr(t, 8, 20);
  return <>
    <div style={{position: 'absolute', left: 72, width: 936, top: 215, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 30}px)`}}>{kM >= 0 ? <>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</> : merek}</div>
    <div style={{position: 'absolute', left: 72, width: 936, top: 310, padding: '24px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 54, lineHeight: '64px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{L[1]}</div>
  </>;
};

// kotak caption dinaikkan: bottom 330 (tepi bawah y1590, di atas zona UI bawah 280 px)
const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 330, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{text}</div>;
};

// ---------- komponen utama ----------
export const VideoT45: React.FC<Props> = ({vo, voVolume = 1, caption, layar, sumber}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const bloks = buatBlok(layar);
  const ada = (i: number) => frame >= RENTANG[i][0] && frame <= RENTANG[i][1];
  const st = (i: number, node: React.ReactNode) => (ada(i) ? <div key={i} style={{position: 'absolute', left: 0, top: i * GAP, width: 1080, height: 900}}>{node}</div> : null);
  const kabel = (i: number) => {
    const m = (((cam.y - 400) % GAP) + GAP) % GAP;
    return interpolate(Math.min(m, GAP - m), [20, 200], [0.1, 0.8], clamp);
  };
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: NS * GAP + 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(${-cam.x}px, ${-cam.y}px)`}}>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: i * GAP + 920, width: 8, height: GAP - 940, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: kabel(i)}} />)}
      {st(0, <Hook f={frame} sumber={(sumber && sumber[0]) || ''} />)}
      {st(1, <Kartu f={frame} L={layar[1]} />)}
      {st(2, <Chat f={frame} L={layar[2]} />)}
      {st(3, <Meja45 f={frame} L3={layar[3]} L4={layar[4]} />)}
      {st(4, <Bandingan f={frame} L2={layar[2]} L3={layar[3]} L5={layar[5]} />)}
      {st(5, <Penutup t={frame - V[5]} />)}
    </div>
    {bloks.map((b, i) => <Judul key={i} frame={frame} blok={b} />)}
    <Tutup frame={frame} L={layar[6]} />
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : Math.ceil(c.akhir * 30) + 6;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
