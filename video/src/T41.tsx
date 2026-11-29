import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28/T34), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-41 REELS autoaja.agency: Charlie Munger, inversi untuk UMKM "Tulis dulu cara bikin usahamu rugi"
 * (9:16, 1080x1920, 30 fps, tayang Min 6/12/2026). Komposisi ReelsT41, props video/naskah-T-41.json.
 * KONSEP: satu dunia "meja kerja" navy (gaya T34). Metafora: halaman buku catatan, cara rugi ditulis lalu dicoret,
 * aturan pembalik muncul di bawahnya. Delapan stasiun vertikal disambung kabel emas putus-putus, kamera pan (tanpa fade).
 *   S1 potret Munger kecil (440 px) duotone/halftone di bingkai kertas (HANYA di sini) + kredit + judul buku diketik + panah dibalik
 *   S2 kartu kutipan Inggris diketik per kata, terjemahan, bingkai "saran praktis kantor", sumber
 *   S3 cara 1 diketik/dicoret, aturan, nota SIMULASI diketik, sisa Rp80.000 menyala
 *   S4 cara 2, laci Rp3.000.000 berkurang Rp1.500.000, amplop gaji terpisah
 *   S5 cara 3, kas dan kolom gaji, cicilan pindah, kas kembali Rp2.000.000
 *   S6 cara 4, kalkulator diketik per tombol, batang omzet menyusut ke Rp900.000
 *   S7 cara 5, sepuluh kotak pesanan (tiga telat dicentang di daftar janji), lalu kamera turun ke kartu Munger TERPISAH
 *   S8 daftar "Aturan usahaku sekarang" terisi (lima cara rugi tercoret kecil), kamera mundur, maskot + wordmark + ajakan. Tanpa foto.
 * WARNA: navy #14155E, emas #E8A33D (aksen), navy2, putih, redup, kertas krem. Hijau #3DDC97 HANYA untuk aturan pembalik/centang
 *   (naskah memintanya "aturan hijau"). HURUF: Jakarta, JetBrains Mono (angka), Kalam (tulisan tangan). Semua lokal OFL.
 * FOTO: video/public/t41/munger.jpg 477x663, "Nick" (Flickr), CC BY 2.0, Wikimedia Commons. Ditampilkan 440x611 (rasio sama, tanpa distorsi,
 *   tanpa miring), hanya diwarnai duotone. Tanpa tahun lahir/wafat.
 * HOOK (f0): kalimat hook 6 kata di layar sejak frame 0 + potret, tanpa logo.
 * FRAME HERO: ~60 (hook + potret + kredit), ~553 (nota sisa Rp80.000), ~1242 (kartu Munger terpisah), ~1454 (Aturan usahaku terisi + maskot).
 * Batas adegan (frame) = mulai kalimat VO * 30 - 6 (S1 dari 0). Durasi komposisi disarankan voDurasi*30 + 72 (S8 minimal 5 dtk).
 * Hanya useCurrentFrame/interpolate/spring, tanpa CSS animation. Semua teks tampil diambil dari props `layar`/`caption`;
 * yang ditulis di sini hanya hitungan angka (kalkulator/nota) dan label grafis (gaji, kas, Pesanan n).
 */
loadFont({family: 'JBMono41', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam41', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9', hijau: '#3DDC97'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono41, "DejaVu Sans Mono", monospace';
const K = 'Kalam41, cursive';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);
const fmt = (n: number) => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const angka = (s: string) => parseInt(s.replace(/\D/g, ''), 10);
const sim = (s: string) => s.replace(/^SIMULASI:?\s*/, '');

// ---------- waktu (frame, dari mulai kalimat VO * 30 - 6) ----------
const B = [0, 242, 413, 634, 785, 926, 1042, 1334];
const GAP = 1500;
const ANCHOR = 960;
const NS = 8;
const SH = 700; // kamera turun ke kartu Munger di S7

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]};
type Pr = {t: number; layar: string[][]};

// ---------- kamera: [frame, y dunia, zoom, easeMasuk] ----------
type KF = [number, number, number, number];
const ZOOM: [number, number][] = [[1.0, 1.05], [1.0, 1.04], [1.0, 1.03], [1.0, 1.04], [1.0, 1.04], [1.0, 1.05], [1.0, 1.03], [1.0, 0.92]];
const Y = (i: number) => i * GAP + 400;
const buatKs = (END: number): KF[] => {
  const ks: KF[] = [];
  for (let i = 0; i < NS; i++) {
    const s0 = i === 0 ? 0 : B[i] + 6;
    if (i === 6) {
      ks.push([s0, Y(i), ZOOM[i][0], 1]);
      ks.push([B[6] + 100, Y(i), ZOOM[i][1], 0]);
      ks.push([B[6] + 128, Y(i) + SH, 1.0, 1]);
      ks.push([B[7] - 12, Y(i) + SH, 1.03, 0]);
    } else if (i === 7) {
      ks.push([s0, Y(i), 1.0, 1]);
      ks.push([B[7] + 100, Y(i), 1.0, 0]);
      ks.push([END, Y(i), ZOOM[i][1], 0]);
    } else {
      ks.push([s0, Y(i), ZOOM[i][0], i === 0 ? 0 : 1]);
      ks.push([B[i + 1] - 12, Y(i), ZOOM[i][1], 0]);
    }
  }
  return ks;
};
const kamera = (frame: number, END: number) => {
  const ks = buatKs(END);
  let i = 0;
  while (i < ks.length - 2 && frame >= ks[i + 1][0]) i++;
  const a = ks[i];
  const b = ks[i + 1];
  const p0 = Math.min(1, Math.max(0, (frame - a[0]) / (b[0] - a[0])));
  const p = b[3] ? inout(p0) : p0;
  return {y: lerp(a[1], b[1], p), s: lerp(a[2], b[2], p)};
};
const TITIK_DIAM = [...Array.from({length: NS}, (_, i) => Y(i)), Y(6) + SH];

