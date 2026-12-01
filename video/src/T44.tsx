import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-44 REELS late30_studio: plugin game-creator (PlayableIntelligence), 9:16, 30 fps, sistem desain "Graph" (sama T-19/T-39/T-40).
 * ID komposisi yang disarankan: ReelsT44. Export: VideoT44. Props = hasil/naskah-T-44-20261207.json (layar, caption, vo, voVolume, voDurasi).
 * SUARA FINAL: konten/fal/2026-11-29/suara-1795932496170-30ccde20058f-olah.mp3 (40,20 dtk). Salin dulu ke video/public/T44/ lalu isi "vo" (mis. "T44/vo.mp3").
 * DURASI: ceil(40,2 * 30 + 24) = 1230 frame (voDurasi di json masih 44 = perkiraan; ganti ke 40.2 saat mendaftarkan).
 * Waktu adegan dari kata.json (mulai kalimat - 6 frame): kalimat mulai 0,26 / 3,54 / 8,94 / 15,56 / 19,2 / 23,0 / 29,46 / 37,08 dtk.
 * FOOTAGE (rekaman owner, game CONTOH bawaan repo, dimute, tidak dipercepat), video/public/T44/:
 *   castle.mp4   : adegan 1 dari 0 dtk (hook), latar blur adegan 2 (lanjutan), adegan 5 mulai 8,6 dtk (banner Wave 6, DOUBLE KILL), latar blur adegan 7 mulai 17 dtk, thumbnail adegan 6 mulai 17 dtk.
 *   vampire.mp4  : adegan 4 mulai 11,5 dtk (hanya 11-24 dtk, menu klik-kanan di 4-6 dan 8-10 dtk tidak terpakai), thumbnail adegan 6 mulai 14 dtk.
 *   asteroid.mp4 : adegan 4 mulai 3 dtk (sudah dicrop bersih), thumbnail adegan 6 mulai 8 dtk, latar blur adegan 8 mulai 2 dtk.
 * Kredit "Game contoh dari repo ..." satu lapisan tetap di y 1366 (tampil adegan 1, 2, 4-8; disembunyikan di adegan 3 karena itu ilustrasi).
 * Teks penting dalam y 200-1360 (aman atas 200, bawah 280); caption VO kecil di bawah kredit.
 * FRAME HERO: 45 (hook), B[1]+150 (kartu repo), B[2]+160 (dua perintah), B[3]+40 (2D vampire), B[4]+60 (3D castle), B[5]+150 (node punyamu), B[6]+210 (syarat tercentang).
 * REVISI putaran 3 (pemeriksa putaran 2): M1 pan adegan 4 dimajukan (t 12-28), M2 bingkai klip/terminal/thumbnail/kartu dibesarkan,
 * M3 timing caption ikut kata.json bila jumlah kalimat bukan 8 (sebelumnya index CAP_T salah pasang sehingga caption bertumpuk), M4-M6 teks kecil/caption.
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar?: string[][]};

const MULAI_DTK = [0, 3.4, 8.78, 15.36, 19.38, 23.2, 29.6, 34.84]; // v5 (suara 1/12)
const B = MULAI_DTK.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));
// waktu caption (dtk) dari kata.json, dipakai hanya bila caption berisi 8 entri (versi naskah gabungan)
const CAP_T: [number, number][] = [[0.28, 3.1], [3.4, 8.5], [8.78, 15.1], [15.36, 19.1], [19.38, 22.9], [23.2, 29.3], [29.6, 34.5], [34.84, 39.86]];

const KREDIT = 'Game contoh dari repo PlayableIntelligence/game-creator, rekaman: tim late30';

const V: React.FC<{src: string; w: number; h: number; from?: number; style?: React.CSSProperties}> = ({src, w, h, from = 0, style}) => (
  <OffthreadVideo src={staticFile(src)} muted trimBefore={from} style={{width: w, height: h, objectFit: 'cover', display: 'block', ...style}} />
);
const CASTLE = 'T44/castle.mp4';
const VAMP = 'T44/vampire.mp4';
const AST = 'T44/asteroid.mp4';

const ketik = (t: number, a: number, b: number, s: string) => s.slice(0, Math.floor(interpolate(t, [a, b], [0, s.length], clamp)));

