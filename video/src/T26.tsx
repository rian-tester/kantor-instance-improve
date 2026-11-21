import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Bintang, C, Cap, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-26 REELS late30_studio: blender-mcp (9:16, 30 fps). Memakai sistem desain "Graph" yang sama dengan T-19.
 * PAYOFF (adegan 6): cuplikan demo Siddharth Ahuja (pembuat repo), video/public/t26/demo-ahujasid.mp4, 9,7 dtk, diputar 1x,
 * kamera pan: bingkai penuh -> chat -> viewport Blender -> bingkai penuh. Tidak dipercepat, isi tidak diubah.
 * Waktu adegan dari kata.json suara (detik): 0,06 / 3,26 / 7,94 / 13,04 / 16,72 / 22,54 / 33,12 / 41,26.
 * Teks layar dari naskah beku (props layar).
 */
const B = [0, 92, 232, 386, 494, 666, 982, 1224];
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar: string[][]};

const Kubus: React.FC<{cx: number; cy: number; s: number; warna?: string[]}> = ({cx, cy, s, warna = [C.krem, '#CFCBBF', '#9C998F']}) => {
  const w = s * 0.87;
  return <g stroke={C.gelap} strokeWidth={5} strokeLinejoin="round">
    <polygon points={`${cx},${cy - s} ${cx + w},${cy - s / 2} ${cx},${cy} ${cx - w},${cy - s / 2}`} fill={warna[0]} />
    <polygon points={`${cx - w},${cy - s / 2} ${cx},${cy} ${cx},${cy + s} ${cx - w},${cy + s / 2}`} fill={warna[1]} />
    <polygon points={`${cx + w},${cy - s / 2} ${cx},${cy} ${cx},${cy + s} ${cx + w},${cy + s / 2}`} fill={warna[2]} />
  </g>;
};

const Kabin: React.FC<{t: number; d: number}> = ({t, d}) => {
  const bagian = (i: number) => sp(t, d + i * 4, 16);
  const pohon = (x: number, y: number, k: number, i: number) => <g transform={`translate(${x} ${y}) scale(${bagian(i)})`} style={{transformOrigin: `${x}px ${y}px`}}>
    <rect x={-8} y={0} width={16} height={36} fill="#7A4B2A" stroke={C.gelap} strokeWidth={4} />
    <polygon points={`0,${-110 * k} ${48 * k},${-20 * k} ${-48 * k},${-20 * k}`} fill={C.kuning} stroke={C.gelap} strokeWidth={4} strokeLinejoin="round" />
    <polygon points={`0,${-70 * k} ${58 * k},${10 * k} ${-58 * k},${10 * k}`} fill="#F2A33A" stroke={C.gelap} strokeWidth={4} strokeLinejoin="round" />
  </g>;
  return <g>
    <polygon points="430,470 800,560 430,650 60,560" fill="#2A2F3F" stroke={C.garis} strokeWidth={4} transform={`scale(${bagian(0)})`} style={{transformOrigin: '430px 560px'}} />
    {pohon(150, 540, 1, 1)}
    {pohon(720, 548, 1.15, 2)}
    <g transform={`scale(${bagian(3)})`} style={{transformOrigin: '430px 540px'}}>
      <rect x={340} y={380} width={180} height={140} fill={C.krem} stroke={C.gelap} strokeWidth={5} />
      <polygon points="320,382 430,290 540,382" fill={C.pink} stroke={C.gelap} strokeWidth={5} strokeLinejoin="round" />
      <rect x={470} y={300} width={26} height={50} fill="#9C998F" stroke={C.gelap} strokeWidth={4} />
      <rect x={410} y={440} width={42} height={80} fill="#7A4B2A" stroke={C.gelap} strokeWidth={4} />
      <rect x={358} y={410} width={38} height={38} fill={C.kuning} stroke={C.gelap} strokeWidth={4} />
    </g>
  </g>;
};

