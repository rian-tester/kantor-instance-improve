import React from 'react';
import {AbsoluteFill, Audio, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Lockup, M, Node, Rise, clamp, inout, pr, sp} from './T19';

/*
 * T-60 REELS late30_studio: tips repo SummerEngine/summer, tayang Min 13/12/2026. 9:16, 1080x1920, 30 fps, sistem desain "Graph" (sama T-19/T-44/T-49v2).
 * ID komposisi: ReelsT60. Export: VideoT60. Props: video/naskah-T-60.json (layar, naskah, caption kata.json, vo, voDurasi, mulaiAdegan, klip).
 * TEKS LAYAR dibaca dari props `layar` (salinan persis hasil/naskah-T-60-20261213-v3.json). Kode cuma menentukan pemenggalan baris dan kata kuning.
 *   Teks gak boleh diubah di sini. Ubah teks = ubah naskah v3 + Satpam.
 * VO: konten/fal/2026-12-04/suara-1796384599740-50e8b30138d7-olah.mp3 (41,85 dtk). Caption = kata.json dijajarkan ke `naskah` oleh wrapper (12 kalimat).
 * DURASI: ceil(41,85 * 30 + 36) = 1292 frame (43,07 dtk), ekor 36 frame buat penutup.
 *
 * KONSEP: satu dunia Graph (kisi titik + node + kabel). Klip situs selalu ada di dalam kartu node (bukan diregangkan, rasio asli, crop + zoom).
 *   Ilustrasi buatan sendiri (graf repo, terminal, kolom Claude Code, kartu syarat/biaya) generik, tanpa logo/warna Summer.
 * WARNA/HURUF: gelap #11131A, krem #F5F2EA, pink #FF3B5C (kepala node), kuning #FFC93C (kata kunci). Jakarta (judul/isi), JetBrains Mono (perintah, label, kredit).
 * BATAS ADEGAN (frame) = round(mulai kalimat * 30) - 6, dari kata.json: kalimat 0,34 / 5,58 / 10,38 / 12,66 / 16,3 / 20,96 / 25,38 / 30,0 / 36,68.
 *   Pengecualian: adegan 2 mulai 5,2 dtk (bukan 5,58) supaya klip hook (cuma 4,2 dtk) gak ditahan lebih dari 0,6 dtk sebelum kamera jalan.
 *   B = [0, 150, 305, 374, 483, 623, 755, 894, 1094].
 * PETA KAMERA: 1->2, 2->3, 4->5, 5->6, 6->7, 7->8 = pan horizontal sepanjang kabel (kisi titik ikut setengah kecepatan).
 *   3->4 = DIP (syarat Satpam S3): terminal mengecil dan pudar ke kisi kosong, lalu kartu demo masuk dari skala 1,06 di posisi yang sama
 *   dengan kartu hook. Gak ada kabel, panah, atau kamera yang bergerak dari terminal ke klip kristal. 8->9 = naik dari bawah (penutup).
 * HOOK (0-157): judul 4 baris tampil penuh di frame 0, klip rec3 42,0 dtk sudah jalan ("Create" sedang diketik). Kartu atas = demo (game + panel),
 *   strip bawah = zoom panel chat dari klip yang sama (kalimat diketik terbaca). Kilat kartu saat layar game berkilat (45 dtk = frame 90).
 *   Klip habis di frame 126 (46,2 dtk), lalu frame terakhir (dinding kristal) ditahan 17 frame sambil kamera maju, lalu pan.
 * PAYOFF (adegan 4): rec3 46,6 dtk mulai tepat di B3, kamera pelan maju ke kristal, baris "Done." disorot bingkai tipis mulai t=72 (49,0 dtk).
 * GALERI (adegan 5): rec2 Founderstar (crop x 140-840, batas kanan dikunci 840 di kode) lalu pan ke rec1 arena lava (12,0-14,4, cincin luar runtuh).
 *   rec3 4,0-5,2 (judul galeri) DIBUANG: halaman sedang scroll (judul naik ±300 px/dtk), baris logo "Trusted by people from" cuma ±120 px di atas judul,
 *   dan posisi tiap frame gak bisa dipastikan dari sampel 1 fps. Sesuai S2: kalau gak bisa dipastikan bersih, buang.
 * FRAME HERO: 100 (hook: kalimat lengkap + kilat), 464 (payoff: kristal + "Done." disorot), 583 (arena: cincin runtuh).
 * FRAME CEK TAMBAHAN: 0, 140 (tahan klip hook), 150 (pan 1->2), 240 (graf), 345 (terminal), 367-381 (dip 3->4), 520 (Founderstar, cek tanpa MADE BY),
 *   556 (pan galeri), 700 (perintah Claude Code), 860 (syarat), 1060 (biaya), 1250 (penutup).
 */

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Potong = {x: number; y: number; w: number; h: number};
type Klip = {src: string; srcW: number; srcH: number; mulai: number; akhir: number; potong: Potong; batasKananX?: number; pakai?: boolean};
type KlipSet = {hook: Klip; hookZoom: Klip; payoff: Klip; founderstar: Klip; arena: Klip};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[] | string; naskah?: string; layar?: string[][]; mulaiAdegan?: number[]; klip?: Partial<KlipSet>};

