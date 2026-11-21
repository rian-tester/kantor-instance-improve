import React from 'react';
import {AbsoluteFill, Audio, Easing, Loop, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';

/*
 * T-19 REELS late30_studio: video-to-game (9:16, 30 fps).
 * KONSEP: sistem desain "Graph" (editor node). Tiap adegan = satu node di graf; pindah adegan = kamera menggeser
 * sepanjang kabel (pan horizontal 14 frame, kisi titik bergeser setengah kecepatan = paralaks). Penutup naik dari bawah
 * (bidang krem, lockup terang). Titik di atas (8 pin) menandai posisi adegan.
 * WARNA: gelap #11131A, krem #F5F2EA, pink #FF3B5C (kepala node), kuning #FFC93C (satu kata kunci per adegan).
 * HURUF: Jakarta (judul, lokal OFL), JetBrains Mono (terminal, label, kredit).
 * HOOK (0-4,3 dtk): judul 3 baris muncul per baris, node berisi hero.gif naik, garis kuning mengitari bingkai, badge play. Tanpa logo.
 * PAYOFF: hero.gif muncul lagi di adegan 6 (hasil akhir agen) dan di penutup bersama ajakan.
 * FRAME HERO: ~ 60 (hook), ~ 880 (tiga hasil agen jadi game), ~ 1230 (penutup).
 * Waktu adegan dari kata.json (detik): kalimat mulai 0,36 / 4,64 / 9,94 / 14,42 / 18,18 / 22,54 / 33,04 / 38,2.
 * Teks layar persis dari naskah beku (props layar). Caption kecil = semua kata VO (props caption).
 */
loadFont({family: 'JBMono', url: staticFile('font/jetbrains-mono-700-latin.woff2'), weight: '700'});
loadFont({family: 'JBMono', url: staticFile('font/jetbrains-mono-500-latin.woff2'), weight: '500'});

export const C = {gelap: '#11131A', krem: '#F5F2EA', pink: '#FF3B5C', kuning: '#FFC93C', node: '#1A1D27', garis: '#3A4054', redup: '#B9B6AD', merah: '#E0203F'};
export const J = 'Jakarta, sans-serif';
export const M = 'JBMono, "DejaVu Sans Mono", monospace';
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const inout = Easing.bezier(0.7, 0, 0.2, 1);
export const pr = (t: number, a: number, b: number, e: (n: number) => number = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
export const sp = (t: number, d = 0, damping = 26) => spring({frame: Math.max(0, t - d), fps: 30, config: {damping, stiffness: 140, mass: 0.8}});

// batas adegan (frame): awal tiap adegan = kalimat mulai - 6
const B = [0, 133, 292, 427, 539, 670, 985, 1140];
export const HALF = 7;

type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[] | string; naskah?: string; layar: string[][]};

export const Rise: React.FC<{t: number; d?: number; dy?: number; o0?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({t, d = 0, dy = 40, o0 = 0.15, style, children}) => {
  const p = pr(t, d, d + 9);
  return <div style={{opacity: interpolate(p, [0, 1], [o0, 1]), transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};

export const Node: React.FC<{x: number; y: number; w: number; h: number; head?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, head = C.pink, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: C.node, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', ...style}}>
    <div style={{height: 52, background: head, position: 'relative'}}>
      <div style={{position: 'absolute', left: 18, top: 12, width: 20, height: 20, borderRadius: 10, background: C.kuning, border: `4px solid ${C.gelap}`}} />
      <div style={{position: 'absolute', right: 18, top: 12, width: 20, height: 20, borderRadius: 10, background: C.kuning, border: `4px solid ${C.gelap}`}} />
    </div>
    <div style={{position: 'relative', height: h - 52 - 6}}>{children}</div>
  </div>
);

const Clip: React.FC<{src: string; frames: number; w: number; h: number}> = ({src, frames, w, h}) => (
  <Loop durationInFrames={frames}><OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block'}} /></Loop>
);
const HERO = 't19/hero.mp4';
const HERO_F = 186;
const POSTER_F = 66;

export const Kw: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.kuning}}>{children}</span>;

// ---------- adegan ----------
const S1: React.FC<{t: number; L: string[]}> = ({t}) => {
  const baris = ['VIDEO GAMEPLAY', 'JADI GAME YANG', 'BISA '];
  const pin = sp(t, 3);
  const keliling = pr(t, 20, 70, Easing.inOut(Easing.quad));
  const per = 2 * (868 + 740);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={i * 4} dy={34} o0={1} style={{position: 'absolute', left: 72, top: 230 + i * 94, fontFamily: J, fontWeight: 800, fontSize: 84, lineHeight: '92px', color: C.krem, whiteSpace: 'nowrap'}}>{b}{i === 2 ? <Kw>DIMAINKAN</Kw> : null}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 640, transform: `translateY(${(1 - pin) * 220}px)`, opacity: pr(t, 0, 6)}}>
      <Node x={0} y={0} w={868} h={700}>
        <Clip src={HERO} frames={HERO_F} w={862} h={640} />
      </Node>
      <svg width={868} height={700} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={1.5} y={1.5} width={865} height={697} rx={24} fill="none" stroke={C.kuning} strokeWidth={6} strokeDasharray={`${per * 0.18} ${per}`} strokeDashoffset={-keliling * per * 1.2} opacity={keliling < 1 ? 1 : 0} />
      </svg>
      <div style={{position: 'absolute', left: 746, top: 80,transform: `scale(${sp(t, 50, 14)})`}}>
        <svg width={96} height={96}><circle cx={48} cy={48} r={44} fill={C.kuning} stroke={C.gelap} strokeWidth={5} /><polygon points="38,28 38,68 70,48" fill={C.gelap} /></svg>
      </div>
    </div>
  </AbsoluteFill>;
};