// ---------- potongan umum ----------
const Cek: React.FC<{c: number; size?: number; warna?: string}> = ({c, size = 64, warna = A.hijau}) => <svg width={size} height={size} viewBox="0 0 90 90"><path d="M16 46 L36 66 L74 20" fill="none" stroke={warna} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={100} strokeDashoffset={100 * (1 - c)} /></svg>;

const SimLabel: React.FC<{text: string; t: number; d: number}> = ({text, t, d}) => {
  const o = pr(t, d, d + 10);
  return <div style={{position: 'absolute', left: 100, top: 0, width: 800, opacity: o, transform: `translateY(${(1 - o) * 20}px)`, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: A.redup}}>
    <span style={{display: 'inline-block', padding: '0 14px', marginRight: 12, background: A.emas, color: A.navy, borderRadius: 10, fontFamily: M, fontSize: 28, lineHeight: '38px'}}>SIMULASI</span>{sim(text)}
  </div>;
};

// ---------- S1: potret Munger (duotone + halftone, tanpa distorsi) ----------
const Foto: React.FC<Pr> = ({t, layar}) => {
  const z = 1 + 0.06 * pr(t, 0, 242, lin);
  const bob = Math.sin(t / 14) * 6;
  const judul = layar[2][0];
  const n = Math.floor(pr(t, 20, 20 + judul.length * 1.1, lin) * judul.length);
  const garis = pr(t, 100, 130);
  const balik = pr(t, 196, 226, inout);
  const flip = pr(t, 60, 92, inout);
  const glow = 6 + 10 * (0.5 + 0.5 * Math.sin(t / 7));
  const kursor = (n < judul.length || t < 140) && Math.floor(t / 5) % 2 === 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 72, top: bob, width: 488, height: 659, background: A.kertas, padding: 24, boxSizing: 'border-box', boxShadow: '0 22px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'relative', width: 440, height: 611, overflow: 'hidden', isolation: 'isolate', background: A.navy}}>
        <Img src={staticFile('t41/munger.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 440, height: 611, filter: 'grayscale(1) contrast(1.12)', transform: `scale(${z})`, transformOrigin: '50% 40%'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.emas, mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.navy, mixBlendMode: 'lighten'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(rgba(20,21,94,0.6) 2.2px, transparent 2.7px)', backgroundSize: '9px 9px', backgroundPosition: `${t * 0.3}px 0px`, mixBlendMode: 'multiply', opacity: 0.45}} />
      </div>
    </div>
    {/* panah dibalik = inversi (dekor di dalam batas 940 px) */}
    <div style={{position: 'absolute', left: 640, top: 150 + bob, width: 240, height: 380}}>
      <svg width={240} height={380} viewBox="0 0 240 380" style={{overflow: 'visible'}}>
        <g transform={`translate(120 190) rotate(${180 * Math.max(flip, balik) * (balik > 0 ? 1 : 1)}) translate(-120 -190)`} style={{filter: `drop-shadow(0 0 ${Math.round(glow)}px ${A.emas})`}}>
          <polygon points="120,10 200,120 150,120 150,260 90,260 90,120 40,120" fill={A.emas} stroke={A.putih} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <line x1={40} y1={340} x2={200} y2={340} stroke={A.redup} strokeWidth={5} strokeDasharray="12 10" />
      </svg>
    </div>
    <div style={{position: 'absolute', left: 72, width: 868, top: 690, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.redup, whiteSpace: 'nowrap'}}>{layar[0][2]}</div>
    <div style={{position: 'absolute', left: 72, top: 755, width: 868, height: 112, boxSizing: 'border-box', background: A.kertas, borderRadius: 20, boxShadow: '0 14px 0 rgba(0,0,0,0.28)', opacity: pr(t, 14, 26), overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 30, top: 0, fontFamily: K, fontWeight: 700, fontSize: 56, lineHeight: '100px', color: A.navy, whiteSpace: 'nowrap'}}>{judul.slice(0, n)}<span style={{display: 'inline-block', width: 5, height: 56, marginLeft: 4, verticalAlign: 'middle', background: A.emas, opacity: kursor ? 1 : 0}} /></div>
      <div style={{position: 'absolute', left: 30, top: 88, width: 600 * garis, height: 6, borderRadius: 3, background: A.emas}} />
    </div>
  </div>;
};

