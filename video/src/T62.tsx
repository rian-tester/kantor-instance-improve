import React from 'react';
import {AbsoluteFill, Audio, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Lockup, M, Node, Rise, clamp, inout, pr, sp} from './T19';
import naskahJson from '../../hasil/naskah-T-62-20261215-v3-final.json';

/*
 * T-62 REELS late30_studio: Nemesis System (Middle-earth: Shadow of Mordor, 2014), tayang Sel 15/12/2026. 9:16, 1080x1920, 30 fps.
 * Sistem desain "Graph" (sama T-19/T-44/T-49v2/T-60). ID komposisi: ReelsT62. Export: VideoT62.
 * TEKS LAYAR dibaca LANGSUNG dari hasil/naskah-T-62-20261215-v3-final.json (SL[i].teks). teks[0] = kalimat VO (tampil lewat caption),
 *   teks[1..] = teks layar. Kode cuma menentukan pemenggalan, ukuran, dan kata kuning. Ubah teks = ubah JSON + Satpam.
 *   Pengecualian (dari naskah v3 .md, kolom Visual adegan 3, sudah lewat Satpam): nama musuh contoh "Grukh si Pembakar", "Mozg si Pengintai",
 *   "Ugrat si Licin", dan kepala kolom "kuat / lemah / takut / ingatan" (kata yang sama ada di baris kode adegan 6 JSON).
 *   Label contoh adegan 3 (SL[2].teks[4]) dipakai ulang di adegan 4 dan 5 supaya kartu Grukh/Mozg (animasi late30) tetap berlabel contoh
 *   (pemeriksa putaran 1 R5: dibiarkan, dicatat sebagai pengecualian).
 * VO: konten/fal/2026-12-08/suara-1796735730790-58e5fc6c42f1-olah.mp3 (42,1 dtk). Caption = kata.json dijajarkan ke `naskah` oleh wrapper.
 * DURASI: ceil(42,1 * 30 + 36) = 1299 frame (43,3 dtk), ekor 36 frame buat penutup.
 * BATAS ADEGAN (frame) = round(mulai kalimat * 30) - 6 dari kata.json: 0 / 2,96 / 8,78 / 15,42 / 22,2 / 25,1 / 32,94 / 39,54
 *   -> B = [0, 83, 257, 457, 660, 747, 982, 1180].
 *
 * REVISI PUTARAN 1 (pemeriksa video 08/12): B1 ruang kosong diisi konten (target isi sampai y>=1500 tiap adegan), B2 panel klip
 *   862x485 (rasio asli) di adegan 1/4/5, tangga chevron adegan 5 dihapus, R1 ekor adegan 7 bergerak, R2 hanging indent kode,
 *   R3 balon 2 dekat VO balon 1, R4 label abu 30 px krem 80%.
 * REVISI PUTARAN 2: a4 rate 1 (bukan 0,6x), B2_MULAI = 140.
 * REVISI PUTARAN 3 (pemeriksa putaran 2): B1 adegan 4 balon 2 punya slot sendiri, panel klip a4 800x450 tampil sepanjang adegan (tanpa
 *   fade), Kolom gap 12, Mozg masuk sejak t6; R6 baris kode 3 dipecah setelah `"bunuh_pemain":`; R7 a5 digeser ke 59,2-62,1 asli;
 *   R8 ekor a4 utuh; R9 komentar ini disamakan dengan kode.
 *
 * KONSEP: "musuh punya ingatan". Satu dunia Graph (kisi titik + node + kabel). Slot ingatan (kotak putus-putus) jadi benang merah:
 *   kosong di adegan 1-3, terisi di adegan 4-6, tetap kosong dan pudar di adegan 7 (menang terus = gak ada dendam).
 * KLIP GameSpot (640x360, tanpa audio) di panel node, rasio asli 16:9, gak di-crop/zoom, gak ada sorotan di atasnya
 *   (subtitle klip, "Retreating", "Power 17" dibiarkan sebagai rekaman). Panel 862x485 di adegan 1 dan 5, 800x450 di adegan 4.
 *   Kredit tampil penuh (tanpa fade) di adegan yang memakai klip. Di luar rentang jalan, klip ditahan di frame pertama/terakhir (Freeze).
 *   a1 = klip-a1-skoth-54-60.mp4 offset 2,0-3,95 (56,0-57,95 asli, dialog Skoth), 1x, sisa adegan ditahan sebelum pan.
 *   a4 = klip-a4-retreating-30-36.mp4 offset 2,0-3,95 (32,0-33,95 asli, "Retreating"), 1x, jalan t90-148 adegan 4 (f547-605),
 *        frame 0 ditahan t0-89, frame terakhir ditahan t149 sampai pan keluar.
 *   a5 = klip-a5-killedyou-58-64.mp4 offset 1,2-4,1 (59,2-62,1 asli): akhir shot dialog, masuk kartu "Killed You" (offset ±2),
 *        lalu barisan pasukan gelap. 1x, 87 frame = sepanjang adegan 5. Gak mulai di 58,0 lagi (shot itu sama dengan hook dan nyaris diam).
 *   Bagian Blorg (86-88 dtk) gak dipakai.
 * PETA KAMERA: 1->2, 2->3, 4->5, 5->6, 6->7 = pan horizontal sepanjang kabel (kisi titik setengah kecepatan).
 *   3->4 = ZOOM ke kolom ingatan tabel (adegan 3 membesar ke kolom "ingatan" lalu pudar, adegan 4 masuk dari skala 0,9). 7->8 = naik (penutup).
 * HOOK (0-90): judul tampil penuh di frame 0, klip Skoth sudah jalan, slot "Pertemuan terakhir:" diketik "membunuhmu" pas VO bilang kata itu.
 * PAYOFF: adegan 4 (slot terisi, balon dialog per kata, klip Retreating) dan adegan 5 (Grukh naik satu baris + pangkat, bekas luka di Mozg).
 * FRAME HERO: 42 (hook: slot terisi + klip), 625 (balon 1 menyala saat VO "bukannya kamu udah kubunuh?"), 720 (Grukh naik, luka Mozg).
 * FRAME CEK TAMBAHAN: 0, 70, 76-97 (pan 1->2), 236 (pedang menyala), 430 (tabel penuh), 450-470 (zoom 3->4), 470/520 (adegan 4 awal,
 *   panel beku), 560/590 (panel Retreating jalan), 597-605 (balon 2 diketik), 625/650 (balon 2 + panel beku frame akhir),
 *   655-667 (pan 4->5), 668/690/700/740 (klip a5, kartu "Killed You"), 860 (kode baris 3), 930 (balon sapaan),
 *   990/1100/1124-1173 (adegan 7), 1240, 1298.
 * WARNA/HURUF: gelap #11131A, krem #F5F2EA, pink #FF3B5C, kuning #FFC93C (satu kata kunci per adegan), merah #E0203F (bekas luka).
 *   Jakarta (judul/isi), JetBrains Mono (kode, label). Teks minimal 30 px (kecuali gelar kartu 28 px), label 30 px.
 */

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[] | string; naskah?: string; mulaiAdegan?: number[]};
type Slide = {teks: string[]; sumber: string};
const SL: Slide[] = (naskahJson as unknown as {slide: Slide[]}).slide;
const ST = (i: number, j: number) => SL[i]?.teks[j] ?? '';