const Cek: React.FC<{p: number; s?: number; opsional?: boolean}> = ({p, s = 60, opsional}) => (
  <svg width={s} height={s} viewBox="0 0 64 64" style={{flex: 'none'}}>
    <circle cx={32} cy={32} r={28} fill={p > 0.5 ? C.kuning : 'transparent'} stroke={p > 0.5 ? C.kuning : C.garis} strokeWidth={5} strokeDasharray={opsional && p <= 0.5 ? '9 7' : undefined} />
    <path d="M17 33 L28 44 L47 21" fill="none" stroke={C.gelap} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} />
  </svg>
);

const Cap2: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 330, padding: '10px 22px', background: 'rgba(17,19,26,0.9)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 32, lineHeight: '42px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

const Kredit: React.FC<{vis: number}> = ({vis}) => (
  <div style={{position: 'absolute', left: 72, top: 1366, width: 936, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '40px', color: C.krem, opacity: vis}}>
    <span style={{color: C.kuning}}>Game contoh</span> dari repo <span style={{whiteSpace: 'nowrap'}}>PlayableIntelligence/game-creator</span>, rekaman: tim late30
  </div>
);

const Judul: React.FC<{t: number; d?: number; y?: number; size?: number; warna?: string; children: React.ReactNode}> = ({t, d = 0, y = 200, size = 104, warna = C.kuning, children}) => (
  <Rise t={t} d={d} dy={30} o0={0} style={{position: 'absolute', left: 72, top: y, fontFamily: J, fontWeight: 800, fontSize: size, lineHeight: `${size + 10}px`, color: warna, whiteSpace: 'nowrap'}}>{children}</Rise>
);

const Teks: React.FC<{t: number; d: number; y: number; size?: number; warna?: string; w?: number; weight?: number; children: React.ReactNode}> = ({t, d, y, size = 40, warna = C.krem, w = 936, weight = 700, children}) => (
  <Rise t={t} d={d} dy={20} o0={0} style={{position: 'absolute', left: 72, top: y, width: w, fontFamily: J, fontWeight: weight, fontSize: size, lineHeight: `${Math.round(size * 1.25)}px`, color: warna}}>{children}</Rise>
);