// ---------- S2: kartu kutipan diketik per kata ----------
const Kutipan: React.FC<Pr> = ({t, layar}) => {
  const L = layar[1];
  const kata = L[1].split(' ');
  const masuk = pr(t, 0, 14);
  const mulaiKata = (k: number) => 12 + k * 6;
  const terakhir = kata.reduce((acc, _, k) => (t >= mulaiKata(k) ? k : acc), -1);
  const mengetik = t < mulaiKata(kata.length - 1) + 10;
  const tt = mulaiKata(kata.length - 1) + 12;
  const sorot = pr(t, 40, 56);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 100, top: 20, width: 800, boxSizing: 'border-box', padding: '28px 44px 36px 44px', background: A.kertas, borderRadius: 28, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: masuk, transform: `translateY(${(1 - masuk) * 50}px)`}}>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '48px', color: A.navy, display: 'flex', flexWrap: 'wrap', columnGap: 12}}>
        {kata.map((w, k) => {
          const a = mulaiKata(k);
          const o = pr(t, a, a + 4);
          const adaKursor = mengetik && k === terakhir && Math.floor(t / 5) % 2 === 0;
          const hi = w.indexOf('inversion') >= 0;
          return <span key={k} style={{position: 'relative', display: 'inline-block', opacity: o, transform: `translateY(${(1 - o) * 12}px)`}}>
            {hi ? <span style={{position: 'absolute', left: -6, right: -6, top: 6, bottom: 2, background: A.emas, borderRadius: 8, transformOrigin: '0 50%', transform: `scaleX(${sorot})`}} /> : null}
            <span style={{position: 'relative'}}>{w}</span>
            <span style={{position: 'absolute', right: -8, top: 6, width: 5, height: 38, background: A.emas, opacity: adaKursor ? 1 : 0}} />
          </span>;
        })}
      </div>
      <div style={{marginTop: 22, paddingTop: 18, borderTop: `3px solid ${A.redup}`, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: A.navy2, opacity: pr(t, tt, tt + 12)}}>{L[2]}</div>
      <div style={{marginTop: 22, padding: '12px 20px', background: A.emas, borderRadius: 14, fontFamily: J, fontWeight: 800, fontSize: 32, lineHeight: '40px', color: A.navy, opacity: pr(t, tt + 16, tt + 28), transform: `translateY(${(1 - pr(t, tt + 16, tt + 28)) * 20}px)`}}>{L[3]}</div>
      <div style={{marginTop: 18, fontFamily: J, fontWeight: 600, fontSize: 28, lineHeight: '36px', color: A.navy2, opacity: pr(t, tt + 34, tt + 46)}}>{L[4]}</div>
    </div>
  </div>;
};

// ---------- S3: nota SIMULASI ----------
const Nota: React.FC<Pr> = ({t, layar}) => {
  const L = layar[2];
  const [lhs, rhs] = sim(L[3]).split(' = ');
  const bagian = lhs.split(' - ');
  const baris = [bagian[0], '- ' + bagian[1]];
  const [lbl, nilai] = rhs.split(' ');
  const rowT = [66, 84];
  const card = pr(t, 46, 60);
  const garis = pr(t, 104, 114);
  const hitung = pr(t, 118, 140, lin);
  const tampil = t < 140 ? fmt(angka(nilai) * hitung) : nilai;
  const big = sp(t, 118, 11);
  const glow = t >= 118 ? 10 + 14 * (0.5 + 0.5 * Math.sin(t / 6)) : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <SimLabel text={L[3]} t={t} d={30} />
    <div style={{position: 'absolute', left: 100, top: 150, width: 800, height: 260, boxSizing: 'border-box', background: A.kertas, borderRadius: 24, boxShadow: '0 18px 0 rgba(0,0,0,0.28)', opacity: card, transform: `translateY(${(1 - card) * 40}px)`}}>
      {baris.map((r, k) => {
        const n = Math.floor(pr(t, rowT[k], rowT[k] + r.length * 1.1, lin) * r.length);
        return <div key={k} style={{position: 'absolute', left: 40, top: 28 + k * 78, fontFamily: M, fontWeight: 700, fontSize: 48, lineHeight: '64px', color: A.navy, whiteSpace: 'nowrap'}}>{r.slice(0, n)}</div>;
      })}
      <div style={{position: 'absolute', left: 40, top: 196, width: 720 * garis, height: 6, borderRadius: 3, background: A.navy}} />
    </div>
    <div style={{position: 'absolute', left: 100, top: 450, width: 800, height: 220, boxSizing: 'border-box', border: `4px solid ${A.emas}`, borderRadius: 28, background: A.kartu, boxShadow: `0 0 ${Math.round(glow)}px ${A.emas}`, opacity: pr(t, 114, 124), overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 30, top: 70, padding: '0 18px', height: 68, borderRadius: 14, background: A.emas, fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '68px', color: A.navy}}>{lbl}</div>
      <div style={{position: 'absolute', left: 190, top: 0, fontFamily: M, fontWeight: 700, fontSize: 104, lineHeight: '212px', color: A.emas, whiteSpace: 'nowrap', transform: `scale(${0.8 + 0.2 * big})`, transformOrigin: '0 50%'}}>{tampil}</div>
    </div>
  </div>;
};

