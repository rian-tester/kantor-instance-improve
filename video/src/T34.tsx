import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-34 REELS autoaja.agency: cerita CT, Rp2,5 per fotokopi Rp25 tanpa mesin (9:16, 1080x1920, 30 fps, tayang 4/12/2026).
 * KONSEP: satu dunia "meja kerja" navy. Tujuh stasiun tersusun vertikal, disambung kabel emas putus-putus.
 * Kamera pan antar stasiun (tanpa fade). Metafora: jatah kecil (10%) dari tiap penjualan, dicatat tiap hari.
 *   S1 potret CT duotone di bingkai kertas (HANYA di sini) + angka Rp25 jadi Rp2,5
 *   S2 kartu kutipan diketik per kata, Rp2,5 disorot
 *   S3 uang Rp25 terbelah, potongan Rp2,5 pindah ke slot jatah, lalu 2,5 / 25 = 10%
 *   S4 kalkulator SIMULASI diketik per tombol (100 x 25 = 2.500, lalu x 10% = 250)
 *   S5 buku catatan SIMULASI terisi tiga baris (di bawah garis pemisah dari kalimat cerita + label sumber)
 *   S6 tiga kartu (mesin, lapak, jam kosong), satu dipilih, lalu empat langkah dicentang
 *   S7 kamera mundur, maskot + wordmark + ajakan. Tanpa foto CT.
 * WARNA: navy #14155E, emas #E8A33D (aksen tunggal), navy2, putih, redup (sistem desain autoaja). Kertas krem untuk bingkai/kartu/buku.
 * HURUF: Jakarta (judul/isi), JetBrains Mono (angka, kalkulator), Kalam (tulisan tangan buku). Semua lokal OFL.
 * FOTO: video/public/t34/ct-wantimpres-2026.jpg, 570x743, domain publik PD-IDGov, kredit tampil. Ditampilkan 560x730.
 * HOOK (f0): kalimat hook penuh + potret, tanpa logo. Bukti gerak: S3 uang terbelah, S4 kalkulator, S5 buku, S6 checklist.
 * FRAME HERO: ~60 (hook + Rp2,5), ~720 (kalkulator hasil 250), ~930 (buku tiga baris), opsi ~1400 (penutup).
 * Batas adegan (frame) = mulai kalimat VO * 30 - 6 (S1 dari 0). Hanya useCurrentFrame/interpolate/spring, tanpa CSS animation.
 * Teks naskah beku: semua string tampil diambil dari props `layar` dan `caption` (kalimat VO), tidak ditulis ulang di sini,
 * kecuali pecahan kata kutipan S2 dan tampilan angka kalkulator/buku (hitungan, bukan kalimat).
 */
loadFont({family: 'JBMono34', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam34', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono34, "DejaVu Sans Mono", monospace';
const K = 'Kalam34, cursive';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 14) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);

// ---------- waktu (frame, dari mulai kalimat VO * 30 - 6) ----------
const B = [0, 171, 336, 597, 822, 992, 1329];
const GAP = 1500;
const ANCHOR = 960; // posisi layar untuk titik tengah stasiun (local y 400)
const NS = 7;

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]};