// ---------- adegan ----------
const S1: React.FC<{t: number}> = ({t}) => {
  const per = 2 * (936 + 864);
  const kel = pr(t, 14, 80, inout);
  return <AbsoluteFill>
    {[<>PLUGIN CLAUDE INI</>, <>BIKIN GAME</>, <Kw>2D DAN 3D</Kw>].map((b, i) => (
      <Rise key={i} t={t} d={i * 3} dy={24} o0={1} style={{position: 'absolute', left: 72, top: 200 + i * 80, fontFamily: J, fontWeight: 800, fontSize: 72, lineHeight: '80px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>
    ))}
    <Node x={72} y={470} w={930} h={858} head={C.pink}>
      <V src={CASTLE} w={930} h={800} />
    </Node>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={73.5} y={471.5} width={933} height={855} rx={24} fill="none" stroke={C.kuning} strokeWidth={6} strokeDasharray={`${per * 0.16} ${per}`} strokeDashoffset={-kel * per * 1.1} opacity={kel < 1 ? 1 : 0} />
    </svg>
  </AbsoluteFill>;
};

const S2: React.FC<{t: number}> = ({t}) => {
  const c1 = pr(t, 80, 98);
  const c2 = pr(t, 120, 132);
  return <AbsoluteFill>
    <Judul t={t} d={14} size={108}>game-creator</Judul>
    <Rise t={t} d={36} dy={20} o0={0} style={{position: 'absolute', left: 72, top: 340, display: 'flex'}}>
      <div style={{padding: '12px 28px', background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 40, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.krem, whiteSpace: 'nowrap'}}>
        <Kw>2D</Kw>: Phaser 3. <Kw>3D</Kw>: Three.js (menurut README)
      </div>
    </Rise>
    <Rise t={t} d={58} dy={60} o0={0}>
      <Node x={72} y={440} w={930} h={230} head={C.pink}>
        <div style={{padding: '22px 30px', fontFamily: J, fontWeight: 700, fontSize: 44, lineHeight: '54px', color: C.krem}}><Kw>plugin</Kw> = tambahan kemampuan untuk agen coding</div>
      </Node>
    </Rise>
    <div style={{position: 'absolute', left: 536, top: 676, width: 8, height: 60 * c1, background: C.kuning}} />
    <Rise t={t} d={100} dy={60} o0={0}>
      <Node x={72} y={740} w={930} h={230} head={C.pink}>
        <div style={{padding: '22px 30px', fontFamily: J, fontWeight: 700, fontSize: 44, lineHeight: '54px', color: C.krem}}><Kw>agen coding</Kw> = AI yang menulis kode, mis. Claude Code</div>
      </Node>
    </Rise>
    <div style={{position: 'absolute', left: 536, top: 976, width: 8, height: 64 * c2, background: C.kuning}} />
    <Rise t={t} d={132} dy={60} o0={0}>
      <Node x={72} y={1040} w={930} h={170} head={C.pink}>
        <div style={{padding: '14px 30px', fontFamily: J, fontWeight: 700, fontSize: 44, lineHeight: '54px', color: C.krem}}><Kw>repo</Kw> = folder kode di GitHub</div>
      </Node>
    </Rise>
  </AbsoluteFill>;
};

const CMD1 = 'npx skills add playableintelligence/game-creator -a claude-code';
const CMD2 = '/game-creator:make-game';
const S3: React.FC<{t: number}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const c1 = ketik(t, 62, 128, CMD1);
  const c2 = ketik(t, 140, 185, CMD2);
  const k1 = t >= 40 && c1.length < CMD1.length;
  const k2 = t >= 128;
  const zoom = 0.95 + 0.06 * pr(t, 0, 199, (n) => n);
  return <AbsoluteFill>
    <Judul t={t} d={0} size={96}>TERMINAL</Judul>
    <Teks t={t} d={6} y={330} size={36} weight={600}><Kw>terminal</Kw> = kolom tempat mengetik perintah ke komputer</Teks>
    <div style={{position: 'absolute', left: 72, top: 470, width: 936, opacity: pr(t, 2, 12), transform: `scale(${zoom})`, transformOrigin: '50% 0%'}}>
      <div style={{width: 930, height: 660, background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
        <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
          {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
        </div>
        <div style={{padding: '28px 30px', fontFamily: M, fontWeight: 700, color: C.krem}}>
          <div style={{fontSize: 40, lineHeight: '56px', color: C.kuning, opacity: pr(t, 20, 30)}}>1. Di terminal:</div>
          <div style={{fontSize: 44, lineHeight: '60px', minHeight: 180, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}>
            <span style={{color: C.pink}}>$ </span>{c1}{k1 && caret ? <span style={{color: C.kuning}}>_</span> : ''}
          </div>
          <div style={{fontSize: 40, lineHeight: '56px', color: C.kuning, marginTop: 44, opacity: pr(t, 130, 138)}}>2. Di dalam Claude Code:</div>
          <div style={{fontSize: 44, lineHeight: '60px', minHeight: 60, opacity: pr(t, 130, 138)}}>
            <span style={{color: C.pink}}>&gt; </span>{c2}{k2 && t < 215 && caret ? <span style={{color: C.kuning}}>_</span> : ''}
          </div>
        </div>
      </div>
    </div>
    <Rise t={t} d={8} dy={16} o0={0} style={{position: 'absolute', left: 72, top: 1222, width: 936, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '40px', whiteSpace: 'nowrap', color: C.kuning}}>Ilustrasi: perintah dari README, bukan rekaman</Rise>
    <Teks t={t} d={100} y={1296} size={40} weight={600}><Kw>README</Kw> = petunjuk pakai di halaman repo</Teks>
  </AbsoluteFill>;
};

const S4: React.FC<{t: number}> = ({t}) => {
  // pan dimajukan (t 12-28): vampire singkat, asteroid tampil penuh ±2,5 dtk sebelum pan ke 3D
  const pan = pr(t, 12, 28, inout);
  const x = -1080 * pan;
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 140, lineHeight: '150px', color: C.kuning}}>2D</Rise>
    <Rise t={t} d={6} dy={20} o0={0} style={{position: 'absolute', left: 290, top: 262, fontFamily: M, fontWeight: 700, fontSize: 38, lineHeight: '48px', color: C.krem}}>Folder examples/</Rise>
    <div style={{position: 'absolute', left: 0, top: 0, width: 2160, height: 1920, transform: `translateX(${x}px)`}}>
      <Node x={72} y={400} w={930} h={900} head={C.pink}>
        <V src={VAMP} w={930} h={842} from={345} />
      </Node>
      <div style={{position: 'absolute', left: 1008, top: 846, width: 144, height: 8, background: C.kuning}} />
      <Node x={1152} y={400} w={930} h={900} head={C.pink}>
        <Sequence from={HALF + 4} layout="none"><V src={AST} w={930} h={842} from={90} /></Sequence>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 0, top: 1324, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 26, height: 26, borderRadius: 13, background: C.kuning, transform: `scale(${1.3 - 0.3 * pan})`, opacity: 1 - 0.6 * pan}} />
      <div style={{width: 90, height: 6, background: C.garis}}><div style={{width: `${pan * 100}%`, height: 6, background: C.kuning}} /></div>
      <div style={{width: 26, height: 26, borderRadius: 13, background: pan > 0.5 ? C.kuning : C.garis, transform: `scale(${1 + 0.3 * pan})`}} />
    </div>
  </AbsoluteFill>;
};

const S5: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 200, fontFamily: J, fontWeight: 800, fontSize: 140, lineHeight: '150px', color: C.kuning}}>3D</Rise>
    <Node x={72} y={400} w={930} h={820} head={C.pink}>
      <V src={CASTLE} w={930} h={762} from={258} />
    </Node>
    <Rise t={t} d={26} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1240, width: 936}}>
      <div style={{boxSizing: 'border-box', height: 92, background: C.kuning, borderRadius: 18, border: `3px solid ${C.gelap}`, fontFamily: J, fontWeight: 800, fontSize: 58, lineHeight: '86px', color: C.gelap, paddingLeft: 30}}>Castle Siege</div>
    </Rise>
  </AbsoluteFill>
);