// ---------- S4: laci dan amplop gaji ----------
const Laci: React.FC<Pr> = ({t, layar}) => {
  const L = layar[3];
  const a = (L[2].match(/Rp[\d.]+/g) || []) as string[];
  const total = angka(a[0]);
  const ambil = angka(a[1]);
  const kurang = pr(t, 30, 52, inout);
  const level = (total - ambil * kurang) / total;
  const masuk = pr(t, 16, 30);
  const terbang = pr(t, 30, 52, inout);
  const masukAmplop = pr(t, 84, 108, inout);
  const cx = lerp(lerp(500, 570, terbang), 610, masukAmplop);
  const cy = lerp(lerp(300, 470, terbang), 270, masukAmplop);
  const chipO = pr(t, 30, 36);
  const env = pr(t, 78, 92);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <SimLabel text={L[2]} t={t} d={16} />
    <div style={{position: 'absolute', left: 100, top: 150, width: 420, height: 400, boxSizing: 'border-box', borderRadius: 28, border: `4px solid ${kurang > 0.5 ? A.emas : A.redup}`, background: A.navy2, opacity: masuk, transform: `translateY(${(1 - masuk) * 40}px)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '52px', color: A.putih, whiteSpace: 'nowrap'}}>{fmt(total - ambil * kurang)}</div>
      <div style={{position: 'absolute', left: 30, top: 100, width: 356, height: 220, borderRadius: 14, background: A.navy, border: `3px solid ${A.redup}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 220 * level, background: A.emas, opacity: 0.85}} />
      </div>
      <div style={{position: 'absolute', left: 150, top: 340, width: 120, height: 14, borderRadius: 7, background: A.redup}} />
    </div>
    <div style={{position: 'absolute', left: 590, top: 150, width: 310, height: 220, boxSizing: 'border-box', border: `4px dashed ${A.emas}`, borderRadius: 24, opacity: env}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', fontFamily: K, fontWeight: 700, fontSize: 52, lineHeight: '64px', color: A.emas}}>gaji</div>
    </div>
    <div style={{position: 'absolute', left: cx, top: cy, width: 270, height: 70, boxSizing: 'border-box', borderRadius: 16, background: A.emas, border: `3px solid ${A.putih}`, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '64px', color: A.navy, opacity: chipO, whiteSpace: 'nowrap', overflow: 'hidden'}}>{a[1]}</div>
    <div style={{position: 'absolute', left: 100, width: 800, top: 600, fontFamily: J, fontWeight: 700, fontSize: 38, lineHeight: '48px', color: A.putih, opacity: pr(t, 60, 72), transform: `translateY(${(1 - pr(t, 60, 72)) * 20}px)`}}>{L[3]}</div>
  </div>;
};

// ---------- S5: kas dan kolom gaji ----------
const Kas: React.FC<Pr> = ({t, layar}) => {
  const L = layar[4];
  const a = (L[2].match(/Rp[\d.]+/g) || []) as string[];
  const laba = angka(a[0]);
  const cicil = angka(a[1]);
  const turun = pr(t, 40, 52, inout) - pr(t, 92, 104, inout);
  const nilai = laba - cicil * turun;
  const kotak = pr(t, 22, 36);
  const pindah = pr(t, 78, 96, inout);
  const chipO = pr(t, 36, 42);
  const cx = lerp(130, 600, pindah);
  const cy = lerp(350, 330, pindah);
  const hasil1 = pr(t, 52, 58) * (1 - pr(t, 92, 100));
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <SimLabel text={L[2]} t={t} d={22} />
    <div style={{position: 'absolute', left: 100, top: 160, width: 400, height: 300, boxSizing: 'border-box', borderRadius: 26, background: A.navy2, border: `4px solid ${hasil1 > 0.5 ? A.putih : A.emas}`, opacity: kotak, transform: `translateY(${(1 - kotak) * 40}px)`}}>
      <div style={{position: 'absolute', left: 20, top: 16, padding: '0 16px', height: 50, borderRadius: 12, background: A.emas, fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '50px', color: A.navy}}>kas</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 82, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 44, lineHeight: '56px', color: nilai < laba ? A.putih : A.emas, whiteSpace: 'nowrap'}}>{fmt(nilai)}</div>
    </div>
    <div style={{position: 'absolute', left: 560, top: 160, width: 340, height: 300, boxSizing: 'border-box', borderRadius: 26, border: `4px dashed ${A.hijau}`, opacity: kotak}}>
      <div style={{position: 'absolute', left: 20, top: 16, padding: '0 16px', height: 50, borderRadius: 12, background: A.hijau, fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '50px', color: A.navy}}>gaji</div>
    </div>
    <div style={{position: 'absolute', left: cx, top: cy, width: 270, height: 96, boxSizing: 'border-box', borderRadius: 16, background: pindah > 0.5 ? A.hijau : A.emas, border: `3px solid ${A.putih}`, textAlign: 'center', opacity: chipO, overflow: 'hidden', whiteSpace: 'nowrap'}}>
      <div style={{fontFamily: K, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: A.navy, marginTop: 6}}>cicilan HP</div>
      <div style={{fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy}}>{a[1]}</div>
    </div>
    <div style={{position: 'absolute', left: 100, width: 800, top: 520, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '56px', color: A.putih, opacity: pr(t, 100, 112), transform: `translateY(${(1 - pr(t, 100, 112)) * 20}px)`}}>{L[3]}</div>
  </div>;
};