// ---------- kamera: [frame, y dunia, zoom, easeMasuk] ----------
type KF = [number, number, number, number];
const ZOOM: [number, number][] = [[1.0, 1.05], [1.0, 1.04], [1.0, 1.03], [1.0, 1.04], [1.0, 1.04], [1.0, 1.05], [1.12, 0.9]];
const buatKs = (END: number): KF[] => {
  const ks: KF[] = [];
  for (let i = 0; i < NS; i++) {
    const s0 = i === 0 ? 0 : B[i] + 6;
    const e = i === NS - 1 ? END : B[i + 1] - 12;
    ks.push([s0, i * GAP + 400, ZOOM[i][0], i === 0 ? 0 : 1]);
    ks.push([e, i * GAP + 400, ZOOM[i][1], 0]);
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

// ---------- S1: potret CT (duotone + halftone, tanpa distorsi) ----------
const Foto: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const z = 1 + 0.06 * pr(t, 0, 171, lin);
  const bob = Math.sin(t / 14) * 6;
  const geser = pr(t, 40, 56);
  const pp = sp(t, 44, 12);
  const glow = 10 + 14 * (0.5 + 0.5 * Math.sin(t / 6)) * pr(t, 50, 60);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 236, top: bob, width: 608, height: 778, background: A.kertas, padding: 24, boxSizing: 'border-box', boxShadow: '0 22px 0 rgba(0,0,0,0.28)'}}>
      <div style={{position: 'relative', width: 560, height: 730, overflow: 'hidden', isolation: 'isolate', background: A.navy}}>
        <Img src={staticFile('t34/ct-wantimpres-2026.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 560, height: 730, objectFit: 'cover', filter: 'grayscale(1) contrast(1.12)', transform: `scale(${z})`, transformOrigin: '50% 38%'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.emas, mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.navy, mixBlendMode: 'lighten'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(rgba(20,21,94,0.6) 2.2px, transparent 2.7px)', backgroundSize: '9px 9px', backgroundPosition: `${t * 0.3}px 0px`, mixBlendMode: 'multiply', opacity: 0.45}} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 100, top: 640 + bob, width: 440, height: 150, background: A.navy, border: `4px solid ${A.emas}`, borderRadius: 24, boxSizing: 'border-box', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 96, lineHeight: '110px', color: A.redup, opacity: 1 - geser, transform: `translateY(${-geser * 40}px)`}}>Rp25</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 96, lineHeight: '110px', color: A.emas, opacity: geser, textShadow: `0 0 ${glow}px ${A.emas}`, transform: `scale(${0.6 + 0.4 * pp})`}}>Rp2,5</div>
    </div>
    <div style={{position: 'absolute', left: 100, width: 800, top: 810, fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '44px', color: A.redup, opacity: pr(t, 12, 24)}}>{layar[0][2]}</div>
  </div>;
};

// ---------- S2: kartu kutipan, diketik per kata ----------
const KATA = ['Dulu', 'fotokopi', 'Rp 25.', 'Jadi', 'saya', 'cas', 'dia', 'Rp2,5.'];
const Kutipan: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const masuk = pr(t, 0, 14);
  const mulaiKata = (k: number) => 14 + k * 11;
  const terakhir = KATA.reduce((acc, _, k) => (t >= mulaiKata(k) ? k : acc), -1);
  const mengetik = t < mulaiKata(KATA.length - 1) + 12;
  const sorot = pr(t, 104, 122);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 100, top: 30, width: 800, minHeight: 560, boxSizing: 'border-box', padding: '48px 48px 100px 48px', background: A.kertas, borderRadius: 28, boxShadow: '0 20px 0 rgba(0,0,0,0.28)', opacity: masuk, transform: `translateY(${(1 - masuk) * 50}px)`}}>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 150, lineHeight: '110px', height: 80, color: A.emas}}>“</div>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 70, lineHeight: '90px', color: A.navy}}>
        {KATA.map((w, k) => {
          const a = mulaiKata(k);
          const o = pr(t, a, a + 4);
          const adaKursor = mengetik && k === terakhir && Math.floor(t / 5) % 2 === 0;
          const hi = k === KATA.length - 1;
          return <span key={k} style={{position: 'relative', display: 'inline-block', marginRight: 18, opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
            {hi ? <span style={{position: 'absolute', left: -8, right: -8, top: 14, bottom: 6, background: A.emas, borderRadius: 10, transformOrigin: '0 50%', transform: `scaleX(${sorot})`}} /> : null}
            <span style={{position: 'relative'}}>{w}</span>
            <span style={{position: 'absolute', right: -14, top: 12, width: 6, height: 66, background: A.emas, opacity: adaKursor ? 1 : 0}} />
          </span>;
        })}
      </div>
      <div style={{position: 'absolute', left: 48, right: 48, bottom: 30, fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '44px', color: A.navy2, opacity: pr(t, 20, 32)}}>{layar[1][2]}</div>
    </div>
  </div>;
};

// ---------- S3: uang Rp25 terbelah, jatah Rp2,5, lalu 10% ----------
const Uang: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[2];
  const ent = pr(t, 0, 14);
  const belah = pr(t, 40, 64, inout);
  const fly = pr(t, 78, 112, inout);
  const gap = 22 * belah;
  const pw = lerp(70, 150, fly);
  const ph = lerp(230, 110, fly);
  const px = lerp(150 + 630 + gap, 125, fly);
  const py = lerp(40, 330, fly);
  const expr = L[3];
  const n = Math.floor(pr(t, 136, 168, lin) * expr.length);
  const big = t >= 171 ? sp(t, 171, 11) : 0;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 150, top: 40, width: 630, height: 230, boxSizing: 'border-box', background: A.kertas, borderRadius: 20, border: `4px solid ${A.redup}`, opacity: ent * (1 - 0.15 * belah), transform: `translateY(${(1 - ent) * 40}px)`, overflow: 'hidden', fontFamily: J, fontWeight: 800, fontSize: 54, lineHeight: '222px', color: A.navy, textAlign: 'center'}}>{L[1]}</div>
    <div style={{position: 'absolute', left: 100, top: 310, width: 560, height: 150, boxSizing: 'border-box', border: `4px dashed ${A.emas}`, borderRadius: 24, opacity: pr(t, 60, 80)}} />
    <div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, boxSizing: 'border-box', background: A.emas, borderRadius: 18, border: `4px solid ${A.putih}`, opacity: ent, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: `${ph - 8}px`, color: A.navy, overflow: 'hidden', whiteSpace: 'nowrap'}}>{fly > 0.7 ? 'Rp2,5' : ''}</div>
    <div style={{position: 'absolute', left: 300, top: 348, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '56px', color: A.putih, opacity: pr(t, 100, 112), whiteSpace: 'nowrap'}}>{L[2]}</div>
    <div style={{position: 'absolute', left: 100, top: 500, fontFamily: J, fontWeight: 800, fontSize: 48, lineHeight: '60px', color: A.putih, whiteSpace: 'nowrap'}}>{expr.slice(0, n)}<span style={{opacity: 0}}>{expr.slice(n)}</span></div>
    <div style={{position: 'absolute', left: 0, width: 1080, top: 560, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 210, lineHeight: '240px', color: A.emas, opacity: Math.min(1, big * 1.5), transform: `scale(${0.5 + 0.5 * big})`}}>10%</div>
    <div style={{position: 'absolute', left: 320, top: 810, width: 440, height: 64, boxSizing: 'border-box', border: `3px solid ${A.emas}`, borderRadius: 14, textAlign: 'center', fontFamily: J, fontWeight: 700, fontSize: 38, lineHeight: '58px', color: A.emas, opacity: pr(t, 178, 190)}}>{L[4]}</div>
  </div>;
};

