import React from 'react';
import {AbsoluteFill, Audio, Loop, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-39 REELS late30_studio: repo hi-godot/godot-ai (MCP server untuk editor Godot), 9:16, 30 fps. Sistem desain "Graph" sama dengan T-19/T-36/T-37.
 * KLIP (tanpa suara, dimute) dari dua GIF README godot-ai, dikonversi ffmpeg ke video/public/t39/:
 *   hud-pp.mp4  = huddemo.gif 0-3,3 dtk lalu diputar mundur (ping-pong, 6,6 dtk, 1600x996). Sambungan loop asli melompat, jadi dipotong di 3,3 dtk.
 *   blok-pp.mp4 = blockarena.gif penuh 4,8 dtk lalu mundur (9,67 dtk, 1280x712). Dialog Save Slots di 1,4-2,2 dtk.
 * Waktu adegan dari kata audio (Scribe, Kore): mulai kalimat - 6 frame. Teks layar dari naskah beku v2 (props layar).
 * FRAME HERO: 20 (hook HUD), ~ B[1]+60 (bintang), ~ B[2]+130 (chip operasi), ~ B[3]+150 (empat langkah), ~ B[4]+140 (prompt), ~ B[5]+55 (Save Slots), ~ B[6]+150 (syarat).
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar: string[][]};

const KR_HUD = 'Demo: hi‑godot/godot‑ai (MIT). GIF latar: hi‑godot/cyberpunk‑hud‑demo';
const KR_BLOK = 'Demo: hi‑godot/godot‑ai (MIT). GIF latar: save‑system‑godot‑claude';
const MULAI_DTK = [0, 3.68, 8.94, 14.66, 21.44, 27.24, 32.659, 39.24];

const V: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties}> = ({src, w, h, style}) => (
  <OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block', ...style}} />
);

const Disc: React.FC<{t: number; y: number; d?: number; teks: string}> = ({t, y, d = 4, teks}) => (
  <Rise t={t} d={d} dy={20} o0={0.9} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '38px', color: C.krem}}>
    <span style={{color: C.kuning}}>Demo:</span>{teks.replace(/^Demo:/, '')}
  </Rise>
);

const Cek: React.FC<{p: number; s?: number}> = ({p, s = 56}) => (
  <svg width={s} height={s} viewBox="0 0 64 64" style={{flex: 'none'}}><circle cx={32} cy={32} r={28} fill={p > 0.5 ? C.kuning : 'transparent'} stroke={p > 0.5 ? C.kuning : C.garis} strokeWidth={5} /><path d="M17 33 L28 44 L47 21" fill="none" stroke={C.gelap} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} /></svg>
);

const Cap2: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(17,19,26,0.9)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

const Jendela: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => (
  <div style={{width: w, height: h, background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
    <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
      {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
    </div>
    <div style={{padding: '26px 30px', fontFamily: M, fontWeight: 700, color: C.krem}}>{children}</div>
  </div>
);

const ketik = (t: number, a: number, b: number, s: string) => Math.floor(interpolate(t, [a, b], [0, s.length], clamp));

const Kartu: React.FC<{t: number; d: number; y: number; h?: number; aktif?: boolean; dx?: number; children: React.ReactNode}> = ({t, d, y, h, aktif, dx = 400, children}) => (
  <div style={{position: 'absolute', left: 72, top: y, width: 868, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * dx}px)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 28px', minHeight: h, boxSizing: 'border-box', background: C.node, border: `3px solid ${aktif ? C.kuning : C.garis}`, borderRadius: 22}}>{children}</div>
  </div>
);

// ---------- adegan ----------
const S1: React.FC<{t: number; L: string[]}> = ({t, L}) => {
  const baris = [[<Kw key="a">MENURUT README</Kw>, ','], ['HUD INI TANPA KODE'], ['TULISAN TANGAN']];
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={i * 3} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 215 + i * 86, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '84px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 490, transform: `scale(${0.97 + 0.03 * sp(t, 0)})`, transformOrigin: 'top left'}}>
      <Node x={0} y={0} w={868} h={600} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 542, overflow: 'hidden', background: '#000'}}>
          <V src="t39/hud-pp.mp4" w={868} h={540} />
        </div>
      </Node>
    </div>
    <Rise t={t} d={16} dy={24} o0={0.3} style={{position: 'absolute', left: 72, top: 1115, width: 868, fontFamily: J, fontWeight: 800, fontSize: 34, lineHeight: '44px', color: C.krem}}>{L[1]}</Rise>
    <Rise t={t} d={38} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1262, width: 868, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.kuning}}>{L[2]}</Rise>
    <Disc t={t} y={1375} d={4} teks={L[3]} />
  </AbsoluteFill>;
};