// ---------- S6: kalkulator diketik per tombol + batang omzet ----------
const KEYS6 = [['1', '2', '3', '4', '5', '6', '7'], ['8', '9', '0', '00', '000', '-', '=']];
const kx = (c: number) => 100 + c * 116;
const ky = (r: number) => 320 + r * 100;
const keyC = (k: string) => {
  for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) if (KEYS6[r][c] === k) return {x: kx(c) + 50, y: ky(r) + 42};
  return {x: 500, y: 300};
};
const SEQ: [string, string, string][] = [
  ['5', '', '5'], ['000', '', '5.000'], ['000', '', '5.000.000'], ['-', '5.000.000 -', '5.000.000'],
  ['3', '5.000.000 -', '3'], ['2', '5.000.000 -', '32'], ['000', '5.000.000 -', '32.000'], ['00', '5.000.000 -', '3.200.000'],
  ['-', '5.000.000 - 3.200.000 -', '3.200.000'], ['9', '5.000.000 - 3.200.000 -', '9'], ['00', '5.000.000 - 3.200.000 -', '900'], ['000', '5.000.000 - 3.200.000 -', '900.000'],
  ['=', '5.000.000 - 3.200.000 - 900.000', '900.000'],
];
const ST = SEQ.map((_, k) => Math.round(8 + k * 3.5));
const Kalkulator: React.FC<Pr> = ({t, layar}) => {
  const L = layar[5];
  const a = (L[2].match(/Rp[\d.]+/g) || []) as string[];
  const omzet = angka(a[0]);
  const bahan = angka(a[1]);
  const untung = angka(a[3]);
  let idx = -1;
  for (let i = 0; i < SEQ.length; i++) if (ST[i] <= t) idx = i;
  const ev = idx >= 0 ? SEQ[idx] : null;
  const res = idx === SEQ.length - 1;
  const nxt = idx + 1 < SEQ.length ? idx + 1 : -1;
  const dari = idx >= 0 ? keyC(SEQ[idx][0]) : {x: 820, y: 560};
  let rx = dari.x;
  let ry = dari.y;
  if (nxt >= 0) {
    const ke = keyC(SEQ[nxt][0]);
    const p = pr(t, Math.max(idx >= 0 ? ST[idx] + 1 : 0, ST[nxt] - 3), ST[nxt] - 0.5, inout);
    rx = lerp(dari.x, ke.x, p);
    ry = lerp(dari.y, ke.y, p);
  }
  const tekan = ev && idx >= 0 && t - ST[idx] < 4 ? SEQ[idx][0] : '';
  const ent = pr(t, 4, 16);
  const nilaiBatang = omzet - bahan * pr(t, ST[8], ST[8] + 8) - (omzet - bahan - untung) * pr(t, ST[12], ST[12] + 10);
  const glow = res ? 12 + 14 * (0.5 + 0.5 * Math.sin(t / 5)) : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <SimLabel text={L[2]} t={t} d={4} />
    <div style={{position: 'absolute', left: 100, top: 150, width: 800, height: 150, boxSizing: 'border-box', background: A.navy, border: `3px solid ${res ? A.emas : A.redup}`, borderRadius: 18, boxShadow: res ? `0 0 ${Math.round(glow)}px ${A.emas}` : 'none', padding: '0 24px', opacity: ent, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', fontFamily: M, fontWeight: 700}}>
      <div style={{fontSize: 30, lineHeight: '40px', height: 40, color: A.redup, whiteSpace: 'nowrap'}}>{ev ? ev[1] : ''}</div>
      <div style={{fontSize: res ? 76 : 60, lineHeight: '80px', color: res ? A.emas : ev ? A.putih : A.redup, whiteSpace: 'nowrap'}}>{ev ? ev[2] : '0'}</div>
    </div>
    {KEYS6.map((row, r) => row.map((k, c) => {
      const op = k === '-' || k === '=';
      const on = tekan === k;
      return <div key={k} style={{position: 'absolute', left: kx(c), top: ky(r), width: 100, height: 84, boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${A.redup}`, background: on ? A.emas : A.kartu, color: on ? A.navy : op ? A.emas : A.putih, fontFamily: M, fontWeight: 700, fontSize: k.length > 2 ? 34 : 44, lineHeight: '80px', textAlign: 'center', opacity: ent, transform: on ? 'scale(0.94)' : 'none'}}>{k}</div>;
    }))}
    <div style={{position: 'absolute', left: rx - 30, top: ry - 30, width: 60, height: 60, borderRadius: 30, border: `6px solid ${A.emas}`, boxSizing: 'border-box', background: 'rgba(232,163,61,0.25)', opacity: ent * (res ? 0 : 1)}} />
    <div style={{position: 'absolute', left: 100, top: 560, width: 800, height: 64, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${A.redup}`, background: A.kartu, overflow: 'hidden', opacity: ent}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 800 * (nilaiBatang / omzet), background: res ? A.emas : A.navy2}} />
      <div style={{position: 'absolute', left: 18, top: 0, fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '58px', color: A.putih, whiteSpace: 'nowrap'}}>{fmt(nilaiBatang)}</div>
    </div>
  </div>;
};

// ---------- S7: sepuluh pesanan + kartu Munger terpisah ----------
const parseMunger = (s: string) => {
  const i = s.indexOf(': ');
  const r = s.slice(i + 2);
  const j = r.indexOf(' (');
  return {head: s.slice(0, i + 1), quote: r.slice(0, j), trans: r.slice(j + 1)};
};
const TELAT = [1, 4, 8];
const CEK7 = [74, 88, 102];
const Janji: React.FC<Pr> = ({t, layar}) => {
  const L = layar[6];
  const mg = parseMunger(L[3]);
  const dim = 1 - pr(t, 106, 124);
  const kata = mg.quote.split(' ');
  const trans = mg.trans.split(/(malas|gak bisa diandalkan)/);
  const hi1 = pr(t, 211, 223);
  const hi2 = pr(t, 243, 255);
  const kartu = pr(t, 128, 146);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 700, opacity: dim}}>
      <SimLabel text={L[2]} t={t} d={10} />
      {Array.from({length: 10}).map((_, i) => {
        const o = pr(t, 14 + i * 2, 24 + i * 2);
        const k = TELAT.indexOf(i);
        const flag = k >= 0 ? pr(t, 44 + k * 8, 52 + k * 8) : 0;
        const ok = k >= 0 ? pr(t, CEK7[k], CEK7[k] + 8) : 0;
        const warna = ok > 0.5 ? A.hijau : flag > 0.5 ? A.emas : A.kartu;
        return <div key={i} style={{position: 'absolute', left: 100 + i * 78, top: 140, width: 70, height: 96, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${flag > 0.5 ? A.putih : A.redup}`, background: warna, opacity: o, transform: `translateY(${(1 - o) * 30}px) scale(${1 + 0.1 * flag * (1 - ok)})`, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '90px', color: flag > 0.5 ? A.navy : A.putih}}>{i + 1}</div>;
      })}
      <div style={{position: 'absolute', left: 100, top: 290, width: 800, height: 330, boxSizing: 'border-box', background: A.kertas, borderRadius: 24, boxShadow: '0 18px 0 rgba(0,0,0,0.28)', opacity: pr(t, 60, 72)}}>
        {TELAT.map((n, k) => {
          const c = pr(t, CEK7[k], CEK7[k] + 9);
          return <div key={k} style={{position: 'absolute', left: 0, right: 0, top: 18 + k * 100, height: 96}}>
            <div style={{position: 'absolute', left: 36, top: 14, width: 64, height: 64, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${A.navy2}`}} />
            <div style={{position: 'absolute', left: 30, top: 6}}><Cek c={c} size={80} /></div>
            <div style={{position: 'absolute', left: 130, top: 0, fontFamily: K, fontWeight: 700, fontSize: 48, lineHeight: '92px', color: A.navy, whiteSpace: 'nowrap', opacity: pr(t, CEK7[k] - 8, CEK7[k])}}>{'Pesanan ' + (n + 1)}</div>
          </div>;
        })}
      </div>
    </div>
    {/* garis pemisah: kartu Munger BUKAN bagian aturan kantor */}
    <div style={{position: 'absolute', left: 72, top: 900, width: 868, height: 0, borderTop: `5px dashed ${A.emas}`, opacity: pr(t, 118, 134)}} />
    <div style={{position: 'absolute', left: 100, top: 960, width: 800, boxSizing: 'border-box', padding: '40px 44px 36px 52px', background: A.kertas, borderRadius: 24, borderLeft: `18px solid ${A.emas}`, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: kartu, transform: `translateY(${(1 - kartu) * 60}px)`}}>
      <div style={{display: 'flex', flexWrap: 'wrap', columnGap: 16, fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '70px', color: A.navy}}>
        {kata.map((w, k) => {
          const o = pr(t, 148 + k * 12, 156 + k * 12);
          return <span key={k} style={{display: 'inline-block', opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>{w}</span>;
        })}
      </div>
      <div style={{marginTop: 22, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: A.navy2, opacity: pr(t, 196, 208)}}>
        {trans.map((s, i) => {
          const h = s === 'malas' ? hi1 : s === 'gak bisa diandalkan' ? hi2 : -1;
          return h >= 0 ? <span key={i} style={{position: 'relative', display: 'inline-block'}}><span style={{position: 'absolute', left: -4, right: -4, top: 4, bottom: 0, background: A.emas, borderRadius: 6, transformOrigin: '0 50%', transform: `scaleX(${h})`}} /><span style={{position: 'relative', color: A.navy}}>{s}</span></span> : <React.Fragment key={i}>{s}</React.Fragment>;
        })}
      </div>
      <div style={{marginTop: 20, fontFamily: J, fontWeight: 600, fontSize: 26, lineHeight: '34px', color: A.navy2, opacity: pr(t, 186, 198)}}>{L[4]}</div>
    </div>
  </div>;
};

// ---------- S8: daftar "Aturan usahaku sekarang" ----------
const Aturan: React.FC<Pr> = ({t, layar}) => {
  const L = layar[7];
  const cara = [layar[2][1], layar[3][0], layar[4][0], layar[5][0], layar[6][0]];
  const rules = [L[1], L[2], L[3], L[4], L[5]];
  const p = sp(t, 104, 11);
  const bob = Math.sin(t / 8) * 10;
  const aj = pr(t, 8, 20);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    {rules.map((r, k) => {
      const s = 6 + k * 18;
      const o = pr(t, s, s + 8);
      const n = Math.floor(pr(t, s + 4, s + 4 + r.length * 0.5, lin) * r.length);
      const c = pr(t, s + 16, s + 26);
      const coret = pr(t, s, s + 10);
      return <div key={k} style={{position: 'absolute', left: 72, top: k * 134, width: 868, height: 126, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${c > 0.5 ? A.hijau : A.redup}`, background: c > 0.5 ? 'rgba(61,220,151,0.12)' : 'rgba(27,28,116,0.85)', opacity: o, transform: `translateX(${(1 - o) * 60}px)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 120, right: 16, top: 8, fontFamily: J, fontWeight: 600, fontSize: 26, lineHeight: '34px', color: A.redup, whiteSpace: 'nowrap', overflow: 'hidden', opacity: 0.85}}>
          <span style={{backgroundImage: `linear-gradient(${A.emas},${A.emas})`, backgroundRepeat: 'no-repeat', backgroundSize: `${coret * 100}% 4px`, backgroundPosition: '0 55%'}}>{cara[k]}</span>
        </div>
        <div style={{position: 'absolute', left: 120, right: 16, top: 42, fontFamily: J, fontWeight: 800, fontSize: 34, lineHeight: '40px', color: A.putih}}>{r.slice(0, n)}<span style={{opacity: 0}}>{r.slice(n)}</span></div>
        <div style={{position: 'absolute', left: 24, top: 28, width: 70, height: 70, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${A.redup}`}} />
        <div style={{position: 'absolute', left: 20, top: 24}}><Cek c={c} size={78} /></div>
      </div>;
    })}
    <div style={{position: 'absolute', left: 72, top: 700, width: 868, boxSizing: 'border-box', padding: '22px 32px', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: A.navy, opacity: aj, transform: `translateY(${(1 - aj) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{L[7]}</div>
    <Img src={maskot} style={{position: 'absolute', left: 700, top: -230 + bob, width: 220, height: 220, transform: `scale(${0.5 + 0.5 * p}) rotate(${(1 - p) * -12}deg)`, opacity: Math.min(1, p * 1.6)}} />
  </div>;
};

// ---------- overlay judul layar ----------
type Ln = {j: number; size: number; d?: number; redup?: boolean; kunci?: string[]};
const CFG: Ln[][] = [
  [{j: 0, size: 72, kunci: ['rugi']}, {j: 1, size: 38, d: 6, redup: true}],
  [{j: 0, size: 56, kunci: ['inversi']}],
];
const Kunci: React.FC<{text: string; kunci?: string[]}> = ({text, kunci}) => {
  if (!kunci || !kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};
// [mulai ketik, mulai coret, aturan muncul] per adegan 2..6 (index S3..S7)
const CARA: Record<number, [number, number, number]> = {2: [0, 24, 40], 3: [0, 34, 48], 4: [0, 34, 50], 5: [0, 24, 38], 6: [0, 22, 40]};
const CaraRugi: React.FC<{t: number; cara: string; rule: string; w: [number, number, number]}> = ({t, cara, rule, w}) => {
  const n = Math.min(cara.length, Math.floor(pr(t, w[0], w[0] + cara.length * 0.9, lin) * cara.length));
  const coret = pr(t, w[1], w[1] + 12, inout);
  const kursor = (n < cara.length || t < w[1]) && Math.floor(t / 5) % 2 === 0;
  const r = pr(t, w[2], w[2] + 10);
  const ck = pr(t, w[2] + 6, w[2] + 18);
  return <>
    <div style={{fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '68px', color: coret > 0.5 ? A.redup : A.putih}}>
      <span style={{backgroundImage: `linear-gradient(${A.emas},${A.emas})`, backgroundRepeat: 'no-repeat', backgroundSize: `${coret * 100}% 8px`, backgroundPosition: '0 58%', WebkitBoxDecorationBreak: 'clone', boxDecorationBreak: 'clone'} as React.CSSProperties}>{cara.slice(0, n)}</span>
      <span style={{display: 'inline-block', width: 6, height: 52, marginLeft: 4, verticalAlign: 'middle', background: A.emas, opacity: kursor ? 1 : 0}} />
      <span style={{opacity: 0}}>{cara.slice(n)}</span>
    </div>
    <div style={{position: 'relative', marginTop: 22, padding: '16px 26px 16px 104px', boxSizing: 'border-box', width: 868, minHeight: 100, borderRadius: 22, border: `4px solid ${A.hijau}`, background: 'rgba(61,220,151,0.16)', fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '50px', color: A.putih, opacity: r, transform: `translateY(${(1 - r) * 30}px)`}}>
      <div style={{position: 'absolute', left: 20, top: 18}}><Cek c={ck} size={64} /></div>
      {rule}
    </div>
  </>;
};
const Judul: React.FC<{frame: number; i: number; layar: string[][]}> = ({frame, i, layar}) => {
  const t = frame - B[i];
  const end = i < NS - 1 ? B[i + 1] : 99999;
  if (frame < B[i] - 2 || frame >= end) return null;
  if (i === NS - 1) {
    const merek = layar[7][6];
    const kM = merek.indexOf('aja');
    const p2 = pr(t, 100, 114);
    return <>
      <div style={{position: 'absolute', left: 72, width: 868, top: 165, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: pr(t, 0, 10), transform: `translateY(${(1 - pr(t, 0, 10)) * 30}px)`}}>{layar[7][0]}</div>
      <div style={{position: 'absolute', left: 72, width: 560, top: 400, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.putih, opacity: p2, transform: `translateY(${(1 - p2) * 30}px)`}}>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</div>
    </>;
  }
  if (i === 6) {
    const mg = parseMunger(layar[6][3]);
    const keluar = pr(t, 106, 114, Easing.in(Easing.quad));
    const h = pr(t, 134, 146);
    return <>
      {t < 116 ? <div style={{position: 'absolute', left: 72, width: 868, top: 165, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`}}><CaraRugi t={t} cara={layar[6][0]} rule={layar[6][1]} w={CARA[6]} /></div> : null}
      {t >= 124 ? <div style={{position: 'absolute', left: 72, width: 868, top: 640, opacity: h, transform: `translateY(${(1 - h) * 30}px)`}}><div style={{display: 'inline-block', padding: '10px 26px', background: A.emas, borderRadius: 16, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '54px', color: A.navy}}>{mg.head}</div></div> : null}
    </>;
  }
  const keluar = pr(frame, end - 7, end - 1, Easing.in(Easing.quad));
  return <div style={{position: 'absolute', left: 72, width: 868, top: 165, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`}}>
    {i >= 2 ? <CaraRugi t={t} cara={layar[i][i === 2 ? 1 : 0]} rule={layar[i][i === 2 ? 2 : 1]} w={CARA[i]} /> : CFG[i].map((ln, n) => {
      const d = ln.d ?? 0;
      const p = i === 0 && n === 0 ? 1 : pr(t, d, d + 9);
      return <div key={n} style={{marginTop: n ? 12 : 0, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}><div style={{fontFamily: J, fontWeight: 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.2)}px`, color: ln.redup ? A.redup : A.putih}}><Kunci text={layar[i][ln.j]} kunci={ln.kunci} /></div></div>;
    })}
  </div>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{text}</div>;
};

// ---------- komponen utama ----------
export const VideoT41: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const ada = (i: number) => frame >= B[i] - 40 && frame < (i < NS - 1 ? B[i + 1] + (i === 6 ? 8 : 40) : 99999 + 40);
  const st = (i: number, node: React.ReactNode) => ada(i) ? <div key={i} style={{position: 'absolute', left: 0, top: i * GAP, width: 1080, height: 900}}>{node}</div> : null;
  // kabel redup saat kamera diam (di stasiun atau di kartu Munger), terang saat bergerak
  const dTitik = Math.min(...TITIK_DIAM.map((y) => Math.abs(cam.y - y)));
  const kabelO = interpolate(dTitik, [20, 200], [0.1, 0.8], clamp);
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: NS * GAP + 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(-540px, ${-cam.y}px)`}}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: i * GAP + 920, width: 8, height: GAP - 940, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: kabelO}} />)}
      {st(0, <Foto t={frame - B[0]} layar={layar} />)}
      {st(1, <Kutipan t={frame - B[1]} layar={layar} />)}
      {st(2, <Nota t={frame - B[2]} layar={layar} />)}
      {st(3, <Laci t={frame - B[3]} layar={layar} />)}
      {st(4, <Kas t={frame - B[4]} layar={layar} />)}
      {st(5, <Kalkulator t={frame - B[5]} layar={layar} />)}
      {st(6, <Janji t={frame - B[6]} layar={layar} />)}
      {st(7, <Aturan t={frame - B[7]} layar={layar} />)}
    </div>
    {Array.from({length: NS}).map((_, i) => <Judul key={i} frame={frame} i={i} layar={layar} />)}
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : Math.ceil(c.akhir * 30) + 6;
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