const lin = (n: number) => n;
const N = 8;
const MULAI_DEF = [0, 2.96, 8.78, 15.42, 22.2, 25.1, 32.94, 39.54];
const MASUK: ('pan' | 'zoom' | 'naik')[] = ['pan', 'pan', 'pan', 'zoom', 'pan', 'pan', 'pan', 'naik'];
const ASAL_ZOOM = '834px 908px'; // kira-kira posisi kolom "ingatan" di tabel adegan 3 (tabel besar putaran 2)
const KREM80 = 'rgba(245,242,234,0.8)';
const KW = 862; // lebar dalam panel klip (lebar kolom penuh), adegan 1 dan 5
const KH = 485; // 862 x 485 = 16:9

type KlipDef = {src: string; mulai: number; akhir: number; rate?: number};
const KLIP: Record<'a1' | 'a4' | 'a5', KlipDef> = {
  a1: {src: 'T62/klip-a1-skoth-54-60.mp4', mulai: 2.0, akhir: 3.95},
  a4: {src: 'T62/klip-a4-retreating-30-36.mp4', mulai: 2.0, akhir: 3.95, rate: 1},
  a5: {src: 'T62/klip-a5-killedyou-58-64.mp4', mulai: 1.2, akhir: 4.1},
};

// ---------- bantu teks ----------
const g = (L: string[], i: number) => L[i] ?? '';
const pisah = (s: string, sep: string): [string, string] => {
  const i = s.indexOf(sep);
  if (i < 0) return [s, ''];
  return [s.slice(0, i + sep.trimEnd().length), s.slice(i + sep.length)];
};
const kata = (s: string) => (s ? s.split(' ').length : 0);
const ketik = (t: number, a: number, b: number, s: string) => s.slice(0, Math.floor(interpolate(t, [a, b], [0, s.length], clamp)));

const Hi: React.FC<{text: string; kw?: string[]; warna?: string}> = ({text, kw = [], warna = C.kuning}) => {
  const out: React.ReactNode[] = [];
  let rest = text;
  let k = 0;
  while (rest.length) {
    let best = -1;
    let bw = '';
    for (const w of kw) {
      if (!w) continue;
      const i = rest.indexOf(w);
      if (i >= 0 && (best < 0 || i < best)) { best = i; bw = w; }
    }
    if (best < 0) { out.push(<React.Fragment key={k++}>{rest}</React.Fragment>); break; }
    if (best > 0) out.push(<React.Fragment key={k++}>{rest.slice(0, best)}</React.Fragment>);
    out.push(<span key={k++} style={{color: warna}}>{bw}</span>);
    rest = rest.slice(best + bw.length);
  }
  return <>{out}</>;
};

// kolom isi: semua blok mengalir dari atas (left 72, lebar 868), jadi tinggi judul berapa baris pun gak bikin tumpuk
const Kolom: React.FC<{gap?: number; top?: number; children: React.ReactNode}> = ({gap = 22, top = 200, children}) => (
  <div style={{position: 'absolute', left: 72, top, width: 868, display: 'flex', flexDirection: 'column', gap}}>{children}</div>
);

const Blok: React.FC<{t: number; d?: number; o0?: number; size: number; lh?: number; weight?: number; warna?: string; mono?: boolean; kw?: string[]; balance?: boolean; text: string; style?: React.CSSProperties}> = ({t, d = 0, o0 = 0, size, lh, weight = 800, warna = C.krem, mono, kw = [], balance, text, style}) => (
  <Rise t={t} d={d} dy={22} o0={o0} style={{fontFamily: mono ? M : J, fontWeight: weight, fontSize: size, lineHeight: `${lh ?? Math.round(size * 1.16)}px`, color: warna, textWrap: (balance ? 'balance' : 'pretty') as any, ...style}}>
    <Hi text={text} kw={kw} />
  </Rise>
);

// label sumber/kejujuran. kredit = berisi kredit klip, tampil penuh tanpa fade. Label biasa: 30 px krem 80% (R4).
const Label: React.FC<{t: number; d?: number; text: string; jujur?: boolean; kredit?: boolean}> = ({t, d = 8, text, jujur, kredit}) => {
  const st: React.CSSProperties = {fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: jujur || kredit ? C.krem : KREM80, textWrap: 'pretty' as any};
  if (kredit) return <div style={st}>{text}</div>;
  return <Rise t={t} d={d} dy={10} o0={0} style={st}>{text}</Rise>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 230, padding: '10px 22px', background: 'rgba(17,19,26,0.92)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '42px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

// judul per kata dengan pemenggalan tetap (dipakai di penutup, sama dengan T-60)
const Judul: React.FC<{t: number; text: string; br: number[]; kw?: number[]; size: number; y: number; d?: number; warna?: string}> = ({t, text, br, kw = [], size, y, d = 0, warna = C.krem}) => {
  const w = text.split(' ');
  const mulai = [0, ...br.filter((b) => b > 0 && b < w.length)];
  const lh = Math.round(size * 1.14);
  return <>{mulai.map((s, i) => {
    const akhir = i + 1 < mulai.length ? mulai[i + 1] : w.length;
    return <Rise key={i} t={t} d={d + i * 3} dy={24} o0={0} style={{position: 'absolute', left: 72, top: y + i * lh, fontFamily: J, fontWeight: 800, fontSize: size, lineHeight: `${lh}px`, color: warna, whiteSpace: 'nowrap'}}>
      {w.slice(s, akhir).map((x, j) => <span key={j} style={{color: kw.includes(s + j) ? C.kuning : warna}}>{j > 0 ? ' ' : ''}{x}</span>)}
    </Rise>;
  })}</>;
};

// ---------- klip: rasio asli 16:9, tanpa crop/zoom, ditahan di frame pertama/terakhir di luar rentang ----------
const Klip: React.FC<{k: KlipDef; start: number; w: number; h: number}> = ({k, start, w, h}) => {
  const f = useCurrentFrame();
  const rate = k.rate ?? 1;
  const len = Math.max(1, Math.round(((k.akhir - k.mulai) * 30) / rate));
  const lf = f - start;
  const vid = <OffthreadVideo src={staticFile(k.src)} muted playbackRate={rate} trimBefore={Math.round(k.mulai * 30)} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />;
  const isi = lf < 0 ? <Freeze frame={0}>{vid}</Freeze> : lf >= len ? <Freeze frame={len - 1}>{vid}</Freeze> : <Sequence from={start} durationInFrames={len} layout="none">{vid}</Sequence>;
  return <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: '#000'}}>{isi}</div>;
};
// panel = node late30 berisi klip (lebar dalam w, tinggi dalam h; ukuran luar w+6 x h+64)
const Panel: React.FC<{k: KlipDef; start: number; w: number; h: number}> = ({k, start, w, h}) => (
  <div style={{position: 'relative', width: w + 6, height: h + 64}}>
    <Node x={0} y={0} w={w} h={h + 58} head={C.pink}><Klip k={k} start={start} w={w} h={h} /></Node>
  </div>
);