export const Bintang: React.FC<{s: number; fill: string}> = ({s, fill}) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><polygon points="50,6 63,36 95,39 71,60 78,92 50,75 22,92 29,60 5,39 37,36" fill={fill} stroke={C.gelap} strokeWidth={4} strokeLinejoin="round" /></svg>
);

const S2: React.FC<{t: number; L: string[]}> = ({t}) => {
  const n = Math.round(interpolate(t, [44, 78], [0, 626], {...clamp, easing: Easing.out(Easing.cubic)}));
  const ring = (t - 78) % 50;
  const lines = [0.8, 0.55, 0.7, 0.4];
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 72, top: 230, width: 868, transform: `translateX(${(1 - sp(t, 3)) * 500}px)`}}>
      <Node x={0} y={0} w={868} h={470} head={C.pink}>
        <div style={{padding: '26px 30px', fontFamily: J, color: C.krem}}>
          <div style={{fontWeight: 800, fontSize: 80, lineHeight: '90px', color: C.kuning}}>video-to-game:</div>
          <div style={{fontWeight: 800, fontSize: 60, lineHeight: '70px', marginTop: 6}}>repo GitHub</div>
          <div style={{fontWeight: 800, fontSize: 60, lineHeight: '70px'}}>berlisensi MIT</div>
          <div style={{marginTop: 20}}>{lines.map((w, i) => <div key={i} style={{height: 10, marginTop: 10, borderRadius: 5, background: C.garis, width: `${w * 100 * pr(t, 14 + i * 5, 30 + i * 5)}%`}} />)}</div>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 830, display: 'flex', alignItems: 'center', gap: 30}}>
      <div style={{position: 'relative', transform: `scale(${sp(t, 40, 14)}) rotate(${(1 - sp(t, 40, 14)) * -40}deg)`}}>
        {t > 78 && <div style={{position: 'absolute', left: 95 - ring * 5, top: 95 - ring * 5, width: ring * 10, height: ring * 10, borderRadius: '50%', border: `4px solid ${C.kuning}`, opacity: 1 - ring / 50}} />}
        <Bintang s={190} fill={C.kuning} />
      </div>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 280, color: C.kuning, lineHeight: '280px'}}>{n}</div>
    </div>
    <Rise t={t} d={50} style={{position: 'absolute', left: 72, top: 1190, fontFamily: J, fontWeight: 800, fontSize: 72, color: C.krem}}>bintang di GitHub</Rise>
    <Rise t={t} d={80} style={{position: 'absolute', left: 72, top: 1460, fontFamily: M, fontWeight: 500, fontSize: 30, color: C.redup}}>GitHub, dibaca 17/11/2026</Rise>
  </AbsoluteFill>;
};