const S2: React.FC<{t: number; L: string[]}> = ({t, L}) => {
  const v = interpolate(t, [16, 62], [0, 3.7], {...clamp, easing: inout});
  const angka = v.toFixed(1).replace('.', ',');
  const kabel = pr(t, 62, 125, inout);
  const denyut = t > 62 ? 1 + 0.04 * Math.sin((t - 62) / 4) : 1;
  const node = (x: number, kepala: string, nama: string, d: number) => (
    <div style={{position: 'absolute', left: x, top: 705, opacity: pr(t, d, d + 8), transform: `translateY(${(1 - sp(t, d)) * 120}px)`}}>
      <Node x={0} y={0} w={340} h={200} head={kepala}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 138, fontFamily: J, fontWeight: 800, fontSize: 44, color: C.krem}}>{nama}</div>
      </Node>
    </div>
  );
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 118, lineHeight: '126px', color: C.krem, whiteSpace: 'nowrap'}}>Godot <Kw>AI</Kw></Rise>
    <div style={{position: 'absolute', left: 72, top: 365, opacity: pr(t, 8, 18), transform: `translateY(${(1 - sp(t, 8)) * 120}px)`}}>
      <Node x={0} y={0} w={868} h={316} head={C.pink} style={{position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 36px 0'}}>
          <svg width={110} height={110} viewBox="0 0 100 100" style={{transform: `scale(${denyut}) rotate(${(1 - pr(t, 14, 60)) * -40}deg)`}}><polygon points="50,6 62,37 95,38 69,58 78,91 50,72 22,91 31,58 5,38 38,37" fill={C.kuning} stroke={C.gelap} strokeWidth={5} strokeLinejoin="round" /></svg>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 124, lineHeight: '130px', color: C.kuning, whiteSpace: 'nowrap'}}>{angka}<span style={{fontSize: 64, color: C.krem}}> ribu</span></div>
        </div>
        <div style={{padding: '8px 36px 0', fontFamily: J, fontWeight: 800, fontSize: 38, lineHeight: '48px', color: C.krem}}>bintang di GitHub per 28 Nov 2026</div>
      </Node>
    </div>
    {node(72, C.pink, 'Agen AI', 36)}
    {node(600, C.kuning, 'Editor Godot', 44)}
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: pr(t, 44, 54)}}>
      <line x1={412} y1={817} x2={600} y2={817} stroke={C.garis} strokeWidth={8} strokeLinecap="round" />
      <line x1={412} y1={817} x2={412 + 188 * kabel} y2={817} stroke={C.kuning} strokeWidth={8} strokeLinecap="round" />
      {kabel > 0.98 && <circle cx={412 + ((t * 5) % 188)} cy={817} r={9} fill={C.pink} />}
    </svg>
    <Rise t={t} d={62} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 920, width: 868, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '56px', color: C.krem}}><Kw>MCP server</Kw> = jembatan agen AI ke editor Godot</Rise>
    <Rise t={t} d={100} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1040, width: 868, fontFamily: J, fontWeight: 800, fontSize: 40, lineHeight: '52px', color: C.krem}}><Kw>agen</Kw> = AI yang mengerjakan tugas sendiri</Rise>
    <Rise t={t} d={118} dy={30} o0={0} style={{position: 'absolute', left: 72, top: 1150, display: 'flex'}}>
      <div style={{padding: '10px 28px', borderRadius: 16, background: C.node, border: `3px solid ${C.kuning}`, fontFamily: M, fontWeight: 700, fontSize: 40, color: C.krem}}>Lisensi MIT</div>
    </Rise>
    <Disc t={t} y={1280} d={4} teks={KR_HUD} />
  </AbsoluteFill>;
};

