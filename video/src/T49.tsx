import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Kw, Lockup, M, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-49 REELS late30_studio: mekanik "light gem" (Thief), 9:16, 30 fps, sistem desain "Graph" (sama T-40).
 * Semua gambar buatan sendiri: permata, penjaga, dan pemain digambar ulang dari nol. Bukan art, logo, atau screenshot Thief.
 * Angka 0-100 di adegan 6 adalah saran dan diberi label. Ilustrasi mekanik diberi label "bukan cara kerja asli".
 * Waktu adegan dari kata audio (mulai kalimat - 6 frame).
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voVolume?: number; caption?: Kalimat[] | string; naskah?: string; layar?: string[][]};

const MULAI_DTK = [0, 4.0, 7.8, 13.5, 22.4, 26.6, 35.6];
const B = MULAI_DTK.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));

const LABEL_ILUS = 'Ilustrasi buatan sendiri, bukan layar Thief';
const LABEL_MEKANIK = 'Ilustrasi mekanik, bukan cara kerja asli game';

const Lb: React.FC<{t: number; d: number; y: number; warna?: string; size?: number; children: React.ReactNode}> = ({t, d, y, warna = C.krem, size = 28, children}) => (
  <Rise t={t} d={d} dy={16} o0={0} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: size, lineHeight: `${Math.round(size * 1.36)}px`, color: warna}}>{children}</Rise>
);

const Cap2: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(17,19,26,0.9)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

// Permata buatan sendiri: nyala 0..1 mengatur kecerahan.
const PermataG: React.FC<{x: number; y: number; s: number; nyala: number}> = ({x, y, s, nyala}) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <polygon points="0,-50 45,-14 0,46 -45,-14" fill={C.kuning} opacity={0.2 + 0.8 * nyala} stroke={C.gelap} strokeWidth={3} />
    <polygon points="0,-30 25,-12 0,18 -25,-12" fill={C.pink} opacity={0.1 + 0.9 * nyala} />
    <line x1={-45} y1={-14} x2={45} y2={-14} stroke={C.gelap} strokeWidth={3} opacity={0.6} />
  </g>
);

// Pemain buatan sendiri (kotak merah muda dengan dua mata dan dua kaki).
const PemainG: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <rect x={-24} y={-48} width={48} height={48} rx={10} fill={C.pink} />
    <rect x={-14} y={-38} width={8} height={10} fill={C.gelap} />
    <rect x={6} y={-38} width={8} height={10} fill={C.gelap} />
    <rect x={-20} y={0} width={14} height={36} fill={C.krem} />
    <rect x={6} y={0} width={14} height={36} fill={C.krem} />
  </g>
);

// Penjaga buatan sendiri: kepalanya berputar ke arah pemain.
const PenjagaG: React.FC<{x: number; y: number; putar: number}> = ({x, y, putar}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-40} y={-10} width={80} height={130} rx={14} fill={C.node} stroke={C.garis} strokeWidth={4} />
    <g transform={`rotate(${putar}, 0, -10)`}>
      <rect x={-34} y={-90} width={68} height={70} rx={16} fill={C.kuning} />
      <rect x={-18} y={-66} width={36} height={12} fill={C.gelap} />
    </g>
  </g>
);

// Kotak panggung: zona terang (kiri) dan bayangan (kanan), dengan pemain yang berjalan.
const Panggung: React.FC<{t: number; px: number; w: number; h: number}> = ({t, px, w, h}) => {
  const vis = interpolate(px, [380, 420], [1, 0.15], clamp);
  return <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{display: 'block'}}>
    <rect x={0} y={0} width={400} height={h} fill="#3A3F55" />
    <rect x={400} y={0} width={w - 400} height={h} fill="#15171F" />
    <rect x={0} y={h - 80} width={w} height={80} fill={C.garis} />
    <PermataG x={w - 120} y={110} s={1.1} nyala={vis} />
    <PemainG x={px} y={h - 80} s={1.4} />
    <text x={20} y={h - 96} fontFamily={M} fontWeight={700} fontSize={28} fill={C.krem}>terang: kelihatan</text>
    <text x={420} y={h - 96} fontFamily={M} fontWeight={700} fontSize={28} fill={C.redup}>bayangan: ngumpet</text>
  </svg>;
};