const NodeAuto: React.FC<{head?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({head = C.pink, style, children}) => (
  <div style={{background: C.node, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', ...style}}>
    <div style={{height: 52, background: head, position: 'relative'}}>
      <div style={{position: 'absolute', left: 18, top: 12, width: 20, height: 20, borderRadius: 10, background: C.kuning, border: `4px solid ${C.gelap}`}} />
      <div style={{position: 'absolute', right: 18, top: 12, width: 20, height: 20, borderRadius: 10, background: C.kuning, border: `4px solid ${C.gelap}`}} />
    </div>
    <div style={{padding: '20px 28px 24px'}}>{children}</div>
  </div>
);

// ---------- ikon buatan sendiri ----------
type Glyph = 'api' | 'mata' | 'ombak' | 'retak' | 'tetes' | 'kabur';
const Ikon: React.FC<{j: Glyph; s?: number; w: string}> = ({j, s = 60, w}) => {
  const st = {fill: 'none', stroke: w, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return <svg width={s} height={s} viewBox="0 0 64 64">
    {j === 'api' ? <path d="M32 6 C40 20 50 26 50 40 A18 18 0 0 1 14 40 C14 30 22 24 24 16 C28 24 30 26 32 6 Z" fill={w} /> : null}
    {j === 'tetes' ? <path d="M32 8 C42 24 48 32 48 42 A16 16 0 0 1 16 42 C16 32 22 24 32 8 Z" fill={w} /> : null}
    {j === 'mata' ? <><path d="M6 32 Q32 8 58 32 Q32 56 6 32 Z" {...st} /><circle cx={32} cy={32} r={8} fill={w} /></> : null}
    {j === 'ombak' ? <><path d="M6 24 Q14 14 22 24 T38 24 T54 24" {...st} /><path d="M6 42 Q14 32 22 42 T38 42 T54 42" {...st} /></> : null}
    {j === 'retak' ? <><path d="M32 6 L54 14 L54 32 C54 46 44 54 32 60 C20 54 10 46 10 32 L10 14 Z" {...st} /><path d="M32 14 L26 28 L36 34 L28 50" {...st} strokeWidth={4} /></> : null}
    {j === 'kabur' ? <><path d="M20 32 H54 M42 20 L56 32 L42 44" {...st} /><path d="M6 22 H14 M4 32 H12 M6 42 H14" {...st} strokeWidth={4} /></> : null}
  </svg>;
};
const Tengkorak: React.FC<{s?: number; w: string}> = ({s = 150, w}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <path d="M50 10 C26 10 14 28 14 46 C14 60 22 68 30 71 L30 86 L70 86 L70 71 C78 68 86 60 86 46 C86 28 74 10 50 10 Z" fill={w} />
    <circle cx={36} cy={48} r={10} fill={C.gelap} /><circle cx={64} cy={48} r={10} fill={C.gelap} />
    <path d="M50 58 L44 68 L56 68 Z" fill={C.gelap} />
    <rect x={40} y={76} width={4} height={10} fill={C.gelap} /><rect x={48} y={76} width={4} height={10} fill={C.gelap} /><rect x={56} y={76} width={4} height={10} fill={C.gelap} />
  </svg>
);
const Pedang: React.FC<{s?: number; w: string}> = ({s = 150, w}) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    <polygon points="84,8 92,16 44,64 36,56" fill={w} />
    <rect x={-22} y={-5} width={44} height={10} rx={3} fill={C.pink} transform="translate(40 60) rotate(45)" />
    <rect x={-4} y={0} width={8} height={22} fill={w} transform="translate(40 60) rotate(45)" />
    <circle cx={24} cy={76} r={6} fill={C.pink} />
  </svg>
);
const Piala: React.FC<{s?: number; warna?: string}> = ({s = 72, warna = C.kuning}) => (
  <svg width={s} height={s} viewBox="0 0 64 64">
    <path d="M18 8 H46 V24 A14 14 0 0 1 18 24 Z" fill={warna} />
    <path d="M18 12 H9 V17 A9 9 0 0 0 18 26 M46 12 H55 V17 A9 9 0 0 1 46 26" fill="none" stroke={warna} strokeWidth={4} />
    <rect x={29} y={37} width={6} height={10} fill={warna} />
    <rect x={20} y={47} width={24} height={8} rx={2} fill={warna} />
  </svg>
);
const Wajah: React.FC<{s?: number; luka?: number}> = ({s = 96, luka = 0}) => (
  <svg width={s} height={s} viewBox="0 0 64 64">
    <path d="M12 26 L2 14 L18 20 Z M52 26 L62 14 L46 20 Z" fill={C.garis} />
    <circle cx={32} cy={34} r={24} fill={C.garis} stroke={C.redup} strokeWidth={2} />
    <circle cx={23} cy={30} r={4} fill={C.kuning} /><circle cx={41} cy={30} r={4} fill={C.kuning} />
    <path d="M22 48 L25 41 L28 48 M36 48 L39 41 L42 48" stroke={C.krem} strokeWidth={3} fill="none" strokeLinejoin="round" />
    {luka > 0 ? <>
      <path d="M14 14 L44 52" stroke={C.merah} strokeWidth={5} strokeLinecap="round" strokeDasharray={50} strokeDashoffset={50 * (1 - pr(luka, 0, 0.6, lin))} />
      <path d="M26 12 L54 44" stroke={C.merah} strokeWidth={5} strokeLinecap="round" strokeDasharray={44} strokeDashoffset={44 * (1 - pr(luka, 0.4, 1, lin))} />
    </> : null}
  </svg>
);
const Chev: React.FC<{nyala?: boolean}> = ({nyala}) => (
  <svg width={30} height={26}><path d="M3 22 L15 8 L27 22" fill="none" stroke={nyala ? C.krem : C.kuning} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Pangkat: React.FC<{n: number; tambah?: number}> = ({n, tambah = 0}) => (
  <div style={{display: 'flex', gap: 6, alignItems: 'center'}}>
    {Array.from({length: n}).map((_, i) => <Chev key={i} />)}
    {tambah > 0 ? <div style={{transform: `scale(${tambah})`}}><Chev nyala /></div> : null}
  </div>
);

// ---------- musuh contoh (naskah v3 .md, adegan 3) ----------
type Musuh = {nama: string; gelar: string; ikon: [Glyph, Glyph, Glyph]};
const MUSUH: Musuh[] = [
  {nama: 'Grukh', gelar: 'si Pembakar', ikon: ['api', 'tetes', 'kabur']},
  {nama: 'Mozg', gelar: 'si Pengintai', ikon: ['mata', 'retak', 'api']},
  {nama: 'Ugrat', gelar: 'si Licin', ikon: ['ombak', 'mata', 'tetes']},
];
const WARNA_KOL = [C.kuning, C.pink, C.krem];

// kartu musuh (adegan 4-7): wajah kiri, nama + pangkat, slot ingatan di bawah
const Kartu: React.FC<{m: Musuh; w?: number; pangkat?: number; tambah?: number; label?: string; isi?: string; luka?: number; nyala?: number; slotO?: number}> = ({m, w = 868, pangkat = 1, tambah = 0, label, isi = '', luka = 0, nyala = 0, slotO = 1}) => (
  <div style={{position: 'relative', width: w, height: 130, boxSizing: 'border-box', background: C.node, border: `3px solid ${nyala > 0.5 ? C.kuning : C.garis}`, borderRadius: 20, overflow: 'hidden', boxShadow: nyala > 0 ? `0 0 ${Math.round(36 * nyala)}px rgba(255,201,60,${(0.5 * nyala).toFixed(3)})` : 'none'}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, background: C.pink}} />
    <div style={{position: 'absolute', left: 24, top: 14}}><Wajah s={96} luka={luka} /></div>
    <div style={{position: 'absolute', left: 136, top: 10, fontFamily: J, whiteSpace: 'nowrap', lineHeight: '44px'}}>
      <span style={{fontWeight: 800, fontSize: 36, color: C.krem}}>{m.nama}</span>
      <span style={{fontWeight: 600, fontSize: 28, color: C.redup}}> {m.gelar}</span>
    </div>
    <div style={{position: 'absolute', right: 22, top: 18}}><Pangkat n={pangkat} tambah={tambah} /></div>
    <div style={{position: 'absolute', left: 136, right: 22, top: 62, height: 50, boxSizing: 'border-box', border: `3px ${isi ? 'solid' : 'dashed'} ${isi ? C.kuning : C.garis}`, borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: J, fontWeight: 700, fontSize: 30, whiteSpace: 'nowrap', overflow: 'hidden', opacity: slotO}}>
      {label ? <span style={{color: C.redup}}>{label}&nbsp;</span> : null}
      <span style={{color: C.kuning}}>{isi}</span>
    </div>
  </div>
);

// balon dialog: kata muncul satu-satu, ruang kata yang belum muncul sudah dipesan (gak geser)
const Balon: React.FC<{text: string; n: number; nyala?: number; redup?: number}> = ({text, n, nyala = 0, redup = 1}) => {
  const w = text.split(' ');
  return <div style={{position: 'relative', paddingTop: 16, opacity: n > 0 ? redup : 0}}>
    <svg width={40} height={18} style={{position: 'absolute', left: 150, top: 0}}><polygon points="0,18 20,0 40,18" fill={nyala > 0.3 ? C.kuning : C.krem} /></svg>
    <div style={{boxSizing: 'border-box', width: '100%', padding: '10px 22px', background: C.krem, borderRadius: 22, border: `4px solid ${nyala > 0.3 ? C.kuning : C.krem}`, boxShadow: nyala > 0 ? `0 0 ${Math.round(44 * nyala)}px rgba(255,201,60,${(0.7 * nyala).toFixed(3)})` : 'none', fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.gelap}}>
      {w.map((x, i) => <span key={i} style={{opacity: i < n ? 1 : 0}}>{i > 0 ? ' ' : ''}{x}</span>)}
    </div>
  </div>;
};

type SP = {t: number; off: number; n: number; L: string[]};

// ---------- 1 HOOK: klip Skoth (lebar penuh) + slot "Pertemuan terakhir" diketik ----------
// tata letak: judul 4 baris (200-488), panel 868x549 (516-1065), konektor + slot 312 (1065-1377), kredit (1405-1481)
const S1: React.FC<SP> = ({t, off, L}) => {
  const [lab, isi] = pisah(g(L, 2), ': ');
  const k = ketik(t, 22, 40, isi);
  const penuh = isi.length > 0 && k.length >= isi.length;
  const caret = Math.floor(t / 8) % 2 === 0;
  const kilat = pr(t, 40, 44) * (1 - pr(t, 52, 70));
  const per = 2 * (KW + 3 + KH + 61);
  const sapu = pr(t, 0, 46, inout);
  return <AbsoluteFill>
    <Kolom gap={28}>
      <Blok t={t} o0={1} size={62} text={g(L, 1)} kw={['INGAT KAMU']} balance />
      <div style={{position: 'relative', width: KW + 6, height: KH + 64}}>
        <Node x={0} y={0} w={KW} h={KH + 58} head={C.pink}><Klip k={KLIP.a1} start={off} w={KW} h={KH} /></Node>
        <svg width={KW + 6} height={KH + 64} style={{position: 'absolute', left: 0, top: 0, opacity: sapu < 1 ? 1 : 0}}>
          <rect x={1.5} y={1.5} width={KW + 3} height={KH + 61} rx={24} fill="none" stroke={C.kuning} strokeWidth={6} strokeDasharray={`${per * 0.16} ${per}`} strokeDashoffset={-sapu * per * 1.1} />
        </svg>
      </div>
      <div style={{position: 'relative', width: 868, height: 312, marginTop: -28}}>
        <svg width={868} height={56} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={434} x2={434} y1={0} y2={56} stroke={penuh ? C.kuning : C.garis} strokeWidth={8} />
        </svg>
        <Node x={0} y={56} w={862} h={250} head={C.pink} style={{borderColor: penuh ? C.kuning : C.garis, boxShadow: `0 0 ${Math.round(50 * kilat)}px rgba(255,201,60,${(0.6 * kilat).toFixed(3)})`}}>
          <div style={{position: 'absolute', left: 28, top: 22, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '52px', color: C.krem, whiteSpace: 'nowrap'}}>{lab}</div>
          <div style={{position: 'absolute', left: 28, top: 90, minWidth: 500, height: 80, padding: '0 12px', boxSizing: 'border-box', borderBottom: `5px ${penuh ? 'solid' : 'dashed'} ${C.kuning}`, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '76px', color: C.kuning, whiteSpace: 'nowrap'}}>{k}{!penuh && caret ? '_' : ''}</div>
          {/* tengkorak: abu saat slot kosong, pink + denyut saat "membunuhmu" terisi (ilustrasi, tanpa teks) */}
          <div style={{position: 'absolute', right: 34, top: 24, transform: `scale(${1 + 0.18 * kilat})`}}><Tengkorak s={140} w={penuh ? C.pink : C.garis} /></div>
        </Node>
      </div>
      <Label t={t} text={g(L, 3)} kredit />
    </Kolom>
  </AbsoluteFill>;
};

// ---------- 2 Nemesis System: tengkorak (kalah) -> kabel siku -> pedang (balas dendam) ----------
// node 420x430 bersusun diagonal: kalah kiri atas, dendam kanan bawah, kabel turun lalu ke kanan. Isi sampai ±y1518.
const S2_TINGGI = 746;
const S2: React.FC<SP> = ({t, L}) => {
  const [a, b] = pisah(g(L, 1), ': ');
  const kalah = pr(t, 100, 108);
  const kabel = pr(t, 108, 146, inout);
  const dendam = pr(t, 146, 152);
  const ring = pr(t, 146, 176, lin);
  // kabel: (213,436) turun ke (213,528) lalu kanan ke (442,528)
  const turun = 92;
  const L_KABEL = turun + 229;
  const s = L_KABEL * kabel;
  const px = s <= turun ? 213 : 213 + (s - turun);
  const py = s <= turun ? 436 + s : 528;
  const jalur = 'M213 436 V528 H442';
  return <AbsoluteFill>
    <Kolom gap={26}>
      <Blok t={t} size={76} warna={C.kuning} text={a} style={{whiteSpace: 'nowrap'}} />
      <Blok t={t} d={4} size={56} text={b} kw={['BALAS DENDAM']} balance />
      <Blok t={t} d={10} size={30} mono weight={700} warna={C.kuning} text={g(L, 2)} />
      <div style={{position: 'relative', width: 868, height: S2_TINGGI}}>
        <svg width={868} height={S2_TINGGI} style={{position: 'absolute', left: 0, top: 0, opacity: pr(t, 24, 32)}}>
          <path d={jalur} fill="none" stroke={C.garis} strokeWidth={8} strokeLinejoin="round" />
          <path d={jalur} fill="none" stroke={C.kuning} strokeWidth={8} strokeLinejoin="round" strokeDasharray={`${s} ${L_KABEL + 20}`} />
          {kabel > 0 && kabel < 1 ? <rect x={px - 9} y={py - 9} width={18} height={18} fill={C.kuning} stroke={C.gelap} strokeWidth={3} /> : null}
        </svg>
        <Rise t={t} d={14} dy={40} o0={0}>
          <Node x={0} y={0} w={420} h={430} head={C.pink} style={{borderColor: kalah > 0.5 ? C.pink : C.garis}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 372, transform: `scale(${1 + 0.12 * kalah * (1 - pr(t, 110, 124))})`}}><Tengkorak s={230} w={kalah > 0.5 ? C.pink : C.krem} /></div>
          </Node>
        </Rise>
        <Rise t={t} d={20} dy={40} o0={0}>
          <Node x={442} y={310} w={420} h={430} head={dendam > 0.5 ? C.kuning : C.pink} style={{borderColor: dendam > 0.5 ? C.kuning : C.garis, boxShadow: dendam > 0 ? `0 0 ${Math.round(46 * dendam)}px rgba(255,201,60,0.45)` : 'none'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 372, transform: `scale(${1 + 0.1 * dendam * (1 - pr(t, 152, 166))})`}}><Pedang s={230} w={dendam > 0.5 ? C.kuning : C.garis} /></div>
          </Node>
        </Rise>
        {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: 655 - ring * 190, top: 528 - ring * 190, width: ring * 380, height: ring * 380, borderRadius: '50%', border: `5px solid ${C.kuning}`, opacity: 1 - ring}} /> : null}
      </div>
      <Blok t={t} d={40} size={34} weight={600} warna={KREM80} text={g(L, 3)} />
      <Label t={t} d={46} text={g(L, 4)} jujur />
    </Kolom>
  </AbsoluteFill>;
};

