import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
// @ts-ignore: maskot diimpor langsung dari masuk/autoaja-aset (sama seperti T28/T34), dibundel oleh Remotion
import maskot from '../../masuk/autoaja-aset/mascot_original_V2-removebg-preview.png';

/*
 * T-32 REELS autoaja.agency: penghormatan Martha Tilaar, salon 4x6 meter di garasi (9:16, 1080x1920, 30 fps, tayang Sen 30/11/2026).
 * NADA: hormat. Palet autoaja sama dengan T34 tapi tanpa efek meriah: tanpa bintang, tanpa denyut/ketuk, spring teredam,
 * dan dari adegan 5 sampai 7 layar sedikit digelapkan (lapisan navy), gerak teks hanya fade.
 * KONSEP: satu dunia "papan denah dan garis waktu" navy. Delapan stasiun tersusun HORIZONTAL, kamera pan ke kanan sepanjang
 * garis waktu emas (1970, 1972, 1977, 1981, lalu titik akhir 14 Oktober 2026). Kabel putus-putus hanya di antara stasiun
 * tanpa garis waktu, dan redup saat kamera diam (opacity dinamis).
 *   S1 hook + foto Martha Tilaar (duotone halus di bingkai kertas, HANYA di sini) + denah 4x6 m digambar garis demi garis
 *   S2 denah terisi ikon kursi dan cermin (ilustrasi), rute AS ke Menteng, titik 1970 menyala
 *   S3 salon kedua Martha Griya digambar, garis terisi sampai 1972
 *   S4 1977 (Martina Berto, Sariayu), lalu denah di-ZOOM OUT (kamera mundur + denah mengecil) jadi satu kotak kecil di samping
 *      pabrik, titik 1981. Ini payoff janji hook "lanjutannya sampai pabrik"
 *   S5 garis sampai ujung, layar meredup, kartu tanggal dan angka 89 muncul pelan
 *   S6 buku catatan tiga pelajaran ("Pelajaran dari kisahnya / Bukan ucapan beliau"), tiap baris menyorot titik garis waktunya
 *   S7 Pesan autoaja: halaman bersih, label tampil bersamaan, tanpa foto, tanpa elemen riang. Lalu layar tenang (jeda hening)
 *   S8 kamera mundur, maskot + wordmark + ajakan follow/repost persis. Tanpa foto.
 * WARNA: navy #14155E, emas #E8A33D (aksen tunggal), navy2, putih, redup. Kertas krem untuk bingkai/kartu/buku.
 * HURUF: Jakarta (judul/isi), JetBrains Mono (angka/tahun), Kalam (tulisan tangan buku). Semua lokal OFL.
 * FOTO: video/public/t32/martha-tilaar.jpg 960x640, domain publik Indonesia (Pasal 43 UU 28/2014), kredit tampil di S1.
 *   Crop wajah: objectFit cover + objectPosition 17% 50% + scale 1.30 ke 1.38 berporos 50% 15%. Tanpa distorsi, tanpa rotasi.
 * HOOK (f0): kalimat hook penuh, tanpa logo. Foto dan denah menyusul dalam 0,4 detik.
 * FRAME HERO: 45 (hook + foto + denah 4 m x 6 m), 838 (denah mengecil di samping pabrik, 1981 menyala),
 *   1245 (buku tiga pelajaran), 1355 (Pesan autoaja). Opsi: 1480 (penutup).
 * Batas adegan (frame) = mulai kalimat VO * 30 - 6 (S1 dari 0). Pan antar stasiun 24 frame. Pan S7 ke S8 ditunda
 *   (hold sampai 1374) supaya jeda hening 0,5 dtk terasa tenang.
 * Teks naskah beku: semua kalimat tampil diambil dari props `layar` dan `caption`, tidak ditulis ulang di sini.
 *   Label tambahan non-naskah di komponen: "Ilustrasi, bukan fakta", "4 m", "6 m", "Garasi", "AS", ikon dan gambar pabrik.
 * Hanya useCurrentFrame/interpolate/spring, tanpa CSS animation.
 */
loadFont({family: 'JBMono32', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'Kalam32', url: staticFile('font/kalam-700-latin.woff2'), weight: '700'});

const A = {navy: '#14155E', emas: '#E8A33D', navy2: '#2B2C8C', putih: '#FFFFFF', redup: '#C9CBEF', kartu: '#1B1C74', kertas: '#F4EBD9'};
const J = 'Jakarta, sans-serif';
const M = 'JBMono32, "DejaVu Sans Mono", monospace';
const K = 'Kalam32, cursive';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const inout = Easing.bezier(0.7, 0, 0.2, 1);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const lin = (n: number) => n;
const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const sp = (t: number, d = 0, damping = 20) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 120, mass: 0.9}});
const lerp = (a: number, b: number, p: number) => (a === b ? a : a + (b - a) * p);