const lin = (n: number) => n;
const REC3 = 'T60/rec3-situs-demo.mp4';
// S1 Satpam: panel kanan halaman Founderstar ("MADE BY ...") mulai x ±875. Batas kanan crop dikunci di sini, apa pun isi props.
const BATAS_REC2 = 840;

const MULAI_DEF = [0, 5.2, 10.38, 12.66, 16.3, 20.96, 25.38, 30.0, 36.68];
const KLIP_DEF: KlipSet = {
  hook: {src: REC3, srcW: 1280, srcH: 708, mulai: 42.0, akhir: 46.2, potong: {x: 453, y: 120, w: 642, h: 440}},
  hookZoom: {src: REC3, srcW: 1280, srcH: 708, mulai: 42.0, akhir: 46.2, potong: {x: 812, y: 236, w: 273, h: 50}},
  payoff: {src: REC3, srcW: 1280, srcH: 708, mulai: 47.9, akhir: 51.5, potong: {x: 453, y: 120, w: 642, h: 440}},
  founderstar: {src: 'T60/rec2-founderstar.mp4', srcW: 1280, srcH: 706, mulai: 0, akhir: 2.6, potong: {x: 140, y: 92, w: 700, h: 449}, batasKananX: BATAS_REC2},
  arena: {src: 'T60/rec1-warlock-arena.mp4', srcW: 1280, srcH: 796, mulai: 12.0, akhir: 14.4, potong: {x: 19, y: 0, w: 1242, h: 796}},
};

// jenis transisi saat MASUK ke adegan i
const MASUK: ('pan' | 'dip' | 'naik')[] = ['pan', 'pan', 'pan', 'dip', 'pan', 'pan', 'pan', 'pan', 'naik'];
const N = 9;

// ---------- bantu teks ----------
const g = (L: string[], i: number) => L[i] ?? '';
const pisah = (s: string, sep: string): [string, string] => {
  const i = s.indexOf(sep);
  if (i < 0) return [s, ''];
  return [s.slice(0, i + sep.trimEnd().length), s.slice(i + sep.length)];
};

// warnai potongan teks tertentu tanpa mengubah isinya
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

const Judul: React.FC<{t: number; text: string; br: number[]; kw?: number[]; size: number; y: number; d?: number; o0?: number; warna?: string}> = ({t, text, br, kw = [], size, y, d = 0, o0 = 0, warna = C.krem}) => {
  const w = text.split(' ');
  const mulai = [0, ...br.filter((b) => b > 0 && b < w.length)];
  const lh = Math.round(size * 1.14);
  return <>{mulai.map((s, i) => {
    const akhir = i + 1 < mulai.length ? mulai[i + 1] : w.length;
    return <Rise key={i} t={t} d={d + i * 3} dy={24} o0={o0} style={{position: 'absolute', left: 72, top: y + i * lh, fontFamily: J, fontWeight: 800, fontSize: size, lineHeight: `${lh}px`, color: warna, whiteSpace: 'nowrap'}}>
      {w.slice(s, akhir).map((x, j) => <span key={j} style={{color: kw.includes(s + j) ? C.kuning : warna}}>{j > 0 ? ' ' : ''}{x}</span>)}
    </Rise>;
  })}</>;
};

const Teks: React.FC<{t: number; d: number; y: number; x?: number; w?: number; size?: number; lh?: number; warna?: string; weight?: number; mono?: boolean; o0?: number; children: React.ReactNode}> = ({t, d, y, x = 72, w = 868, size = 32, lh, warna = C.krem, weight = 700, mono, o0 = 0, children}) => (
  <Rise t={t} d={d} dy={18} o0={o0} style={{position: 'absolute', left: x, top: y, width: w, fontFamily: mono ? M : J, fontWeight: weight, fontSize: size, lineHeight: `${lh ?? Math.round(size * 1.28)}px`, color: warna, textWrap: 'pretty' as any}}>{children}</Rise>
);

// kredit klip: selalu terbaca penuh (tanpa fade) di tiap frame yang memperlihatkan klip
const Kredit: React.FC<{text: string; y?: number}> = ({text, y = 1440}) => (
  <div style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: C.krem, textWrap: 'balance' as any}}>{text}</div>
);
const Sumber: React.FC<{t: number; text: string; y?: number; d?: number}> = ({t, text, y = 1440, d = 8}) => (
  <Rise t={t} d={d} dy={10} o0={0} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: C.redup, textWrap: 'balance' as any}}>{text}</Rise>
);

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 230, padding: '10px 22px', background: 'rgba(17,19,26,0.92)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '42px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

const ketik = (t: number, a: number, b: number, s: string) => s.slice(0, Math.floor(interpolate(t, [a, b], [0, s.length], clamp)));

