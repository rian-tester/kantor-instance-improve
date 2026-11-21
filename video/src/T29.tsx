import React from 'react';
import {AbsoluteFill, Audio, Loop, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, Cap, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-29 REELS late30_studio: 4 trik desain dari mekanik "fix up your house" GTA VI (9:16, 30 fps). Sistem desain "Graph" sama dengan T-19/T-26.
 * KLIP (tanpa suara asli): video/public/t29/ign-fix-house.mp4 (IGN, @IGN, diizinkan owner 20/11). Titik potong (detik) dicek frame:
 *   adegan 1 bor "SCREW" 52,8-55,4 | adegan 2 rumah + teks game 13,2-17,7 | adegan 3 paku pagar "NAIL" 102-106
 *   adegan 4 tangga 66,2-68,3 lalu paku genteng 70-73,1 | adegan 5 menu cat 56,5-59,2. Total klip pihak ketiga ±19 dtk, selalu ada label analisis.
 * Animasi buatan sendiri: papan retak -> satu tombol -> utuh, hadiah satu-satu (adegan 3, 7), centang hadiah (4), kotak warna (5), gembok (6).
 * Waktu adegan dari kalimat caption (mulai - 6 frame). Teks layar dari naskah beku.
 * FRAME HERO: ~ 30 (hook), ~ B[3]+120 (checklist hadiah), ~ B[6]+120 (payoff hadiah muncul).
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar: string[][]};

const IGN = 't29/ign-fix-house.mp4';
const KW = 862;
const KH = 485;

const Klip: React.FC<{dari: number; ke: number; y: number; t: number; label?: string; chip?: string}> = ({dari, ke, y, t, label = 'Klip: IGN', chip}) => {
  const s = Math.round(dari * 30);
  const n = Math.round((ke - dari) * 30);
  return <div style={{position: 'absolute', left: 72, top: y, opacity: pr(t, 0, 8), transform: `translateY(${(1 - sp(t, 0)) * 140}px)`}}>
    <Node x={0} y={0} w={868} h={KH + 58} head={C.pink}>
      <div style={{position: 'relative', width: KW, height: KH, background: '#000'}}>
        <Loop durationInFrames={n}><OffthreadVideo src={staticFile(IGN)} startFrom={s} endAt={s + n} muted style={{width: KW, height: KH, objectFit: 'cover', display: 'block'}} /></Loop>
        <div style={{position: 'absolute', left: 14, bottom: 12, padding: '4px 14px', borderRadius: 10, background: 'rgba(17,19,26,0.85)', color: C.krem, fontFamily: M, fontWeight: 700, fontSize: 34}}>{label}</div>
        {chip && <div style={{position: 'absolute', right: 14, top: 12, padding: '6px 16px', borderRadius: 12, background: C.kuning, color: C.gelap, fontFamily: J, fontWeight: 800, fontSize: 34}}>{chip}</div>}
      </div>
    </Node>
  </div>;
};

const Kursor: React.FC<{x: number; y: number; tekan?: boolean}> = ({x, y, tekan}) => (
  <svg width={60} height={60} viewBox="0 0 60 60" style={{position: 'absolute', left: x, top: y, transform: `scale(${tekan ? 0.85 : 1})`, zIndex: 5}}>
    <polygon points="6,4 6,48 18,38 26,56 34,52 26,34 42,34" fill={C.krem} stroke={C.gelap} strokeWidth={4} strokeLinejoin="round" />
  </svg>
);