const S3: React.FC<{t: number; L: string[]}> = ({t}) => {
  const strike = pr(t, 16, 30);
  const dock = sp(t, 36, 20);
  const lit = pr(t, 52, 62);
  const ring = pr(t, 52, 74);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 230, fontFamily: J, fontWeight: 800, fontSize: 64, color: C.krem}}>Bukan aplikasi, tapi</Rise>
    <Rise t={t} d={5} style={{position: 'absolute', left: 66, top: 290, fontFamily: J, fontWeight: 800, fontSize: 210, lineHeight: '230px', color: C.kuning, letterSpacing: -3}}>SKILL</Rise>
    <Rise t={t} d={10} style={{position: 'absolute', left: 72, top: 535, fontFamily: J, fontWeight: 800, fontSize: 64, color: C.krem}}>untuk agen coding</Rise>
    {/* tile aplikasi dicoret */}
    <div style={{position: 'absolute', left: 72, top: 790, width: 210, height: 210, opacity: interpolate(strike, [0, 1], [1, 0.45])}}>
      <div style={{width: 210, height: 210, borderRadius: 48, background: C.node, border: `4px solid ${C.garis}`, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: 34, boxSizing: 'border-box'}}>
        {[C.pink, C.kuning, C.krem, C.garis].map((c, i) => <div key={i} style={{borderRadius: 14, background: c}} />)}
      </div>
      <svg width={210} height={210} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={20} y1={20} x2={20 + 170 * strike} y2={20 + 170 * strike} stroke={C.pink} strokeWidth={16} strokeLinecap="round" />
        <line x1={190} y1={20} x2={190 - 170 * pr(t, 24, 38)} y2={20 + 170 * pr(t, 24, 38)} stroke={C.pink} strokeWidth={16} strokeLinecap="round" />
      </svg>
    </div>
    {/* node agen coding + modul skill */}
    <div style={{position: 'absolute', left: 340, top: 760, width: 600, height: 400, opacity: pr(t, 6, 16)}}>
      <Node x={0} y={0} w={600} h={400} head={C.pink}>
        <div style={{padding: '30px 34px 0 90px', fontFamily: M, fontWeight: 700, fontSize: 30, color: C.krem}}>
          {[0.9, 0.6, 0.8, 0.45, 0.7].map((w, i) => <div key={i} style={{height: 16, margin: '22px 0', borderRadius: 8, width: `${w * 100 * (1 + 0.06 * Math.sin(t / 8 + i)) * 0.95}%`, background: interpolate(lit, [0, 1], [0, 1]) > 0.5 ? (i % 2 ? C.kuning : C.pink) : C.garis}} />)}
        </div>
      </Node>
      <div style={{position: 'absolute', left: -6, top: 190, width: 26, height: 70, background: C.gelap, border: `4px solid ${C.kuning}`, borderRadius: 8}} />
    </div>
    <div style={{position: 'absolute', left: 340 + 24 - (1 - dock) * 420, top: 910 + (1 - dock) * 230, width: 110, height: 100, opacity: pr(t, 30, 38)}}>
      <svg width={110} height={100}><path d="M0 10 H70 V30 H90 V70 H70 V90 H0 Z" fill={C.kuning} stroke={C.gelap} strokeWidth={5} /></svg>
    </div>
    {ring > 0 && ring < 1 && <div style={{position: 'absolute', left: 340 + 70 - ring * 90, top: 960 - ring * 90, width: ring * 180, height: ring * 180, borderRadius: '50%', border: `5px solid ${C.kuning}`, opacity: 1 - ring}} />}
    <Rise t={t} d={58} style={{position: 'absolute', left: 72, top: 1250, width: 868, fontFamily: J, fontWeight: 700, fontSize: 52, lineHeight: '62px', color: C.krem}}>kemampuan tambahan<br />buat Claude Code</Rise>
  </AbsoluteFill>;
};