// ---------- klip dalam kartu: crop + zoom tanpa distorsi, gak pernah keluar dari kotak potong ----------
const KlipBox: React.FC<{k: Klip; w: number; h: number; start: number; zoom?: number; anchor?: [number, number]; overlay?: (s: number) => React.ReactNode}> = ({k, w, h, start, zoom = 1, anchor, overlay}) => {
  const f = useCurrentFrame();
  const c = k.potong;
  const kanan = Math.min(c.x + c.w, k.batasKananX ?? Infinity, k.src.includes('rec2') ? BATAS_REC2 : Infinity);
  const cw = kanan - c.x;
  const s0 = Math.max(w / cw, h / c.h);
  const s = s0 * Math.max(1, zoom);
  const ax = anchor ? anchor[0] : c.x + cw / 2;
  const ay = anchor ? anchor[1] : c.y + c.h / 2;
  const bx = w / 2 + (ax - (c.x + cw / 2)) * s0;
  const by = h / 2 + (ay - (c.y + c.h / 2)) * s0;
  // kunci: tepi kiri >= c.x, tepi kanan <= kanan, atas >= c.y, bawah <= c.y + c.h (berlaku juga saat zoom)
  const ox = Math.min(-c.x * s, Math.max(w - kanan * s, bx - ax * s));
  const oy = Math.min(-c.y * s, Math.max(h - (c.y + c.h) * s, by - ay * s));
  const len = Math.max(1, Math.round((k.akhir - k.mulai) * 30));
  const lf = f - start;
  const vid = <OffthreadVideo src={staticFile(k.src)} muted trimBefore={Math.round(k.mulai * 30)} style={{position: 'absolute', left: 0, top: 0, width: k.srcW, height: k.srcH}} />;
  const isi = lf < 0 ? <Freeze frame={0}>{vid}</Freeze> : lf >= len ? <Freeze frame={len - 1}>{vid}</Freeze> : <Sequence from={start} durationInFrames={len} layout="none">{vid}</Sequence>;
  return <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: '#000'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: k.srcW, height: k.srcH, transformOrigin: '0 0', transform: `translate(${ox}px, ${oy}px) scale(${s})`}}>
      {isi}
      {overlay ? overlay(s) : null}
    </div>
  </div>;
};

// ---------- ikon (buatan sendiri) ----------
const Cek: React.FC<{p: number; s?: number; jenis?: 'cek' | 'silang' | 'opsional'}> = ({p, s = 56, jenis = 'cek'}) => {
  if (jenis === 'silang') return <svg width={s} height={s} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <circle cx={32} cy={32} r={28} fill={p > 0.5 ? C.pink : 'transparent'} stroke={C.pink} strokeWidth={5} />
    <path d="M21 21 L43 43 M43 21 L21 43" stroke={C.krem} strokeWidth={7} strokeLinecap="round" strokeDasharray={32} strokeDashoffset={32 * (1 - p)} />
  </svg>;
  const op = jenis === 'opsional';
  return <svg width={s} height={s} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <circle cx={32} cy={32} r={28} fill={p > 0.5 && !op ? C.kuning : 'transparent'} stroke={C.kuning} strokeWidth={5} strokeDasharray={op ? '9 7' : undefined} />
    <path d="M17 33 L28 44 L47 21" fill="none" stroke={op ? C.kuning : C.gelap} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} />
  </svg>;
};

// angka sebelum "MB"/"GB" naik dari 0; setelah selesai teksnya persis naskah
const AngkaNaik: React.FC<{text: string; p: number}> = ({text, p}) => {
  const parts = text.split(/(\d+(?:,\d+)?)(?= (?:MB|GB))/);
  return <>{parts.map((x, i) => {
    if (i % 2 === 0) return <React.Fragment key={i}>{x}</React.Fragment>;
    const v = parseFloat(x.replace(',', '.'));
    const tampil = p >= 1 || x.includes(',') ? x : String(Math.round(v * p));
    return <span key={i} style={{color: C.kuning}}>{tampil}</span>;
  })}</>;
};

const IkonAgen: React.FC<{s?: number}> = ({s = 64}) => (
  <svg width={s} height={s} viewBox="0 0 72 72"><line x1={36} y1={16} x2={36} y2={6} stroke={C.kuning} strokeWidth={4} /><circle cx={36} cy={6} r={5} fill={C.kuning} /><rect x={8} y={16} width={56} height={46} rx={12} fill={C.kuning} stroke={C.gelap} strokeWidth={4} /><circle cx={26} cy={39} r={6} fill={C.gelap} /><circle cx={46} cy={39} r={6} fill={C.gelap} /></svg>
);
const IkonAlat: React.FC<{i: number; nyala: boolean}> = ({i, nyala}) => {
  const w = nyala ? C.kuning : C.garis;
  if (i === 0) return <svg width={74} height={74} viewBox="0 0 74 74"><path d="M37 8 L64 22 L64 52 L37 66 L10 52 L10 22 Z M10 22 L37 36 L64 22 M37 36 V66" fill="none" stroke={w} strokeWidth={5} strokeLinejoin="round" /></svg>;
  if (i === 1) return <svg width={74} height={74} viewBox="0 0 74 74"><path d="M52 8 L66 22 L34 54 L20 40 Z" fill={w} /><path d="M18 44 L30 56 C26 66 14 68 8 66 C10 58 10 48 18 44 Z" fill={nyala ? C.pink : C.garis} /></svg>;
  return <svg width={74} height={74} viewBox="0 0 74 74"><circle cx={37} cy={37} r={29} fill="none" stroke={w} strokeWidth={5} /><polygon points="30,24 30,50 52,37" fill={w} /></svg>;
};