const Papan: React.FC<{retak: number; w?: number}> = ({retak, w = 520}) => {
  const g = (i: number) => <g key={i} transform={`translate(${i * (w / 4)} 0)`}>
    <rect x={4} y={0} width={w / 4 - 8} height={150} fill="#9B6A3F" stroke={C.gelap} strokeWidth={5} />
    <line x1={22} x2={w / 4 - 26} y1={40} y2={40} stroke="#7A4B2A" strokeWidth={4} />
    <line x1={22} x2={w / 4 - 26} y1={100} y2={100} stroke="#7A4B2A" strokeWidth={4} />
  </g>;
  return <svg width={w + 20} height={200} viewBox={`-10 -20 ${w + 20} 200`} style={{overflow: 'visible'}}>
    {[0, 1, 2, 3].map(g)}
    <g opacity={retak}>
      <polyline points={`${w * 0.375},-6 ${w * 0.35},50 ${w * 0.4},80 ${w * 0.36},156`} fill="none" stroke={C.gelap} strokeWidth={9} strokeLinejoin="round" />
      <polyline points={`${w * 0.625},-6 ${w * 0.65},40 ${w * 0.6},96 ${w * 0.64},156`} fill="none" stroke={C.gelap} strokeWidth={9} strokeLinejoin="round" />
      <rect x={w * 0.3} y={150} width={w * 0.4} height={20} fill={C.pink} opacity={0} />
    </g>
    <g opacity={1 - retak}>
      <circle cx={w * 0.125} cy={20} r={6} fill={C.kuning} stroke={C.gelap} strokeWidth={3} />
      <circle cx={w * 0.375} cy={20} r={6} fill={C.kuning} stroke={C.gelap} strokeWidth={3} />
      <circle cx={w * 0.625} cy={20} r={6} fill={C.kuning} stroke={C.gelap} strokeWidth={3} />
      <circle cx={w * 0.875} cy={20} r={6} fill={C.kuning} stroke={C.gelap} strokeWidth={3} />
    </g>
  </svg>;
};

const Tombol: React.FC<{tekan: boolean; teks?: string}> = ({tekan, teks = 'TOMBOL AKSI'}) => (
  <div style={{width: 300, height: 100, borderRadius: 50, background: tekan ? C.kuning : C.pink, border: `6px solid ${C.gelap}`, color: C.gelap, fontFamily: J, fontWeight: 800, fontSize: 38, display: 'grid', placeItems: 'center', transform: `translateY(${tekan ? 8 : 0}px) scale(${tekan ? 0.96 : 1})`, boxShadow: tekan ? 'none' : `0 10px 0 ${C.gelap}`}}>{teks}</div>
);

const Hati: React.FC<{s: number; fill?: string}> = ({s, fill = C.pink}) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><path d="M50 88 C10 56 6 30 26 20 C40 14 50 26 50 34 C50 26 60 14 74 20 C94 30 90 56 50 88 Z" fill={fill} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" /></svg>
);
const Rumah: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><rect x={22} y={42} width={56} height={44} fill={C.krem} stroke={C.gelap} strokeWidth={6} /><polygon points="14,46 50,14 86,46" fill={C.kuning} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" /><rect x={44} y={58} width={14} height={28} fill="#7A4B2A" stroke={C.gelap} strokeWidth={4} /></svg>
);
const Kaleng: React.FC<{s: number; warna: string}> = ({s, warna}) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><rect x={22} y={30} width={56} height={56} rx={6} fill={C.krem} stroke={C.gelap} strokeWidth={6} /><rect x={22} y={30} width={56} height={22} rx={6} fill={warna} stroke={C.gelap} strokeWidth={6} /><path d="M30 30 Q50 6 70 30" fill="none" stroke={C.gelap} strokeWidth={6} /></svg>
);

const Judul: React.FC<{t: number; kecil: string; besar: string; warna?: string}> = ({t, kecil, besar, warna = C.kuning}) => (
  <>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 60, lineHeight: '66px', color: C.krem}}>{kecil}</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 280, width: 936, fontFamily: J, fontWeight: 800, fontSize: 84, lineHeight: '90px', color: warna, whiteSpace: 'nowrap'}}>{besar}</Rise>
  </>
);