const S6: React.FC<{t: number}> = ({t}) => {
  const lit = pr(t, 112, 128);
  const kedip = 0.5 + 0.5 * Math.sin(t / 5);
  // 1 thumbnail besar + 2 kecil bertumpuk (tinggi total ±446 px)
  const thumbs: {x: number; y: number; w: number; h: number; src: string; from: number; d: number}[] = [
    {x: 72, y: 450, w: 540, h: 440, src: CASTLE, from: 510, d: 8},
    {x: 636, y: 450, w: 366, h: 212, src: VAMP, from: 420, d: 16},
    {x: 636, y: 678, w: 366, h: 212, src: AST, from: 240, d: 24},
  ];
  return <AbsoluteFill>
    <Judul t={t} d={4} size={104}>VERSI KAMU</Judul>
    <Teks t={t} d={8} y={332} size={40}>Tiga game tadi contoh bawaan repo, <Kw>bukan hasil kami</Kw> memakai make-game</Teks>
    {thumbs.map((h, i) => (
      <div key={i} style={{opacity: pr(t, h.d, h.d + 10), transform: `translateY(${(1 - sp(t, h.d)) * 120}px)`}}>
        <Node x={h.x} y={h.y} w={h.w} h={h.h} head={C.pink}>
          <V src={h.src} w={h.w} h={h.h - 58} from={h.from} />
        </Node>
      </div>
    ))}
    <svg width={1080} height={50} style={{position: 'absolute', left: 0, top: 902, opacity: pr(t, 30, 40)}}>
      <path d="M72 0 V24 H1008 V0" fill="none" stroke={C.garis} strokeWidth={6} />
    </svg>
    <Teks t={t} d={150} y={934} size={46} warna={C.kuning}>Hasilmu bisa berbeda</Teks>
    <Rise t={t} d={100} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1006, width: 936}}>
      <div style={{boxSizing: 'border-box', height: 96, background: C.node, border: `3px solid ${C.kuning}`, borderRadius: 22, fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '90px', color: C.kuning, textAlign: 'center'}}>/game-creator:make-game</div>
    </Rise>
    <svg width={1080} height={60} style={{position: 'absolute', left: 0, top: 1106}}>
      <line x1={540} x2={540} y1={0} y2={50 * lit} stroke={C.garis} strokeWidth={8} />
      <line x1={540} x2={540} y1={0} y2={50 * lit} stroke={C.kuning} strokeWidth={8} strokeDasharray="14 12" strokeDashoffset={-t * 2} />
    </svg>
    <Rise t={t} d={126} dy={50} o0={0}>
      <Node x={72} y={1160} w={930} h={196} head={C.pink} style={{borderColor: kedip > 0.5 ? C.kuning : C.pink, borderStyle: 'dashed'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, height: 130}}>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 110, lineHeight: '110px', color: C.kuning, opacity: 0.55 + 0.45 * kedip}}>?</div>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 70, color: C.krem}}>punyamu</div>
        </div>
      </Node>
    </Rise>
  </AbsoluteFill>;
};