// ---------- waktu (frame, dari mulai kalimat VO * 30 - 6) ----------
// kalimat VO (detik): 0.08 | 4.16 | 11.6 | 16.18 | 21.12 | 29.4 | 35.64 | 42.26 | 46.22
const B = [0, 342, 479, 628, 876, 1063, 1262, 1381];
const GAP = 1300;
const NS = 8;
const ANCHOR = 960;
const XC = (i: number) => i * GAP + 540;
const HOLD_S7 = 1380;
const ARR_S8 = 1398;
const EXIT_AT = [B[1] - 18, B[2] - 18, B[3] - 18, B[4] - 18, B[5] - 18, B[6] - 18, HOLD_S7];

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; layar: string[][]};

// ---------- kamera: [frame, x dunia, zoom, easeMasuk] ----------
type KF = [number, number, number, number];
const ZIN = [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.1];
const ZOUT = [1.05, 1.04, 1.04, 0.84, 1.03, 1.04, 1.03, 0.92];
const buatKs = (END: number): KF[] => {
  const ks: KF[] = [];
  for (let i = 0; i < NS; i++) {
    const arr = i === 0 ? 0 : i === 7 ? ARR_S8 : B[i] + 6;
    const hold = i === NS - 1 ? END : i === 6 ? HOLD_S7 : B[i + 1] - 18;
    ks.push([arr, XC(i), ZIN[i], i === 0 ? 0 : 1]);
    if (i === 3) ks.push([B[3] + 140, XC(3), 1.0, 0]);
    ks.push([hold, XC(i), ZOUT[i], i === 3 ? 1 : 0]);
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
  return {x: lerp(a[1], b[1], p), s: lerp(a[2], b[2], p)};
};

// ---------- bahan gambar kecil ----------
const Tag: React.FC<{teks: string; o: number}> = ({teks, o}) => <div style={{display: 'inline-block', padding: '4px 16px', border: `2px solid ${A.redup}`, borderRadius: 10, fontFamily: J, fontWeight: 700, fontSize: 26, lineHeight: '34px', color: A.redup, opacity: o, whiteSpace: 'nowrap'}}>{teks}</div>;
const ILUSTRASI = 'Ilustrasi, bukan fakta';

const Kursi: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => <g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * o})`} opacity={o}>
  <rect x={0} y={0} width={14} height={46} rx={4} fill={A.emas} />
  <rect x={0} y={32} width={46} height={14} rx={4} fill={A.emas} />
  <rect x={4} y={46} width={6} height={20} fill={A.emas} />
  <rect x={36} y={46} width={6} height={20} fill={A.emas} />
</g>;
const Cermin: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => <g transform={`translate(${x},${y}) scale(${0.7 + 0.3 * o})`} opacity={o}>
  <rect x={0} y={0} width={52} height={72} rx={12} fill={A.navy2} stroke={A.redup} strokeWidth={5} />
  <line x1={12} y1={50} x2={26} y2={16} stroke={A.redup} strokeWidth={4} strokeLinecap="round" />
</g>;

// Denah 4x6 m: kotak 300 x 450 (perbandingan 4:6), garis digambar lewat dashoffset
const PER = 1500;
const Denah: React.FC<{draw: number; dim: number; garasi: number; ic?: number[]; garasiTeks: string}> = ({draw, dim, garasi, ic = [0, 0], garasiTeks}) => <svg width={450} height={560} viewBox="0 0 450 560" style={{display: 'block'}}>
  <rect x={40} y={70} width={300} height={450} fill="rgba(27,28,116,0.55)" opacity={draw} />
  <rect x={40} y={70} width={300} height={450} fill="none" stroke={A.emas} strokeWidth={6} strokeLinejoin="round" strokeDasharray={PER} strokeDashoffset={PER * (1 - draw)} />
  <g opacity={dim}>
    <line x1={40} y1={44} x2={340} y2={44} stroke={A.redup} strokeWidth={3} />
    <line x1={40} y1={34} x2={40} y2={54} stroke={A.redup} strokeWidth={3} />
    <line x1={340} y1={34} x2={340} y2={54} stroke={A.redup} strokeWidth={3} />
    <text x={190} y={30} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={32} fill={A.emas}>4 m</text>
    <line x1={368} y1={70} x2={368} y2={520} stroke={A.redup} strokeWidth={3} />
    <line x1={358} y1={70} x2={378} y2={70} stroke={A.redup} strokeWidth={3} />
    <line x1={358} y1={520} x2={378} y2={520} stroke={A.redup} strokeWidth={3} />
    <text x={382} y={304} fontFamily={M} fontWeight={700} fontSize={32} fill={A.emas}>6 m</text>
  </g>
  <g opacity={garasi}>
    <line x1={90} y1={500} x2={290} y2={500} stroke={A.redup} strokeWidth={8} strokeDasharray="20 12" />
    <text x={190} y={290} textAnchor="middle" fontFamily={J} fontWeight={800} fontSize={40} fill={A.redup}>{garasiTeks}</text>
  </g>
  <Cermin x={80} y={100} o={ic[0]} />
  <Kursi x={230} y={380} o={ic[1]} />
</svg>;

const Pena: React.FC<{x: number; y: number; out: number; jarak?: number; op?: number}> = ({x, y, out, jarak = 500, op = 1}) => <div style={{position: 'absolute', left: x - 30 + out * jarak, top: y - 36 + out * 100, opacity: op * (1 - out), transform: 'rotate(38deg)', transformOrigin: '8px 20px'}}>
  <svg width={40} height={300}><polygon points="8,20 32,20 32,280 20,300 8,280" fill={A.emas} stroke={A.navy} strokeWidth={4} /><polygon points="8,20 32,20 20,0" fill={A.navy} /></svg>
</div>;

// ---------- S1: foto Martha Tilaar (duotone halus, tanpa distorsi) + denah digambar ----------
const S1: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const ent = 0.35 + 0.65 * pr(t, 0, 10);
  const z = 1.3 + 0.08 * pr(t, 0, 320, lin);
  const draw = pr(t, 6, 66, inout);
  const dim = pr(t, 28, 44);
  const garasi = pr(t, 74, 90);
  const tahun = layar[0][3];
  const kredit = layar[0][4];
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 50, top: 20, width: 440, height: 540, background: A.kertas, padding: 20, boxSizing: 'border-box', boxShadow: '0 16px 0 rgba(0,0,0,0.28)', opacity: ent}}>
      <div style={{position: 'relative', width: 400, height: 500, overflow: 'hidden', isolation: 'isolate', background: A.navy}}>
        <Img src={staticFile('t32/martha-tilaar.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 400, height: 500, objectFit: 'cover', objectPosition: '17% 50%', filter: 'grayscale(1) contrast(1.08) brightness(1.04)', transform: `scale(${z})`, transformOrigin: '50% 15%'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.emas, mixBlendMode: 'multiply'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: A.navy, mixBlendMode: 'lighten'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(rgba(20,21,94,0.6) 2.2px, transparent 2.7px)', backgroundSize: '9px 9px', mixBlendMode: 'multiply', opacity: 0.25}} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 50, top: 576, width: 440, fontFamily: J, fontWeight: 600, fontSize: 26, lineHeight: '32px', color: A.redup, opacity: pr(t, 10, 22)}}>{kredit}</div>
    <div style={{position: 'absolute', left: 520, top: 10, width: 450, height: 560, transform: 'scale(0.9)', transformOrigin: '0 0', opacity: ent}}>
      <Denah draw={draw} dim={dim} garasi={garasi} garasiTeks="Garasi" />
    </div>
    <div style={{position: 'absolute', left: 520, width: 405, top: 548, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 96, lineHeight: '110px', color: A.emas, opacity: pr(t, 264, 280), transform: `translateY(${(1 - pr(t, 264, 280)) * 14}px)`}}>{tahun}</div>
    <div style={{position: 'absolute', left: 520, top: 676, opacity: 1}}><Tag teks={ILUSTRASI} o={pr(t, 44, 58)} /></div>
  </div>;
};

// ---------- S2: denah terisi ikon, rute AS ke Menteng ----------
const S2: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const ent = pr(t, 0, 12);
  const u = pr(t, 8, 72, inout);
  const P0 = [30, 380];
  const P1 = [160, 130];
  const P2 = [290, 380];
  const bx = (1 - u) * (1 - u) * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0];
  const by = (1 - u) * (1 - u) * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1];
  const kota = layar[1][0].split(' · ')[1].split(',')[0];
  const asal = layar[1][1].split(' ').pop() as string;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: ent}}>
    <div style={{position: 'absolute', left: 40, top: 20, width: 450, height: 560}}>
      <Denah draw={1} dim={0.9} garasi={0.6} ic={[pr(t, 24, 38), pr(t, 44, 58)]} garasiTeks="Garasi" />
    </div>
    <svg width={400} height={520} viewBox="0 0 400 520" style={{position: 'absolute', left: 560, top: 0}}>
      <path d={`M${P0[0]} ${P0[1]} Q${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]}`} fill="none" stroke={A.redup} strokeWidth={5} strokeDasharray="14 12" opacity={pr(t, 8, 20) * 0.7} />
      <circle cx={P0[0]} cy={P0[1]} r={14} fill={A.navy2} stroke={A.redup} strokeWidth={5} />
      <circle cx={P2[0]} cy={P2[1]} r={14} fill={A.navy2} stroke={A.redup} strokeWidth={5} />
      <text x={P0[0]} y={440} textAnchor="middle" fontFamily={J} fontWeight={800} fontSize={34} fill={A.putih}>{asal}</text>
      <text x={P2[0]} y={440} textAnchor="middle" fontFamily={J} fontWeight={800} fontSize={34} fill={A.putih}>{kota}</text>
      <circle cx={bx} cy={by} r={13} fill={A.emas} stroke={A.putih} strokeWidth={4} opacity={pr(t, 8, 14)} />
    </svg>
    <div style={{position: 'absolute', left: 60, top: 610}}><Tag teks={ILUSTRASI} o={pr(t, 24, 38)} /></div>
  </div>;
};

// ---------- S3: salon kedua digambar ----------
const S3: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const ent = pr(t, 0, 12);
  const gambar = pr(t, 14, 56, inout);
  const nama = layar[2][1].split(': ')[1] ?? layar[2][1];
  const P3 = 1640;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: ent}}>
    <div style={{position: 'absolute', left: 30, top: 110, width: 450, height: 560, transform: 'scale(0.5)', transformOrigin: '0 0', opacity: 0.55}}>
      <Denah draw={1} dim={0} garasi={0} ic={[1, 1]} garasiTeks="Garasi" />
    </div>
    <div style={{position: 'absolute', left: 30, top: 412, width: 225, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 34, color: A.redup, opacity: 0.8}}>{layar[0][3]}</div>
    <svg width={110} height={40} style={{position: 'absolute', left: 268, top: 235, opacity: pr(t, 8, 22)}}>
      <line x1={4} y1={20} x2={86} y2={20} stroke={A.emas} strokeWidth={5} strokeDasharray="14 10" />
      <polygon points="84,8 106,20 84,32" fill={A.emas} />
    </svg>
    <svg width={540} height={420} viewBox="0 0 540 420" style={{position: 'absolute', left: 380, top: 70}}>
      <rect x={20} y={20} width={480} height={340} fill="rgba(27,28,116,0.55)" opacity={gambar} />
      <rect x={20} y={20} width={480} height={340} fill="none" stroke={A.emas} strokeWidth={6} strokeLinejoin="round" strokeDasharray={P3} strokeDashoffset={P3 * (1 - gambar)} />
      <text x={260} y={236} textAnchor="middle" fontFamily={J} fontWeight={800} fontSize={44} fill={A.putih} opacity={pr(t, 56, 68)}>{nama}</text>
      <Kursi x={60} y={56} o={pr(t, 76, 90)} />
      <Kursi x={140} y={56} o={pr(t, 88, 102)} />
      <Cermin x={360} y={50} o={pr(t, 82, 96)} />
      <Cermin x={430} y={50} o={pr(t, 94, 108)} />
    </svg>
    <div style={{position: 'absolute', left: 400, top: 510}}><Tag teks={ILUSTRASI} o={pr(t, 90, 104)} /></div>
  </div>;
};

// ---------- S4: 1977, lalu denah di-zoom out jadi kotak kecil di samping pabrik ----------
const S4: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const ent = pr(t, 0, 12);
  const kecil = pr(t, 151, 215, inout);
  const s = lerp(0.85, 0.2, kecil);
  const dl = lerp(150, 100, kecil);
  const dt = lerp(40, 552, kecil);
  const jar = pr(t, 100, 118) * (1 - pr(t, 148, 172));
  const rev = pr(t, 130, 205, inout);
  const isi = pr(t, 185, 215);
  const merek = layar[0][2].split(' / ')[0].replace('Pendiri ', '');
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: ent}}>
    <div style={{position: 'absolute', left: 130, top: 250, width: 800, height: 430, clipPath: `inset(0 ${(1 - rev) * 100}% 0 0)`, opacity: 0.35 + 0.65 * isi}}>
      <svg width={800} height={430} viewBox="0 0 800 430">
        <line x1={0} y1={410} x2={800} y2={410} stroke={A.redup} strokeWidth={4} />
        <rect x={650} y={50} width={44} height={150} fill={A.navy2} stroke={A.redup} strokeWidth={4} />
        <rect x={60} y={190} width={680} height={220} fill={A.kartu} stroke={A.redup} strokeWidth={5} />
        {[60, 230, 400, 570].map((x0) => <polygon key={x0} points={`${x0},190 ${x0},130 ${x0 + 170},190`} fill={A.navy2} stroke={A.redup} strokeWidth={5} strokeLinejoin="round" />)}
        {[110, 250, 390].map((x0) => <rect key={x0} x={x0} y={250} width={100} height={56} rx={6} fill={A.navy} stroke={A.emas} strokeWidth={4} />)}
        <rect x={560} y={300} width={90} height={110} rx={6} fill={A.navy} stroke={A.emas} strokeWidth={4} />
      </svg>
    </div>
    <div style={{position: 'absolute', left: dl, top: dt, width: 450, height: 560, transform: `scale(${s})`, transformOrigin: '0 0'}}>
      <Denah draw={1} dim={1 - kecil} garasi={1 - kecil} ic={[1, 1]} garasiTeks="Garasi" />
    </div>
    <div style={{position: 'absolute', left: 640, top: 110, opacity: jar}}>
      <svg width={220} height={300} viewBox="0 0 220 300">
        <rect x={50} y={0} width={120} height={40} rx={8} fill={A.emas} />
        <rect x={20} y={40} width={180} height={240} rx={28} fill={A.navy2} stroke={A.redup} strokeWidth={5} />
        <rect x={36} y={110} width={148} height={100} rx={10} fill={A.kertas} />
        <text x={110} y={170} textAnchor="middle" fontFamily={J} fontWeight={800} fontSize={30} fill={A.navy}>{merek}</text>
      </svg>
    </div>
    <div style={{position: 'absolute', left: 130, top: 700}}><Tag teks={ILUSTRASI} o={pr(t, 100, 114)} /></div>
  </div>;
};

// ---------- S5: kartu tanggal dan angka usia, tenang ----------
const S5: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const [hari, sisa] = layar[4][0].split(', ');
  const bagian = sisa.split(' ');
  const tgl = bagian[0];
  const bulan = bagian.slice(1).join(' ');
  const usia = (layar[4][1].match(/\d+/) ?? [''])[0];
  const kata = layar[4][1].split(' ').pop() as string;
  const o = pr(t, 12, 40, lin);
  const u = pr(t, 100, 130, lin);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 110, top: 60, width: 380, height: 440, boxSizing: 'border-box', background: A.kertas, borderRadius: 24, boxShadow: '0 16px 0 rgba(0,0,0,0.28)', opacity: o, textAlign: 'center'}}>
      <div style={{marginTop: 36, fontFamily: J, fontWeight: 700, fontSize: 44, lineHeight: '56px', color: A.navy2}}>{hari}</div>
      <div style={{fontFamily: M, fontWeight: 700, fontSize: 190, lineHeight: '210px', color: A.navy}}>{tgl}</div>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '56px', color: A.navy}}>{bulan}</div>
    </div>
    <div style={{position: 'absolute', left: 540, top: 90, width: 380, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 240, lineHeight: '270px', color: A.emas, opacity: u}}>{usia}</div>
    <div style={{position: 'absolute', left: 540, top: 370, width: 380, textAlign: 'center', fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.redup, opacity: u}}>{kata}</div>
  </div>;
};

// ---------- S6: buku catatan tiga pelajaran + garis waktu mini ----------
const BARIS_T = [76, 114, 152];
const MX = [160, 284, 593, 840];
const Buku: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const rows = [layar[5][2], layar[5][3], layar[5][4]];
  const thn = [layar[1][0].split(' ')[0], layar[2][0], layar[3][0], layar[3][2]];
  const CW = 19;
  const NBL = 100;
  const NBT = 20;
  const ent = pr(t, 0, 14);
  let aktif = -1;
  BARIS_T.forEach((s, k) => { if (t >= s) aktif = k; });
  const nAktif = aktif >= 0 ? Math.min(rows[aktif].length, Math.floor(pr(t, BARIS_T[aktif], BARIS_T[aktif] + 26, lin) * rows[aktif].length)) : 0;
  const penOut = pr(t, 182, 202, inout);
  const penOp = pr(t, 40, 52);
  const kk = Math.max(0, aktif);
  const px = NBL + 90 + nAktif * CW;
  const py = NBT + 72 + kk * 130;
  const hl = aktif === 0 ? [0] : aktif === 1 ? [1, 2] : aktif === 2 ? [2] : [];
  const mt = pr(t, 24, 40);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: NBL, top: NBT, width: 800, height: 470, background: A.kertas, borderRadius: 24, opacity: ent, transform: `translateY(${(1 - ent) * 30}px)`, boxShadow: '0 18px 0 rgba(0,0,0,0.28)'}}>
      {[130, 260, 390].map((y) => <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y + 20, height: 3, background: A.redup}} />)}
      <div style={{position: 'absolute', left: 80, top: 0, width: 4, height: 470, background: A.emas, opacity: 0.8}} />
      {[60, 210, 360].map((y) => <div key={y} style={{position: 'absolute', left: 22, top: y, width: 28, height: 28, borderRadius: 14, background: A.navy}} />)}
      {rows.map((r, k) => {
        const n = k < aktif ? r.length : k === aktif ? nAktif : 0;
        return <div key={k} style={{position: 'absolute', left: 90, top: 22 + k * 130, fontFamily: K, fontWeight: 700, fontSize: 38, lineHeight: '84px', color: A.navy, whiteSpace: 'nowrap'}}>{r.slice(0, n)}</div>;
      })}
    </div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900, opacity: mt}}>
      <div style={{position: 'absolute', left: MX[0], top: 598, width: MX[3] - MX[0], height: 6, background: A.redup, opacity: 0.35}} />
      {hl.length === 2 ? <div style={{position: 'absolute', left: MX[hl[0]], top: 598, width: MX[hl[1]] - MX[hl[0]], height: 6, background: A.emas}} /> : null}
      {MX.map((x, k) => {
        const on = hl.includes(k);
        return <React.Fragment key={k}>
          <div style={{position: 'absolute', left: x - 17, top: 584, width: 34, height: 34, boxSizing: 'border-box', borderRadius: 17, border: `5px solid ${on ? A.putih : A.redup}`, background: on ? A.emas : A.navy}} />
          <div style={{position: 'absolute', left: x - 50, width: 100, top: 630, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: on ? A.emas : A.redup}}>{thn[k]}</div>
        </React.Fragment>;
      })}
    </div>
    <Pena x={px} y={py} out={penOut} op={penOp} />
  </div>;
};

// ---------- S7: Pesan autoaja, halaman bersih ----------
const Pesan: React.FC<{t: number; layar: string[][]}> = ({t, layar}) => {
  const kal = layar[6][1];
  const w = kal.split(' ');
  const mid = Math.ceil(w.length / 2);
  const r1 = w.slice(0, mid).join(' ');
  const r2 = w.slice(mid).join(' ');
  const total = r1.length + r2.length;
  const n = Math.floor(pr(t, 44, 100, lin) * total);
  const t1 = r1.slice(0, Math.min(n, r1.length));
  const t2 = r2.slice(0, Math.max(0, n - r1.length));
  const ent = pr(t, 0, 14, lin);
  const CW = 30;
  const PL = 130;
  const PT = 60;
  const kk = n >= r1.length ? 1 : 0;
  const nIn = kk === 0 ? n : n - r1.length;
  const px = PL + 60 + nIn * CW;
  const py = PT + 50 + kk * 130 + 42;
  const penOut = pr(t, 104, 124, inout);
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: PL, top: PT, width: 780, height: 360, background: A.kertas, borderRadius: 24, opacity: ent, boxShadow: '0 16px 0 rgba(0,0,0,0.28)'}}>
      {[50 + 62, 50 + 192].map((y) => <div key={y} style={{position: 'absolute', left: 40, right: 40, top: y, height: 3, background: A.redup}} />)}
      <div style={{position: 'absolute', left: 60, top: 50, fontFamily: K, fontWeight: 700, fontSize: 60, lineHeight: '84px', color: A.navy, whiteSpace: 'nowrap'}}>{t1}</div>
      <div style={{position: 'absolute', left: 60, top: 180, fontFamily: K, fontWeight: 700, fontSize: 60, lineHeight: '84px', color: A.navy, whiteSpace: 'nowrap'}}>{t2}</div>
    </div>
    <Pena x={px} y={py} out={penOut} jarak={200} op={pr(t, 36, 48)} />
  </div>;
};

// ---------- S8: penutup, tenang ----------
const Penutup: React.FC<{t: number}> = ({t}) => {
  const p = sp(t, 16, 22);
  const bob = Math.sin(t / 14) * 6;
  return <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 900}}>
    <div style={{position: 'absolute', left: 340, top: 700, width: 400, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.25)', transform: `scale(${1 - bob / 160})`, opacity: Math.min(1, p * 1.5)}} />
    <Img src={maskot} style={{position: 'absolute', left: 210, top: 40 + bob, width: 660, height: 660, transform: `scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p * 1.6)}} />
  </div>;
};