const S4: React.FC<{t: number; L: string[]}> = ({t}) => {
  const c1 = ['claude plugin marketplace add', 'lovisdotio/video-to-game'];
  const c2 = ['claude plugin install', 'video-to-game@video-to-game'];
  const tot1 = c1.join('').length;
  const tot2 = c2.join('').length;
  const n1 = Math.floor(interpolate(t, [14, 42], [0, tot1], clamp));
  const n2 = Math.floor(interpolate(t, [54, 88], [0, tot2], clamp));
  const tulis = (c: string[], n: number) => {
    const a = c[0].slice(0, n);
    const b = n > c[0].length ? c[1].slice(0, n - c[0].length) : '';
    return [a, b];
  };
  const [a1, b1] = tulis(c1, n1);
  const [a2, b2] = tulis(c2, n2);
  const caret = Math.floor(t / 8) % 2 === 0;
  const baris = (pref: string, a: string, b: string) => <div style={{marginBottom: 26}}>
    <div style={{minHeight: 56}}><span style={{color: C.pink}}>{pref}</span>{a}</div>
    <div style={{minHeight: 56, paddingLeft: 38}}>{b}</div>
  </div>;
  const aktif2 = n2 > 0;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 230, fontFamily: J, fontWeight: 800, fontSize: 92, lineHeight: '98px', color: C.krem}}><Kw>2</Kw> PERINTAH<br />DI TERMINAL</Rise>
    <Rise t={t} d={5} style={{position: 'absolute', left: 72, top: 440, fontFamily: J, fontWeight: 700, fontSize: 42, color: C.redup}}>untuk Claude Code</Rise>
    <div style={{position: 'absolute', left: 72, top: 540, width: 868, height: 650, opacity: pr(t, 4, 14), transform: `translateY(${(1 - sp(t, 2)) * 120}px)`}}>
      <div style={{width: 868, height: 650, background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.45)'}}>
        <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
          {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
        </div>
        <div style={{padding: '40px 34px', fontFamily: M, fontWeight: 700, fontSize: 41, color: C.krem}}>
          {baris('$ ', a1, b1)}
          {baris('$ ', a2, b2)}
          <div style={{color: C.pink, opacity: caret ? 1 : 0}}>{aktif2 && n2 >= tot2 ? '$ _' : ''}</div>
        </div>
      </div>
    </div>
    <Rise t={t} d={8} style={{position: 'absolute', left: 72, top: 1240, width: 868, fontFamily: J, fontWeight: 700, fontSize: 44, color: C.kuning}}>terminal = tempat ngetik perintah</Rise>
  </AbsoluteFill>;
};

const S5: React.FC<{t: number; L: string[]}> = ({t}) => {
  const key = sp(t, 14, 22);
  const open = pr(t, 40, 54);
  const coins = [0, 1, 2, 3].map((i) => {
    const s = 52 + i * 17;
    const p = pr(t, s, s + 15, Easing.in(Easing.quad));
    return {i, p, vis: t >= s && t < s + 15, tiba: t >= s + 15, kilat: t >= s + 15 && t < s + 23};
  });
  const kilatKunci = coins.some((c) => c.kilat);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 230, fontFamily: J, fontWeight: 800, fontSize: 76, color: C.krem}}>API KEY FAL:</Rise>
    <Rise t={t} d={5} style={{position: 'absolute', left: 72, top: 330, fontFamily: J, fontWeight: 800, fontSize: 100, color: C.kuning, whiteSpace: 'nowrap'}}>ADA BIAYANYA</Rise>
    <div style={{position: 'absolute', left: 72, top: 455, height: 12, width: 780 * pr(t, 14, 30), background: C.pink}} />
    <Rise t={t} d={12} style={{position: 'absolute', left: 72, top: 500, width: 868, fontFamily: J, fontWeight: 600, fontSize: 44, color: C.krem}}>kunci akses layanan pembuat aset</Rise>
    {/* gembok + kunci */}
    <div style={{position: 'absolute', left: 90, top: 850, width: 500, height: 420, transform: 'scale(1.4)', transformOrigin: 'top left'}}>
      <svg width={500} height={420}>
        <path d={`M170 ${150 - open * 50} V${110 - open * 40} a60 60 0 0 1 120 0 V150`} fill="none" stroke={C.krem} strokeWidth={22} strokeLinecap="round" transform={`translate(0 ${-open * 0})`} />
        <rect x={120} y={150} width={220} height={190} rx={26} fill={kilatKunci ? C.kuning : C.pink} stroke={C.gelap} strokeWidth={6} />
        <circle cx={230} cy={226} r={22} fill={C.gelap} />
        <rect x={222} y={236} width={16} height={60} rx={6} fill={C.gelap} />
        <g transform={`translate(${-330 + key * 330 - open * 40} 0)`} opacity={pr(t, 10, 18) * (1 - pr(t, 44, 54))}>
          <circle cx={90} cy={226} r={42} fill="none" stroke={C.kuning} strokeWidth={16} />
          <rect x={130} y={218} width={120} height={16} fill={C.kuning} />
          <rect x={200} y={234} width={14} height={30} fill={C.kuning} />
          <rect x={228} y={234} width={14} height={20} fill={C.kuning} />
        </g>
      </svg>
    </div>
    {/* meter biaya + koin */}
    {coins.map((c) => c.vis && <div key={c.i} style={{position: 'absolute', left: 337, top: 590 + c.p * 440, width: 150, height: 150, borderRadius: 75, background: C.kuning, border: `8px solid ${C.gelap}`, boxSizing: 'border-box', fontFamily: J, fontWeight: 800, fontSize: 96, color: C.gelap, textAlign: 'center', lineHeight: '132px'}}>$</div>)}
    {coins.map((c) => c.tiba && <div key={`p${c.i}`} style={{position: 'absolute', left: 770, top: 1290 - c.i * 62, width: 150, height: 150, borderRadius: 75, background: C.kuning, border: `8px solid ${C.gelap}`, boxSizing: 'border-box', fontFamily: J, fontWeight: 800, fontSize: 96, color: C.gelap, textAlign: 'center', lineHeight: '132px', transform: `scale(${sp(t, 52 + c.i * 17 + 15, 14)})`}}>$</div>)}
  </AbsoluteFill>;
};