// ---------- adegan ----------
const S1: React.FC<{t: number}> = ({t}) => {
  const nyala = pr(t, 4, 60);
  return <AbsoluteFill>
    {['PERMATA KECIL INI', 'NUNJUKIN SEBERAPA', 'BAGUS KAMU NGUMPET'].map((b, i) => (
      <Rise key={i} t={t} d={i * 4} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 215 + i * 84, fontFamily: J, fontWeight: 800, fontSize: 74, lineHeight: '82px', color: C.krem, whiteSpace: 'nowrap'}}>{i === 2 ? <>BAGUS KAMU <Kw>NGUMPET</Kw></> : b}</Rise>
    ))}
    <svg width={1080} height={820} style={{position: 'absolute', left: 0, top: 520}}>
      <rect x={0} y={0} width={1080} height={820} fill="#11131A" />
      <line x1={0} y1={700} x2={1080} y2={700} stroke={C.garis} strokeWidth={6} />
      <PermataG x={540} y={380} s={3.6} nyala={0.2 + 0.8 * nyala} />
    </svg>
    <Lb t={t} d={8} y={1290}>{LABEL_ILUS}</Lb>
  </AbsoluteFill>;
};

const S2: React.FC<{t: number}> = ({t}) => {
  const putar = interpolate(t, [16, 44], [0, -22], {...clamp, easing: inout});
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '84px', color: C.krem, whiteSpace: 'nowrap'}}>KENAPA BISA <Kw>KETAHUAN?</Kw></Rise>
    <svg width={1080} height={760} style={{position: 'absolute', left: 0, top: 440}}>
      <rect x={0} y={0} width={1080} height={760} fill="#11131A" />
      <line x1={0} y1={600} x2={1080} y2={600} stroke={C.garis} strokeWidth={6} />
      <PemainG x={260} y={600} s={2.2} />
      <PenjagaG x={800} y={600} putar={putar} />
    </svg>
    <Lb t={t} d={8} y={1290}>{LABEL_ILUS}</Lb>
  </AbsoluteFill>;
};

const S3: React.FC<{t: number}> = ({t}) => {
  const px = 120 + 640 * pr(t, 8, 80, inout);
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '68px', color: C.krem}}>Di Thief, ikon ini berubah <Kw>terang atau redup</Kw> sesuai seberapa kelihatan kamu</Rise>
    <div style={{position: 'absolute', left: 72, top: 560, width: 868, height: 640, borderRadius: 24, overflow: 'hidden', border: `3px solid ${C.garis}`, opacity: pr(t, 2, 12)}}>
      <Panggung t={t} px={px} w={862} h={634} />
    </div>
    <Lb t={t} d={8} y={1240}>{LABEL_MEKANIK}</Lb>
    <Lb t={t} d={12} y={1290}>{LABEL_ILUS}</Lb>
  </AbsoluteFill>;
};

const S4: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 52, lineHeight: '62px', color: C.krem}}>Menurut Game Developer, <Kw>Paul Neurath</Kw>, pendiri Looking Glass Studios</Rise>
    <Rise t={t} d={10} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 470, width: 868, boxSizing: 'border-box', padding: '28px 32px', background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 22, fontFamily: J, fontWeight: 700, fontSize: 46, lineHeight: '58px', color: C.krem}}>
      Sinyal yang diterima pemain itu membingungkan.
      <div style={{marginTop: 14, fontFamily: M, fontWeight: 700, fontSize: 26, color: C.kuning}}>(terjemahan dari artikel ini)</div>
    </Rise>
    <Rise t={t} d={24} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 900, width: 868, fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '52px', color: C.krem}}>
      <svg width={120} height={96} style={{display: 'inline-block', verticalAlign: 'middle', marginRight: 18}}>
        <path d="M10 48 Q30 20 50 48 T90 48" fill="none" stroke={C.kuning} strokeWidth={6} strokeLinecap="round" />
        <path d="M10 70 Q30 44 50 70 T90 70" fill="none" stroke={C.pink} strokeWidth={6} strokeLinecap="round" />
      </svg>
      Ikon juga punya bagian suara. Artikelnya belum ngejelasin detailnya.
    </Rise>
    <Lb t={t} d={30} y={1200}>{LABEL_ILUS}</Lb>
    <Lb t={t} d={34} y={1250} warna={C.kuning}>{KREDIT}</Lb>
  </AbsoluteFill>
);
const KREDIT = 'Sumber: Game Developer, 27 Feb 2018, Chris Kerr';