const S1: React.FC<{t: number; L: string[]}> = ({t}) => {
  const baris = ['AI BIKIN', 'SCENE 3D', ''];
  const pin = sp(t, 3);
  const teks = 'bikin kabin low poly';
  const n = Math.floor(interpolate(t, [8, 34], [0, teks.length], clamp));
  const kubus = 1 - pr(t, 40, 50);
  const caret = Math.floor(t / 7) % 2 === 0;
  return <AbsoluteFill>
    {baris.slice(0, 2).map((b, i) => <Rise key={i} t={t} d={i * 4} dy={34} o0={1} style={{position: 'absolute', left: 72, top: 230 + i * 100, fontFamily: J, fontWeight: 800, fontSize: 96, lineHeight: '100px', color: C.krem, whiteSpace: 'nowrap'}}>{b}</Rise>)}
    <Rise t={t} d={8} dy={34} o0={1} style={{position: 'absolute', left: 72, top: 430, fontFamily: J, fontWeight: 800, fontSize: 96, lineHeight: '100px', color: C.kuning, whiteSpace: 'nowrap'}}>LEWAT KETIKAN</Rise>
    <div style={{position: 'absolute', left: 72, top: 600, opacity: pr(t, 0, 6), transform: `translateY(${(1 - pin) * 220}px)`}}>
      <Node x={0} y={0} w={868} h={790}>
        <svg width={862} height={730} viewBox="0 0 860 730">
<g transform="translate(0 -110)">
            {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} x2={860} y1={420 + i * 44} y2={420 + i * 44} stroke="#2A2F3F" strokeWidth={3} />)}
            <g opacity={kubus} transform={`scale(${0.7 + 0.3 * kubus})`} style={{transformOrigin: '430px 380px'}}><Kubus cx={430} cy={380} s={120} /></g>
            <Kabin t={t} d={44} />
          </g>
          <text x={830} y={40} textAnchor="end" fontFamily={M} fontWeight={500} fontSize={30} fill={C.redup}>ilustrasi</text>
          <rect x={30} y={620} width={800} height={80} rx={20} fill={C.gelap} stroke={C.garis} strokeWidth={4} />
          <text x={56} y={672} fontFamily={M} fontWeight={700} fontSize={36} fill={C.krem}>{teks.slice(0, n)}{caret && n < teks.length ? '_' : ''}</text>
        </svg>
      </Node>
    </div>
  </AbsoluteFill>;
};

const S2: React.FC<{t: number; L: string[]}> = ({t}) => {
  const n = interpolate(t, [44, 80], [0, 35.1], {...clamp, easing: Easing.out(Easing.cubic)});
  const ring = (t - 80) % 50;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 72, top: 230, width: 868, transform: `translateX(${(1 - sp(t, 3)) * 500}px)`}}>
      <Node x={0} y={0} w={868} h={420} head={C.pink}>
        <div style={{padding: '26px 30px', fontFamily: J, color: C.krem}}>
          <div style={{fontWeight: 800, fontSize: 84, lineHeight: '94px', color: C.kuning}}>blender-mcp</div>
          <div style={{fontWeight: 800, fontSize: 60, lineHeight: '70px', marginTop: 8}}>repo GitHub, MIT</div>
          <div style={{marginTop: 24}}>{[0.8, 0.55, 0.7].map((w, i) => <div key={i} style={{height: 10, marginTop: 10, borderRadius: 5, background: C.garis, width: `${w * 100 * pr(t, 14 + i * 5, 30 + i * 5)}%`}} />)}</div>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 760, display: 'flex', alignItems: 'center', gap: 30}}>
      <div style={{position: 'relative', transform: `scale(${sp(t, 40, 14)}) rotate(${(1 - sp(t, 40, 14)) * -40}deg)`}}>
        {t > 80 && <div style={{position: 'absolute', left: 95 - ring * 5, top: 95 - ring * 5, width: ring * 10, height: ring * 10, borderRadius: '50%', border: `4px solid ${C.kuning}`, opacity: 1 - ring / 50}} />}
        <Bintang s={190} fill={C.kuning} />
      </div>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 250, color: C.kuning, lineHeight: '250px'}}>{n.toFixed(1).replace('.', ',')}</div>
    </div>
    <Rise t={t} d={50} style={{position: 'absolute', left: 72, top: 1070, fontFamily: J, fontWeight: 800, fontSize: 80, color: C.krem}}>ribu bintang di GitHub</Rise>
    <Rise t={t} d={80} style={{position: 'absolute', left: 72, top: 1300, fontFamily: M, fontWeight: 500, fontSize: 36, color: C.krem}}>GitHub, dibaca 20/11/2026</Rise>
  </AbsoluteFill>;
};