const Kubus: React.FC<{t: number; s: number}> = ({t, s}) => {
  const a = t / 30 * 1.4;
  const v: [number, number, number][] = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x, y, z]);
  const p = v.map(([x, y, z]) => {
    const X = x * Math.cos(a) - z * Math.sin(a);
    const Z = x * Math.sin(a) + z * Math.cos(a);
    const Y = y * Math.cos(0.5) - Z * Math.sin(0.5);
    return [(X + Z * 0.3) * s, Y * s] as [number, number];
  });
  const e: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  return <svg width={s * 3} height={s * 3} viewBox={`${-s * 1.5} ${-s * 1.5} ${s * 3} ${s * 3}`}>{e.map(([i, j], k) => <line key={k} x1={p[i][0]} y1={p[i][1]} x2={p[j][0]} y2={p[j][1]} stroke={C.kuning} strokeWidth={5} strokeLinecap="round" />)}</svg>;
};

const S6: React.FC<{t: number; L: string[]}> = ({t}) => {
  const prompt = ['Turn gameplay.mp4 into a', 'playable browser game with', 'the video-to-game skill.'];
  const tot = prompt.join('').length;
  const n = Math.floor(interpolate(t, [10, 82], [0, tot], clamp));
  let sisa = n;
  const tampil = prompt.map((l) => { const s = l.slice(0, Math.max(0, sisa)); sisa -= l.length; return s; });
  const geser = pr(t, 116, 134, inout); // beat B
  const topP = interpolate(geser, [0, 1], [300, 220]);
  const skala = interpolate(geser, [0, 1], [1, 0.62]);
  const caret = Math.floor(t / 8) % 2 === 0;
  const kelA = 1 - pr(t, 116, 128);
  const paket = (i: number) => pr((t + i * 12) % 36, 0, 36, Easing.linear);
  const hasil = [
    {d: 172, x: 72, ikon: 'gambar'}, {d: 207, x: 72 + 299, ikon: 'kubus'}, {d: 243, x: 72 + 598, ikon: 'suara'},
  ];
  const konv = pr(t, 266, 284);
  const strip = (t * 6) % 140;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 72, top: 330, width: 868, height: 340, transform: `translateY(${-geser * 520}px)`, opacity: pr(t, 0, 10) * (1 - geser)}}>
      <Node x={0} y={0} w={868} h={340}>
        <div style={{padding: '14px 30px', fontFamily: M, fontWeight: 700, fontSize: 42, color: C.krem, lineHeight: '58px'}}>
          <div style={{fontSize: 34, color: C.pink, marginBottom: 4}}>contoh prompt:</div>
          {tampil.map((l, i) => <div key={i} style={{minHeight: 58}}>{l}{i === prompt.findIndex((_, k) => k === tampil.findIndex((x) => x.length < prompt[k].length) ) && caret && geser < 0.5 ? '_' : ''}</div>)}
        </div>
      </Node>
    </div>
    {/* beat A */}
    <div style={{opacity: kelA, transform: `translateX(${-(1 - kelA) * 300}px)`}}>
      <Rise t={t} d={88} style={{position: 'absolute', left: 72, top: 720, width: 868, fontFamily: J, fontWeight: 700, fontSize: 48, color: C.krem}}><Kw>prompt</Kw> = perintah tertulis ke agen</Rise>
      <div style={{position: 'absolute', left: 506, top: 800, width: 8, height: 170, background: C.garis}} />
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 498, top: 800 + paket(i) * 150, width: 24, height: 24, borderRadius: 12, background: C.kuning, opacity: t > 60 ? 1 : 0}} />)}
      <Node x={72} y={980} w={868} h={300} head={C.pink}>
        <div style={{display: 'flex', gap: 22, justifyContent: 'center', alignItems: 'center', height: 180}}>
          {[0, 1, 2].map((i) => <div key={i} style={{width: 36, height: 36, borderRadius: 18, background: C.kuning, transform: `scale(${0.6 + 0.4 * Math.abs(Math.sin(t / 7 + i * 0.9))})`}} />)}
        </div>
      </Node>
    </div>
    {/* beat B */}
    {t >= 116 && <>
      <Rise t={t} d={122} style={{position: 'absolute', left: 72, top: 230, width: 868, fontFamily: J, fontWeight: 800, fontSize: 70, lineHeight: '80px', color: C.krem}}>
        Agen membuat<br /><Kw>GAMBAR</Kw>, <Kw>MODEL 3D</Kw>,<br />dan <Kw>SUARA</Kw>
      </Rise>
      {t < 172 && <div style={{position: 'absolute', left: 72, top: 560, width: 868, height: 210, overflow: 'hidden', opacity: pr(t, 128, 138) * (1 - pr(t, 160, 170))}}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <div key={i} style={{position: 'absolute', left: i * 140 - strip, top: 40, width: 120, height: 130, borderRadius: 12, background: C.node, border: `4px solid ${C.garis}`}}><div style={{margin: 14, height: 70, background: i % 3 === 0 ? C.pink : C.garis, borderRadius: 6}} /></div>)}
        <div style={{position: 'absolute', left: 868 * pr((t - 130) % 38, 0, 38, Easing.linear), top: 0, width: 6, height: 210, background: C.kuning}} />
      </div>}
      {hasil.map((h, i) => {
        const p = sp(t, h.d);
        if (t < h.d) return null;
        return <div key={i} style={{position: 'absolute', left: h.x, top: 560, width: 270, height: 280, transform: `scale(${p})`, transformOrigin: 'top center'}}>
          <Node x={0} y={0} w={270} h={280} head={C.pink}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200}}>
              {h.ikon === 'gambar' && <svg width={170} height={150}><rect x={4} y={4} width={162} height={142} rx={14} fill="none" stroke={C.krem} strokeWidth={8} /><circle cx={52} cy={48} r={16} fill={C.kuning} /><polygon points="12,138 66,76 100,112 124,84 160,138" fill={C.pink} /></svg>}
              {h.ikon === 'kubus' && <Kubus t={t} s={44} />}
              {h.ikon === 'suara' && <svg width={170} height={150}>{[0, 1, 2, 3, 4, 5, 6].map((k) => { const hh = 30 + 90 * Math.abs(Math.sin(t / 5 + k * 0.8)); return <rect key={k} x={8 + k * 23} y={75 - hh / 2} width={14} height={hh} rx={6} fill={k % 2 ? C.kuning : C.pink} />; })}</svg>}
            </div>
          </Node>
        </div>;
      })}
      {konv > 0 && <>
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          {[207, 506, 805].map((x, i) => <path key={i} d={`M${x} 840 V885 H506 V1010`} fill="none" stroke={C.kuning} strokeWidth={8} strokeDasharray={420} strokeDashoffset={420 * (1 - konv)} />)}
        </svg>
        <div style={{position: 'absolute', left: 263, top: 1010, width: 486, height: 418, transform: `scale(${sp(t, 276, 16)})`, transformOrigin: 'top center'}}>
          <Node x={0} y={0} w={486} h={418} head={C.kuning}><Clip src={HERO} frames={HERO_F} w={480} h={360} /></Node>
        </div>
      </>}
    </>}
  </AbsoluteFill>;
};