const CHIP = ['buat scene', 'edit node dan script', 'hubungkan signal', 'atur UI', 'material', 'animasi', 'partikel', 'kamera', 'environment'];
const CHIP_T = [94, 102, 110, 118, 126, 134, 142, 150, 156];
const S3: React.FC<{t: number; L: string[]}> = ({t, L}) => {
  const tools = Math.round(interpolate(t, [0, 28], [0, 46], clamp));
  const ops = Math.round(interpolate(t, [44, 82], [0, 120], clamp));
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 118, lineHeight: '126px', color: C.krem, whiteSpace: 'nowrap'}}><Kw>{tools}</Kw> tools</Rise>
    <div style={{position: 'absolute', left: 72, top: 370, opacity: pr(t, 36, 46), transform: `translateY(${(1 - sp(t, 36)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={304} head={C.pink} style={{position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 24, padding: '26px 36px 0'}}>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 150, lineHeight: '156px', color: C.kuning, whiteSpace: 'nowrap'}}>{ops}+</div>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 56, color: C.krem}}>operasi</div>
        </div>
        <div style={{padding: '4px 36px 0', fontFamily: J, fontWeight: 700, fontSize: 36, color: C.krem}}>(menurut README)</div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 700, width: 868, opacity: pr(t, 92, 100)}}>
      <div style={{minHeight: 380, boxSizing: 'border-box', background: 'rgba(26,29,39,0.92)', border: `3px solid ${C.garis}`, borderRadius: 22, padding: '24px 28px', display: 'flex', flexWrap: 'wrap', gap: 14, alignContent: 'flex-start'}}>
        {CHIP.map((c, i) => <div key={c} style={{padding: '8px 22px', borderRadius: 16, border: `3px solid ${C.kuning}`, background: C.gelap, fontFamily: M, fontWeight: 700, fontSize: 36, lineHeight: '46px', color: C.krem, opacity: pr(t, CHIP_T[i], CHIP_T[i] + 6), transform: `scale(${0.7 + 0.3 * sp(t, CHIP_T[i], 16)})`}}>{c}</div>)}
      </div>
    </div>
    <Rise t={t} d={100} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1115, width: 868, fontFamily: J, fontWeight: 800, fontSize: 36, lineHeight: '48px', color: C.krem}}><Kw>scene</Kw> = satu paket isi game di Godot, mis. satu level atau karakter</Rise>
    <Disc t={t} y={1265} d={4} teks={KR_HUD} />
  </AbsoluteFill>;
};

const S4: React.FC<{t: number; L: string[]}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  // [mulai aktif, selesai centang]
  const W: [number, number][] = [[6, 40], [43, 100], [101, 140], [141, 180]];
  const langkah: {no: string; judul: React.ReactNode; sub?: string}[] = [
    {no: '0', judul: <><Kw>Siapkan uv</Kw> dulu</>, sub: 'uv = menjalankan server Python-nya'},
    {no: '1', judul: <>Pasang add-on dari tab <Kw>AssetLib</Kw> di Godot</>},
    {no: '2', judul: <>Aktifkan: Project, Project Settings, <Kw>Plugins</Kw>, Godot AI</>},
    {no: '3', judul: <>Tekan <Kw>Configure</Kw> di samping agenmu (atau Configure all)</>},
  ];
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>PASANG</Rise>
    {langkah.map((l, i) => {
      const aktif = t >= W[i][0] && t < W[i][1] + 20;
      const cek = pr(t, W[i][1], W[i][1] + 12);
      const kedip = i === 3 && t >= 150 && t < 180 ? 0.5 + 0.5 * Math.sin(t / 2.5) : 0;
      return <Kartu key={i} t={t} d={2 + i * 4} y={350 + i * 190} h={174} aktif={aktif}>
        <div style={{width: 62, height: 62, borderRadius: 31, flex: 'none', background: aktif ? C.kuning : C.gelap, border: `3px solid ${aktif ? C.kuning : C.garis}`, color: aktif ? C.gelap : C.krem, fontFamily: M, fontWeight: 700, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{l.no}</div>
        <div style={{flex: 1}}>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 38, lineHeight: "48px", color: C.krem}}>{l.judul}</div>
          {l.sub && <div style={{fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '40px', color: C.redup, marginTop: 4}}>{l.sub}</div>}
          {i === 3 && <div style={{display: 'inline-block', marginTop: 8, padding: '4px 22px', borderRadius: 12, background: kedip > 0 || cek > 0.5 ? C.kuning : C.gelap, border: `3px solid ${C.kuning}`, color: kedip > 0 || cek > 0.5 ? C.gelap : C.kuning, fontFamily: M, fontWeight: 700, fontSize: 30, transform: `scale(${1 + 0.08 * kedip})`}}>Configure</div>}
        </div>
        <Cek p={cek} />
      </Kartu>;
    })}
    <Rise t={t} d={56} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1152, width: 868, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.krem}}><Kw>add-on</Kw> = tambahan untuk Godot</Rise>
    <Rise t={t} d={140} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1202, width: 868, fontFamily: J, fontWeight: 700, fontSize: 32, lineHeight: '42px', color: C.krem}}><Kw>klien</Kw> = agen AI yang kamu pakai, mis. Claude Code, Codex, Cursor</Rise>
    <Rise t={t} d={176} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1296, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '38px', color: C.kuning}}>Pasangnya lewat Godot: AssetLib, Plugins, Configure</Rise>
    <Disc t={t} y={1370} d={4} teks={KR_HUD} />
    {caret ? null : null}
  </AbsoluteFill>;
};

const S5: React.FC<{t: number; L: string[]}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const prompt = 'Create a Camera3D named MainCamera under /Main.';
  const n = ketik(t, 80, 166, prompt);
  const lain = ['Show me the current scene hierarchy.', 'Run the scene test suite.'];
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>COBA KETIK</Rise>
    <div style={{position: 'absolute', left: 72, top: 360, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 160}px) scale(${1 + 0.03 * pr(t, 100, 170, inout)})`, transformOrigin: 'top center'}}>
      <Jendela w={868} h={400}>
        <div style={{fontSize: 46, lineHeight: "66px", minHeight: 240}}>
          <span style={{color: C.pink}}>&gt; </span>
          <span>{prompt.slice(0, n)}</span>
          <span style={{color: C.kuning, opacity: caret ? 1 : 0}}>_</span>
          <span style={{opacity: 0}}>{prompt.slice(n)}</span>
        </div>
      </Jendela>
    </div>
    <Rise t={t} d={10} dy={16} o0={0} style={{position: 'absolute', left: 72, top: 782, width: 868, fontFamily: M, fontWeight: 700, fontSize: 30, lineHeight: '40px', color: C.kuning}}>Contoh prompt dari README, bagian Try it</Rise>
    <Kartu t={t} d={44} y={850} h={160}>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem}}><Kw>prompt</Kw> = perintah yang kamu tulis untuk agen</div>
    </Kartu>
    <div style={{position: 'absolute', left: 72, top: 1060, width: 868, opacity: pr(t, 78, 88), fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '40px', color: C.krem}}>Contoh lain dari README:</div>
    {lain.map((s, i) => <div key={i} style={{position: 'absolute', left: 72, top: 1120 + i * 100, width: 868, opacity: pr(t, 84 + i * 14, 94 + i * 14), transform: `translateY(${(1 - sp(t, 84 + i * 14)) * 40}px)`}}>
      <div style={{boxSizing: 'border-box', padding: '10px 22px', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 16, fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '44px', color: C.krem}}><span style={{color: C.pink}}>&gt; </span>{s}</div>
    </div>)}
  </AbsoluteFill>;
};