const Tandai: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={80 * s} height={96 * s} viewBox="0 0 80 96"><path d="M10 6 H70 V90 L40 66 L10 90 Z" fill={C.kuning} stroke={C.gelap} strokeWidth={5} strokeLinejoin="round" /></svg>
);

type SP = {t: number; lf: number; n: number; L: string[]; K: KlipSet};

// ---------- 1 HOOK: demo situs, kalimat diketik, kristal muncul ----------
const S1: React.FC<SP> = ({t, lf, L, K}) => {
  const z = 1 + 0.08 * pr(lf, 0, 157, lin);
  const per = 2 * (933 + 173);
  const sapu = pr(t, 4, 46, inout);
  const kilat = pr(t, 86, 92) * (1 - pr(t, 104, 130));
  const l1 = g(L, 1);
  const kutip = l1.indexOf('"') >= 0 ? l1.slice(l1.indexOf('"')) : '';
  const pz = K.hookZoom.potong;
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 0)} br={[4, 7, 9]} kw={[8, 9, 10, 11]} size={54} y={200} o0={1} />
    <Node x={72} y={466} w={930} h={578} head={C.pink} style={{borderColor: kilat > 0.3 ? C.kuning : C.garis, boxShadow: `0 0 ${Math.round(56 * kilat)}px rgba(255,201,60,${(0.6 * kilat).toFixed(3)})`}}>
      <KlipBox k={K.hook} w={930} h={520} start={0} zoom={z} anchor={[628, 330]} overlay={(s) => <div style={{position: 'absolute', left: pz.x, top: pz.y, width: pz.w, height: pz.h, boxSizing: 'border-box', border: `${3 / s}px solid ${C.kuning}`, borderRadius: 6 / s}} />} />
    </Node>
    <div style={{position: 'absolute', left: 72, top: 1066, width: 936, height: 176, boxSizing: 'border-box', border: `3px solid ${C.kuning}`, borderRadius: 18, overflow: 'hidden', background: C.node}}>
      <KlipBox k={K.hookZoom} w={930} h={170} start={0} />
    </div>
    <svg width={936} height={176} style={{position: 'absolute', left: 72, top: 1066, opacity: sapu < 1 ? 1 : 0}}>
      <rect x={1.5} y={1.5} width={933} height={173} rx={18} fill="none" stroke={C.krem} strokeWidth={6} strokeDasharray={`${per * 0.16} ${per}`} strokeDashoffset={-sapu * per * 1.1} />
    </svg>
    <Teks t={t} d={4} y={1258} size={30} lh={40}><Hi text={l1} kw={[kutip]} /></Teks>
    <Teks t={t} d={10} y={1346} size={30} lh={40} warna={C.redup} weight={600}>{g(L, 2)}</Teks>
    <Kredit text={g(L, 3)} />
  </AbsoluteFill>;
};

// ---------- 2 repo: agen AI -> MCP server -> alat engine ----------
const S2: React.FC<SP> = ({t, L}) => {
  const [a, b] = pisah(g(L, 0), ': ');
  const [lab, isi] = pisah(g(L, 2), ': ');
  const chips = isi ? isi.split(', ') : [];
  const lit = pr(t, 58, 70);
  const kabelY = 760 + 3 + 52 + 107;
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={26} o0={0} style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 84, lineHeight: '92px', color: C.kuning, whiteSpace: 'nowrap'}}>{a}</Rise>
    <Teks t={t} d={5} y={300} size={36} lh={46}>{b}</Teks>
    <Rise t={t} d={10} dy={50} o0={0}>
      <Node x={72} y={420} w={862} h={290} head={C.pink}>
        <div style={{position: 'absolute', left: 30, top: 18, width: 800, fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: C.krem}}><Hi text={g(L, 1)} kw={['repo']} /></div>
        <div style={{position: 'absolute', left: 30, top: 86, width: 800, display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 12, rowGap: 12}}>
          <span style={{fontFamily: M, fontWeight: 700, fontSize: 30, color: C.kuning, opacity: pr(t, 20, 26)}}>{lab}</span>
          {chips.map((c, i) => {
            const d = 26 + i * 10;
            const nyala = i === 1 && lit > 0.5;
            return <span key={i} style={{display: 'inline-flex', alignItems: 'center', opacity: pr(t, d, d + 6), transform: `translateY(${(1 - sp(t, d)) * 30}px)`}}>
              <span style={{padding: '6px 18px', borderRadius: 30, border: `3px solid ${nyala ? C.kuning : C.garis}`, background: nyala ? C.kuning : C.gelap, color: nyala ? C.gelap : C.krem, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', boxShadow: nyala ? '0 0 30px rgba(255,201,60,0.5)' : 'none'}}>{c}</span>
              {i < chips.length - 1 ? <span style={{fontFamily: J, fontWeight: 700, fontSize: 32, color: C.krem}}>,</span> : null}
            </span>;
          })}
        </div>
      </Node>
    </Rise>
    <Rise t={t} d={64} dy={50} o0={0}>
      <Node x={72} y={760} w={334} h={272} head={C.pink}>
        <div style={{position: 'absolute', left: 20, top: 10}}><IkonAgen s={62} /></div>
        <div style={{position: 'absolute', left: 20, top: 80, width: 296, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: C.krem}}><Hi text={g(L, 4)} kw={['agen AI']} /></div>
      </Node>
    </Rise>
    <Rise t={t} d={72} dy={50} o0={0}>
      <Node x={600} y={760} w={334} h={272} head={C.pink}>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, height: 214}}>
          {[0, 1, 2].map((i) => <div key={i} style={{transform: `scale(${t > 96 + i * 10 ? 1 + 0.12 * (1 - pr(t, 96 + i * 10, 108 + i * 10)) : 1})`}}><IkonAlat i={i} nyala={t > 96 + i * 10} /></div>)}
        </div>
      </Node>
    </Rise>
    <svg width={1080} height={40} style={{position: 'absolute', left: 0, top: kabelY - 20, opacity: pr(t, 70, 78)}}>
      <line x1={412} x2={600} y1={20} y2={20} stroke={C.garis} strokeWidth={8} />
      <line x1={412} x2={412 + 188 * lit} y1={20} y2={20} stroke={C.kuning} strokeWidth={8} strokeDasharray="14 10" strokeDashoffset={-t * 2} />
      {t > 84 ? [0, 1, 2].map((k) => {
        const p = ((((t - 84 + k * 12) % 36) + 36) % 36) / 36;
        return <rect key={k} x={412 + p * 176} y={12} width={16} height={16} fill={C.kuning} stroke={C.gelap} strokeWidth={3} />;
      }) : null}
    </svg>
    <Teks t={t} d={86} y={1060} size={36} lh={46}><Hi text={g(L, 3)} kw={['MCP server']} /></Teks>
    <Sumber t={t} text={g(L, 5)} />
  </AbsoluteFill>;
};