const S7: React.FC<{t: number; L: string[]}> = ({t}) => {
  const n = Math.floor(interpolate(t, [4, 44], [0, 31], clamp));
  const strips = [{f: 't19/skyfarer-poster.mp4', x: 72, d: 14, fr: 8}, {f: 't19/storm-surfer-poster.mp4', x: 180, d: 28, fr: -8}, {f: 't19/paper-dragon-poster.mp4', x: 72, d: 42, fr: 8}];
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 230, lineHeight: '240px', color: C.kuning}}>{n}</div>
    <Rise t={t} d={2} style={{position: 'absolute', left: 390, top: 245, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '64px', color: C.krem}}>GAME CONTOH<br />DI GALERI REPO</Rise>
    <Rise t={t} d={6} style={{position: 'absolute', left: 72, top: 462, fontFamily: M, fontWeight: 500, fontSize: 32, color: C.redup}}>poster dari galeri repo</Rise>
    {strips.map((s, i) => {
      const p = sp(t, s.d);
      return <div key={i} style={{position: 'absolute', left: s.x, top: 520 + i * 232, width: 760, height: 214, transform: `translateX(${(1 - p) * (i === 1 ? -700 : 700)}px)`, opacity: pr(t, s.d, s.d + 6)}}>
        <div style={{width: 760, height: 214, borderRadius: 18, border: `4px solid ${C.garis}`, overflow: 'hidden', background: C.node}}>
          <Clip src={s.f} frames={POSTER_F} w={752} h={206} />
        </div>
      </div>;
    })}
    <div style={{position: 'absolute', left: 72, top: 1236, width: 868, display: 'flex', flexWrap: 'wrap', gap: 10}}>
      {Array.from({length: 31}).map((_, i) => <div key={i} style={{width: 44, height: 44, borderRadius: 8, background: i < n ? (i === n - 1 ? C.krem : C.kuning) : C.garis}} />)}
    </div>
    <Rise t={t} d={8} style={{position: 'absolute', left: 72, top: 1395, width: 868, fontFamily: M, fontWeight: 500, fontSize: 30, lineHeight: '40px', color: C.redup}}>github.com/lovisdotio/video-to-game, MIT, (c)&nbsp;2026&nbsp;Lovis&nbsp;Odin</Rise>
  </AbsoluteFill>;
};