const S5: React.FC<{t: number}> = ({t}) => {
  const kilau = pr(t, 40, 70);
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 64, lineHeight: '74px', color: C.krem}}>Dari artikelnya, kamu bisa tau <Kw>sekilas</Kw></Rise>
    <svg width={1080} height={820} style={{position: 'absolute', left: 0, top: 520}}>
      <rect x={0} y={0} width={1080} height={820} fill="#11131A" />
      <line x1={0} y1={700} x2={1080} y2={700} stroke={C.garis} strokeWidth={6} />
      <circle cx={820} cy={180} r={60 + 80 * kilau} fill="none" stroke={C.kuning} strokeWidth={5} opacity={1 - kilau} />
      <PermataG x={820} y={180} s={1.6} nyala={0.15} />
      <PemainG x={560} y={700} s={2.2} />
    </svg>
    <Lb t={t} d={8} y={1290}>{LABEL_MEKANIK}</Lb>
  </AbsoluteFill>;
};

const S6: React.FC<{t: number}> = ({t}) => {
  const nilai = interpolate(t, [10, 90], [20, 100], {...clamp, easing: inout});
  const lebar = 868;
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 72, lineHeight: '80px', color: C.kuning, whiteSpace: 'nowrap'}}>SARAN, BUKAN FAKTA</Rise>
    <Lb t={t} d={6} y={345} warna={C.krem} size={36}>Satu ikon: seberapa kelihatan pemain</Lb>
    <div style={{position: 'absolute', left: 72, top: 600, width: lebar}}>
      <div style={{position: 'relative', height: 90, borderRadius: 45, background: C.garis}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 90, width: (lebar * nilai) / 100, borderRadius: 45, background: C.kuning}} />
        <div style={{position: 'absolute', left: Math.min(lebar - 60, Math.max(0, (lebar * nilai) / 100 - 30)), top: -30, width: 60, height: 150, borderRadius: 14, background: C.pink, border: `4px solid ${C.gelap}`}} />
      </div>
      <div style={{position: 'relative', height: 60, marginTop: 40, fontFamily: M, fontWeight: 700, fontSize: 40, color: C.krem}}>
        <span style={{position: 'absolute', left: 0}}>0</span>
        <span style={{position: 'absolute', right: 0}}>100</span>
      </div>
      <div style={{position: 'absolute', left: Math.min(lebar - 120, Math.max(0, (lebar * nilai) / 100 - 60)), top: -90, width: 120, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: 44, color: C.kuning}}>{Math.round(nilai)}</div>
    </div>
    <Lb t={t} d={20} y={1000} size={36}>Kalau kamu bikin game yang intinya ngumpet dari musuh</Lb>
    <Lb t={t} d={8} y={1290}>{LABEL_ILUS}</Lb>
  </AbsoluteFill>;
};

const S7: React.FC<{t: number}> = ({t}) => {
  const kilat = (t % 90) / 90;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 150, width: 1080, height: 300, background: C.krem}} />
    <div style={{position: 'absolute', left: 120, top: 190, overflow: 'hidden', opacity: pr(t, 0, 10)}}>
      <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
      <Lockup w={640} />
    </div>
    <Rise t={t} d={6} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 560, width: 868, fontFamily: J, fontWeight: 800, fontSize: 60, lineHeight: '72px', color: C.krem}}>Pernah ngerasa ketahuan padahal <Kw>udah ngumpet?</Kw></Rise>
    <Rise t={t} d={20} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 800, width: 868, fontFamily: J, fontWeight: 800, fontSize: 74, lineHeight: '82px', color: C.krem}}>FOLLOW ATAU <Kw>REPOST</Kw> POSTINGAN INI BIAR YANG LAIN TAU JUGA!</Rise>
    <Lb t={t} d={30} y={1290} warna={C.kuning}>Akun late30_studio</Lb>
    <Lb t={t} d={34} y={1340} warna={C.redup} size={24}>Sumber: Game Developer, 27 Feb 2018. Thief: The Dark Project, Looking Glass Studios, 1998.</Lb>
  </AbsoluteFill>;
};

const SCENES: React.FC<{t: number}>[] = [S1, S2, S3, S4, S5, S6, S7];

export const VideoT49: React.FC<Props> = ({vo, voVolume = 1, caption}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px'}} />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === SCENES.length - 1 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <SceneWrap i={i} dur={dur} from={from}><S t={frame - B[i]} /></SceneWrap>
      </Sequence>;
    })}
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = Math.ceil(c.akhir * 30);
      return <Sequence key={`caption-${i}`} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap2 text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