// ---------- S4: kalkulator SIMULASI ----------
const KEYS = [['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '%'], ['0', ',', '=', '+']];
const KX = 210;
const KY = 250;
const keyC = (k: string) => {
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (KEYS[r][c] === k) return {x: KX + c * 170 + 75, y: KY + r * 112 + 48};
  return {x: 540, y: 600};
};
type Ev = {t: number; key: string; small: string; big: string; res?: boolean};
const EV: Ev[] = [
  {t: 22, key: '1', small: '', big: '1'},
  {t: 29, key: '0', small: '', big: '10'},
  {t: 36, key: '0', small: '', big: '100'},
  {t: 43, key: '×', small: '', big: '100 ×'},
  {t: 50, key: '2', small: '', big: '100 × 2'},
  {t: 57, key: '5', small: '', big: '100 × 25'},
  {t: 64, key: '=', small: '100 × 25', big: '2.500', res: true},
  {t: 100, key: '×', small: '2.500', big: '2.500 ×'},
  {t: 108, key: '1', small: '2.500', big: '2.500 × 1'},
  {t: 115, key: '0', small: '2.500', big: '2.500 × 10'},
  {t: 122, key: '%', small: '2.500', big: '2.500 × 10%'},
  {t: 130, key: '=', small: '2.500 × 10%', big: '250', res: true},
];
const Kalkulator: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  let idx = -1;
  for (let i = 0; i < EV.length; i++) if (EV[i].t <= t) idx = i;
  const ev = idx >= 0 ? EV[idx] : null;
  const nxt = EV[idx + 1];
  const dari = idx >= 0 ? keyC(EV[idx].key) : {x: 840, y: 620};
  let rx = dari.x;
  let ry = dari.y;
  if (nxt) {
    const ke = keyC(nxt.key);
    const a = idx >= 0 ? Math.max(EV[idx].t + 3, nxt.t - 9) : nxt.t - 14;
    const p = pr(t, a, nxt.t - 1, inout);
    rx = lerp(dari.x, ke.x, p);
    ry = lerp(dari.y, ke.y, p);
  }
  const tekan = ev && t - ev.t < 7 ? ev.key : '';
  const res = !!ev && !!ev.res;
  const ent = pr(t, 0, 14);
  const glow = res ? 12 + 14 * (0.5 + 0.5 * Math.sin(t / 5)) : 0;
  const ring = ev && t - ev.t < 7 ? 1 + 0.25 * (1 - (t - ev.t) / 7) : 1;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: ent, transform: `translateY(${(1 - ent) * 40}px)`}}>
    <div style={{position: 'absolute', left: 180, top: 40, width: 720, height: 700, background: A.navy2, borderRadius: 40, border: `3px solid ${res ? A.emas : A.redup}`, boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: KX, top: 70, width: 660, height: 150, background: A.navy, border: `3px solid ${A.emas}`, borderRadius: 18, boxShadow: res ? `0 0 ${Math.round(glow)}px ${A.emas}` : 'none', boxSizing: 'border-box', padding: '0 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', fontFamily: M, fontWeight: 700}}>
      <div style={{fontSize: 36, lineHeight: '44px', height: 44, color: A.redup}}>{ev ? ev.small : ''}</div>
      <div style={{fontSize: res ? 84 : 64, lineHeight: '90px', color: res ? A.emas : ev ? A.putih : A.redup}}>{ev ? ev.big : '0'}</div>
    </div>
    {KEYS.map((row, r) => row.map((k, c) => {
      const op = '÷×%+='.includes(k);
      const on = tekan === k;
      return <div key={k} style={{position: 'absolute', left: KX + c * 170, top: KY + r * 112, width: 150, height: 96, boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${A.redup}`, background: on ? A.emas : A.kartu, color: on ? A.navy : op ? A.emas : A.putih, fontFamily: M, fontWeight: 700, fontSize: 50, lineHeight: '92px', textAlign: 'center', transform: on ? 'scale(0.94)' : 'none'}}>{k}</div>;
    }))}
    <div style={{position: 'absolute', left: rx - 34, top: ry - 34, width: 68, height: 68, borderRadius: 34, border: `6px solid ${A.emas}`, boxSizing: 'border-box', background: 'rgba(232,163,61,0.25)', transform: `scale(${ring})`}} />
    <div style={{position: 'absolute', left: 100, width: 800, top: 780, fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '44px', color: A.redup, textAlign: 'center', opacity: pr(t, 14, 26)}}>{layar[3][3]}</div>
  </div>;
};

// ---------- S5: garis pemisah + buku catatan SIMULASI ----------
const BARIS_T = [8, 30, 52];
const Buku: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const rows = [layar[4][5], layar[4][6], layar[4][7]];
  const CW = 22;
  const ent = pr(t, 0, 12);
  const garis = pr(t, 0, 16);
  let aktif = -1;
  BARIS_T.forEach((s, k) => { if (t >= s) aktif = k; });
  const nAktif = aktif >= 0 ? Math.min(rows[aktif].length, Math.floor(pr(t, BARIS_T[aktif], BARIS_T[aktif] + 18, lin) * rows[aktif].length)) : 0;
  const penOut = pr(t, 76, 96, inout);
  const px = 100 + 90 + nAktif * CW;
  const py = 120 + Math.max(0, aktif) * 130 + 62;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 100, top: 0, width: 800 * garis, height: 6, background: A.emas, borderRadius: 3}} />
    <div style={{position: 'absolute', left: 100, top: 26, height: 64, padding: '0 22px', boxSizing: 'border-box', background: A.emas, borderRadius: 14, fontFamily: M, fontWeight: 700, fontSize: 36, lineHeight: '64px', color: A.navy, opacity: ent}}>{layar[4][4]}</div>
    <div style={{position: 'absolute', left: 100, top: 110, width: 800, height: 470, background: A.kertas, borderRadius: 24, opacity: ent, transform: `translateY(${(1 - ent) * 40}px)`, boxShadow: '0 18px 0 rgba(0,0,0,0.28)'}}>
      {[130, 260, 390].map((y) => <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y + 20, height: 3, background: A.redup}} />)}
      <div style={{position: 'absolute', left: 80, top: 0, width: 4, height: 470, background: A.emas, opacity: 0.8}} />
      {[60, 210, 360].map((y) => <div key={y} style={{position: 'absolute', left: 22, top: y, width: 28, height: 28, borderRadius: 14, background: A.navy}} />)}
      {rows.map((r, k) => {
        const n = k < aktif ? r.length : k === aktif ? nAktif : 0;
        return <div key={k} style={{position: 'absolute', left: 90, top: 22 + k * 130, fontFamily: K, fontWeight: 700, fontSize: 48, lineHeight: '84px', color: A.navy, whiteSpace: 'nowrap'}}>{r.slice(0, n)}</div>;
      })}
    </div>
    <div style={{position: 'absolute', left: px - 30 + penOut * 500, top: py - 36 + penOut * 100, opacity: 1 - penOut * 0.8, transform: 'rotate(38deg)', transformOrigin: '8px 20px', display: aktif >= 0 ? 'block' : 'none'}}>
      <svg width={40} height={300}><polygon points="8,20 32,20 32,280 20,300 8,280" fill={A.emas} stroke={A.navy} strokeWidth={4} /><polygon points="8,20 32,20 20,0" fill={A.navy} /></svg>
    </div>
  </div>;
};

// ---------- S6: tiga kartu lalu empat langkah ----------
const Ikon: React.FC<{k: number; t: number}> = ({k, t}) => {
  if (k === 0) {
    const bar = 50 + 22 * (0.5 + 0.5 * Math.sin(t / 5));
    return <svg width={150} height={120} viewBox="0 0 150 120"><rect x={34} y={8} width={82} height={40} rx={4} fill={A.kertas} /><rect x={10} y={40} width={130} height={62} rx={12} fill={A.navy2} stroke={A.redup} strokeWidth={4} /><rect x={22} y={bar} width={106} height={6} rx={3} fill={A.emas} /><rect x={36} y={96} width={78} height={18} rx={3} fill={A.kertas} /></svg>;
  }
  if (k === 1) {
    return <svg width={150} height={120} viewBox="0 0 150 120"><polygon points="10,48 140,48 124,10 26,10" fill={A.emas} stroke={A.putih} strokeWidth={4} /><line x1={58} y1={10} x2={52} y2={48} stroke={A.navy} strokeWidth={5} /><line x1={92} y1={10} x2={98} y2={48} stroke={A.navy} strokeWidth={5} /><rect x={20} y={74} width={110} height={14} rx={4} fill={A.redup} /><line x1={32} y1={88} x2={32} y2={116} stroke={A.redup} strokeWidth={8} /><line x1={118} y1={88} x2={118} y2={116} stroke={A.redup} strokeWidth={8} /></svg>;
  }
  const mnt = t * 6;
  const jam = t * 0.5;
  return <svg width={150} height={120} viewBox="0 0 150 120"><circle cx={75} cy={60} r={52} fill={A.navy2} stroke={A.redup} strokeWidth={5} /><line x1={75} y1={60} x2={75 + 40 * Math.sin((mnt * Math.PI) / 180)} y2={60 - 40 * Math.cos((mnt * Math.PI) / 180)} stroke={A.emas} strokeWidth={6} strokeLinecap="round" /><line x1={75} y1={60} x2={75 + 26 * Math.sin((jam * Math.PI) / 180)} y2={60 - 26 * Math.cos((jam * Math.PI) / 180)} stroke={A.putih} strokeWidth={8} strokeLinecap="round" /></svg>;
};
const Langkah: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const L = layar[5];
  const kartu = [L[1], L[2], L[3]];
  const sweep = [[15, 78], [78, 98], [98, 122]];
  const kunci = pr(t, 128, 142);
  const langkah = [L[4], L[5], L[6], L[7]];
  const centang = [150, 185, 232, 282];
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    {kartu.map((nm, k) => {
      const o = pr(t, k * 5, k * 5 + 16);
      const s = sweep[k];
      const sw = pr(t, s[0], s[0] + 6) * (1 - pr(t, s[1], s[1] + 6));
      const pilih = k === 0 ? kunci : 0;
      const hi = Math.max(sw, pilih);
      const redam = k === 0 ? 1 : 1 - 0.55 * kunci;
      return <div key={k} style={{position: 'absolute', left: 100 + k * 275, top: 0, width: 250, height: 270, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${hi > 0.5 ? A.emas : A.redup}`, background: hi > 0.5 ? A.kartu : 'rgba(27,28,116,0.8)', opacity: o * redam, transform: `translateY(${(1 - o) * 50 - hi * 14}px) scale(${1 + 0.05 * hi})`, textAlign: 'center'}}>
        <div style={{marginTop: 36, display: 'flex', justifyContent: 'center'}}><Ikon k={k} t={t} /></div>
        <div style={{fontFamily: J, fontWeight: 800, fontSize: nm.length > 7 ? 34 : 44, lineHeight: '56px', whiteSpace: 'nowrap', color: hi > 0.5 ? A.emas : A.putih, marginTop: 20}}>{nm}</div>
      </div>;
    })}
    {langkah.map((tx, k) => {
      const o = pr(t, 118 + k * 4, 134 + k * 4);
      const c = pr(t, centang[k], centang[k] + 9);
      const flash = c * (1 - pr(t, centang[k] + 9, centang[k] + 26));
      return <div key={k} style={{position: 'absolute', left: 100, top: 330 + k * 126, width: 800, height: 112, boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${flash > 0.3 ? A.emas : A.redup}`, background: flash > 0.3 ? 'rgba(232,163,61,0.22)' : 'rgba(27,28,116,0.85)', opacity: o, transform: `translateX(${(1 - o) * 60}px)`}}>
        <div style={{position: 'absolute', left: 26, top: 22, width: 64, height: 64, boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${A.redup}`}} />
        <svg width={90} height={90} style={{position: 'absolute', left: 14, top: 10}}><path d="M22 48 L38 64 L72 22" fill="none" stroke={A.emas} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 * (1 - c)} /></svg>
        <div style={{position: 'absolute', left: 118, top: 0, right: 20, fontFamily: J, fontWeight: 700, fontSize: 44, lineHeight: '106px', color: A.putih, whiteSpace: 'nowrap'}}>{tx}</div>
      </div>;
    })}
  </div>;
};