// panjang adegan 7 (frame) = B[7] - B[6] + 2*HALF; dipakai agar judul pudar sebelum SceneWrap menggeser adegan ke atas
const DUR_S7 = B[7] - B[6] + 2 * HALF;
const S7: React.FC<{t: number}> = ({t}) => {
  const judulOp = 1 - pr(t, DUR_S7 - HALF - 34, DUR_S7 - HALF - 18);
  const kartu = (d: number, cekT: number | null, key: string, children: React.ReactNode, opsional = false) => (
    <div key={key} style={{opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 500}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, boxSizing: 'border-box', padding: '24px 30px', background: C.node, border: `3px solid ${cekT !== null && t >= cekT ? C.kuning : C.garis}`, borderRadius: 22, fontFamily: J, fontWeight: 700, fontSize: 42, lineHeight: '54px', color: C.krem}}>
        <Cek p={cekT === null ? 0 : pr(t, cekT, cekT + 10)} opsional={opsional} s={66} />
        <div style={{flex: 1}}>{children}</div>
      </div>
    </div>
  );
  return <AbsoluteFill>
    <div style={{opacity: judulOp}}><Judul t={t} d={4} size={104}>SYARATNYA</Judul></div>
    <div style={{position: 'absolute', left: 72, top: 372, width: 936, display: 'flex', flexDirection: 'column', gap: 30}}>
      {kartu(16, 28, 'a', <>Agen coding (<Kw>Claude Code</Kw>)</>)}
      {kartu(40, 52, 'b', <><Kw>Chrome</Kw>, untuk tes otomatis</>)}
      {kartu(88, 106, 'c', <>Node (program penjalan kode JavaScript) <span style={{color: C.kuning, textDecoration: t >= 100 ? `underline ${C.kuning} 4px` : 'none'}}>20.19+ atau 22.12+</span> (catatan praktis tim: Vite butuh versi itu)</>)}
      {kartu(118, null, 'd', <>/retrodiffusion (pembuat gambar), berbayar, <Kw>opsional</Kw></>, true)}
      <Rise t={t} d={128} dy={20} o0={0} style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem, paddingTop: 6}}>Lisensi: README menulis <Kw>MIT</Kw></Rise>
    </div>
  </AbsoluteFill>;
};

