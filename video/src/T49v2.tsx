import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';
import naskah from '../../hasil/naskah-T-49-v2-final.json';

/*
 * T-49 v2 REELS late30_studio: "light gem" Thief, 9:16, 30 fps, sistem desain "Graph" (sama T-19/T-40/T-44).
 * Ditulis ulang Sari 30/11 (v1 buatan model kecil ditolak owner, berkasnya T49.tsx dibiarkan).
 * TEKS LAYAR dibaca LANGSUNG dari hasil/naskah-T-49-v2-final.json (SL[i].teks, SL[i].sumber), jadi layar tidak bisa beda dari naskah beku.
 * Yang ditentukan di sini hanya gaya: pemenggalan baris judul dan kata kunci kuning. Ubah teks lewat JSON + Satpam, bukan di sini.
 * FOOTAGE: trailer "Thief: The Dark Project Remastered gameplay trailer - PC Gaming Show 2026" (kanal PC Gamer, kiriman owner 30/11),
 *   dipotong tanpa audio ke video/public/T49/{a..e}.mp4. Watermark PC Gaming Show dibiarkan tampil (keputusan owner). Ini trailer Remastered,
 *   BUKAN rekaman versi 1998; kredit tampil di tiap adegan yang memakai klip.
 *   a.mp4 = trailer 12,5-19,5 dtk (pintu gelap lalu perpustakaan terang; ikon redup lalu terang di 15,6-15,9 dtk)
 *   b.mp4 = 56,5-63,5 (pemain diam di gelap, ikon redup, penjaga jauh; adegan berganti ke terang di ±61,2)
 *   c.mp4 = 27,0-32,0 (lorong berobor terang, potong keras ke gelap di 29,9)   d.mp4 = 37,5-42,5 (lorong batu gelap, penjaga)
 *   e.mp4 = 17,0-26,5 (perpustakaan terang)
 * IKON di klip: kotak ±(587..694, 685..719) px pada 1280x720, bawah tengah layar. Kaca pembesar menampilkan area itu LANGSUNG dari klip (bukan gambar karangan).
 * Batas adegan dari caption VO (12 kalimat): adegan mulai di kalimat [0,1,2,3,4,6,7,10]; mulai kalimat - 6 frame.
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[] | string; naskah?: string};
type Slide = {teks: string[]; sumber: string};
const SL: Slide[] = (naskah as {slide: Slide[]}).slide;
const lin = (n: number) => n;

const MULAI_SENT = [0, 1, 2, 3, 4, 6, 7, 10];
const MULAI_DEF = [0, 3.4, 7.2, 12.4, 17.2, 21.4, 26.6, 33.8];
const batas = (cap: Kalimat[]) => MULAI_SENT.map((s, i) => (i === 0 ? 0 : Math.round((cap.length > 11 ? cap[s].mulai : MULAI_DEF[i]) * 30) - 6));

// ---------- klip ----------
const KL = {a: {src: 'T49/a.mp4', t0: 12.5}, b: {src: 'T49/b.mp4', t0: 56.5}, c: {src: 'T49/c.mp4', t0: 27.0}, d: {src: 'T49/d.mp4', t0: 37.5}, e: {src: 'T49/e.mp4', t0: 17.0}};
type Kode = keyof typeof KL;
// pusat ikon di klip (px 1280x720), di area video jendela 930x523 (skala 0,7266), dan titik pusat kaca pembesar
const GX = 640.5;
const GY = 702;
const GYL = 696;
const SK = 930 / 1280;
const GWX = GX * SK;
const GWY = GY * SK;
// kecerahan ikon (0 redup, 1 terang) menurut detik trailer asli, dari pemeriksaan frame 30/11
const gemTerang = (k: Kode, s: number) => {
  if (k === 'a') return pr(s, 15.6, 15.9, lin);
  if (k === 'c') return s < 29.65 ? 1 : 0;
  if (k === 'e') return 1;
  return 0;
};

const Vid: React.FC<{k: Kode; mulai: number; w?: number; h?: number; rate?: number; style?: React.CSSProperties}> = ({k, mulai, w = 930, h = 523, rate = 1, style}) => (
  <OffthreadVideo src={staticFile(KL[k].src)} muted playbackRate={rate} trimBefore={Math.max(0, Math.round((mulai - KL[k].t0) * 30))} style={{width: w, height: h, objectFit: 'cover', display: 'block', ...style}} />
);

const WY = 520;
const WH = 581;
const LY = WY + WH + 6 + 28;

const Jendela: React.FC<{y?: number; h?: number; children: React.ReactNode}> = ({y = WY, h = WH, children}) => (
  <Node x={72} y={y} w={930} h={h} head={C.pink}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 930, height: h - 58, overflow: 'hidden'}}>{children}</div>
  </Node>
);

// kaca pembesar: area ikon dari klip yang sama, diperbesar
const Kaca: React.FC<{k: Kode; mulai: number; lf: number; x?: number; y?: number; w?: number; h?: number; zoom?: number; border?: boolean; rate?: number}> = ({k, mulai, lf, x = 72, y = LY, w = 930, h = 190, zoom = 4.2, border = true, rate = 1}) => {
  const terang = gemTerang(k, mulai + (lf / 30) * rate);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: C.node, border: `3px solid ${border && terang > 0.5 ? C.kuning : C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: terang > 0.5 ? '0 0 46px rgba(255,201,60,0.42)' : '0 0 0 rgba(0,0,0,0)'}}>
    <Vid k={k} mulai={mulai} rate={rate} w={1280 * zoom} h={720 * zoom} style={{position: 'absolute', left: w / 2 - zoom * GX, top: h / 2 - zoom * GYL}} />
  </div>;
};

const QMark: React.FC<{s: number; color?: string; sw?: number}> = ({s, color = C.kuning, sw = 14}) => (
  <svg width={s} height={s * 1.4} viewBox="0 0 100 140" style={{display: 'block'}}>
    <path d="M22 40 C22 10 78 10 78 42 C78 64 50 68 50 94" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" />
    <circle cx={50} cy={124} r={sw * 0.8} fill={color} />
  </svg>
);

// kurung penyorot ikon di jendela (terbuka di bawah karena ikon menempel di tepi bawah layar)
const Sorot: React.FC<{t: number; keliling?: boolean}> = ({t, keliling}) => {
  const x1 = GWX - 56;
  const x2 = GWX + 56;
  const y0 = 478;
  const per = 2 * (112 + 46);
  const k = keliling ? pr(t, 4, 44, inout) : 1;
  const d = `M${x1} 523 V${y0 + 14} Q${x1} ${y0} ${x1 + 14} ${y0} H${x2 - 14} Q${x2} ${y0} ${x2} ${y0 + 14} V523`;
  const denyut = 0.75 + 0.25 * Math.sin(t / 6);
  return <svg width={930} height={523} style={{position: 'absolute', left: 0, top: 0}}>
    <path d={d} fill="none" stroke={C.kuning} strokeWidth={6} strokeLinecap="round" opacity={k < 1 ? 1 : denyut} strokeDasharray={k < 1 ? `${per * 0.35} ${per}` : undefined} strokeDashoffset={k < 1 ? -k * per * 1.3 : undefined} />
  </svg>;
};

// penutup "?" di atas ikon (ilustrasi tim: ikon ditutup)
const Tutup: React.FC<{t: number; buka?: number}> = ({t, buka = 0}) => {
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  if (buka >= 1) return null;
  return <div style={{position: 'absolute', left: GWX - 60, top: 468, width: 120, height: 55, opacity: 1 - buka, transform: `scale(${denyut * (1 - 0.7 * buka)})`, transformOrigin: '50% 100%'}}>
    <div style={{position: 'absolute', inset: 0, background: C.node, border: `3px dashed ${C.kuning}`, borderRadius: 12}} />
    <div style={{position: 'absolute', left: 60 - 12, top: 7}}><QMark s={24} sw={13} /></div>
  </div>;
};

const Kabel: React.FC<{t: number; y: number; h: number; d?: number}> = ({t, y, h, d = 8}) => (
  <svg width={1080} height={h} style={{position: 'absolute', left: 0, top: y, opacity: pr(t, d, d + 10)}}>
    <line x1={540} x2={540} y1={0} y2={h} stroke={C.garis} strokeWidth={8} />
    <line x1={540} x2={540} y1={0} y2={h} stroke={C.kuning} strokeWidth={8} strokeDasharray="10 8" strokeDashoffset={-t * 2} />
  </svg>
);

const Judul: React.FC<{t: number; text: string; br?: number[]; kw?: string[]; size?: number; y?: number; d?: number; warna?: string; o0?: number}> = ({t, text, br = [], kw = [], size = 66, y = 200, d = 0, warna = C.krem, o0 = 0}) => {
  const w = text.split(' ');
  const mulai = [0, ...br];
  const sk = new Set(kw.map((k) => k.toUpperCase()));
  return <>{mulai.map((s, i) => {
    const akhir = i + 1 < mulai.length ? mulai[i + 1] : w.length;
    return <Rise key={i} t={t} d={d + i * 4} dy={26} o0={o0} style={{position: 'absolute', left: 72, top: y + i * (size + 10), fontFamily: J, fontWeight: 800, fontSize: size, lineHeight: `${size + 8}px`, color: warna, whiteSpace: 'nowrap'}}>
      {w.slice(s, akhir).map((x, j) => <span key={j} style={{color: sk.has(x.replace(/[,.:!?]/g, '').toUpperCase()) ? C.kuning : warna}}>{x}{' '}</span>)}
    </Rise>;
  })}</>;
};

const Mono: React.FC<{t: number; d: number; y: number; size?: number; warna?: string; w?: number; children: React.ReactNode}> = ({t, d, y, size = 28, warna = C.krem, w = 936, children}) => (
  <Rise t={t} d={d} dy={12} o0={0} style={{position: 'absolute', left: 72, top: y, width: w, fontFamily: M, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.3)}px`, color: warna, textWrap: 'balance' as any}}>{children}</Rise>
);

const Kr: React.FC<{t: number; baris: {x: string; w?: string}[]}> = ({t, baris}) => (
  <Rise t={t} d={6} dy={10} o0={0} style={{position: 'absolute', left: 72, top: 1344, width: 936, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '37px', textWrap: 'balance' as any}}>
    {baris.map((b, i) => <div key={i} style={{color: b.w ?? C.redup}}>{b.x}</div>)}
  </Rise>
);

const Cap2: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 330, padding: '10px 22px', background: 'rgba(17,19,26,0.9)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '42px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

type SP = {t: number; lf: number; n: number};
const KLIP = SL[0].sumber;
// label klip kecil di pojok kiri atas video (kredit menetap supaya penonton tahu ini trailer Remastered)
const LabelKlip: React.FC = () => <div style={{position: 'absolute', left: 14, top: 14, maxWidth: 800, padding: '6px 16px', background: 'rgba(17,19,26,0.9)', borderRadius: 12, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: C.krem}}>{SL[0].teks[1]}</div>;

// ---------- adegan ----------
// 1 hook: klip C (lorong terang lalu gelap), ikon disorot, kaca pembesar langsung
const S1: React.FC<SP> = ({t, lf}) => {
  return <AbsoluteFill>
    <Judul t={t} text={SL[0].teks[0]} br={[3, 5]} kw={['IKON', 'KELIHATAN']} size={76} y={200} o0={1} />
    <Jendela>
      <Vid k="c" mulai={27.7} />
      <LabelKlip />
      <Sorot t={t} keliling />
    </Jendela>
    <Kabel t={t} y={WY + WH + 6} h={28} d={14} />
    <Kaca k="c" mulai={27.7} lf={lf} />
    <Kr t={t} baris={[{x: KLIP, w: C.kuning}]} />
  </AbsoluteFill>;
};

// 2 masalah: klip D, ikon ditutup "?"
const WY2 = 566;
const LY2 = WY2 + WH + 6 + 18;
const S2: React.FC<SP> = ({t}) => {
  const [gloss, arti] = SL[1].teks[1].split(' = ');
  return <AbsoluteFill>
    <Judul t={t} text={SL[1].teks[0]} br={[2, 4, 6]} kw={['SETAHUN', 'SETENGAH']} size={50} y={196} />
    <Mono t={t} d={14} y={442} size={28} w={936}><span style={{color: C.kuning}}>{gloss}</span> = {arti}</Mono>
    <Mono t={t} d={18} y={520} size={28} warna={C.redup}>{SL[1].teks[2]}</Mono>
    <Jendela y={WY2}>
      <Vid k="d" mulai={38.3} />
      <LabelKlip />
      <Tutup t={t} />
    </Jendela>
    <Kabel t={t} y={WY2 + WH + 6} h={18} d={10} />
    <Rise t={t} d={12} dy={40} o0={0} style={{position: 'absolute', left: 72, top: LY2, width: 930, height: 150, boxSizing: 'content-box', background: C.node, border: `3px dashed ${C.kuning}`, borderRadius: 24}}>
      <div style={{position: 'absolute', left: 40, top: 20}}><QMark s={76} sw={13} /></div>
      <div style={{position: 'absolute', left: 170, top: 32, width: 730, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '42px', color: C.krem}}>{SL[1].teks[3]}</div>
    </Rise>
    <Kr t={t} baris={[{x: KLIP, w: C.kuning}, {x: SL[1].sumber}]} />
  </AbsoluteFill>;
};

// 3 kutipan Neurath: latar klip B buram, kartu kutipan diketik per kata
const S3: React.FC<SP> = ({t}) => {
  const [nama, ...sisa] = SL[2].teks[0].split(', ');
  const kata = SL[2].teks[1].split(' ');
  const muncul = pr(t, 16, 92, lin) * kata.length;
  const tanda = Math.sin(t / 7);
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>{nama}</Rise>
    <Rise t={t} d={8} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 330, width: 936, fontFamily: J, fontWeight: 700, fontSize: 38, lineHeight: '50px', color: C.krem}}>{sisa.join(', ')}</Rise>
    <Rise t={t} d={14} dy={60} o0={0}>
      <Node x={72} y={500} w={930} h={740} head={C.pink}>
        <svg width={120} height={96} viewBox="0 0 120 96" style={{position: 'absolute', left: 36, top: 30}}>
          <path d="M8 90 V46 C8 24 22 10 44 6 L48 22 C36 26 30 34 30 46 H46 V90 Z" fill={C.kuning} />
          <path d="M66 90 V46 C66 24 80 10 102 6 L106 22 C94 26 88 34 88 46 H104 V90 Z" fill={C.kuning} />
        </svg>
        <div style={{position: 'absolute', left: 44, top: 150, width: 840, fontFamily: J, fontWeight: 800, fontSize: 68, lineHeight: '88px', color: C.krem}}>
          {kata.map((x, i) => {
            const a = Math.max(0, Math.min(1, muncul - i));
            const kunci = ['seberapa', 'bagus', 'mereka', 'sembunyi.'].includes(x);
            return <span key={i} style={{opacity: 0.12 + 0.88 * a, color: kunci ? C.kuning : C.krem}}>{x}{' '}</span>;
          })}
        </div>
        <div style={{position: 'absolute', left: 44, bottom: 150, width: 840, height: 4, background: C.garis}} />
        <div style={{position: 'absolute', left: 44, bottom: 40, width: 600, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: C.kuning, opacity: pr(t, 96, 108)}}>{SL[2].teks[2]}</div>
        <div style={{position: 'absolute', right: 40, bottom: 30, display: 'flex', alignItems: 'flex-end', gap: 14}}>
          {[84, 62, 44].map((s, i) => <div key={i} style={{opacity: 0.4 + 0.4 * tanda * (i % 2 ? -1 : 1)}}><QMark s={s} sw={12} color={C.pink} /></div>)}
        </div>
      </Node>
    </Rise>
    <Kr t={t} baris={[{x: KLIP, w: C.kuning}, {x: SL[2].sumber}]} />
  </AbsoluteFill>;
};

// 4 solusi: ikon ditutup "?" terbuka, kamera zoom ke ikon di klip E
const S4: React.FC<SP> = ({t}) => {
  const buka = pr(t, 8, 24, inout);
  const z = 1 + 1.3 * pr(t, 22, 58, inout) - 0.55 * pr(t, 96, 130, inout);
  const ping = pr(t, 10, 40, lin);
  return <AbsoluteFill>
    <Judul t={t} text={SL[3].teks[0]} br={[2, 5]} kw={['IKON', 'PERMATA']} size={66} y={200} />
    <Jendela>
      <div style={{position: 'absolute', left: 0, top: 0, width: 930, height: 523, transformOrigin: `${GWX}px 523px`, transform: `scale(${z})`}}>
        <Vid k="e" mulai={17.1} />
        <Sorot t={t} />
        <Tutup t={t} buka={buka} />
        <svg width={930} height={523} style={{position: 'absolute', left: 0, top: 0, opacity: ping < 1 ? 1 - ping : 0}}>
          <circle cx={GWX} cy={GWY} r={20 + 120 * ping} fill="none" stroke={C.kuning} strokeWidth={6} />
        </svg>
      </div>
      <LabelKlip />
    </Jendela>
    <Rise t={t} d={44} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1150, display: 'flex', alignItems: 'center', gap: 22, padding: '14px 30px 14px 22px', background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 60}}>
      <svg width={58} height={72} viewBox="0 0 58 72"><circle cx={29} cy={26} r={20} fill={C.kuning} /><rect x={19} y={48} width={20} height={9} rx={3} fill={C.kuning} /><rect x={22} y={60} width={14} height={7} rx={3} fill={C.kuning} /><path d="M29 6 V0 M8 14 L3 9 M50 14 L55 9" stroke={C.kuning} strokeWidth={4} strokeLinecap="round" /></svg>
      <div style={{fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: C.krem}}>{SL[3].teks[1]}</div>
    </Rise>
    <Kr t={t} baris={[{x: KLIP, w: C.kuning}, {x: SL[3].sumber}]} />
  </AbsoluteFill>;
};

// 5 cara kerja: klip A (gelap ke terang), kaca pembesar, penanda terang/redup
const S5: React.FC<SP> = ({t, lf}) => {
  const [ket, kondisi] = SL[4].teks[1].split(': ');
  const [kiri, kanan] = kondisi.replace(/\.$/, '').split(', ');
  const terang = gemTerang('a', 13.0 + lf / 30);
  const pil = (aktif: boolean, warna: string): React.CSSProperties => ({padding: '7px 16px', borderRadius: 12, background: aktif ? warna : 'rgba(17,19,26,0.88)', color: aktif ? C.gelap : C.redup, border: `3px solid ${aktif ? warna : C.garis}`, fontFamily: M, fontWeight: 700, fontSize: 32});
  return <AbsoluteFill>
    <Judul t={t} text={SL[4].teks[0]} br={[3, 6, 8]} kw={['LIGHT', 'GEM']} size={56} y={200} />
    <Jendela>
      <Vid k="a" mulai={13.0} />
      <LabelKlip />
      <Sorot t={t} />
      <div style={{position: 'absolute', left: 14, top: 116, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start'}}>
        <div style={{padding: '3px 12px', background: 'rgba(17,19,26,0.9)', borderRadius: 8, fontFamily: M, fontWeight: 700, fontSize: 30, color: C.kuning}}>{ket}:</div>
        <div style={pil(terang > 0.5, C.kuning)}>{kiri}</div>
        <div style={pil(terang <= 0.5, C.redup)}>{kanan}</div>
      </div>
    </Jendela>
    <Kabel t={t} y={WY + WH + 6} h={28} d={6} />
    <Kaca k="a" mulai={13.0} lf={lf} />
    <Kr t={t} baris={[{x: KLIP, w: C.kuning}]} />
  </AbsoluteFill>;
};

// 6 hasil: klip B (pemain diam di gelap, diperlambat 0,7x), kaca pembesar kecil, kutipan diketik
const RATE6 = 0.7;
const S6: React.FC<SP> = ({t, lf}) => {
  const kata = SL[5].teks[1].split(' ');
  const muncul = pr(t, 40, 100, lin) * kata.length;
  const lirik = pr(t, 20, 34);
  return <AbsoluteFill>
    <Judul t={t} text={SL[5].teks[0]} br={[2, 4]} kw={['MEMBANTU']} size={66} y={200} />
    <Jendela>
      <Vid k="b" mulai={57.4} rate={RATE6} />
      <LabelKlip />
      <Sorot t={t} />
      <div style={{position: 'absolute', left: GWX - 150, top: 392, opacity: lirik, transform: `scale(${0.6 + 0.4 * lirik})`, transformOrigin: '100% 100%'}}>
        <svg width={86} height={52} viewBox="0 0 86 52"><path d="M4 26 C20 4 66 4 82 26 C66 48 20 48 4 26 Z" fill="rgba(17,19,26,0.88)" stroke={C.kuning} strokeWidth={5} /><circle cx={43} cy={26} r={11} fill={C.kuning} /><circle cx={43} cy={26} r={4.5} fill={C.gelap} /></svg>
      </div>
      <Kaca k="b" mulai={57.4} lf={lf} x={0} y={408} w={330} h={110} zoom={3} border={false} rate={RATE6} />
    </Jendela>
    <Rise t={t} d={34} dy={40} o0={0} style={{position: 'absolute', left: 72, top: 1135, width: 930, height: 190, boxSizing: 'content-box', background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 24}}>
      <div style={{position: 'absolute', left: 34, top: 14, width: 862, fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '60px', color: C.krem, textWrap: 'balance' as any}}>
        {kata.map((x, i) => <span key={i} style={{opacity: 0.12 + 0.88 * Math.max(0, Math.min(1, muncul - i))}}>{x}{' '}</span>)}
      </div>
      <div style={{position: 'absolute', left: 34, bottom: 16, fontFamily: M, fontWeight: 700, fontSize: 28, color: C.kuning}}>{SL[5].teks[2]}</div>
    </Rise>
    <Kr t={t} baris={[{x: KLIP, w: C.kuning}, {x: SL[5].sumber}]} />
  </AbsoluteFill>;
};

// 7 versi kamu: simulasi buatan sendiri (cahaya, siluet pemain, meter 0-100, ikon)
const campur = (a: number[], b: number[], v: number) => `rgb(${Math.round(a[0] + (b[0] - a[0]) * v)}, ${Math.round(a[1] + (b[1] - a[1]) * v)}, ${Math.round(a[2] + (b[2] - a[2]) * v)})`;
const S7: React.FC<SP> = ({t, n}) => {
  const p = Math.max(0, Math.min(1, t / Math.max(1, n - 30)));
  const px = interpolate(p, [0, 0.08, 0.34, 0.5, 0.68, 0.78, 1], [110, 110, 465, 465, 760, 760, 465], {...clamp, easing: inout});
  const v = Math.exp(-(((px - 465) / 135) ** 2));
  const lihat = v > 0.55;
  const SW = 930;
  const SH = 422;
  const lebarBar = 560;
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 196, fontFamily: J, fontWeight: 800, fontSize: 96, lineHeight: '104px', color: C.kuning, whiteSpace: 'nowrap'}}>{SL[6].teks[0].split(' ').slice(0, 2).join(' ')}</Rise>
    <Rise t={t} d={6} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 310, width: 936, fontFamily: J, fontWeight: 800, fontSize: 42, lineHeight: '52px', color: C.krem}}>{SL[6].teks[0].split(' ').slice(2).join(' ')}</Rise>
    <Rise t={t} d={14} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 424, padding: '8px 26px', background: C.kuning, borderRadius: 40, fontFamily: J, fontWeight: 800, fontSize: 34, lineHeight: '44px', color: C.gelap}}>{SL[6].teks[1]}</Rise>
    <Rise t={t} d={10} dy={50} o0={0}>
      <Node x={72} y={WY + 20} w={930} h={480} head={C.pink}>
        <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{position: 'absolute', left: 0, top: 0}}>
          <defs>
            <linearGradient id="kerucut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC93C" stopOpacity="0.55" /><stop offset="1" stopColor="#FFC93C" stopOpacity="0.07" /></linearGradient>
            <radialGradient id="kolam" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFC93C" stopOpacity="0.55" /><stop offset="1" stopColor="#FFC93C" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width={SW} height={SH} fill="#0C0E14" />
          <rect y={336} width={SW} height={86} fill="#171B26" />
          <line x1={0} x2={SW} y1={336} y2={336} stroke={C.garis} strokeWidth={4} />
          <polygon points="437,54 493,54 700,336 230,336" fill="url(#kerucut)" />
          <ellipse cx={465} cy={340} rx={235} ry={30} fill="url(#kolam)" />
          <line x1={465} x2={465} y1={0} y2={34} stroke={C.garis} strokeWidth={5} />
          <path d="M440 56 L450 34 H480 L490 56 Z" fill="#3A4054" /><circle cx={465} cy={60} r={13} fill="#FFE7A0" />
          <g transform="translate(822 336)">
            <path d="M-26 0 C-28 -64 -18 -102 0 -110 C18 -102 28 -64 26 0 Z" fill="#06070B" stroke="#262C3C" strokeWidth={3} />
            <circle cx={0} cy={-122} r={19} fill="#06070B" stroke="#262C3C" strokeWidth={3} />
            <path d="M-23 -128 H23 V-134 C16 -146 -16 -146 -23 -134 Z" fill="#262C3C" />
          </g>
          <g transform="translate(822 168)" opacity={lihat ? 1 : 0.35}>
            <path d="M-30 0 C-14 -18 14 -18 30 0 C14 18 -14 18 -30 0 Z" fill={lihat ? C.pink : '#262C3C'} />
            <circle cx={0} cy={0} r={8} fill={C.gelap} />
          </g>
          <g transform={`translate(${px} 336)`}>
            <path d="M-24 0 C-26 -62 -16 -100 0 -108 C16 -100 26 -62 24 0 Z" fill={campur([11, 13, 18], [201, 162, 78], v)} stroke={campur([42, 48, 64], [255, 231, 160], v)} strokeWidth={3} />
            <circle cx={0} cy={-119} r={18} fill={campur([11, 13, 18], [201, 162, 78], v)} stroke={campur([42, 48, 64], [255, 231, 160], v)} strokeWidth={3} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 14, top: 14, padding: '6px 14px', background: 'rgba(17,19,26,0.88)', borderRadius: 10, fontFamily: M, fontWeight: 700, fontSize: 30, color: C.krem}}>{SL[6].teks[3]}</div>
      </Node>
    </Rise>
    <Rise t={t} d={26} dy={40} o0={0} style={{position: 'absolute', left: 72, top: 1050, width: 930, height: 190, boxSizing: 'content-box', background: C.node, border: `3px solid ${lihat ? C.kuning : C.garis}`, borderRadius: 24, boxShadow: lihat ? '0 0 40px rgba(255,201,60,0.35)' : 'none'}}>
      <div style={{position: 'absolute', left: 30, top: 44, width: 170, height: 72, borderRadius: 14, background: '#2A1F14', border: '4px solid #6E4B2A', boxSizing: 'border-box', padding: 6}}>
        <div style={{width: '100%', height: '100%', borderRadius: 7, background: campur([45, 74, 47], [255, 246, 201], v), boxShadow: `0 0 ${Math.round(40 * v)}px rgba(255,236,160,${0.75 * v})`}} />
      </div>
      <div style={{position: 'absolute', left: 230, top: 62, width: lebarBar, height: 36, borderRadius: 18, background: C.garis, overflow: 'hidden'}}>
        <div style={{width: lebarBar * v, height: 36, background: C.kuning}} />
      </div>
      <div style={{position: 'absolute', right: 26, top: 34, width: 120, textAlign: 'right', fontFamily: M, fontWeight: 700, fontSize: 60, lineHeight: '84px', color: C.kuning}}>{Math.round(v * 100)}</div>
      <div style={{position: 'absolute', left: 230, top: 124, fontFamily: M, fontWeight: 700, fontSize: 28, color: C.krem}}>{SL[6].teks[2]}</div>
    </Rise>
    <Kr t={t} baris={[{x: SL[6].sumber}]} />
  </AbsoluteFill>;
};

// 8 penutup: simpan, follow, repost + lockup late30, kredit lengkap
const Tandai: React.FC<{s?: number}> = ({s = 1}) => (
  <svg width={80 * s} height={96 * s} viewBox="0 0 80 96"><path d="M10 6 H70 V90 L40 66 L10 90 Z" fill={C.kuning} stroke={C.gelap} strokeWidth={5} strokeLinejoin="round" /></svg>
);
const S8: React.FC<SP> = ({t}) => {
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  const wS = SL[7].teks[0].split(' ');
  const [s1, s2] = [wS.slice(0, 3).join(' '), wS.slice(3).join(' ')];
  const wC = SL[7].teks[1].split(' ');
  const baris = [wC.slice(0, 2), wC.slice(2, 4), wC.slice(4, 7), wC.slice(7)];
  return <AbsoluteFill>
    <Rise t={t} d={2} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 196, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: C.kuning, whiteSpace: 'nowrap'}}>{s1}</Rise>
    <Rise t={t} d={6} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 266, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '72px', color: C.kuning, whiteSpace: 'nowrap'}}>{s2}</Rise>
    <div style={{position: 'absolute', left: 760, top: 200 + Math.sin(t / 9) * 6, transform: `scale(${sp(t, 10, 16) * denyut})`, transformOrigin: 'top left'}}><Tandai s={1.5} /></div>
    {baris.map((b, i) => (
      <Rise key={i} t={t} d={14 + i * 5} dy={26} o0={0} style={{position: 'absolute', left: 72, top: 372 + i * 78, fontFamily: J, fontWeight: 800, fontSize: 70, lineHeight: '78px', color: C.krem, whiteSpace: 'nowrap'}}>
        {b.map((x, j) => <span key={j} style={{color: x === 'FOLLOW' || x === 'REPOST' ? C.kuning : C.krem}}>{x}{' '}</span>)}
      </Rise>
    ))}
    <div style={{position: 'absolute', left: 72, top: 700 + Math.sin(t / 9) * 6, transform: `scale(${0.72 * sp(t, 38, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 250, top: 704 + Math.sin(t / 9 + 1.2) * 6, transform: `scale(${0.72 * sp(t, 46, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 860, height: 440, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 50, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={720} />
      </div>
      <Rise t={t} d={34} o0={0} style={{position: 'absolute', left: 120, top: 300, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 52, color: C.gelap}}>{SL[7].teks[2]}</div>
      </Rise>
    </div>
    <Rise t={t} d={40} dy={10} o0={0} style={{position: 'absolute', left: 72, top: 1314, width: 936, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '37px', color: C.redup, textWrap: 'balance' as any}}>
      <div>{SL[7].teks[3]}</div>
      <div style={{color: C.kuning}}>{SL[7].teks[4]}</div>
    </Rise>
  </AbsoluteFill>;
};

const SCENES: React.FC<SP>[] = [S1, S2, S3, S4, S5, S6, S7, S8];

const BgKlip: React.FC<{frame: number; dari: number; ke: number; k: Kode; mulai: number; zoomOut?: boolean; terang?: number}> = ({frame, dari, ke, k, mulai, zoomOut, terang = 1}) => {
  const op = pr(frame, dari - HALF, dari + HALF) * (1 - pr(frame, ke - HALF, ke + HALF));
  if (op <= 0.001) return null;
  const start = dari - HALF;
  const skala = zoomOut ? 1.3 - 0.12 * pr(frame, dari, dari + 110, inout) : 1.08;
  return <AbsoluteFill style={{opacity: op}}>
    <Sequence from={start} durationInFrames={Math.max(1, ke + HALF - start)} layout="none">
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <div style={{width: 1080, height: 1920, transform: `scale(${skala})`}}><Vid k={k} mulai={mulai} w={1080} h={1920} style={{filter: `blur(9px) brightness(${terang})`}} /></div>
      </AbsoluteFill>
    </Sequence>
    <AbsoluteFill style={{background: 'rgba(17,19,26,0.76)'}} />
  </AbsoluteFill>;
};

export const VideoT49v2: React.FC<Props> = ({vo, voVolume = 1, caption}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const B = batas(cap);
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    <BgKlip frame={frame} dari={B[2]} ke={B[3]} k="b" mulai={57.4} terang={1.9} />
    <BgKlip frame={frame} dari={B[7]} ke={99999} k="e" mulai={18.2} zoomOut terang={1.3} />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === 7 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <SceneWrap i={i} dur={dur} from={from}><S t={frame - B[i]} lf={frame - from} n={dur} /></SceneWrap>
      </Sequence>;
    })}
    <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', opacity: 1 - pr(frame, B[7] - 4, B[7] + 6)}}>
      {B.map((_, i) => <React.Fragment key={i}>
        <div style={{width: i === aktif ? 22 : 14, height: i === aktif ? 22 : 14, borderRadius: 12, background: i === aktif ? C.kuning : C.garis}} />
        {i < 7 && <div style={{width: 28, height: 4, background: i < aktif ? C.kuning : C.garis}} />}
      </React.Fragment>)}
    </div>
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const nextA = i + 1 < cap.length ? Math.floor(cap[i + 1].mulai * 30) : 99999;
      const z = Math.min(Math.ceil(c.akhir * 30), nextA - 2);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap2 text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