const S3: React.FC<{t: number; L: string[]}> = ({t}) => {
  const paket = (i: number) => pr((t + i * 14) % 42, 0, 42, Easing.linear);
  const kursor = {x: 110 + 60 * Math.sin(t / 14), y: 90 + 40 * Math.cos(t / 11)};
  const klik = Math.floor(t / 30) % 2 === 0;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 66, top: 220, fontFamily: J, fontWeight: 800, fontSize: 200, lineHeight: '210px', color: C.kuning, letterSpacing: -3}}>MCP</Rise>
    <Rise t={t} d={6} style={{position: 'absolute', left: 72, top: 430, width: 868, fontFamily: J, fontWeight: 800, fontSize: 56, lineHeight: '66px', color: C.krem}}>jalur sambungan AI<br />ke aplikasi</Rise>
    <div style={{opacity: pr(t, 12, 24), transform: `translateX(${(1 - sp(t, 10)) * -300}px)`}}>
      <Node x={72} y={640} w={868} h={290} head={C.pink}>
        <div style={{padding: '18px 28px', fontFamily: J, color: C.krem}}>
          <div style={{fontWeight: 800, fontSize: 52, color: C.kuning}}>Claude</div>
          {[0.9, 0.62].map((w, i) => <div key={i} style={{height: 18, marginTop: 20, borderRadius: 9, background: C.garis, width: `${w * 100 * pr(t, 24 + i * 8, 40 + i * 8)}%`}} />)}
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 506, top: 930, width: 8, height: 160, background: C.garis, opacity: pr(t, 30, 40)}} />
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 498, top: 930 + paket(i) * 140, width: 24, height: 24, borderRadius: 12, background: C.kuning, opacity: t > 44 ? 1 : 0}} />)}
    <div style={{opacity: pr(t, 36, 48), transform: `translateX(${(1 - sp(t, 34)) * 300}px)`}}>
      <Node x={72} y={1090} w={868} h={330} head={C.pink}>
        <div style={{position: 'relative', height: 270}}>
          <div style={{padding: '18px 28px', fontFamily: J, fontWeight: 800, fontSize: 52, color: C.kuning}}>Blender</div>
          <svg width={420} height={220} viewBox="0 0 420 220" style={{position: 'absolute', right: 20, top: 40}}><Kubus cx={210} cy={90} s={70} /></svg>
          <svg width={60} height={60} viewBox="0 0 60 60" style={{position: 'absolute', left: kursor.x + 60, top: kursor.y + 70, transform: klik ? 'scale(1)' : 'scale(0.9)'}}>
            <polygon points="6,4 6,48 18,38 26,56 34,52 26,34 42,34" fill={C.krem} stroke={C.gelap} strokeWidth={4} strokeLinejoin="round" />
          </svg>
        </div>
      </Node>
    </div>
  </AbsoluteFill>;
};