const S8: React.FC<{t: number}> = ({t}) => {
  const baris = [['MAU ', <Kw key="a">PDF</Kw>, ' CARA JALANINNYA?'], ['KOMEN KATA ', <Kw key="b">"MAU"</Kw>], ['NANTI MASUK ', <Kw key="c">DM</Kw>, '.'], [<Kw key="d">FOLLOW</Kw>, ' BIAR GAK'], ['KETINGGALAN!']];
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={6 + i * 5} o0={0} style={{position: 'absolute', left: 72, top: 200 + i * 86, fontFamily: J, fontWeight: 800, fontSize: 62, lineHeight: '74px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 650, transform: `scale(${0.8 * sp(t, 24, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 270, top: 655, transform: `scale(${0.8 * sp(t, 32, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={130} viewBox="0 0 150 130"><path d="M14 14 H136 a8 8 0 0 1 8 8 V84 a8 8 0 0 1 -8 8 H62 L30 120 V92 H14 a8 8 0 0 1 -8 -8 V22 a8 8 0 0 1 8 -8 Z" fill={C.kuning} /><circle cx={45} cy={53} r={9} fill={C.gelap} /><circle cx={75} cy={53} r={9} fill={C.gelap} /><circle cx={105} cy={53} r={9} fill={C.gelap} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 840, height: 500, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 80, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={760} />
      </div>
      <Rise t={t} d={34} o0={0} style={{position: 'absolute', left: 120, top: 360, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 30, height: 30, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 52, color: C.gelap}}>late30_studio</div>
      </Rise>
    </div>
  </AbsoluteFill>;
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];

const BgKlip: React.FC<{frame: number; dari: number; ke: number; src: string; from: number; zoomOut?: boolean}> = ({frame, dari, ke, src, from, zoomOut}) => {
  const op = pr(frame, dari - HALF, dari + HALF) * (1 - pr(frame, ke - HALF, ke + HALF));
  const start = dari - HALF;
  const skala = zoomOut ? 1.3 - 0.3 * pr(frame, dari, dari + 110, inout) : 1;
  return <AbsoluteFill style={{opacity: op}}>
    <Sequence from={start} durationInFrames={Math.max(1, ke + HALF - start)} layout="none">
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <div style={{width: 1080, height: 1920, transform: `scale(${skala})`}}><V src={src} w={1080} h={1920} from={from} style={{filter: 'blur(9px)'}} /></div>
      </AbsoluteFill>
    </Sequence>
    <AbsoluteFill style={{background: 'rgba(17,19,26,0.74)'}} />
  </AbsoluteFill>;
};

export const VideoT44: React.FC<Props> = ({vo, voVolume = 1, caption}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  const kreditVis = 1 - pr(frame, B[2] - HALF, B[2]) * (1 - pr(frame, B[3] - HALF, B[3]));
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    <BgKlip frame={frame} dari={B[1]} ke={B[2]} src={CASTLE} from={B[1] - HALF} />
    <BgKlip frame={frame} dari={B[6]} ke={B[7]} src={CASTLE} from={510} />
    <BgKlip frame={frame} dari={B[7]} ke={99999} src={AST} from={60} zoomOut />
    {SCENES.map((S, i) => {
      const from = i === 0 ? 0 : B[i] - HALF;
      const end = i === 7 ? 99999 : B[i + 1] + HALF;
      const dur = end - from;
      return <Sequence key={i} from={from} durationInFrames={dur} layout="none">
        <SceneWrap i={i} dur={dur} from={from}><S t={frame - B[i]} /></SceneWrap>
      </Sequence>;
    })}
    <div style={{position: 'absolute', left: 72, top: 150, display: 'flex', alignItems: 'center', opacity: 1 - pr(frame, B[7] - 4, B[7] + 6)}}>
      {B.map((_, i) => <React.Fragment key={i}>
        <div style={{width: i === aktif ? 22 : 14, height: i === aktif ? 22 : 14, borderRadius: 12, background: i === aktif ? C.kuning : C.garis}} />
        {i < 7 && <div style={{width: 28, height: 4, background: i < aktif ? C.kuning : C.garis}} />}
      </React.Fragment>)}
    </div>
    <Kredit vis={kreditVis} />
    {cap.map((c, i) => {
      // CAP_T hanya cocok bila caption 8 entri; selain itu (11 kalimat kata.json) pakai waktu kalimat sendiri
      const [m, a] = cap.length === CAP_T.length ? CAP_T[i] : [c.mulai, c.akhir];
      const dari = Math.floor(m * 30);
      // akhiri sebelum caption berikutnya mulai (tanpa tumpang tindih)
      const mulaiBerikut = i + 1 < cap.length ? Math.floor((cap.length === CAP_T.length ? CAP_T[i + 1][0] : cap[i + 1].mulai) * 30) : 99999;
      const ke = Math.min(Math.ceil(a * 30), mulaiBerikut - 2);
      return <Sequence key={i} from={dari} durationInFrames={Math.max(1, ke - dari)} layout="none"><Cap2 text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