// ---------- garis waktu dunia (y lokal 800) ----------
const DOT_X = [1840, 3140, 4250, 4630, 5740];
const DOT_T = [348, 489, 636, 829, 900];
const SEG = [
  {x0: 1340, x1: 1840, a: 326, b: 362},
  {x0: 1840, x1: 3140, a: 461, b: 500},
  {x0: 3140, x1: 4250, a: 612, b: 645},
  {x0: 4250, x1: 4630, a: 782, b: 829},
  {x0: 4630, x1: 5740, a: 860, b: 902},
];
const Garis: React.FC<{frame: number; layar: string[][]}> = ({frame, layar}) => {
  const yrs = [layar[1][0].split(' ')[0], layar[2][0], layar[3][0], layar[3][2], (layar[4][0].split(', ')[1] ?? '')];
  return <>
    <div style={{position: 'absolute', left: 1340, top: 796, width: 4400, height: 8, background: A.redup, opacity: 0.22, borderRadius: 4}} />
    {SEG.map((sg, k) => <div key={k} style={{position: 'absolute', left: sg.x0, top: 796, width: (sg.x1 - sg.x0) * pr(frame, sg.a, sg.b, inout), height: 8, background: A.emas, borderRadius: 4}} />)}
    {DOT_X.map((x, k) => {
      const T0 = DOT_T[k];
      const on = pr(frame, T0, T0 + 8, lin);
      const ring = pr(frame, T0, T0 + 26, lin);
      const akhir = k === 4;
      return <React.Fragment key={k}>
        {akhir ? null : <div style={{position: 'absolute', left: x - 22, top: 782, width: 44, height: 44, borderRadius: 22, border: `4px solid ${A.emas}`, boxSizing: 'border-box', opacity: on > 0 ? 0.7 * (1 - ring) : 0, transform: `scale(${1 + 0.8 * ring})`}} />}
        <div style={{position: 'absolute', left: x - 22, top: 782, width: 44, height: 44, borderRadius: 22, boxSizing: 'border-box', border: `6px solid ${on > 0.5 ? A.putih : A.redup}`, background: on > 0.5 ? A.emas : A.navy, opacity: akhir && on > 0.5 ? 0.85 : 1}} />
        <div style={{position: 'absolute', left: x - 160, width: 320, top: 836, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: akhir ? 28 : 34, lineHeight: '42px', color: on > 0.5 ? A.putih : A.redup, opacity: 0.45 + 0.55 * on}}>{yrs[k]}</div>
      </React.Fragment>;
    })}
  </>;
};