const S1: React.FC<{t: number; L: string[]}> = ({t}) => {
  const lines: [string, string][] = [['4 TRIK DESAIN GAME', C.krem], ['DARI PERBAIKI RUMAH', C.krem], ['GTA 6', C.kuning]];
  return <AbsoluteFill>
    {lines.map(([b, c], i) => <Rise key={i} t={t} d={i * 4} dy={34} o0={1} style={{position: 'absolute', left: 72, top: 215 + i * 92, fontFamily: J, fontWeight: 800, fontSize: i === 2 ? 110 : 70, lineHeight: '92px', color: c, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <Klip dari={52.8} ke={55.4} y={560} t={t} chip="SCREW + trigger kanan" />
    <div style={{position: 'absolute', left: 72, top: 1190, display: 'flex', gap: 22}}>
      {[1, 2, 3, 4].map((n) => <div key={n} style={{width: 190, height: 110, borderRadius: 20, background: C.node, border: `3px solid ${C.garis}`, display: 'grid', placeItems: 'center', fontFamily: J, fontWeight: 800, fontSize: 56, color: C.kuning, opacity: pr(t, 30 + n * 8, 40 + n * 8), transform: `scale(${sp(t, 30 + n * 8, 14)})`}}>{n}</div>)}
    </div>
    <Rise t={t} d={20} style={{position: 'absolute', left: 72, top: 1340, width: 868, fontFamily: M, fontWeight: 700, fontSize: 38, lineHeight: '48px', color: C.krem}}>pembacaan late30, bukan klaim Rockstar</Rise>
  </AbsoluteFill>;
};

const S2: React.FC<{t: number; L: string[]}> = ({t}) => {
  const heart = sp(t, 170, 12);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 50, color: C.krem}}>MENURUT IGN, RUMAH AWAL =</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 285, fontFamily: J, fontWeight: 800, fontSize: 100, color: C.kuning, whiteSpace: 'nowrap'}}>FIXER-UPPER</Rise>
    <Klip dari={13.2} ke={17.7} y={450} t={t} />
    <Rise t={t} d={50} style={{position: 'absolute', left: 72, top: 1050, width: 868, fontFamily: J, fontWeight: 700, fontSize: 46, lineHeight: '58px', color: C.krem}}><Kw>fixer-upper</Kw> = rumah yang butuh dibenahi</Rise>
    <div style={{position: 'absolute', left: 72, top: 1210, width: 868, opacity: pr(t, 160, 172), transform: `translateX(${(1 - sp(t, 160)) * 300}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 28px', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 24}}>
        <div style={{transform: `scale(${heart})`}}><Hati s={110} /></div>
        <div style={{fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: C.krem}}>Menurut IGN: Lucia (tokoh di game) senang kalau rumah dibenahi</div>
      </div>
    </div>
  </AbsoluteFill>;
};

const S3: React.FC<{t: number; L: string[]}> = ({t}) => {
  const tekan = t >= 52 && t < 64;
  const retak = 1 - pr(t, 56, 64);
  const cek = pr(t, 66, 80);
  const kx = interpolate(t, [20, 46], [700, 300], clamp);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 60, color: C.krem}}>TRIK 1</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 285, fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '78px', color: C.kuning, whiteSpace: 'nowrap'}}>SATU AKSI, SATU TOMBOL</Rise>
    <Klip dari={102} ke={106} y={410} t={t} chip="NAIL + trigger kanan" />
    <div style={{position: 'absolute', left: 72, top: 1010, opacity: pr(t, 14, 26)}}>
      <Node x={0} y={0} w={868} h={400} head={C.pink}>
        <div style={{position: 'relative', height: 340}}>
          <div style={{position: 'absolute', left: 60, top: 40}}><Papan retak={retak} /></div>
          <div style={{position: 'absolute', left: 60, top: 205}}><Tombol tekan={tekan} /></div>
          <Kursor x={kx} y={tekan ? 272 : 264} tekan={tekan} />
          <svg width={110} height={110} style={{position: 'absolute', right: 40, top: 200, opacity: cek}}><circle cx={55} cy={55} r={48} fill={C.kuning} stroke={C.gelap} strokeWidth={6} /><path d="M30 58 L48 76 L82 36" fill="none" stroke={C.gelap} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{position: 'absolute', right: 28, top: 6, fontFamily: M, fontWeight: 700, fontSize: 36, color: C.krem}}>ilustrasi</div>
        </div>
      </Node>
    </div>
    <Rise t={t} d={30} style={{position: 'absolute', left: 72, top: 1440, width: 868, fontFamily: J, fontWeight: 700, fontSize: 38, color: C.krem}}>Hasilnya langsung terlihat</Rise>
  </AbsoluteFill>;
};

const S4: React.FC<{t: number; L: string[]}> = ({t}) => {
  const item = (i: number, ikon: React.ReactNode, teks: string) => {
    const d = [70, 110, 146][i];
    const cek = pr(t, d + 12, d + 26);
    return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '16px 24px', marginBottom: 20, background: C.node, border: `3px solid ${cek > 0.5 ? C.kuning : C.garis}`, borderRadius: 22, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 400}px)`}}>
      {ikon}
      <div style={{flex: 1, fontFamily: J, fontWeight: 800, fontSize: 44, color: C.krem}}>{teks}</div>
      <svg width={64} height={64}><circle cx={32} cy={32} r={28} fill={cek > 0.5 ? C.kuning : 'transparent'} stroke={C.krem} strokeWidth={5} /><path d="M17 33 L28 44 L47 21" fill="none" stroke={C.gelap} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - cek)} /></svg>
    </div>;
  };
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 60, color: C.krem}}>TRIK 2</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 285, fontFamily: J, fontWeight: 800, fontSize: 54, lineHeight: '74px', color: C.kuning, whiteSpace: 'nowrap'}}>HADIAH BEDA TIAP LANGKAH</Rise>
    <Sequence from={0} durationInFrames={46} layout="none"><Klip dari={66.2} ke={68.3} y={400} t={t} chip="langkah: tangga atap" /></Sequence>
    <Sequence from={46} durationInFrames={500} layout="none"><Klip dari={70} ke={73.1} y={400} t={t - 46 + 8} chip="langkah: paku genteng" /></Sequence>
    <div style={{position: 'absolute', left: 72, top: 995, width: 868}}>
      {item(0, <Hati s={80} />, 'Hubungan dengan Lucia')}
      {item(1, <Kaleng s={80} warna="#4B6A8C" />, 'Warna kamar')}
      {item(2, <Rumah s={80} />, 'Rumah makin rapi')}
    </div>
    <Rise t={t} d={150} style={{position: 'absolute', left: 72, top: 1418, width: 868, fontFamily: M, fontWeight: 700, fontSize: 32, color: C.krem}}>contoh hadiah: pembacaan late30</Rise>
  </AbsoluteFill>;
};