export const Lockup: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={(w * 150) / 560} viewBox="0 0 560 150"><g transform="translate(75 78) scale(1.2)"><polygon fill="#E0203F" points="-43.3,-25 0,0 0,50 -43.3,25" /><polygon fill="#E0203F" points="43.3,-25 43.3,25 0,50 0,0" /><path stroke="#F5F2EA" strokeWidth={2.4} fill="none" d="M-43.3 -25L0 0L43.3 -25M0 0V50" /><polygon points="0,-46 34.64,-26 0,-6 -34.64,-26" fill="none" stroke="#11131A" strokeWidth={10.5} strokeLinejoin="bevel" /><polygon points="0,-46 34.64,-26 0,-6 -34.64,-26" fill="none" stroke="#FFC93C" strokeWidth={6} strokeLinejoin="bevel" /><rect x={-5} y={-51} width={10} height={10} fill="#FFC93C" stroke="#11131A" strokeWidth={2} /><rect x={29.64} y={-31} width={10} height={10} fill="#FFC93C" stroke="#11131A" strokeWidth={2} /><rect x={-5} y={-11} width={10} height={10} fill="#FFC93C" stroke="#11131A" strokeWidth={2} /><rect x={-39.64} y={-31} width={10} height={10} fill="#FFC93C" stroke="#11131A" strokeWidth={2} /></g><g transform="translate(168 25)"><g fill="none" strokeWidth={18} strokeLinejoin="miter" strokeLinecap="butt"><path stroke="#11131A" transform="translate(0 0)" d="M9 0V100" /><path stroke="#11131A" transform="translate(32 0)" d="M9 39H45V91H9V65H45" /><path stroke="#11131A" transform="translate(106 0)" d="M21 0V91H50M0 39H44" /><path stroke="#11131A" transform="translate(170 0)" d="M9 65H51V39H9V91H51" /><path stroke="#E0203F" transform="translate(250 0)" d="M6.00 9.00L33.00 9.00L45.00 21.00L45.00 38.00L33.00 50.00L45.00 62.00L45.00 79.00L33.00 91.00L6.00 91.00M20.00 50.00L33.00 50.00" /><path stroke="#E0203F" transform="translate(318 0)" d="M21.00 9.00L33.00 9.00L45.00 21.00L45.00 79.00L33.00 91.00L21.00 91.00L9.00 79.00L9.00 21.00Z" /></g></g></svg>
);