// ---------- 3 terminal: baris README diketik (ilustrasi, tanpa hasil eksekusi) ----------
const S3: React.FC<SP> = ({t, lf, n, L}) => {
  const [a, b] = pisah(g(L, 0), ': ');
  const cmd = g(L, 1);
  const c = ketik(t, 3, 21, cmd);
  const caret = Math.floor(t / 8) % 2 === 0;
  const garis = pr(t, 4, 12);
  const paket = pr(t, 8, 18, lin);
  const maju = 1 + 0.015 * pr(lf, 0, n, lin);
  return <AbsoluteFill style={{transform: `scale(${maju})`, transformOrigin: '50% 40%'}}>
    <Rise t={t} d={0} dy={26} o0={0} style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>{a}</Rise>
    <Teks t={t} d={3} y={318} size={38} lh={48}>{b}</Teks>
    <Rise t={t} d={2} dy={40} o0={0}>
      <Node x={72} y={400} w={862} h={230} head={C.pink}>
        <div style={{padding: '20px 30px'}}>
          {[0.82, 0.6, 1, 0.74, 0.5].map((w, i) => <div key={i} style={{position: 'relative', height: i === 2 ? 26 : 14, margin: i === 2 ? '10px 0' : '12px 0', borderRadius: 8, width: `${w * 100}%`, background: C.garis, overflow: 'hidden'}}>
            {i === 2 ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${garis * 100}%`, background: C.kuning}} /> : null}
          </div>)}
        </div>
      </Node>
    </Rise>
    <svg width={1080} height={56} style={{position: 'absolute', left: 0, top: 636, opacity: pr(t, 6, 10)}}>
      <line x1={506} x2={506} y1={0} y2={50} stroke={C.garis} strokeWidth={8} />
      <rect x={498} y={paket * 34} width={16} height={16} fill={C.kuning} stroke={C.gelap} strokeWidth={3} opacity={paket < 1 ? 1 : 0} />
    </svg>
    <div style={{position: 'absolute', left: 72, top: 686, width: 868, height: 250, boxSizing: 'border-box', background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', opacity: pr(t, 2, 10), transform: `translateY(${(1 - sp(t, 2)) * 80}px)`}}>
      <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
        {[C.pink, C.kuning, C.krem].map((w, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: w}} />)}
      </div>
      <div style={{padding: '0 28px', height: 192, display: 'flex', alignItems: 'center', fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '54px', color: C.krem, whiteSpace: 'pre'}}>
        <span style={{color: C.pink}}>$ </span>{c}<span style={{color: C.kuning, opacity: caret ? 1 : 0}}>_</span>
      </div>
    </div>
    <Teks t={t} d={6} y={952} size={28} lh={36} mono warna={C.kuning}>{g(L, 4)}</Teks>
    <Teks t={t} d={14} y={1044} size={46} lh={58}><Hi text={g(L, 2)} kw={['Node 22 ke atas']} /></Teks>
    <Teks t={t} d={22} y={1176} size={42} lh={52}><Hi text={g(L, 3)} kw={['README']} /></Teks>
  </AbsoluteFill>;
};

// ---------- 4 PAYOFF: lanjutan demo, kristal di sekitar karakter, "Done." disorot ----------
const S4: React.FC<SP> = ({t, L, K}) => {
  const z = 1 + 0.3 * pr(t, 6, 100, inout);
  const sorot = pr(t, 26, 34);
  const denyut = 0.75 + 0.25 * Math.sin(t / 5);
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 0)} br={[3, 6]} kw={[3, 4]} size={54} y={200} o0={0.2} />
    <Node x={72} y={404} w={930} h={696} head={C.pink}>
      <KlipBox k={K.payoff} w={930} h={638} start={HALF} zoom={z} anchor={[700, 330]} overlay={(s) => (
        // bingkai tipis di sekitar baris "Done." (posisi dibaca dari frame f_050/f_051, sumber 1280x708)
        <div style={{position: 'absolute', left: 812, top: 364, width: 62, height: 32, boxSizing: 'border-box', border: `${3 / s}px solid ${C.kuning}`, borderRadius: 6 / s, opacity: sorot * denyut, boxShadow: `0 0 ${14 / s}px rgba(255,201,60,0.7)`}} />
      )} />
    </Node>
    <Teks t={t} d={18} y={1122} size={30} lh={40}><Hi text={g(L, 1)} kw={['Summer Agent']} /></Teks>
    <Teks t={t} d={36} y={1212} size={30} lh={40} warna={C.redup} weight={600}>{g(L, 2)}</Teks>
    <Rise t={t} d={58} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1266, display: 'flex'}}>
      <div style={{padding: '8px 26px', background: C.kuning, borderRadius: 40, fontFamily: J, fontWeight: 800, fontSize: 38, lineHeight: '50px', color: C.gelap}}>{g(L, 3)}</div>
    </Rise>
    <Kredit text={g(L, 4)} />
  </AbsoluteFill>;
};

// ---------- 5 galeri situs: Founderstar (crop kiri) lalu pan ke arena lava ----------
const S5: React.FC<SP> = ({t, L, K}) => {
  const pan = pr(t, 66, 80, inout);
  const startA = HALF - 6;
  const startB = HALF + 62;
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 0)} br={[2, 6]} kw={[0, 1]} size={50} y={200} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 2160, height: 1920, transform: `translateX(${-1080 * pan}px)`}}>
      <Node x={72} y={392} w={930} h={658} head={C.pink}>
        <KlipBox k={K.founderstar} w={930} h={600} start={startA} zoom={1 + 0.05 * pr(t, -6, 72, lin)} />
      </Node>
      <Teks t={t} d={8} y={1072} size={32} lh={42}><Hi text={g(L, 1)} kw={['Plays in browser']} /></Teks>
      <div style={{position: 'absolute', left: 1008, top: 716, width: 144, height: 8, background: C.kuning}} />
      <Node x={1152} y={392} w={930} h={658} head={C.pink}>
        <KlipBox k={K.arena} w={930} h={600} start={startB} zoom={1 + 0.04 * pr(t, 62, 134, lin)} />
      </Node>
      <Teks t={t} d={74} x={1152} y={1072} size={32} lh={42}>{g(L, 2)}</Teks>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1176, display: 'flex', alignItems: 'center'}}>
      <div style={{width: 20, height: 20, borderRadius: 10, background: C.kuning, opacity: 1 - 0.5 * pan}} />
      <div style={{width: 70, height: 5, background: C.garis}}><div style={{width: `${pan * 100}%`, height: 5, background: C.kuning}} /></div>
      <div style={{width: 20, height: 20, borderRadius: 10, background: pan > 0.5 ? C.kuning : C.garis}} />
    </div>
    <Teks t={t} d={92} y={1214} size={32} lh={42}><Hi text={g(L, 3)} kw={['bukan bukti hasil satu prompt']} /></Teks>
    <Kredit text={g(L, 4)} />
  </AbsoluteFill>;
};

// ---------- 6 Claude Code: dua perintah plugin diketik (ilustrasi generik) ----------
const S6: React.FC<SP> = ({t, L}) => {
  const [a, b] = pisah(g(L, 0), ': ');
  const cmd1 = g(L, 1);
  const pre = 'Lalu ketik ';
  const l2 = g(L, 2);
  const [lab, cmd2] = l2.startsWith(pre) ? [pre.trim(), l2.slice(pre.length)] : ['', l2];
  const c1 = ketik(t, 18, 60, cmd1);
  const c2 = ketik(t, 80, 98, cmd2);
  const caret = Math.floor(t / 8) % 2 === 0;
  const dock = sp(t, 41, 18);
  const ring = pr(t, 54, 76, lin);
  const lit = pr(t, 56, 64);
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={26} o0={0} style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 96, lineHeight: '104px', color: C.kuning, whiteSpace: 'nowrap'}}>{a}</Rise>
    <Teks t={t} d={4} y={312} size={36} lh={46}>{b}</Teks>
    <Rise t={t} d={6} dy={50} o0={0}>
      <Node x={72} y={432} w={862} h={358} head={C.pink}>
        <div style={{position: 'absolute', left: 28, top: 22, width: 806, fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '46px', color: C.krem, whiteSpace: 'pre-wrap'}}>
          <span style={{color: C.pink}}>&gt; </span>{c1}{c1.length < cmd1.length && t >= 12 && caret ? <span style={{color: C.kuning}}>_</span> : null}
        </div>
        <div style={{position: 'absolute', left: 28, top: 172, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.kuning, opacity: pr(t, 66, 74)}}>{lab}</div>
        <div style={{position: 'absolute', left: 28, top: 218, width: 806, fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '46px', color: C.krem, opacity: pr(t, 70, 76)}}>
          <span style={{color: C.pink}}>&gt; </span>{c2}{t >= 76 && caret ? <span style={{color: C.kuning}}>_</span> : null}
        </div>
      </Node>
    </Rise>
    <Teks t={t} d={10} y={812} size={28} lh={36} mono warna={C.kuning}>{g(L, 4)}</Teks>
    <Teks t={t} d={100} y={900} size={38} lh={48}>{g(L, 3)}</Teks>
    {/* plugin masuk ke soket (ilustrasi tanpa teks) */}
    <div style={{position: 'absolute', left: 430, top: 1040, width: 360, height: 200, boxSizing: 'border-box', background: C.node, border: `3px solid ${lit > 0.5 ? C.kuning : C.garis}`, borderRadius: 24, opacity: pr(t, 30, 38)}}>
      {[0.8, 0.55, 0.7].map((w, i) => <div key={i} style={{position: 'absolute', left: 70, top: 46 + i * 40, height: 14, borderRadius: 7, width: 250 * w, background: lit > 0.5 ? (i % 2 ? C.kuning : C.pink) : C.garis}} />)}
      <div style={{position: 'absolute', left: -6, top: 66, width: 30, height: 68, background: C.gelap, border: `4px solid ${C.kuning}`, borderRadius: 8}} />
    </div>
    <div style={{position: 'absolute', left: 150 + 270 * dock, top: 1090, opacity: pr(t, 34, 42)}}>
      <svg width={110} height={100}><path d="M0 10 H70 V30 H90 V70 H70 V90 H0 Z" fill={C.kuning} stroke={C.gelap} strokeWidth={5} /></svg>
    </div>
    {ring > 0 && ring < 1 ? <div style={{position: 'absolute', left: 470 - ring * 110, top: 1140 - ring * 110, width: ring * 220, height: ring * 220, borderRadius: '50%', border: `5px solid ${C.kuning}`, opacity: 1 - ring}} /> : null}
  </AbsoluteFill>;
};

// ---------- 7 syarat: kartu masuk satu-satu, angka berjalan ----------
const S7: React.FC<SP> = ({t, L}) => {
  const kartu = (key: string, d: number, jenis: 'cek' | 'silang' | 'opsional', isi: React.ReactNode) => (
    <div key={key} style={{opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 420}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, boxSizing: 'border-box', width: 868, padding: '14px 22px', background: C.node, border: `3px solid ${jenis === 'silang' ? C.pink : t >= d + 10 ? C.kuning : C.garis}`, borderRadius: 20, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.krem}}>
        <Cek p={pr(t, d + 6, d + 16)} jenis={jenis} />
        <div style={{flex: 1}}>{isi}</div>
      </div>
    </div>
  );
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 0)} br={[2]} kw={[0]} size={80} y={200} />
    <div style={{position: 'absolute', left: 72, top: 400, width: 868, display: 'flex', flexDirection: 'column', gap: 14}}>
      {kartu('a', 4, 'cek', <Hi text={g(L, 1)} kw={['Windows 10', 'Mac Apple silicon']} />)}
      {kartu('b', 22, 'silang', <Hi text={g(L, 2)} kw={['Linux']} warna={C.pink} />)}
      {kartu('c', 40, 'cek', <AngkaNaik text={g(L, 3)} p={pr(t, 44, 66, lin)} />)}
      {kartu('d', 62, 'opsional', <AngkaNaik text={g(L, 4)} p={pr(t, 66, 86, lin)} />)}
      {kartu('e', 88, 'cek', <Hi text={g(L, 5)} kw={['Node 22 ke atas']} />)}
    </div>
    <Sumber t={t} text={g(L, 6)} d={10} />
  </AbsoluteFill>;
};

// ---------- 8 biaya: kartu ikut VO, struk harga tercetak ----------
const MERAH_TERANG = '#C41835';
const S8: React.FC<SP> = ({t, L}) => {
  const masuk = (d: number): React.CSSProperties => ({opacity: pr(t, d, d + 8), transform: `translateY(${(1 - sp(t, d)) * 60}px)`});
  const kuota = 1 - 0.82 * pr(t, 20, 74, inout);
  const cetak = pr(t, 70, 96, lin);
  const kotak: React.CSSProperties = {boxSizing: 'border-box', width: 868, padding: '14px 22px', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 20, fontFamily: J, fontWeight: 700, fontSize: 31, lineHeight: '41px', color: C.krem};
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 0)} br={[2]} kw={[3]} size={72} y={200} />
    <div style={{position: 'absolute', left: 72, top: 380, width: 868, display: 'flex', flexDirection: 'column', gap: 16}}>
      <div style={masuk(6)}>
        <div style={kotak}>
          <Hi text={g(L, 1)} kw={['kuota AI', 'terbatas']} />
          <div style={{marginTop: 12, height: 18, borderRadius: 9, background: C.garis, overflow: 'hidden'}}>
            <div style={{width: `${kuota * 100}%`, height: 18, background: kuota < 0.35 ? C.pink : C.kuning}} />
          </div>
        </div>
      </div>
      <div style={masuk(112)}>
        <div style={kotak}><Hi text={g(L, 2)} kw={['terpisah ke Anthropic']} /></div>
      </div>
      <div style={{opacity: t >= 70 ? 1 : 0, clipPath: `inset(0 0 ${((1 - cetak) * 100).toFixed(2)}% 0)`, transform: `translateY(${(1 - cetak) * -16}px)`}}>
        <div style={{boxSizing: 'border-box', width: 868, padding: '18px 24px', background: C.krem, borderRadius: 18, color: C.gelap}}>
          <div style={{fontFamily: J, fontWeight: 700, fontSize: 31, lineHeight: '41px'}}>{g(L, 3)}</div>
          <div style={{margin: '12px 0', borderTop: `4px dashed ${C.garis}`}} />
          <div style={{fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '46px'}}><Hi text={g(L, 4)} kw={['$20/bulan', '$5']} warna={MERAH_TERANG} /></div>
        </div>
      </div>
      <div style={masuk(148)}>
        <div style={{...kotak, border: `3px solid ${C.kuning}`}}><Hi text={g(L, 5)} kw={['Yang gratis:']} /></div>
      </div>
    </div>
    <Sumber t={t} text={g(L, 6)} d={10} />
  </AbsoluteFill>;
};

// ---------- 9 penutup: simpan, follow/repost, lockup late30, graf yang dilewati ----------
const S9: React.FC<SP> = ({t, L}) => {
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  const kedip = t < 50 ? 0.55 + 0.45 * Math.abs(Math.sin(t / 4)) : 1;
  const zo = pr(t, 84, 140, inout);
  return <AbsoluteFill>
    <Judul t={t} text={g(L, 1)} br={[3]} size={64} y={200} d={2} warna={C.kuning} />
    <div style={{position: 'absolute', left: 800, top: 196 + Math.sin(t / 9) * 6, opacity: kedip, transform: `scale(${sp(t, 6, 16) * denyut})`, transformOrigin: 'top left'}}><Tandai s={1.4} /></div>
    <Judul t={t} text={g(L, 2)} br={[3, 6]} kw={[0, 2]} size={64} y={372} d={54} />
    <div style={{position: 'absolute', left: 72, top: 610, transform: `scale(${0.62 * sp(t, 66, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 240, top: 614, transform: `scale(${0.62 * sp(t, 72, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 800, height: 390, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 46, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={700} />
      </div>
      <Rise t={t} d={30} o0={0} style={{position: 'absolute', left: 120, top: 292, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 52, color: C.gelap}}>{g(L, 0)}</div>
      </Rise>
    </div>
    <Teks t={t} d={40} y={1212} size={30} lh={38} mono>{g(L, 3)}</Teks>
    {/* zoom out: semua node yang dilewati (ilustrasi tanpa teks) */}
    <div style={{position: 'absolute', left: 72, top: 1310, width: 868, height: 110, transform: `scale(${1.9 - 0.9 * zo})`, transformOrigin: '100% 50%', opacity: pr(t, 80, 92)}}>
      <svg width={868} height={110}>
        {Array.from({length: N}).map((_, i) => {
          const x = i * 102;
          const tarik = pr(t, 92 + i * 4, 100 + i * 4);
          return <g key={i}>
            {i < N - 1 ? <line x1={x + 52} x2={x + 52 + 50 * tarik} y1={55} y2={55} stroke={C.kuning} strokeWidth={5} /> : null}
            <rect x={x + 1.5} y={35} width={49} height={40} rx={8} fill={C.node} stroke={i === N - 1 ? C.kuning : C.garis} strokeWidth={3} />
            <rect x={x + 3} y={36.5} width={46} height={10} fill={C.pink} />
          </g>;
        })}
      </svg>
    </div>
  </AbsoluteFill>;
};

const SCENES: React.FC<SP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9];

const Wrap: React.FC<{i: number; dur: number; children: React.ReactNode}> = ({i, dur, children}) => {
  const f = useCurrentFrame();
  let x = 0;
  let y = 0;
  let s = 1;
  let o = 1;
  if (i > 0) {
    const m = MASUK[i];
    if (m === 'pan') x = (1 - pr(f, 0, 2 * HALF, inout)) * 1080;
    else if (m === 'naik') y = (1 - pr(f, 0, 2 * HALF, inout)) * 1920;
    else { o = pr(f, HALF, 2 * HALF); s = 1.06 - 0.06 * pr(f, HALF, 2 * HALF + 8); }
  }
  if (i < N - 1) {
    const m = MASUK[i + 1];
    if (m === 'pan') x -= pr(f, dur - 2 * HALF, dur, inout) * 1080;
    else if (m === 'naik') { const q = pr(f, dur - 2 * HALF, dur, inout); y -= q * 300; o *= 1 - q; }
    else { const q = pr(f, dur - 2 * HALF, dur - HALF); s *= 1 - 0.12 * q; o *= 1 - q; }
  }
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s})`, opacity: o}}>{children}</AbsoluteFill>;
};

export const VideoT60: React.FC<Props> = ({vo, voVolume = 1, caption, layar, mulaiAdegan, klip}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const mulai = Array.isArray(mulaiAdegan) && mulaiAdegan.length === N ? mulaiAdegan : MULAI_DEF;
  const B = mulai.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));
  const K: KlipSet = {...KLIP_DEF, ...(klip ?? {})} as KlipSet;
  const LL = layar ?? [];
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
        <Wrap i={i} dur={dur}><S t={frame - B[i]} lf={frame - from} n={dur} L={LL[i] ?? []} K={K} /></Wrap>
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