const S5: React.FC<{t: number; L: string[]}> = ({t}) => {
  const pilih = pr(t, 84, 94);
  const kursor = interpolate(t, [58, 82], [700, 420], clamp);
  const warna = pilih > 0.5 ? '#F4B8A0' : '#4B6A8C';
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 60, color: C.krem}}>TRIK 3</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 285, fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '74px', color: C.kuning, whiteSpace: 'nowrap'}}>PILIHAN KECIL YANG BERMAKNA</Rise>
    <Klip dari={56.5} ke={59.2} y={400} t={t} chip="pilih warna, lalu mengecat" />
    <div style={{position: 'absolute', left: 72, top: 1000, opacity: pr(t, 40, 52)}}>
      <Node x={0} y={0} w={868} h={380} head={C.pink}>
        <div style={{position: 'relative', height: 320}}>
          <div style={{position: 'absolute', left: 36, top: 36, display: 'flex', gap: 24}}>
            {[['#4B6A8C', 'Stormy Blue'], ['#F4B8A0', 'Pastel Peach']].map(([c, n], i) => <div key={i} style={{width: 220, height: 200, borderRadius: 20, background: c, border: `${(i === 1) === (pilih > 0.5) ? 8 : 3}px solid ${(i === 1) === (pilih > 0.5) ? C.kuning : C.gelap}`, display: 'flex', alignItems: 'flex-end', padding: 12, fontFamily: J, fontWeight: 800, fontSize: 28, color: i === 0 ? C.krem : C.gelap}}>{n}</div>)}
          </div>
          <svg width={300} height={240} viewBox="0 0 300 240" style={{position: 'absolute', right: 26, top: 40}}>
            <polygon points="20,40 150,10 280,40 280,200 150,230 20,200" fill={warna} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" />
            <rect x={70} y={130} width={120} height={50} fill={C.krem} stroke={C.gelap} strokeWidth={5} />
          </svg>
          <Kursor x={kursor} y={90} tekan={t >= 82 && t < 92} />
        </div>
      </Node>
    </div>
    <Rise t={t} d={50} style={{position: 'absolute', left: 72, top: 1420, width: 868, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.krem}}>Kamu yang pilih warna cat, kamar terasa punya kamu</Rise>
  </AbsoluteFill>;
};