const S4: React.FC<{t: number; L: string[]}> = ({t}) => {
  const c1 = ['claude mcp add blender', 'uvx mcp-for-blender'];
  const c2 = ['uvx mcp-for-blender', 'install-addon'];
  const tot1 = c1.join('').length;
  const tot2 = c2.join('').length;
  const n1 = Math.floor(interpolate(t, [8, 34], [0, tot1], clamp));
  const n2 = Math.floor(interpolate(t, [40, 66], [0, tot2], clamp));
  const tulis = (c: string[], n: number) => [c[0].slice(0, n), n > c[0].length ? c[1].slice(0, n - c[0].length) : ''];
  const [a1, b1] = tulis(c1, n1);
  const [a2, b2] = tulis(c2, n2);
  const caret = Math.floor(t / 8) % 2 === 0;
  const baris = (label: string, a: string, b: string, tampil: boolean) => <div style={{marginBottom: 30}}>
    <div style={{fontFamily: J, fontWeight: 700, fontSize: 34, color: C.kuning, opacity: tampil ? 1 : 0.25, marginBottom: 6}}>{label}</div>
    <div style={{minHeight: 52}}><span style={{color: C.pink}}>$ </span>{a}</div>
    <div style={{minHeight: 52, paddingLeft: 38}}>{b}</div>
  </div>;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 230, fontFamily: J, fontWeight: 800, fontSize: 92, lineHeight: '98px', color: C.krem}}><Kw>2</Kw> PERINTAH<br />DI TERMINAL</Rise>
    <div style={{position: 'absolute', left: 72, top: 470, width: 868, height: 600, opacity: pr(t, 4, 14), transform: `translateY(${(1 - sp(t, 2)) * 120}px)`}}>
      <div style={{width: 868, height: 600, background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.45)'}}>
        <div style={{height: 52, background: C.node, borderBottom: `3px solid ${C.garis}`, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 22}}>
          {[C.pink, C.kuning, C.krem].map((c, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
        </div>
        <div style={{padding: '34px 34px', fontFamily: M, fontWeight: 700, fontSize: 41, color: C.krem}}>
          {baris('untuk Claude Code', a1, b1, true)}
          {baris('untuk add-on Blender', a2, b2, n2 > 0)}
          <div style={{color: C.pink, opacity: caret ? 1 : 0}}>{n2 >= tot2 ? '$ _' : ''}</div>
        </div>
      </div>
    </div>
    <Rise t={t} d={8} style={{position: 'absolute', left: 72, top: 1120, width: 868, fontFamily: J, fontWeight: 700, fontSize: 44, color: C.kuning}}>terminal = tempat ngetik perintah</Rise>
    <Rise t={t} d={70} style={{position: 'absolute', left: 72, top: 1210, width: 868, fontFamily: J, fontWeight: 600, fontSize: 38, lineHeight: '50px', color: C.krem}}>syarat: Blender 3.0+, Python 3.10+,<br />dan uv (dari README)</Rise>
  </AbsoluteFill>;
};

const S5: React.FC<{t: number; L: string[]}> = ({t}) => {
  const tahap2 = pr(t, 78, 92, inout);
  const centang = pr(t, 34, 46);
  const tekan = t >= 128 && t < 140;
  const jalan = t >= 140;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 230, fontFamily: J, fontWeight: 800, fontSize: 80, lineHeight: '90px', color: C.krem}}>NYALAKAN<br /><Kw>ADD-ON</Kw> DI BLENDER</Rise>
    <Rise t={t} d={6} style={{position: 'absolute', left: 72, top: 450, fontFamily: J, fontWeight: 700, fontSize: 44, color: C.redup}}>add-on = program tambahan</Rise>
    <div style={{position: 'absolute', left: 72, top: 560, width: 868, height: 540, opacity: pr(t, 4, 14), transform: `translateY(${(1 - sp(t, 2)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={540} head={C.pink}>
        <div style={{position: 'relative', height: 480, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${-tahap2 * 868}px)`, padding: '34px 34px', fontFamily: M, fontWeight: 700, color: C.krem}}>
            <div style={{fontSize: 34, color: C.redup}}>Edit &gt; Preferences &gt; Add-ons</div>
            <div style={{marginTop: 54, display: 'flex', alignItems: 'center', gap: 22, padding: '22px 22px', background: C.gelap, border: `3px solid ${C.garis}`, borderRadius: 16}}>
              <div style={{width: 62, height: 62, borderRadius: 10, border: `5px solid ${C.krem}`, background: centang > 0.5 ? C.kuning : 'transparent', display: 'grid', placeItems: 'center', fontSize: 50, color: C.gelap, flex: 'none'}}>{centang > 0.5 ? '✓' : ''}</div>
              <div style={{fontSize: 36, lineHeight: '46px'}}>Interface:<br />MCP for Blender</div>
            </div>
          </div>
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - tahap2) * 868}px)`, padding: '34px 34px', fontFamily: M, fontWeight: 700, color: C.krem}}>
            <div style={{display: 'flex', gap: 14}}>
              {['Item', 'Tool', 'MCP for Blender'].map((x, i) => <div key={i} style={{fontSize: 30, padding: '12px 18px', borderRadius: 10, background: i === 2 ? C.pink : C.gelap, color: i === 2 ? C.gelap : C.redup}}>{x}</div>)}
            </div>
            <div style={{marginTop: 70, padding: '34px 20px', borderRadius: 18, textAlign: 'center', fontSize: 50, background: jalan ? C.kuning : C.pink, color: C.gelap, transform: `scale(${tekan ? 0.94 : 1})`}}>{jalan ? 'Server jalan' : 'Start MCP Server'}</div>
            <div style={{marginTop: 28, fontSize: 32, color: C.redup}}>{jalan ? 'terhubung ke Claude' : 'tekan N di viewport 3D'}</div>
          </div>
        </div>
      </Node>
    </div>
  </AbsoluteFill>;
};

const S6: React.FC<{t: number; L: string[]}> = ({t}) => {
  // jendela 930x952; video 1280x720 dengan tepi hitam (x<67 dan x>1216). Chat x 67-705, Blender x 708-1216 (diukur dari frame).
  const W = 862;
  const H = 900;
  const sF = W / 1149;
  const sC = W / 638;
  const sB = W / 508;
  const F = {s: sF, x: -67 * sF, y: (H - 720 * sF) / 2};
  const Ct = {s: sC, x: -67 * sC, y: (H - 720 * sC) / 2};
  const Bl = {s: sB, x: -708 * sB, y: -20 * sB};
  const k1 = pr(t, 56, 78, inout);
  const k2 = pr(t, 150, 176, inout);
  const k3 = pr(t, 232, 254, inout);
  const mix = (a: number, b: number, k: number) => a + (b - a) * k;
  const per = (n: 's' | 'x' | 'y') => k3 > 0 ? mix(Bl[n], Ct[n], k3) : k2 > 0 ? mix(Ct[n], Bl[n], k2) : mix(F[n], Ct[n], k1);
  const skala = per('s');
  const x = per('x');
  const y = per('y');
  const chip = (teks: string, a: number, b: number) => <div style={{position: 'absolute', right: 20, bottom: 20, padding: '10px 20px', borderRadius: 14, background: C.kuning, color: C.gelap, fontFamily: J, fontWeight: 800, fontSize: 38, opacity: pr(t, a, a + 8) * (1 - pr(t, b, b + 8))}}>{teks}</div>;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 222, width: 936, fontFamily: J, fontWeight: 700, fontSize: 44, color: C.krem}}><Kw>prompt</Kw> = perintah tertulis ke AI</Rise>
    <Rise t={t} d={4} style={{position: 'absolute', left: 72, top: 292, width: 936, fontFamily: M, fontWeight: 700, fontSize: 36, lineHeight: '46px', color: C.kuning}}>Can you create a low poly cabin in the woods like this?</Rise>
    <div style={{position: 'absolute', left: 72, top: 430, width: 868, height: 958, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 160}px)`}}>
      <Node x={0} y={0} w={868} h={958} head={C.pink}>
        <div style={{position: 'relative', width: W, height: H, overflow: 'hidden', background: '#000'}}>
          <div style={{position: 'absolute', left: x, top: y, width: 1280 * skala, height: 720 * skala}}>
            <OffthreadVideo src={staticFile('t26/demo-ahujasid.mp4')} muted style={{width: '100%', height: '100%', display: 'block'}} />
          </div>
          {chip('gambar referensi + prompt', 70, 150)}
          {chip('kabin muncul di Blender', 176, 232)}
          {chip('revisi lewat chat', 258, 400)}
        </div>
      </Node>
    </div>
    <Rise t={t} d={20} style={{position: 'absolute', left: 72, top: 1402, width: 868, fontFamily: M, fontWeight: 500, fontSize: 36, lineHeight: '44px', color: C.krem}}>Demo: YouTube @ahujasid95<br />demo lama yang sudah dipotong</Rise>
  </AbsoluteFill>;
};