// ---------- 3 daftar musuh contoh terisi satu-satu, kolom ingatan kosong ----------
// tabel 868x670, baris tinggi 164 jarak 184, ikon 84. Isi sampai ±y1483.
const KOL = [360, 470, 580];
const KEPALA = ['kuat', 'lemah', 'takut'];
const BARIS_Y = 60;
const BARIS_JARAK = 184;
const BARIS_H = 164;
const Tabel: React.FC<{t: number}> = ({t}) => {
  const tKol = [114, 135, 172];
  return <div style={{position: 'relative', width: 868, height: 670}}>
    <Node x={0} y={0} w={862} h={664} head={C.pink}>
      {KEPALA.map((x, i) => <div key={x} style={{position: 'absolute', left: KOL[i] - 24, top: 12, width: 110, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 30, color: WARNA_KOL[i], opacity: pr(t, tKol[i] - 4, tKol[i] + 2)}}>{x}</div>)}
      <div style={{position: 'absolute', left: 669, top: 12, width: 180, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 30, color: KREM80, opacity: pr(t, 46, 54)}}>ingatan</div>
      {MUSUH.map((m, i) => {
        const tb = 40 + i * 6;
        const tn = 74 + i * 6;
        const tg = 96 + i * 6;
        return <div key={m.nama} style={{position: 'absolute', left: 14, top: BARIS_Y + i * BARIS_JARAK, width: 834, height: BARIS_H, boxSizing: 'border-box', borderRadius: 18, background: C.gelap, border: `3px solid ${C.garis}`, opacity: pr(t, tb, tb + 6), transform: `translateX(${(1 - sp(t, tb)) * 200}px)`}}>
          <div style={{position: 'absolute', left: 22, top: 24, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '54px', color: C.krem, opacity: pr(t, tn, tn + 5)}}>{m.nama}</div>
          <div style={{position: 'absolute', left: 22, top: 84, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '40px', color: KREM80, opacity: pr(t, tg, tg + 5)}}>{m.gelar}</div>
          {m.ikon.map((j, c) => {
            const d = tKol[c] + i * 4;
            return <div key={c} style={{position: 'absolute', left: KOL[c] - 25, top: (BARIS_H - 6 - 84) / 2, transform: `scale(${sp(t, d, 14)})`}}><Ikon j={j} s={84} w={WARNA_KOL[c]} /></div>;
          })}
          <div style={{position: 'absolute', left: 670, top: 33, width: 150, height: 92, boxSizing: 'border-box', border: `3px dashed ${C.garis}`, borderRadius: 14, opacity: pr(t, 46, 54)}} />
        </div>;
      })}
    </Node>
  </div>;
};
const S3: React.FC<SP> = ({t, L}) => (
  <AbsoluteFill>
    <Kolom gap={26}>
      <Blok t={t} size={52} text={g(L, 1)} kw={['TIAP MUSUH']} balance />
      <Blok t={t} d={8} size={30} mono weight={700} warna={C.kuning} text={g(L, 2)} />
      <Rise t={t} d={30} dy={40} o0={0}><Tabel t={t} /></Rise>
      <Blok t={t} d={140} size={38} weight={700} text={g(L, 3)} kw={['rasa takut']} />
      <Label t={t} d={36} text={g(L, 4)} jujur />
      <Label t={t} d={40} text={g(L, 5)} />
    </Kolom>
  </AbsoluteFill>
);