const S6: React.FC<{t: number; L: string[]}> = ({t}) => {
  const sisa = Math.max(0, 10 - Math.floor(interpolate(t, [40, 130], [0, 10], clamp)));
  const geser = pr(t, 40, 130, inout);
  const kunci = pr(t, 128, 140);
  const stempel = sp(t, 142, 12);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 60, color: C.krem}}>TRIK 4</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 285, fontFamily: J, fontWeight: 800, fontSize: 90, color: C.kuning, whiteSpace: 'nowrap'}}>DEADLINE LUNAK</Rise>
    <Rise t={t} d={12} style={{position: 'absolute', left: 72, top: 400, width: 868, fontFamily: J, fontWeight: 700, fontSize: 46, color: C.krem}}><Kw>Deadline</Kw> = batas waktu</Rise>
    <div style={{position: 'absolute', left: 72, top: 520, opacity: pr(t, 8, 20), transform: `translateY(${(1 - sp(t, 6)) * 160}px)`}}>
      <Node x={0} y={0} w={868} h={640} head={C.pink}>
        <svg width={862} height={580} viewBox="0 0 862 580">
          <rect x={60} y={60} width={300} height={380} fill={C.krem} stroke={C.gelap} strokeWidth={6} />
          <rect x={90} y={90} width={110} height={160} fill="#9B6A3F" stroke={C.gelap} strokeWidth={5} />
          <rect x={220} y={90} width={110} height={160} fill="#9B6A3F" stroke={C.gelap} strokeWidth={5} />
          <polygon points="40,64 210,-10 380,64" fill={C.kuning} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" />
          <g transform={`translate(${520 - geser * 0} ${300})`}>
            <rect x={-10 + geser * 0} y={-120} width={20} height={0} />
          </g>
          <g transform={`translate(${470 + geser * 270} 360)`}>
            <circle cx={0} cy={-60} r={26} fill={C.pink} stroke={C.gelap} strokeWidth={5} />
            <rect x={-30} y={-30} width={60} height={90} rx={14} fill={C.pink} stroke={C.gelap} strokeWidth={5} />
          </g>
          <text x={500} y={120} fontFamily={M} fontWeight={700} fontSize={36} fill={C.krem}>jemput Lucia</text>
          <path d="M470 420 H800" stroke={C.garis} strokeWidth={6} strokeDasharray="14 12" />
          <g transform="translate(210 380)" opacity={kunci}>
            <path d="M-40 -34 V-60 a40 40 0 0 1 80 0 V-34" fill="none" stroke={C.krem} strokeWidth={14} transform={`translate(0 ${(1 - kunci) * -30})`} />
            <rect x={-56} y={-40} width={112} height={86} rx={16} fill={C.kuning} stroke={C.gelap} strokeWidth={6} />
            <circle cx={0} cy={0} r={11} fill={C.gelap} />
          </g>
          <text x={430} y={520} fontFamily={J} fontWeight={800} fontSize={120} fill={C.kuning}>{sisa}</text>
          <text x={650} y={52} fontFamily={M} fontWeight={700} fontSize={36} fill={C.krem}>ilustrasi</text>
        </svg>
        <div style={{position: 'absolute', right: 26, bottom: 24, padding: '8px 22px', border: `7px solid ${C.pink}`, borderRadius: 12, color: C.pink, fontFamily: J, fontWeight: 800, fontSize: 56, transform: `rotate(-8deg) scale(${stempel})`, background: 'rgba(17,19,26,0.9)'}}>TERKUNCI</div>
      </Node>
    </div>
    <Rise t={t} d={60} style={{position: 'absolute', left: 72, top: 1200, width: 868, fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '52px', color: C.krem}}>Menurut IGN: proyek yang belum selesai terkunci begitu pergi jemput Lucia</Rise>
  </AbsoluteFill>;
};

