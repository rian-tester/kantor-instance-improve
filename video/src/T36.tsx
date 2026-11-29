import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-36 REELS late30_studio: repo htdt/godogen (skill agen AI yang bikin game Godot), 9:16, 30 fps. Sistem desain "Graph" sama dengan T-19/T-29.
 * KONSEP: tiap adegan = satu node di graf; pindah adegan = kamera menggeser sepanjang kabel (SceneWrap T19). Klip demo dipakai sebagai bukti gerak (adegan 1-4, 8),
 * adegan 2 dan 5-7 punya klip game diburamkan tipis + digelapkan di latar (bukan blur penuh sepanjang video). Terminal diketik per karakter, langkah tercentang, gembok.
 * KLIP (tanpa suara, dimute): video/public/t36/*.mp4 dipotong dari demo "Godogen: From a Text Prompt to a Godot 4 Game" (Alex Ermolov, YouTube @alex.ermolov), izin owner 28/11/2026.
 *   balap.mp4 = klip 12-15,6 dtk | bg-balap = 18-25,5 | ams = 56-59 | hutan = 38-40,7 | ski = 93,4-102,4 (tidak melintasi cut 93,3 dan 102,7)
 *   bg-danau = 34,6-45,6 | bg-ams = 62-70 | tutup = 110-114 (kartu "Powered by Claude Code").
 * Waktu adegan dari kalimat caption (mulai - 6 frame). Teks layar dari naskah beku (props layar).
 * FRAME HERO: ~ 45 (hook, trek balap), ~ B[3]+150 (snowboard + lencana tanggal), ~ B[4]+180 (tiga langkah tercentang).
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar: string[][]};

const KREDIT = 'Klip: Alex Ermolov (YouTube @alex.ermolov), htdt/godogen';
const V: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties}> = ({src, w, h, style}) => (
  <OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block', ...style}} />
);

const Kredit: React.FC<{t: number; y: number; d?: number; extra?: string}> = ({t, y, d = 6, extra}) => (
  <Rise t={t} d={d} dy={20} o0={0.9} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '38px', color: C.krem}}>
    <span style={{color: C.kuning}}>{KREDIT.split(':')[0]}:</span>{KREDIT.slice(KREDIT.indexOf(':') + 1)}{extra ? <div style={{color: C.krem}}>{extra}</div> : null}
  </Rise>
);

const Cek: React.FC<{p: number; s?: number}> = ({p, s = 64}) => (
  <svg width={s} height={s} viewBox="0 0 64 64"><circle cx={32} cy={32} r={28} fill={p > 0.5 ? C.kuning : 'transparent'} stroke={C.krem} strokeWidth={5} /><path d="M17 33 L28 44 L47 21" fill="none" stroke={C.gelap} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} /></svg>
);

const Cap2: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 72, right: 150, bottom: 215, padding: '12px 22px', background: 'rgba(17,19,26,0.9)', border: `3px solid ${C.garis}`, borderRadius: 16, color: C.krem, fontFamily: J, fontWeight: 600, fontSize: 34, lineHeight: '44px', opacity: pr(f, 0, 5)}}>{text}</div>;
};

// ---------- adegan ----------
const S1: React.FC<{t: number}> = ({t}) => {
  const z = 1 + t * 0.0017;
  const geser = interpolate(t, [0, 95], [60, -60], clamp);
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '84px', color: C.krem, whiteSpace: 'nowrap'}}>GAME <Kw>3D</Kw> INI DIBUAT</Rise>
    <Rise t={t} d={4} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 299, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '84px', color: C.krem, whiteSpace: 'nowrap'}}>DARI DESKRIPSI TEKS</Rise>
    <Rise t={t} d={10} dy={16} o0={1} style={{position: 'absolute', left: 72, top: 410, fontFamily: M, fontWeight: 700, fontSize: 36, color: C.kuning}}>Contoh dari demo godogen</Rise>
    <div style={{position: 'absolute', left: 72, top: 490, transform: `scale(${0.96 + 0.04 * sp(t, 0)})`, transformOrigin: 'top left'}}>
      <Node x={0} y={0} w={868} h={900} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 842, overflow: 'hidden', background: '#000'}}>
          <div style={{position: 'absolute', left: -319 + geser * 0.5, top: 0, transform: `scale(${z})`, transformOrigin: 'center'}}>
            <V src="t36/balap.mp4" w={1500} h={842} />
          </div>
        </div>
      </Node>
    </div>
    <Kredit t={t} y={1410} d={4} />
  </AbsoluteFill>;
};

const S2: React.FC<{t: number}> = ({t}) => {
  const cmd = 'npx skills add htdt/godogen';
  const n = Math.floor(interpolate(t, [100, 172], [0, cmd.length], clamp));
  const caret = Math.floor(t / 8) % 2 === 0;
  const a = cmd.slice(0, n);
  const b = '';
  const def = (d: number, k: string, rest: string) => <Rise t={t} d={d} dy={30} style={{position: 'absolute', left: 72, top: d < 50 ? 225 : 330, width: 868, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '54px', color: C.krem}}><Kw>{k}</Kw>{rest}</Rise>;
  return <AbsoluteFill>
    {def(20, 'skill', ' = paket tambahan untuk agen AI')}
    {def(84, 'terminal', ' = jendela untuk mengetik perintah')}
    <div style={{position: 'absolute', left: 72, top: 520, opacity: pr(t, 4, 14), transform: `translateY(${(1 - sp(t, 2)) * 160}px)`}}>
      <div style={{width: 868, height: 400, background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
        <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
          {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
        </div>
        <div style={{padding: '44px 34px', fontFamily: M, fontWeight: 700, fontSize: 44, lineHeight: '86px', whiteSpace: 'nowrap', color: C.krem}}>
          <div style={{minHeight: 86}}><span style={{color: C.pink}}>$ </span>{a}{caret ? <span style={{color: C.kuning}}>_</span> : ''}</div>
          <div style={{minHeight: 86, paddingLeft: 34}}>{b}</div>
        </div>
      </div>
    </div>
    <Kredit t={t} y={960} d={14} />
  </AbsoluteFill>;
};

const S3: React.FC<{t: number}> = ({t}) => {
  const kata = 'Prompt in, Godot game out. No human in the loop.'.split(' ');
  const mulai = 48;
  const garis = pr(t, 40, 78);
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 72, top: 225, opacity: pr(t, 0, 8), transform: `translateX(${(1 - sp(t, 0)) * 200}px)`}}>
      <Node x={0} y={0} w={868} h={543} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 485, background: '#000'}}>
          <Sequence from={0} durationInFrames={90} layout="none"><V src="t36/ams.mp4" w={862} h={485} /></Sequence>
          <Sequence from={90} durationInFrames={100} layout="none"><V src="t36/hutan.mp4" w={862} h={485} /></Sequence>
        </div>
      </Node>
    </div>
    <svg width={1080} height={400} style={{position: 'absolute', left: 0, top: 760}}>
      <path d="M506 8 V 70" stroke={C.pink} strokeWidth={8} strokeDasharray="12 10" strokeDashoffset={-t} opacity={garis} />
      <circle cx={506} cy={4} r={11} fill={C.kuning} stroke={C.gelap} strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: 72, top: 840, opacity: pr(t, 22, 34), transform: `translateY(${(1 - sp(t, 22)) * 80}px)`}}>
      <Node x={0} y={0} w={868} h={400} head={C.pink}>
        <div style={{padding: '34px 36px', fontFamily: J, fontWeight: 800, fontSize: 60, lineHeight: '72px', color: C.krem}}>
          {kata.map((k, i) => <span key={i} style={{opacity: pr(t, mulai + i * 4, mulai + i * 4 + 5), color: i >= 6 && i <= 8 ? C.kuning : C.krem}}>{k}{' '}</span>)}
        </div>
        <div style={{position: 'absolute', left: 36, bottom: 18, fontFamily: M, fontWeight: 700, fontSize: 32, color: C.redup}}>Tulisan di klip demo</div>
      </Node>
    </div>
    <Kredit t={t} y={1280} d={6} />
  </AbsoluteFill>;
};

const S4: React.FC<{t: number}> = ({t}) => {
  const stamp = sp(t, 80, 12);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 62, lineHeight: '70px', color: C.krem, whiteSpace: 'nowrap'}}>SIMULATOR SNOWBOARD <Kw>3D</Kw></Rise>
    <Rise t={t} d={6} dy={20} style={{position: 'absolute', left: 72, top: 318, display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{fontFamily: M, fontWeight: 700, fontSize: 36, color: C.krem}}>Contoh dari demo</div>
      <div style={{padding: '4px 20px', borderRadius: 12, background: C.kuning, color: C.gelap, fontFamily: J, fontWeight: 800, fontSize: 40, transform: `scale(${t < 80 ? 0.001 : stamp}) rotate(${(1 - stamp) * -8}deg)`, transformOrigin: 'left center'}}>14 MARET 2026</div>
    </Rise>
    <div style={{position: 'absolute', left: 72, top: 410, opacity: pr(t, 0, 8), transform: `translateY(${(1 - sp(t, 0)) * 160}px)`}}>
      <Node x={0} y={0} w={868} h={698} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 640, background: '#000'}}>
          <Sequence from={0} durationInFrames={290} layout="none"><V src="t36/ski.mp4" w={862} h={640} /></Sequence>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1140, width: 868, opacity: pr(t, 146, 158), transform: `translateX(${(1 - sp(t, 146)) * 300}px)`}}>
      <div style={{padding: '22px 30px', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 24, fontFamily: J, fontWeight: 700, fontSize: 40, lineHeight: '52px', color: C.krem}}>Menurut penulis repo, demo ini sekarang <Kw>terasa biasa</Kw> dan repo sudah banyak berubah</div>
    </div>
    <Kredit t={t} y={1370} d={8} />
  </AbsoluteFill>;
};

const S5: React.FC<{t: number}> = ({t}) => {
  const tpl = '(deskripsi game kamu)';
  const n = Math.floor(interpolate(t, [66, 120], [0, tpl.length], clamp));
  const caret = Math.floor(t / 8) % 2 === 0;
  const langkah: [number, number, number, string, string][] = [
    [30, 54, 400, 'Buka agen AI, mis. Claude Code', '1'],
    [62, 96, 590, 'Jelaskan game yang kamu mau', '2'],
    [92, 172, 780, 'Sebut batas biaya untuk gambar, 3D, suara: gratis, lokal saja, atau anggaran', '3'],
  ];
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>VERSI KAMU</Rise>
    {langkah.map(([d, c, y, teks, no], i) => {
      const cek = pr(t, c, c + 14);
      return <div key={i} style={{position: 'absolute', left: 72, top: y, width: 868, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 400}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 26px', background: C.node, border: `3px solid ${cek > 0.5 ? C.kuning : C.garis}`, borderRadius: 22}}>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 64, color: C.kuning, width: 44}}>{no}</div>
          <div style={{flex: 1, fontFamily: J, fontWeight: 800, fontSize: i === 2 ? 38 : 44, lineHeight: i === 2 ? '48px' : '56px', color: C.krem}}>{teks}</div>
          <Cek p={cek} />
        </div>
      </div>;
    })}
    <div style={{position: 'absolute', left: 72, top: 1140, width: 868, opacity: pr(t, 62, 74)}}>
      <div style={{padding: '24px 28px', background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 20, fontFamily: M, fontWeight: 700, fontSize: 40, color: C.krem}}>
        <span style={{color: C.pink}}>&gt; </span>{tpl.slice(0, n)}{caret ? <span style={{color: C.kuning}}>_</span> : ''}
      </div>
    </div>
  </AbsoluteFill>;
};

const S6: React.FC<{t: number}> = ({t}) => {
  const kartu = (d: number, y: number, h: number, ikon: React.ReactNode, isi: React.ReactNode) => (
    <div key={d} style={{position: 'absolute', left: 72, top: y, width: 868, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 400}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 28px', minHeight: h, boxSizing: 'border-box', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 22}}>
        {ikon}
        <div style={{flex: 1}}>{isi}</div>
      </div>
    </div>
  );
  const teksBesar = (s: React.ReactNode) => <div style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: C.krem}}>{s}</div>;
  const hex = <svg width={90} height={90} viewBox="0 0 100 100"><polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill={C.kuning} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" /><text x={50} y={64} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={36} fill={C.gelap}>JS</text></svg>;
  const chip = <svg width={90} height={90} viewBox="0 0 100 100"><rect x={22} y={22} width={56} height={56} rx={8} fill={C.pink} stroke={C.gelap} strokeWidth={6} />{[30, 50, 70].map((p) => <React.Fragment key={p}><line x1={p} y1={8} x2={p} y2={22} stroke={C.krem} strokeWidth={6} /><line x1={p} y1={78} x2={p} y2={92} stroke={C.krem} strokeWidth={6} /><line x1={8} y1={p} x2={22} y2={p} stroke={C.krem} strokeWidth={6} /><line x1={78} y1={p} x2={92} y2={p} stroke={C.krem} strokeWidth={6} /></React.Fragment>)}</svg>;
  const kunci = <svg width={90} height={90} viewBox="0 0 100 100"><circle cx={32} cy={50} r={20} fill="none" stroke={C.kuning} strokeWidth={10} /><path d="M52 50 H92 M78 50 V66 M66 50 V62" stroke={C.kuning} strokeWidth={10} strokeLinecap="round" fill="none" /></svg>;
  const sedia = ['OpenAI', 'xAI', 'Gemini', 'Tripo'];
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>SYARATNYA</Rise>
    {kartu(8, 400, 130, hex, teksBesar(<>Perlu <Kw>Node.js</Kw></>))}
    {kartu(60, 570, 190, chip, teksBesar(<>3D lokal gratis: butuh <Kw>GPU NVIDIA</Kw></>))}
    {kartu(130, 800, 330, kunci, <>
      {teksBesar(<>Kunci layanan berbayar (API key): <Kw>opsional</Kw></>)}
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 24}}>
        {sedia.map((s, i) => <div key={s} style={{padding: '8px 22px', borderRadius: 14, border: `3px solid ${C.garis}`, background: C.gelap, fontFamily: M, fontWeight: 700, fontSize: 34, color: C.krem, opacity: pr(t, 148 + i * 6, 156 + i * 6), transform: `scale(${sp(t, 148 + i * 6, 14)})`}}>{s}</div>)}
      </div>
    </>)}
  </AbsoluteFill>;
};

const S7: React.FC<{t: number}> = ({t}) => {
  const kunci = pr(t, 40, 52);
  const goyang = t > 56 && t < 74 ? Math.sin(t * 1.6) * 7 : 0;
  const denyut = 1 + 0.03 * Math.sin(t / 6);
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '86px', color: C.kuning, whiteSpace: 'nowrap'}}>BATAS BIAYA</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 301, fontFamily: J, fontWeight: 800, fontSize: 76, lineHeight: '86px', color: C.krem, whiteSpace: 'nowrap'}}>TIDAK DISEBUT?</Rise>
    <div style={{position: 'absolute', left: 72, top: 470, opacity: pr(t, 10, 22), transform: `translateY(${(1 - sp(t, 8)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={300} head={C.pink}>
        <div style={{padding: '36px 36px', fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '62px', color: C.krem}}>Agen <Kw>bertanya dulu</Kw> sebelum memakai layanan berbayar yang pertama</div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 860, width: 868, height: 300}}>
      <div style={{position: 'absolute', left: 0, top: 70, width: 868, height: 160, borderRadius: 24, background: C.node, border: `3px dashed ${C.garis}`, opacity: pr(t, 28, 40)}}>
        <div style={{position: 'absolute', left: 36, top: 52, fontFamily: M, fontWeight: 700, fontSize: 40, color: C.redup}}>layanan berbayar</div>
        <div style={{position: 'absolute', right: 40, top: 40, fontFamily: M, fontWeight: 700, fontSize: 54, color: C.kuning}}>$</div>
      </div>
      <svg width={220} height={260} viewBox="-110 -140 220 260" style={{position: 'absolute', left: 520 + goyang, top: 20, opacity: kunci, transform: `scale(${(0.6 + 0.4 * sp(t, 40, 14)) * denyut})`}}>
        <path d="M-46 -30 V-62 a46 46 0 0 1 92 0 V-30" fill="none" stroke={C.krem} strokeWidth={16} />
        <rect x={-66} y={-34} width={132} height={104} rx={18} fill={C.kuning} stroke={C.gelap} strokeWidth={7} />
        <circle cx={0} cy={10} r={13} fill={C.gelap} /><rect x={-5} y={14} width={10} height={30} fill={C.gelap} />
      </svg>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1200, display: 'flex', gap: 12, opacity: pr(t, 96, 108)}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: C.kuning, opacity: 0.35 + 0.65 * (Math.floor(t / 8) % 3 === i ? 1 : 0)}} />)}
    </div>
  </AbsoluteFill>;
};

const S8: React.FC<{t: number}> = ({t}) => {
  const baris = [[<Kw key="a">FOLLOW</Kw>, ' ATAU'], [<Kw key="b">REPOST</Kw>, ' POSTINGAN'], ['INI BIAR YANG'], ['LAIN TAU JUGA!']];
  const kilat = (t % 90) / 90;
  const denyut = 1 + 0.05 * Math.sin(t / 5);
  return <AbsoluteFill>
    {baris.map((b, i) => <Rise key={i} t={t} d={6 + i * 5} style={{position: 'absolute', left: 72, top: 215 + i * 84, fontFamily: J, fontWeight: 800, fontSize: 74, lineHeight: '82px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <div style={{position: 'absolute', left: 72, top: 590, opacity: pr(t, 14, 24)}}>
      <Node x={0} y={0} w={868} h={330} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 272, overflow: 'hidden', background: '#000'}}>
          <V src="t36/tutup.mp4" w={862} h={485} style={{marginTop: -106}} />
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 945, transform: `scale(${0.7 * sp(t, 24, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 250, top: 950, transform: `scale(${0.7 * sp(t, 32, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <Kredit t={t} y={1070} d={20} extra="Powered by Claude Code (tulisan di klip)" />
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
const MULAI_KALIMAT_13 = [0, 1, 3, 5, 7, 8, 11, 12];

const BgKlip: React.FC<{frame: number; dari: number; ke: number; children: React.ReactNode}> = ({frame, dari, ke, children}) => {
  const op = pr(frame, dari - HALF, dari + HALF) * (1 - pr(frame, ke - HALF, ke + HALF));
  return <AbsoluteFill style={{opacity: op}}>
    {children}
    <AbsoluteFill style={{background: 'rgba(17,19,26,0.6)'}} />
  </AbsoluteFill>;
};

export const VideoT36: React.FC<Props> = ({vo, voVolume = 1, caption}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const idx = cap.length === 13 ? MULAI_KALIMAT_13 : [0, 1, 2, 3, 4, 5, 6, 7];
  const B = SCENES.map((_, i) => (i === 0 ? 0 : Math.max(1, Math.round((cap[idx[i]]?.mulai ?? i * 5) * 30) - 6)));
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  const bgBlur: React.CSSProperties = {position: 'absolute', left: -210, top: 0, filter: 'blur(9px)'};
  const d2 = B[1] - HALF;
  const l2 = B[2] + HALF - d2;
  const d5 = B[4] - HALF;
  const l5 = B[7] + HALF - d5;
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    <BgKlip frame={frame} dari={B[1]} ke={B[2]}>
      <Sequence from={d2} durationInFrames={l2} layout="none"><AbsoluteFill style={{overflow: 'hidden'}}><V src="t36/bg-balap.mp4" w={1500} h={1920} style={bgBlur} /></AbsoluteFill></Sequence>
    </BgKlip>
    <BgKlip frame={frame} dari={B[4]} ke={B[7]}>
      <Sequence from={d5} durationInFrames={330} layout="none"><AbsoluteFill style={{overflow: 'hidden'}}><V src="t36/bg-danau.mp4" w={1500} h={1920} style={bgBlur} /></AbsoluteFill></Sequence>
      <Sequence from={d5 + 320} durationInFrames={Math.max(1, l5 - 320)} layout="none"><AbsoluteFill style={{overflow: 'hidden', opacity: pr(frame, d5 + 320, d5 + 334)}}><V src="t36/bg-ams.mp4" w={1500} h={1920} style={bgBlur} /></AbsoluteFill></Sequence>
    </BgKlip>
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
    {cap.map((c, i) => {
      const a = Math.floor(c.mulai * 30);
      const z = Math.ceil(c.akhir * 30);
      return <Sequence key={i} from={a} durationInFrames={Math.max(1, z - a)} layout="none"><Cap2 text={c.kalimat} /></Sequence>;
    })}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
  </AbsoluteFill>;
};