// ---------- 4 PAYOFF 1: slot ingatan terisi, balon dialog, klip Retreating ----------
// tata letak (putaran 3, B1), Kolom top 200 gap 12: judul 2 baris (200-326), Grukh (338-468), balon 1 tinggi ikut isi ±128 (480-608),
//   Mozg (620-750), slot balon 2 sendiri ±86 (762-848), panel klip 800x450 luar 806x514 di tengah (860-1374), kredit 2 baris (1386-1462),
//   label contoh 2 baris (1474-1550). Caption 2 baris mulai ±y1580. Ini hitungan dari kode, belum dibuktikan dengan still.
// Panel tampil sepanjang adegan (tanpa fade): frame 0 klip ditahan t0-89, a4 jalan t90-148 (59 frame, 1x), frame terakhir ditahan
//   sampai pan keluar t196-210, jadi ekor klip utuh (R8).
// Kartu Mozg masuk sejak t6 (redup 55%, slot kosong), terang t72-80, slot diketik t80-92, supaya awal adegan gak punya pita kosong >300 px.
// Balon 2 mulai B2_MULAI=140 (keputusan manajer), sebelum VO "bukannya kamu udah kubunuh?" (±t158-199). Saat VO itu balon 1 menyala
//   dan balon 2 diredupkan 35%.
const B2_MULAI = 140;
const PW = 800; // panel klip adegan 4: 800x450 (16:9) supaya kolom muat di atas caption
const PH = 450;
const S4: React.FC<SP> = ({t, off, L}) => {
  const [la, va] = pisah(g(L, 2), ': ');
  const [lb, vb] = pisah(g(L, 4), ': ');
  const isiA = ketik(t, 26, 42, va);
  const isiB = ketik(t, 80, 92, vb);
  const b1 = Math.floor(interpolate(t, [46, 76], [0, kata(g(L, 3))], clamp));
  const b2 = Math.floor(interpolate(t, [B2_MULAI, B2_MULAI + 8], [0, kata(g(L, 5))], clamp));
  // saat VO mengucapkan "bukannya kamu udah kubunuh?" (t 158-199), balon 1 menyala
  const nyala1 = pr(t, 152, 160) * (1 - pr(t, 198, 206));
  return <AbsoluteFill>
    <Kolom gap={12}>
      <Blok t={t} o0={0.2} size={54} text={g(L, 1)} kw={['PERTEMUAN SEBELUMNYA']} balance />
      <Rise t={t} d={2} dy={30} o0={0}><Kartu m={MUSUH[0]} label={la} isi={isiA} nyala={pr(t, 42, 46) * (1 - pr(t, 60, 72))} /></Rise>
      <Balon text={g(L, 3)} n={b1} nyala={nyala1} />
      <Rise t={t} d={6} dy={30} o0={0}>
        <div style={{opacity: 0.55 + 0.45 * pr(t, 72, 80)}}><Kartu m={MUSUH[1]} label={lb} isi={isiB} nyala={pr(t, 92, 96) * (1 - pr(t, 110, 122))} /></div>
      </Rise>
      <Balon text={g(L, 5)} n={b2} redup={1 - 0.35 * nyala1} />
      <Rise t={t} d={0} dy={30} o0={0} style={{display: 'flex', justifyContent: 'center'}}>
        <Panel k={KLIP.a4} start={off + 90} w={PW} h={PH} />
      </Rise>
      <Label t={t} text={g(L, 6)} kredit />
      <Label t={t} d={10} text={ST(2, 4)} jujur />
    </Kolom>
  </AbsoluteFill>;
};