// ---------- S7: penutup ----------
const Bintang: React.FC<{x: number; y: number; s: number; t: number; d: number}> = ({x, y, s, t, d}) => {
  const o = 0.5 + 0.5 * Math.sin((t + d) / 6);
  return <svg width={s} height={s} viewBox="0 0 100 100" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`}}><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill={A.emas} /></svg>;
};
const Meja: React.FC<{x: number; y: number; t: number; d: number; teks: string}> = ({x, y, t, d, teks}) => {
  const o = pr(t, d, d + 14) * 0.7;
  return <div style={{position: 'absolute', left: x, top: y, width: 150, height: 110, borderRadius: 20, border: `3px solid ${A.redup}`, background: A.kartu, opacity: o, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '104px', color: A.emas}}>{teks}</div>;
};
const Penutup: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, 4, 11);
  const bob = Math.sin(t / 8) * 12;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <Meja x={110} y={20} t={t} d={0} teks="÷ ×" />
    <Meja x={790} y={20} t={t} d={6} teks="Rp2,5" />
    <Meja x={110} y={640} t={t} d={12} teks="10%" />
    <Meja x={790} y={640} t={t} d={18} teks="✓" />
    <div style={{position: 'absolute', left: 340, top: 700, width: 400, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 120})`}} />
    <Img src={maskot} style={{position: 'absolute', left: 210, top: 40 + bob, width: 660, height: 660, transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -12}deg)`, opacity: Math.min(1, p * 1.6)}} />
    <Bintang x={150} y={200} s={70} t={t} d={0} />
    <Bintang x={860} y={180} s={80} t={t} d={20} />
    <Bintang x={880} y={500} s={56} t={t} d={40} />
    <Bintang x={140} y={520} s={60} t={t} d={60} />
  </div>;
};

// ---------- judul overlay (teks layar dari props) ----------
type Ln = {j: number; size: number; d?: number; redup?: boolean; chip?: boolean; kunci?: string[]};
const CFG: Ln[][] = [
  [{j: 0, size: 72, kunci: ['Rp2,5']}, {j: 1, size: 40, d: 6, redup: true}],
  [{j: 0, size: 60}],
  [{j: 0, size: 60, kunci: ['Bagi hasil']}],
  [{j: 0, size: 44, chip: true}, {j: 1, size: 56, d: 64, kunci: ['Rp2.500']}, {j: 2, size: 56, d: 130, kunci: ['Rp250']}],
  [{j: 0, size: 64, kunci: ['Catat']}, {j: 1, size: 38, d: 6}, {j: 2, size: 34, d: 12, redup: true}, {j: 3, size: 34, d: 16, redup: true}],
  [{j: 0, size: 64, kunci: ['nganggur']}],
];
const Kunci: React.FC<{text: string; kunci?: string[]}> = ({text, kunci}) => {
  if (!kunci || !kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};
const Judul: React.FC<{frame: number; i: number; layar: string[][]}> = ({frame, i, layar}) => {
  const t = frame - B[i];
  const end = i < NS - 1 ? B[i + 1] : 99999;
  if (frame < B[i] - 2 || frame >= end) return null;
  const keluar = i < NS - 1 ? pr(frame, end - 7, end - 1, Easing.in(Easing.quad)) : 0;
  if (i === NS - 1) {
    const merek = layar[6][0];
    const ajakan = layar[6][1];
    const kM = merek.indexOf('aja');
    const p1 = pr(t, 0, 10);
    const p2 = pr(t, 8, 20);
    return <>
      <div style={{position: 'absolute', left: 72, width: 868, top: 165, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 30}px)`}}>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</div>
      <div style={{position: 'absolute', left: 72, width: 868, top: 260, padding: '24px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 40}px) scale(${1 + 0.012 * Math.sin(t / 6)})`}}>{ajakan}</div>
    </>;
  }
  return <div style={{position: 'absolute', left: 72, width: 868, top: 165, opacity: 1 - keluar, transform: `translateY(${-keluar * 46}px)`}}>
    {CFG[i].map((ln, n) => {
      const d = ln.d ?? 0;
      const p = i === 0 && n === 0 ? 1 : pr(t, d, d + 9);
      const teks = layar[i][ln.j];
      const st: React.CSSProperties = ln.chip
        ? {display: 'inline-block', padding: '4px 22px', background: A.emas, borderRadius: 12, fontFamily: M, fontWeight: 700, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.4)}px`, color: A.navy}
        : {fontFamily: J, fontWeight: 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.2)}px`, color: ln.redup ? A.redup : A.putih};
      return <div key={n} style={{marginTop: n ? 12 : 0, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}><div style={st}><Kunci text={teks} kunci={ln.kunci} /></div></div>;
    })}
  </div>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{text}</div>;
};