const S6: React.FC<{t: number; L: string[]}> = ({t, L}) => {
  const slot = t >= 49 && t < 75;
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 66, lineHeight: '74px', color: C.krem}}>Game dunia balok dengan <Kw>sistem save</Kw></Rise>
    <div style={{position: 'absolute', left: 72, top: 430, opacity: pr(t, 0, 8), transform: `scale(${0.97 + 0.03 * sp(t, 0)})`, transformOrigin: 'top left'}}>
      <Node x={0} y={0} w={868} h={580} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 522, overflow: 'hidden', background: '#000'}}>
          <Sequence from={HALF} durationInFrames={175} layout="none"><V src="t39/blok-pp.mp4" w={864} h={522} /></Sequence>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1035, display: 'flex', alignItems: 'center', gap: 16, opacity: pr(t, 12, 22)}}>
      <div style={{padding: '8px 28px', borderRadius: 16, background: slot ? C.kuning : C.node, border: `3px solid ${slot ? C.kuning : C.garis}`, color: slot ? C.gelap : C.redup, fontFamily: M, fontWeight: 700, fontSize: 36, transform: `scale(${slot ? 1.06 : 1})`, transformOrigin: 'left center'}}>Save Slots</div>
    </div>
    <Rise t={t} d={6} dy={24} style={{position: 'absolute', left: 72, top: 1140, width: 868, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem}}><Kw>Menurut README:</Kw> dibuat dari beberapa prompt</Rise>
    <Disc t={t} y={1280} d={4} teks={L[2]} />
  </AbsoluteFill>;
};