// ---------- 5 PAYOFF 2: klip lebar penuh (59,2-62,1 asli, 1x, kartu "Killed You"), Grukh naik satu baris + pangkat, bekas luka di Mozg ----------
// tangga chevron dihapus (pangkat tetap terlihat di kartu Grukh). Isi sampai ±y1538.
const S5: React.FC<SP> = ({t, off, L}) => {
  const tukar = pr(t, 42, 58, inout);
  const naik = sp(t, 48, 14);
  const luka = pr(t, 58, 76, lin);
  return <AbsoluteFill>
    <Kolom gap={18}>
      <Blok t={t} o0={0.2} size={54} text={g(L, 1)} kw={['NAIK PANGKAT']} balance />
      <Panel k={KLIP.a5} start={off} w={KW} h={KH} />
      <div style={{position: 'relative', width: 868, height: 274}}>
        <div style={{position: 'absolute', left: 0, top: 144 * tukar}}><Kartu m={MUSUH[1]} label={pisah(ST(3, 4), ': ')[0]} isi={pisah(ST(3, 4), ': ')[1]} luka={luka} /></div>
        <div style={{position: 'absolute', left: 0, top: 144 * (1 - tukar)}}><Kartu m={MUSUH[0]} label={pisah(ST(3, 2), ': ')[0]} isi={pisah(ST(3, 2), ': ')[1]} tambah={naik} nyala={pr(t, 44, 50) * (1 - pr(t, 70, 84))} /></div>
      </div>
      <Blok t={t} d={58} size={36} weight={700} text={g(L, 2)} kw={['bekas luka']} />
      <Label t={t} text={g(L, 3)} kredit />
      <Label t={t} d={6} text={ST(2, 4)} jujur />
    </Kolom>
  </AbsoluteFill>;
};