// ---------- judul overlay (teks layar dari props) ----------
type Ln = {txt: string; size: number; d: number; redup?: boolean; chip?: boolean; mono?: boolean; kunci?: string[]};
const Kunci: React.FC<{text: string; kunci?: string[]}> = ({text, kunci}) => {
  if (!kunci || !kunci.length) return <>{text}</>;
  const re = new RegExp(`(${kunci.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((s, i) => (kunci.includes(s) ? <span key={i} style={{color: A.emas}}>{s}</span> : <React.Fragment key={i}>{s}</React.Fragment>))}</>;
};
const overlay = (L: string[][]): Ln[][] => [
  [{txt: L[0][0], size: 70, d: 0, kunci: ['4x6']}, {txt: L[0][1], size: 56, d: 125}, {txt: L[0][2].split(' / ')[0], size: 36, d: 174, redup: true}, {txt: L[0][2].split(' / ')[1] ?? '', size: 36, d: 190, redup: true}],
  [{txt: L[1][0], size: 58, d: 0, kunci: [L[1][0].split(' ')[0]]}, {txt: L[1][1], size: 40, d: 8, redup: true}, {txt: L[1][2], size: 48, d: 79, chip: true}],
  [{txt: L[2][0], size: 96, d: 4, kunci: [L[2][0]]}, {txt: L[2][1], size: 56, d: 40, kunci: [L[2][1].split(': ')[1] ?? '']}],
  [{txt: L[3][0], size: 64, d: 4, kunci: [L[3][0]]}, {txt: L[3][1], size: 38, d: 50, redup: true}, {txt: L[3][2], size: 64, d: 156, kunci: [L[3][2]]}, {txt: L[3][3], size: 48, d: 201}],
  [{txt: L[4][0], size: 56, d: 6}, {txt: L[4][1], size: 44, d: 75, redup: true}],
  [{txt: L[5][0], size: 58, d: 6}, {txt: L[5][1], size: 40, d: 14, chip: true}],
  [{txt: L[6][0], size: 44, d: 0, chip: true, mono: true}],
];
// sumber per adegan: [indeks teks layar, delay (frame lokal)]
const SUMBER: ([number, number] | null)[] = [[5, 200], [3, 100], [2, 100], [4, 110], [2, 110], null, null];
const Judul: React.FC<{frame: number; i: number; layar: string[][]}> = ({frame, i, layar}) => {
  const t = frame - B[i];
  const exitA = i < NS - 1 ? EXIT_AT[i] : 999999;
  if (frame < B[i] - 2 || frame >= exitA + 14) return null;
  const keluar = i < NS - 1 ? pr(frame, exitA, exitA + 12, Easing.in(Easing.quad)) : 0;
  const calm = i >= 4;
  if (i === NS - 1) {
    const merek = layar[7][0];
    const ajakan = layar[7][1];
    const kM = merek.indexOf('aja');
    const p1 = pr(t, 2, 14);
    const p2 = pr(t, 6, 22);
    return <>
      <div style={{position: 'absolute', left: 72, width: 868, top: 165, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: A.putih, opacity: p1, transform: `translateY(${(1 - p1) * 16}px)`}}>{merek.slice(0, kM)}<span style={{color: A.emas}}>aja</span>{merek.slice(kM + 3)}</div>
      <div style={{position: 'absolute', left: 72, width: 868, top: 260, padding: '24px 32px', boxSizing: 'border-box', background: A.emas, borderRadius: 24, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: A.navy, opacity: p2, transform: `translateY(${(1 - p2) * 20}px)`}}>{ajakan}</div>
    </>;
  }
  const lines = overlay(layar)[i];
  const sm = SUMBER[i];
  return <>
    <div style={{position: 'absolute', left: 72, width: 868, top: 165, opacity: 1 - keluar, transform: `translateY(${-keluar * (calm ? 10 : 46)}px)`}}>
      {lines.map((ln, n) => {
        if (!ln.txt) return null;
        const p = i === 0 && n === 0 ? 1 : pr(t, ln.d, ln.d + (calm ? 16 : 9), calm ? lin : ease);
        const st: React.CSSProperties = ln.chip
          ? {display: 'inline-block', padding: '4px 22px', background: A.emas, borderRadius: 12, fontFamily: ln.mono ? M : J, fontWeight: ln.mono ? 700 : 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.4)}px`, color: A.navy}
          : {fontFamily: J, fontWeight: 800, fontSize: ln.size, lineHeight: `${Math.round(ln.size * 1.2)}px`, color: ln.redup ? A.redup : A.putih};
        return <div key={n} style={{marginTop: n ? 12 : 0, opacity: p, transform: `translateY(${(1 - p) * (calm ? 8 : 30)}px)`}}><div style={st}><Kunci text={ln.txt} kunci={ln.kunci} /></div></div>;
      })}
    </div>
    {sm ? <div style={{position: 'absolute', left: 72, width: 868, top: 522, fontFamily: J, fontWeight: 600, fontSize: 26, lineHeight: '32px', color: A.redup, opacity: pr(t, sm[1], sm[1] + 12) * (1 - keluar)}}>{layar[i][sm[0]]}</div> : null}
  </>;
};