const S7: React.FC<{t: number; L: string[]}> = ({t}) => {
  const W: [number, number][] = [[28, 58], [78, 136], [145, 160]];
  const item = (i: number, y: number, h: number, isi: React.ReactNode) => {
    const aktif = t >= W[i][0] && t < W[i][1] + 25;
    return <Kartu key={i} t={t} d={12 + i * 8} y={y} h={h} aktif={aktif}>
      <div style={{flex: 1}}>{isi}</div>
      <Cek p={pr(t, W[i][1], W[i][1] + 12)} />
    </Kartu>;
  };
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>SYARATNYA</Rise>
    {item(0, 360, 150, <div style={{fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '60px', color: C.krem}}><Kw>Godot</Kw> 4.7 ke atas</div>)}
    {item(1, 535, 190, <><div style={{fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: "60px", color: C.kuning}}>uv</div><div style={{fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '46px', color: C.krem}}>(menjalankan server Python-nya)</div></>)}
    {item(2, 750, 190, <><div style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: C.krem}}>Klien <Kw>MCP</Kw>:</div><div style={{fontFamily: J, fontWeight: 700, fontSize: 38, lineHeight: '48px', color: C.krem}}>agen AI pendukung MCP</div></>)}
    <Rise t={t} d={70} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 975, width: 868, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.krem}}><Kw>GDScript</Kw> didukung penuh, <Kw>C#</Kw> hanya teks (menurut README)</Rise>
    <Rise t={t} d={100} dy={24} o0={0} style={{position: 'absolute', left: 72, top: 1090, width: 868, fontFamily: J, fontWeight: 700, fontSize: 34, lineHeight: '44px', color: C.krem}}>Godot AI gratis menurut README (MIT). <Kw>Agen AI: cek ketentuan layanannya sendiri</Kw></Rise>
    <Disc t={t} y={1290} d={4} teks={KR_BLOK} />
  </AbsoluteFill>;
};

const S8: React.FC<{t: number; L: string[]}> = ({t}) => {
  const baris = [[<Kw key="a">FOLLOW</Kw>, ' ATAU'], [<Kw key="b">REPOST</Kw>, ' POSTINGAN'], ['INI BIAR YANG'], ['LAIN TAU JUGA!']];
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={6 + i * 5} style={{position: 'absolute', left: 72, top: 215 + i * 84, fontFamily: J, fontWeight: 800, fontSize: 74, lineHeight: '82px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 590, opacity: pr(t, 14, 24)}}>
      <Node x={0} y={0} w={868} h={330} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 272, overflow: 'hidden', background: '#000'}}>
          <Loop durationInFrames={198}><V src="t39/hud-pp.mp4" w={862} h={537} style={{marginTop: -80}} /></Loop>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 940, transform: `scale(${0.7 * sp(t, 24, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 250, top: 945, transform: `scale(${0.7 * sp(t, 32, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <Disc t={t} y={1050} d={20} teks={KR_HUD} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1200, bottom: 0, background: C.krem}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: 1080 * pr(t, 4, 30), background: C.kuning}} />
      <div style={{position: 'absolute', left: 120, top: 40, overflow: 'hidden', transform: `scale(${0.9 + 0.1 * sp(t, 18)})`, opacity: pr(t, 16, 26)}}>
        <div style={{position: 'absolute', left: -200 + kilat * 1200, top: 0, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
        <Lockup w={640} />
      </div>
      <Rise t={t} d={34} style={{position: 'absolute', left: 120, top: 220, display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 28, height: 28, background: C.kuning, border: `4px solid ${C.gelap}`}} />
        <div style={{fontFamily: M, fontWeight: 700, fontSize: 48, color: C.gelap}}>late30_studio</div>
      </Rise>
    </div>
  </AbsoluteFill>;
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];
const B = MULAI_DTK.map((s, i) => (i === 0 ? 0 : Math.round(s * 30) - 6));

const BgKlip: React.FC<{frame: number; dari: number; ke: number; src: string; frames: number}> = ({frame, dari, ke, src, frames}) => {
  const op = pr(frame, dari - HALF, dari + HALF) * (1 - pr(frame, ke - HALF, ke + HALF));
  const from = dari - HALF;
  if (op <= 0) return null;
  return <AbsoluteFill style={{opacity: op}}>
    <Sequence from={from} durationInFrames={Math.max(1, ke + HALF - from)} layout="none">
      <AbsoluteFill style={{overflow: 'hidden'}}><Loop durationInFrames={frames}><V src={src} w={3084} h={1920} style={{position: 'absolute', left: -1000, top: 0, filter: 'blur(9px)'}} /></Loop></AbsoluteFill>
    </Sequence>
    <AbsoluteFill style={{background: 'rgba(17,19,26,0.72)'}} />
  </AbsoluteFill>;
};

export const VideoT39: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    <BgKlip frame={frame} dari={B[1]} ke={B[4]} src="t39/hud-pp.mp4" frames={198} />
    <BgKlip frame={frame} dari={B[6]} ke={B[7]} src="t39/blok-pp.mp4" frames={290} />
    <BgKlip frame={frame} dari={B[7]} ke={99999} src="t39/hud-pp.mp4" frames={198} />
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
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap2 text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