const S8: React.FC<{t: number; L: string[]}> = ({t}) => {
  const baris = [[<Kw key="a">FOLLOW</Kw>, ' ATAU'], [<Kw key="b">REPOST</Kw>, ' POSTINGAN'], ['INI BIAR YANG'], ['LAIN TAU JUGA!']];
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={6 + i * 5} style={{position: 'absolute', left: 72, top: 230 + i * 86, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '84px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 640, opacity: pr(t, 14, 24)}}>
      <Node x={0} y={0} w={392} h={345} head={C.pink}><Clip src={HERO} frames={HERO_F} w={386} h={290} /></Node>
    </div>
    <div style={{position: 'absolute', left: 560, top: 650, transform: `scale(${sp(t, 24, 16) * denyut})`}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 735, top: 670, transform: `scale(${sp(t, 32, 16) * denyut})`}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1040, bottom: 0, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 130, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', top: 0, left: -200 + kilat * 1200, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={840} />
      </div>
      <Rise t={t} d={34} style={{position: 'absolute', left: 120, top: 395, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 56, color: C.gelap}}>late30_studio</div>
      </Rise>
    </div>
  </AbsoluteFill>;
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];

export const VideoT19: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: `radial-gradient(circle, #2C3244 3px, transparent 3.5px)`, backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === 7 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <SceneWrap i={i} dur={dur} from={from}><S t={frame - B[i]} L={layar[i] ?? []} /></SceneWrap>
      </Sequence>;
    })}
    <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', gap: 0, opacity: 1 - pr(frame, B[7] - 4, B[7] + 6)}}>
      {B.map((_, i) => <React.Fragment key={i}>
        <div style={{width: i === aktif ? 22 : 14, height: i === aktif ? 22 : 14, borderRadius: 12, background: i === aktif ? C.kuning : C.garis}} />
        {i < 7 && <div style={{width: 28, height: 4, background: i < aktif ? C.kuning : C.garis}} />}
      </React.Fragment>)}
    </div>
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = Math.ceil(c.akhir * 30);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none">
        <Cap text={c.kalimat} />
      </Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};

export const Cap: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '14px 24px', background: 'rgba(17,19,26,0.88)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 36, lineHeight: '46px', opacity: pr(f, 0, 5)}}>{text.replace('tiga D', 'tiga D')}</div>;
};

export const SceneWrap: React.FC<{i: number; dur: number; from: number; children: React.ReactNode}> = ({i, dur, children}) => {
  const f = useCurrentFrame();
  let x = 0;
  let y = 0;
  if (i > 0) { const p = pr(f, 0, 2 * HALF, inout); if (i === 7) y = (1 - p) * 1920; else x = (1 - p) * 1080; }
  if (i < 7) { const q = pr(f, dur - 2 * HALF, dur, inout); if (i === 6) y = -q * 300; else x -= q * 1080; }
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px)`}}>{children}</AbsoluteFill>;
};