const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(20,21,94,0.92)', border: `3px solid ${A.navy2}`, borderRadius: 16, color: A.putih, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 4)}}>{text}</div>;
};

// ---------- komponen utama ----------
export const VideoT32: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const {durationInFrames: END} = useVideoConfig();
  const cam = kamera(frame, END);
  const cap = Array.isArray(caption) ? caption : [];
  const ada = (i: number) => frame >= B[i] - 60 && frame < (i < NS - 1 ? B[i + 1] + 60 : 99999);
  const st = (i: number, node: React.ReactNode) => ada(i) ? <div key={i} style={{position: 'absolute', left: i * GAP, top: 0, width: 1080, height: 900}}>{node}</div> : null;
  const jarak = Math.min(...Array.from({length: NS}, (_, i) => Math.abs(cam.x - XC(i))));
  const kabelOp = interpolate(jarak, [30, 260], [0.08, 0.8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const gelap = 0.3 * pr(frame, B[4], B[4] + 60, lin) * (1 - 0.6 * pr(frame, 1390, 1420, lin));
  return <AbsoluteFill style={{background: A.navy, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(201,203,239,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(201,203,239,0.07) 2px, transparent 2px)', backgroundSize: '72px 72px', backgroundPosition: `${-cam.x * 0.5 + frame * 0.15}px ${frame * 0.1}px`}} />
    <div style={{position: 'absolute', left: 0, top: 0, width: NS * GAP + 1000, height: 1000, transformOrigin: '0 0', transform: `translate(540px, ${ANCHOR}px) scale(${cam.s}) translate(${-cam.x}px, -400px)`}}>
      {[0, 4, 5, 6].map((i) => <div key={i} style={{position: 'absolute', left: XC(i) + 420, top: 396, width: GAP - 840, height: 8, backgroundImage: `repeating-linear-gradient(to right, ${A.emas} 0px, ${A.emas} 14px, transparent 14px, transparent 28px)`, backgroundPosition: `${frame * 2}px 0`, opacity: kabelOp}} />)}
      <Garis frame={frame} layar={layar} />
      {st(0, <S1 t={frame - B[0]} layar={layar} />)}
      {st(1, <S2 t={frame - B[1]} layar={layar} />)}
      {st(2, <S3 t={frame - B[2]} layar={layar} />)}
      {st(3, <S4 t={frame - B[3]} layar={layar} />)}
      {st(4, <S5 t={frame - B[4]} layar={layar} />)}
      {st(5, <Buku t={frame - B[5]} layar={layar} />)}
      {st(6, <Pesan t={frame - B[6]} layar={layar} />)}
      {st(7, <Penutup t={frame - B[7] - 10} />)}
    </div>
    <AbsoluteFill style={{background: `rgba(6,6,40,${gelap})`}} />
    {Array.from({length: NS}).map((_, i) => <Judul key={i} frame={frame} i={i} layar={layar} />)}
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = Math.min(cap[i + 1] ? Math.floor(cap[i + 1].mulai * 30) : 99999, Math.ceil(c.akhir * 30) + 10);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo ? <Audio src={staticFile(vo)} volume={voVolume} /> : null}
  </AbsoluteFill>;
};