// ---------- komponen utama ----------
export const VideoT34: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const ada = (i: number) => frame >= B[i] - 40 && frame < (i < NS - 1 ? B[i + 1] : 99999) + 40;
  const st = (i: number, node: React.ReactNode) => ada(i) ? <div key={i} style={{position: 'absolute', left: 0, top: i * GAP, width: 1080, height: 900}}>{node}</div> : null;
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-frame * 0.4}px ${-cam.y * 0.5 + frame * 0.2}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: NS * GAP + 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(-540px, ${-cam.y}px)`}}>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 536, top: i * GAP + 920, width: 8, height: GAP - 940, backgroundImage: `repeating-linear-gradient(to bottom, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `0 ${frame * 2}px`, opacity: interpolate(Math.min(((cam.y - 400) % GAP + GAP) % GAP, GAP - (((cam.y - 400) % GAP + GAP) % GAP)), [20, 200], [0.1, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />)}
      {st(0, <Foto t={frame - B[0]} layar={layar} />)}
      {st(1, <Kutipan t={frame - B[1]} layar={layar} />)}
      {st(2, <Uang t={frame - B[2]} layar={layar} />)}
      {st(3, <Kalkulator t={frame - B[3]} layar={layar} />)}
      {st(4, <Buku t={frame - B[4]} layar={layar} />)}
      {st(5, <Langkah t={frame - B[5]} layar={layar} />)}
      {st(6, <Penutup t={frame - B[6]} />)}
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