// ---------- 6 versi kamu: pseudo-kode diketik per karakter, kartu Grukh ikut berubah ----------
// kode 30 px, baris terbungkus pakai hanging indent 2ch (R2). Isi sampai ±y1480.
// R6: baris 3 (46 karakter) lebih lebar 1 karakter dari editor (±45 karakter), jadi dipecah manual setelah `"bunuh_pemain":`
//   (spasi sesudah titik dua diganti baris baru, teks JSON tetap). Cuma baris yang berisi `": ` yang kena (baris 3 saja).
const pecahKode = (s: string) => s.replace('": ', '":\n');
const Editor: React.FC<{t: number; baris: string[]; jadwal: [number, number][]}> = ({t, baris, jadwal}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const aktif = jadwal.findIndex(([a, b]) => t >= a && t < b);
  const Kursor = () => <span style={{display: 'inline-block', width: 0, color: C.kuning, opacity: caret ? 1 : 0, textIndent: 0}}>_</span>;
  const gantung: React.CSSProperties = {paddingLeft: '2ch', textIndent: '-2ch'};
  return <div style={{width: 868, boxSizing: 'border-box', background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
    <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
      {[C.pink, C.kuning, C.krem].map((w, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: w}} />)}
    </div>
    <div style={{padding: '18px 16px 22px', fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '42px', whiteSpace: 'pre-wrap', wordBreak: 'break-word'}}>
      {baris.map((s, i) => {
        const [a, b] = jadwal[i];
        const n = Math.floor(interpolate(t, [a, b], [0, s.length], clamp));
        const idx = s.indexOf('  //');
        const kode = pecahKode(idx >= 0 ? s.slice(0, idx) : s); // panjang sama (spasi -> \n), jadi hitungan ketik tetap
        const kom = idx >= 0 ? s.slice(idx + 2) : '';
        const nk = Math.min(n, kode.length);
        const nm = idx >= 0 ? Math.max(0, n - (idx + 2)) : 0;
        const baru = t >= b && t < b + 20;
        return <div key={i} style={{marginBottom: i < baris.length - 1 ? 12 : 0, paddingLeft: 14, borderLeft: `4px solid ${baru ? C.kuning : 'transparent'}`}}>
          <div style={gantung}><span style={{color: C.krem}}>{kode.slice(0, nk)}</span>{aktif === i && n <= kode.length ? <Kursor /> : null}<span style={{color: 'transparent'}}>{kode.slice(nk)}</span></div>
          {kom ? <div style={gantung}><span style={{color: C.redup}}>{kom.slice(0, nm)}</span>{aktif === i && n > kode.length ? <Kursor /> : null}<span style={{color: 'transparent'}}>{kom.slice(nm)}</span></div> : null}
        </div>;
      })}
    </div>
  </div>;
};
const S6: React.FC<SP> = ({t, L}) => {
  const [a, b] = pisah(g(L, 1), ': ');
  const jadwal: [number, number][] = [[12, 52], [58, 92], [98, 128], [134, 168]];
  const [lab, isi] = pisah(ST(3, 2), ': ');
  const sapa = ST(3, 3);
  const nSapa = Math.floor(interpolate(t, [170, 192], [0, kata(sapa)], clamp));
  return <AbsoluteFill>
    <Kolom gap={18}>
      <Blok t={t} size={76} warna={C.kuning} text={a} style={{whiteSpace: 'nowrap'}} />
      <Blok t={t} d={4} size={48} text={b} kw={['SATU SLOT INGATAN']} balance />
      <Rise t={t} d={6} dy={50} o0={0}><Editor t={t} baris={[g(L, 2), g(L, 3), g(L, 4), g(L, 5)]} jadwal={jadwal} /></Rise>
      <Blok t={t} d={60} size={30} mono weight={700} warna={C.kuning} text={g(L, 6)} />
      <div style={{position: 'relative', width: 868, height: 276}}>
        <Rise t={t} d={10} dy={30} o0={0}>
          <Kartu m={MUSUH[0]} label={lab} isi={t >= jadwal[1][1] ? isi : ''} tambah={sp(t, jadwal[2][1], 14)} nyala={pr(t, jadwal[1][1], jadwal[1][1] + 4) * (1 - pr(t, jadwal[1][1] + 16, jadwal[1][1] + 26))} />
        </Rise>
        <div style={{position: 'absolute', left: 0, top: 140, width: 868}}><Balon text={sapa} n={nSapa} nyala={pr(t, 170, 176) * (1 - pr(t, 196, 210))} /></div>
      </div>
      <Label t={t} d={30} text={g(L, 7)} jujur />
      <Label t={t} d={34} text={g(L, 8)} />
    </Kolom>
  </AbsoluteFill>;
};

// ---------- 7 syarat jujur: menang terus -> slot ingatan tetap kosong dan pudar ----------
// kutipan muncul t10, deretan piala (bayangan abu sejak t12, menyala t84-108), panah siku ke kartu Ugrat lebar penuh.
// Ekor (t120-191 = f1102-1173): slot pudar pelan pr(120,170) + kedip, panah putus-putus terus berjalan, piala berdenyut. Isi sampai ±y1477.
const S7: React.FC<SP> = ({t, L}) => {
  const [a, b] = pisah(g(L, 1), ': ');
  const pudar = pr(t, 120, 170);
  const kedip = t >= 124 && t < 188 ? (Math.floor((t - 124) / 6) % 2 === 0 ? 1 : 0.35) : 1;
  const denyut = (i: number) => 1 + 0.05 * Math.sin((t - i * 6) / 5) * pr(t, 100, 110);
  return <AbsoluteFill>
    <Kolom gap={24}>
      <Blok t={t} size={120} warna={C.kuning} text={a} style={{whiteSpace: 'nowrap'}} />
      <Blok t={t} d={5} size={80} text={b} kw={['BISA KALAH']} balance />
      <Rise t={t} d={10} dy={50} o0={0}>
        <NodeAuto>
          <div style={{fontFamily: J, fontWeight: 700, fontSize: 48, lineHeight: '58px', color: C.krem, textWrap: 'pretty' as any}}><Hi text={g(L, 3)} kw={['rasa dendam']} /></div>
          <div style={{marginTop: 14, fontFamily: J, fontWeight: 600, fontSize: 30, lineHeight: '38px', color: KREM80, textWrap: 'pretty' as any}}>{g(L, 2)}</div>
        </NodeAuto>
      </Rise>
      <Rise t={t} d={12} dy={30} o0={0} style={{position: 'relative', width: 868, height: 260}}>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: i * 170, top: 20, width: 150, height: 150}}>
          <div style={{position: 'absolute', left: 0, top: 0}}><Piala s={150} warna={C.garis} /></div>
          <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${sp(t, 84 + i * 12, 14) * denyut(i)})`}}><Piala s={150} /></div>
        </div>)}
        <svg width={868} height={260} style={{position: 'absolute', left: 0, top: 0, opacity: pr(t, 112, 120)}}>
          <path d="M520 95 H780 V242" fill="none" stroke={C.kuning} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="18 12" strokeDashoffset={-t * 2} />
          <path d="M758 222 L780 246 L802 222" fill="none" stroke={C.kuning} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Rise>
      <Rise t={t} d={16} dy={30} o0={0}>
        <div style={{opacity: 1 - 0.4 * pudar}}><Kartu m={MUSUH[2]} slotO={(1 - 0.85 * pudar) * kedip} /></div>
      </Rise>
      <Label t={t} d={20} text={g(L, 4)} jujur />
    </Kolom>
  </AbsoluteFill>;
};

// ---------- 8 penutup: ajakan, lockup late30, graf yang dilewati ----------
const S8: React.FC<SP> = ({t, L}) => {
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  const zo = pr(t, 70, 110, inout);
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 2)} br={[3, 6]} kw={[0, 2]} size={64} y={220} d={2} />
    <div style={{position: 'absolute', left: 72, top: 470, transform: `scale(${0.62 * sp(t, 14, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 240, top: 474, transform: `scale(${0.62 * sp(t, 20, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 620, height: 390, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 46, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={700} />
      </div>
      <Rise t={t} d={26} o0={0} style={{position: 'absolute', left: 120, top: 292, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 52, color: C.gelap}}>{g(L, 1)}</div>
      </Rise>
    </div>
    <Rise t={t} d={34} dy={10} o0={0} style={{position: 'absolute', left: 72, top: 1040, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: C.krem, textWrap: 'pretty' as any}}>{g(L, 3)}</Rise>
    {/* zoom out: semua node yang dilewati (ilustrasi tanpa teks) */}
    <div style={{position: 'absolute', left: 72, top: 1200, width: 868, height: 110, transform: `scale(${1.9 - 0.9 * zo})`, transformOrigin: '100% 50%', opacity: pr(t, 62, 74)}}>
      <svg width={868} height={110}>
        {Array.from({length: N}).map((_, i) => {
          const x = i * 116;
          const tarik = pr(t, 74 + i * 4, 82 + i * 4);
          return <g key={i}>
            {i < N - 1 ? <line x1={x + 52} x2={x + 52 + 64 * tarik} y1={55} y2={55} stroke={C.kuning} strokeWidth={5} /> : null}
            <rect x={x + 1.5} y={35} width={49} height={40} rx={8} fill={C.node} stroke={i === N - 1 ? C.kuning : C.garis} strokeWidth={3} />
            <rect x={x + 3} y={36.5} width={46} height={10} fill={C.pink} />
          </g>;
        })}
      </svg>
    </div>
  </AbsoluteFill>;
};

const SCENES: React.FC<SP>[] = [S1, S2, S3, S4, S5, S6, S7, S8];

const Wrap: React.FC<{i: number; dur: number; children: React.ReactNode}> = ({i, dur, children}) => {
  const f = useCurrentFrame();
  let x = 0;
  let y = 0;
  let s = 1;
  let o = 1;
  let asal = '50% 50%';
  if (i > 0) {
    const m = MASUK[i];
    if (m === 'pan') x = (1 - pr(f, 0, 2 * HALF, inout)) * 1080;
    else if (m === 'naik') y = (1 - pr(f, 0, 2 * HALF, inout)) * 1920;
    else { o = pr(f, HALF - 1, 2 * HALF + 2); s = 0.9 + 0.1 * pr(f, HALF - 1, 2 * HALF + 6); asal = ASAL_ZOOM; }
  }
  if (i < N - 1) {
    const m = MASUK[i + 1];
    if (m === 'pan') x -= pr(f, dur - 2 * HALF, dur, inout) * 1080;
    else if (m === 'naik') { const q = pr(f, dur - 2 * HALF, dur, inout); y -= q * 300; o *= 1 - q; }
    else { const q = pr(f, dur - 2 * HALF, dur, inout); s *= 1 + 1.1 * q; o *= 1 - pr(f, dur - HALF - 2, dur - 1); asal = ASAL_ZOOM; }
  }
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: asal, opacity: o}}>{children}</AbsoluteFill>;
};

export const VideoT62: React.FC<Props> = ({vo, voVolume = 1, caption, mulaiAdegan}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const mulai = Array.isArray(mulaiAdegan) && mulaiAdegan.length === N ? mulaiAdegan : MULAI_DEF;
  const B = mulai.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));
  const camX = B.reduce((a, b, i) => (i > 0 && MASUK[i] === 'pan' ? a + pr(frame, b - HALF, b + HALF, inout) * 1080 : a), 0);
  const camY = pr(frame, B[N - 1] - HALF, B[N - 1] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === N - 1 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <Wrap i={i} dur={dur}><S t={frame - B[i]} off={B[i] - from} n={dur} L={SL[i]?.teks ?? []} /></Wrap>
      </Sequence>;
    })}
    <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', opacity: 1 - pr(frame, B[N - 1] - 4, B[N - 1] + 6)}}>
      {B.map((_, i) => <React.Fragment key={i}>
        <div style={{width: i === aktif ? 22 : 14, height: i === aktif ? 22 : 14, borderRadius: 12, background: i === aktif ? C.kuning : C.garis}} />
        {i < N - 1 ? <div style={{width: 28, height: 4, background: i < aktif ? C.kuning : C.garis}} /> : null}
      </React.Fragment>)}
    </div>
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const nextA = i + 1 < cap.length ? Math.floor(cap[i + 1].mulai * 30) : 99999;
      const z = Math.min(Math.ceil(c.akhir * 30), nextA - 2);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