const S7: React.FC<{t: number; L: string[]}> = ({t}) => {
  const a = sp(t, 14, 18);
  const b = sp(t, 130, 18);
  const stempel = sp(t, 150, 12);
  const cek = pr(t, 24, 46);
  const cincin = (t - 70) % 45;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 230, fontFamily: J, fontWeight: 800, fontSize: 64, color: C.krem}}>FITUR INTI</Rise>
    <Rise t={t} d={5} style={{position: 'absolute', left: 72, top: 310, fontFamily: J, fontWeight: 800, fontSize: 100, lineHeight: '106px', color: C.kuning, whiteSpace: 'nowrap'}}>TANPA API KEY</Rise>
    <Rise t={t} d={12} style={{position: 'absolute', left: 72, top: 440, width: 868, fontFamily: J, fontWeight: 600, fontSize: 44, color: C.krem}}>API key = kunci akses layanan</Rise>
    <div style={{position: 'absolute', left: 72, top: 600, width: 868, height: 330, transform: `scale(${a})`, transformOrigin: 'top center'}}>
      <Node x={0} y={0} w={868} h={330} head={C.kuning}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36, padding: '40px 40px'}}>
          <svg width={150} height={150} style={{overflow: 'visible'}}>{t > 70 && <circle cx={75} cy={75} r={66 + cincin * 0.9} fill="none" stroke={C.kuning} strokeWidth={5} opacity={1 - cincin / 45} />}<circle cx={75} cy={75} r={66} fill={C.kuning} stroke={C.gelap} strokeWidth={6} /><path d="M42 78 L66 102 L110 50" fill="none" stroke={C.gelap} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={120} strokeDashoffset={120 * (1 - cek)} /></svg>
          <div style={{fontFamily: J, color: C.krem}}><div style={{fontWeight: 800, fontSize: 64}}>Fitur inti</div><div style={{fontWeight: 600, fontSize: 40, color: C.redup}}>jalan tanpa key</div></div>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 1000, width: 868, height: 330, transform: `scale(${b})`, transformOrigin: 'top center'}}>
      <Node x={0} y={0} w={868} h={330} head={C.pink}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36, padding: '40px 40px'}}>
          <svg width={150} height={150} viewBox="0 0 150 150"><path d="M40 70 V50 a35 35 0 0 1 70 0 V70" fill="none" stroke={C.krem} strokeWidth={14} /><rect x={26} y={68} width={98} height={72} rx={14} fill={C.pink} stroke={C.gelap} strokeWidth={6} /><circle cx={75} cy={100} r={9} fill={C.gelap} /></svg>
          <div style={{fontFamily: J, color: C.krem}}><div style={{fontWeight: 800, fontSize: 64}}>Meshy</div><div style={{fontWeight: 600, fontSize: 40, color: C.redup}}>pembuat model 3D</div></div>
        </div>
        <div style={{position: 'absolute', right: 26, bottom: 14, padding: '6px 18px', border: `6px solid ${C.pink}`, borderRadius: 10, color: C.pink, fontFamily: J, fontWeight: 800, fontSize: 40, transform: `rotate(-8deg) scale(${stempel})`, background: 'rgba(17,19,26,0.9)'}}>BERBAYAR</div>
      </Node>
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
        <div style={{padding: '14px 28px', fontFamily: M, fontWeight: 700, fontSize: 36, lineHeight: '46px', color: C.krem}}>
          <div style={{color: C.kuning}}>KREDIT</div>
          <div>github.com/ahujasid/blender-mcp</div>
          <div>MIT, (c)&nbsp;2025&nbsp;Siddharth&nbsp;Ahuja</div>
          <div>Demo: YouTube @ahujasid95</div>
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
        <div style={{position: 'absolute', top: 0, left: -200 + kilat * 1200, width: 90, height: 260, background: 'rgba(255,201,60,0.45)', transform: 'skewX(-20deg)'}} />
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

export const VideoT26: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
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