const S7: React.FC<{t: number; L: string[]}> = ({t}) => {
  // waktu dari audio: "benda rusak" t~64, "tekan" t~90, "jadi utuh" t~126, "hadiah" t~159, "satu per satu" t~183-206
  const tekan = t >= 90 && t < 104;
  const retak = 1 - pr(t, 100, 112);
  const goyang = t > 60 && t < 90 ? Math.sin(t * 1.3) * 5 : 0;
  const kx = interpolate(t, [70, 88], [740, 300], clamp);
  const langkah = ['Rusak', 'Satu tombol', 'Utuh', 'Hadiah muncul satu per satu'];
  const aktif = t < 88 ? 0 : t < 122 ? 1 : t < 156 ? 2 : 3;
  const hadiah = (i: number, ikon: React.ReactNode) => {
    const d = 160 + i * 18;
    const denyut = t > d + 14 ? 1 + 0.05 * Math.sin((t - d) / 5) : 1;
    return <div key={i} style={{width: 220, height: 200, borderRadius: 24, background: C.node, border: `3px solid ${C.kuning}`, display: 'grid', placeItems: 'center', opacity: pr(t, d, d + 8), transform: `scale(${sp(t, d, 12) * denyut}) translateY(${(1 - sp(t, d, 12)) * 60}px)`}}>{ikon}</div>;
  };
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 60, color: C.krem}}>DI GAME KECILMU,</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 285, fontFamily: J, fontWeight: 800, fontSize: 110, color: C.kuning, whiteSpace: 'nowrap'}}>TIRU INI</Rise>
    <div style={{position: 'absolute', left: 72, top: 460, display: 'flex', gap: 10, flexWrap: 'wrap', width: 868}}>
      {langkah.map((l, i) => <div key={i} style={{padding: '10px 20px', borderRadius: 14, fontFamily: J, fontWeight: 800, fontSize: 36, background: i === aktif ? C.kuning : C.node, color: i === aktif ? C.gelap : C.redup, border: `3px solid ${i === aktif ? C.gelap : C.garis}`}}>{i + 1}. {l}</div>)}
    </div>
    <div style={{position: 'absolute', left: 72, top: 640, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={520} head={C.pink}>
        <div style={{position: 'relative', height: 460}}>
          <div style={{position: 'absolute', left: 60 + goyang, top: 40}}><Papan retak={retak} /></div>
          <div style={{position: 'absolute', left: 60, top: 300}}><Tombol tekan={tekan} /></div>
          <Kursor x={kx} y={tekan ? 367 : 359} tekan={tekan} />
          <div style={{position: 'absolute', right: 24, top: 6, fontFamily: M, fontWeight: 700, fontSize: 34, color: C.krem}}>bukan kode game asli</div>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1200, display: 'flex', gap: 24}}>
      {hadiah(0, <Hati s={130} />)}
      {hadiah(1, <Kaleng s={130} warna="#F4B8A0" />)}
      {hadiah(2, <Rumah s={130} />)}
    </div>
  </AbsoluteFill>;
};

const S8: React.FC<{t: number; L: string[]}> = ({t}) => {
  const baris = [[<Kw key="a">FOLLOW</Kw>, ' ATAU'], [<Kw key="b">REPOST</Kw>, ' POSTINGAN'], ['INI BIAR YANG'], ['LAIN TAU JUGA!']];
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={6 + i * 5} style={{position: 'absolute', left: 72, top: 230 + i * 86, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '84px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 640, opacity: pr(t, 14, 24)}}>
      <Node x={0} y={0} w={868} h={296} head={C.pink}>
        <div style={{padding: '14px 28px', fontFamily: M, fontWeight: 700, fontSize: 34, lineHeight: '46px', color: C.krem}}>
          <div style={{color: C.kuning}}>KREDIT</div>
          <div>Klip: IGN (YouTube @IGN)</div>
          <div>Game: GTA VI, Rockstar Games</div>
          <div>Empat trik: pembacaan late30</div>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 150, top: 930, transform: `scale(${0.75 * sp(t, 24, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 330, top: 940, transform: `scale(${0.75 * sp(t, 32, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1080, bottom: 0, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 90, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={840} />
      </div>
      <Rise t={t} d={34} style={{position: 'absolute', left: 120, top: 355, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 56, color: C.gelap}}>late30_studio</div>
      </Rise>
    </div>
  </AbsoluteFill>;
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];

export const VideoT29: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const B = SCENES.map((_, i) => (i === 0 ? 0 : Math.max(1, Math.round((cap[i]?.mulai ?? i * 5) * 30) - 6)));
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === 7 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <SceneWrap i={i} dur={dur} from={from}><S t={frame - B[i]} L={layar[i] ?? []} /></SceneWrap>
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
      const z = Math.ceil(c.akhir * 30);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
