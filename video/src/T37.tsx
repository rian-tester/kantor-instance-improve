import React from 'react';
import {AbsoluteFill, Audio, Loop, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, HALF, J, Kw, Lockup, M, Node, Rise, SceneWrap, clamp, inout, pr, sp} from './T19';

/*
 * T-37 REELS late30_studio: repo leigest519/OpenGame (agen yang membangun game web dari satu prompt), 9:16, 30 fps. Sistem desain "Graph" sama dengan T-19/T-36.
 * KONSEP: tiap adegan = satu node di graf; pindah adegan = kamera menggeser sepanjang kabel (SceneWrap T19).
 * KLIP (tanpa suara, dimute) dari tiga demo OpenGame di README, dipotong ffmpeg ke video/public/t37/ (1350x900):
 *   marvel-a.mp4 = Marvel Avengers: Infinity Strike 0-3,2 dtk | marvel-b.mp4 = 3,8-7,0 (lewat glitch transisi 3,5-3,8)
 *   hp.mp4 = Harry Potter: Arithmancy Academy 5,4-8,6 | kof.mp4 = K.O.F: Celestial Showdown 4,0-7,5
 * Waktu adegan dari kata audio (Scribe): mulai kalimat - 6 frame. Teks layar dari naskah beku v3 (props layar).
 * FRAME HERO: ~ 40 (hook Marvel), ~ B[1]+110 (bintang 3,2 ribu), ~ B[2]+150 (lima baris tercentang), ~ B[6]+130 (duel kartu HP).
 */
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type Props = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; naskah?: string; layar: string[][]};

const DISCLAIMER = 'Nama dan karakter milik pemiliknya masing-masing; late30 tidak berafiliasi.';
const KREDIT = 'Demo: repo leigest519/OpenGame (Apache-2.0)';
const MULAI_DTK = [0, 2.74, 7.76, 12.96, 19.6, 27.96, 33.76, 39.66];

const V: React.FC<{src: string; w: number; h: number; style?: React.CSSProperties}> = ({src, w, h, style}) => (
  <OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, objectFit: 'cover', display: 'block', ...style}} />
);

const Disc: React.FC<{t: number; y: number; d?: number; tanpaKredit?: boolean}> = ({t, y, d = 6}) => (
  <Rise t={t} d={d} dy={20} o0={0.9} style={{position: 'absolute', left: 72, top: y, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '38px', color: C.krem}}>
    <div>{DISCLAIMER}</div>
    <div><span style={{color: C.kuning}}>Demo:</span>{KREDIT.slice(5)}</div>
  </Rise>
);

const Cek: React.FC<{p: number; s?: number}> = ({p, s = 56}) => (
  <svg width={s} height={s} viewBox="0 0 64 64"><circle cx={32} cy={32} r={28} fill={p > 0.5 ? C.kuning : 'transparent'} stroke={C.krem} strokeWidth={5} /><path d="M17 33 L28 44 L47 21" fill="none" stroke={C.gelap} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - p)} /></svg>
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
    <div style={{padding: '22px 30px', fontFamily: M, fontWeight: 700, color: C.krem, whiteSpace: 'nowrap'}}>{children}</div>
  </div>
);

const ketik = (t: number, a: number, b: number, s: string) => s.slice(0, Math.floor(interpolate(t, [a, b], [0, s.length], clamp)));

// ---------- adegan ----------
const S1: React.FC<{t: number; L: string[]}> = ({t}) => {
  const pan = interpolate(t, [0, 90], [-60, -251], clamp);
  return <AbsoluteFill>
    <Rise t={t} d={0} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 70, lineHeight: '78px', color: C.krem, whiteSpace: 'nowrap'}}>SATU <Kw>PROMPT</Kw>, LALU AI</Rise>
    <Rise t={t} d={4} dy={30} o0={1} style={{position: 'absolute', left: 72, top: 293, fontFamily: J, fontWeight: 800, fontSize: 70, lineHeight: '78px', color: C.krem, whiteSpace: 'nowrap'}}>MEMBANGUN GAME INI</Rise>
    <Rise t={t} d={10} dy={16} o0={1} style={{position: 'absolute', left: 72, top: 395, fontFamily: M, fontWeight: 700, fontSize: 36, color: C.kuning}}>Contoh dari demo OpenGame</Rise>
    <div style={{position: 'absolute', left: 72, top: 470, transform: `scale(${0.96 + 0.04 * sp(t, 0)})`, transformOrigin: 'top left'}}>
      <Node x={0} y={0} w={868} h={800} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 742, overflow: 'hidden', background: '#000'}}>
          <div style={{position: 'absolute', left: pan, top: 0}}><V src="t37/marvel-a.mp4" w={1113} h={742} /></div>
        </div>
      </Node>
    </div>
    <Disc t={t} y={1300} d={4} />
  </AbsoluteFill>;
};

const S2: React.FC<{t: number; L: string[]}> = ({t}) => {
  const v = interpolate(t, [70, 125], [0, 3.2], {...clamp, easing: inout});
  const angka = v.toFixed(1).replace('.', ',');
  const denyut = t > 125 ? 1 + 0.04 * Math.sin((t - 125) / 4) : 1;
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 118, lineHeight: '126px', color: C.krem, whiteSpace: 'nowrap'}}>Open<Kw>Game</Kw></Rise>
    <Rise t={t} d={26} dy={30} style={{position: 'absolute', left: 72, top: 360, width: 868, fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem}}><Kw>repo</Kw> = folder kode yang terbuka di GitHub</Rise>
    <div style={{position: 'absolute', left: 72, top: 520, opacity: pr(t, 44, 56), transform: `translateY(${(1 - sp(t, 44)) * 160}px)`}}>
      <Node x={0} y={0} w={868} h={470} head={C.pink}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '44px 40px 0'}}>
          <svg width={130} height={130} viewBox="0 0 100 100" style={{transform: `scale(${denyut}) rotate(${(1 - pr(t, 60, 100)) * -40}deg)`}}><polygon points="50,6 62,37 95,38 69,58 78,91 50,72 22,91 31,58 5,38 38,37" fill={C.kuning} stroke={C.gelap} strokeWidth={5} strokeLinejoin="round" /></svg>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 136, lineHeight: '140px', color: C.kuning, whiteSpace: 'nowrap'}}>{angka}<span style={{fontSize: 72, color: C.krem}}> ribu</span></div>
        </div>
        <div style={{padding: '16px 40px 0', fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '56px', color: C.krem}}>bintang di GitHub per 28 Nov 2026</div>
        <div style={{margin: '26px 40px 0', height: 14, borderRadius: 7, background: C.garis, overflow: 'hidden'}}><div style={{width: `${(v / 3.2) * 100}%`, height: 14, background: C.kuning}} /></div>
      </Node>
    </div>
    <Rise t={t} d={104} dy={30} style={{position: 'absolute', left: 72, top: 1040, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{padding: '10px 28px', borderRadius: 16, background: C.node, border: `3px solid ${C.kuning}`, fontFamily: M, fontWeight: 700, fontSize: 40, color: C.krem}}>Lisensi Apache-2.0</div>
    </Rise>
    <Disc t={t} y={1230} d={14} />
  </AbsoluteFill>;
};

const S3: React.FC<{t: number; L: string[]}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const url = 'https://github.com/leigest519/OpenGame.git';
  const perintah: {a: number; b: number; teks: string}[] = [
    {a: 14, b: 60, teks: `git clone ${url}`},
    {a: 64, b: 80, teks: 'cd OpenGame'},
    {a: 86, b: 102, teks: 'npm install'},
    {a: 108, b: 126, teks: 'npm run build'},
    {a: 130, b: 144, teks: 'npm link'},
  ];
  const selesai = perintah.map((p) => pr(t, p.b + 2, p.b + 12));
  const jumlah = selesai.filter((s) => s > 0.5).length;
  const aktif = perintah.reduce((a, p, i) => (t >= p.a ? i : a), 0);
  const kursor = (i: number) => (i === aktif && caret && selesai[i] < 0.5 ? <span style={{color: C.kuning}}>_</span> : '');
  const tampil = perintah.map((p) => ketik(t, p.a, p.b, p.teks));
  const baris = (i: number, isi: React.ReactNode, tinggi = 70) => <div style={{height: tinggi, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 44}}>
    <div>{isi}</div>
    <Cek p={selesai[i]} />
  </div>;
  return <AbsoluteFill>
    <Rise t={t} d={16} dy={30} style={{position: 'absolute', left: 72, top: 215, width: 868, fontFamily: J, fontWeight: 800, fontSize: 44, lineHeight: '54px', color: C.krem}}><Kw>terminal</Kw> = jendela untuk mengetik perintah</Rise>
    <div style={{position: 'absolute', left: 72, top: 360, opacity: pr(t, 2, 12), transform: `translateY(${(1 - sp(t, 0)) * 160}px)`}}>
      <Jendela w={868} h={620}>
        <div style={{height: 76, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 44}}>
          <div><span style={{color: C.pink}}>$ </span>{tampil[0].slice(0, 10).trimEnd()}</div>
          <Cek p={selesai[0]} />
        </div>
        <div style={{height: 46, fontSize: 30, paddingLeft: 40, color: C.krem}}>{tampil[0].slice(10)}{kursor(0)}</div>
        {[1, 2, 3, 4].map((i) => <React.Fragment key={i}>{baris(i, <><span style={{color: C.pink}}>$ </span>{tampil[i]}{kursor(i)}</>)}</React.Fragment>)}
      </Jendela>
    </div>
    <Rise t={t} d={60} dy={60} style={{position: 'absolute', left: 72, top: 1030, width: 868}}>
      <Node x={0} y={0} w={868} h={400} head={C.pink} style={{position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '44px 40px 0'}}>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 200, lineHeight: '206px', color: C.kuning, minWidth: 130}}>{jumlah}</div>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '60px', color: C.krem}}>dari 5<br />perintah README</div>
        </div>
        <div style={{display: 'flex', gap: 14, padding: '18px 40px 0'}}>
          {perintah.map((_, i) => <div key={i} style={{flex: 1, height: 22, borderRadius: 11, background: selesai[i] > 0.5 ? C.kuning : C.garis}} />)}
        </div>
      </Node>
    </Rise>
  </AbsoluteFill>;
};

const S4: React.FC<{t: number; L: string[]}> = ({t}) => {
  const caret = Math.floor(t / 8) % 2 === 0;
  const a = ketik(t, 8, 26, 'opengame -p');
  const b = ketik(t, 28, 44, '"(deskripsi game kamu)"');
  const c = ketik(t, 46, 56, '--yolo');
  const isian = pr(t, 34, 46);
  const denyut = 1 + 0.025 * Math.sin(t / 5);
  const kartu = (d: number, y: number, h: number, isi: React.ReactNode) => (
    <div style={{position: 'absolute', left: 72, top: y, width: 868, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 400}px)`}}>
      <div style={{padding: '22px 30px', minHeight: h, boxSizing: 'border-box', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 22, fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '62px', color: C.krem}}>{isi}</div>
    </div>
  );
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>VERSI KAMU</Rise>
    <div style={{position: 'absolute', left: 72, top: 360, opacity: pr(t, 2, 10), transform: `translateY(${(1 - sp(t, 0)) * 120}px)`}}>
      <Jendela w={868} h={370}>
        <div style={{height: 80, fontSize: 44}}><span style={{color: C.pink}}>$ </span>{a}{t < 28 && caret ? <span style={{color: C.kuning}}>_</span> : ''}</div>
        <div style={{height: 80, fontSize: 44, paddingLeft: 34}}>
          <span style={{background: isian > 0.5 ? `rgba(255,201,60,${0.14 + 0.1 * Math.sin(t / 5)})` : 'transparent', outline: isian > 0.5 ? `3px dashed ${C.kuning}` : 'none', outlineOffset: 6, borderRadius: 6, color: isian > 0.5 ? C.kuning : C.krem, display: 'inline-block', transform: `scale(${isian > 0.5 ? denyut : 1})`, transformOrigin: 'left center'}}>{b}</span>{t >= 28 && t < 46 && caret ? <span style={{color: C.kuning}}>_</span> : ''}
        </div>
        <div style={{height: 80, fontSize: 44, paddingLeft: 34, color: C.pink}}>{c}{t >= 46 && caret ? <span style={{color: C.kuning}}>_</span> : ''}</div>
      </Jendela>
    </div>
    {kartu(36, 780, 170, <><Kw>prompt</Kw> = deskripsi game yang kamu tulis</>)}
    {kartu(104, 990, 170, <><Kw>agen</Kw> = AI yang mengerjakan tugas sendiri</>)}
    <Rise t={t} d={118} dy={30} style={{position: 'absolute', left: 72, top: 1200, width: 868, opacity: pr(t, 118, 126)}}>
      <div style={{padding: '22px 28px', background: C.gelap, border: `3px dashed ${C.garis}`, borderRadius: 20, fontFamily: M, fontWeight: 700, fontSize: 32, lineHeight: '46px', color: C.krem}}><span style={{color: C.kuning}}>Contoh README:</span> Build a Snake clone with WASD controls and a dark theme.</div>
    </Rise>
  </AbsoluteFill>;
};

const S5: React.FC<{t: number; L: string[]}> = ({t}) => {
  const kartu = (d: number, y: number, h: number, ikon: React.ReactNode, isi: React.ReactNode) => (
    <div style={{position: 'absolute', left: 72, top: y, width: 868, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 400}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 28px', minHeight: h, boxSizing: 'border-box', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 22}}>
        {ikon}
        <div style={{flex: 1}}>{isi}</div>
      </div>
    </div>
  );
  const hex = <svg width={90} height={90} viewBox="0 0 100 100"><polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill={C.kuning} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" /><text x={50} y={64} textAnchor="middle" fontFamily={M} fontWeight={700} fontSize={36} fill={C.gelap}>JS</text></svg>;
  const kunci = <svg width={90} height={90} viewBox="0 0 100 100" style={{transform: `scale(${1 + 0.05 * Math.sin(t / 6)})`}}><circle cx={32} cy={50} r={20} fill="none" stroke={C.kuning} strokeWidth={10} /><path d="M52 50 H92 M78 50 V66 M66 50 V62" stroke={C.kuning} strokeWidth={10} strokeLinecap="round" fill="none" /></svg>;
  const koin = <svg width={90} height={90} viewBox="0 0 100 100"><circle cx={50} cy={50} r={38} fill="none" stroke={C.pink} strokeWidth={9} /><text x={50} y={66} textAnchor="middle" fontFamily={J} fontWeight={800} fontSize={48} fill={C.pink}>$</text></svg>;
  const opsi = ['gambar', 'video', 'audio'];
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: J, fontWeight: 800, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>SYARATNYA</Rise>
    {kartu(14, 380, 130, hex, <div style={{fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '60px', color: C.krem}}><Kw>Node.js</Kw> 20 ke atas</div>)}
    {kartu(68, 560, 310, kunci, <>
      <div style={{fontFamily: M, fontWeight: 700, fontSize: 40, lineHeight: '50px', color: C.kuning}}>OPENAI_API_KEY wajib</div>
      <div style={{fontFamily: J, fontWeight: 700, fontSize: 36, lineHeight: '48px', color: C.krem, marginTop: 10}}>(kunci API untuk model AI dari OpenAI atau penyedia yang kompatibel)</div>
    </>)}
    {kartu(100, 920, 330, koin, <>
      <div style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '56px', color: C.krem}}><Kw>Biaya ikut penyedia.</Kw></div>
      <div style={{fontFamily: J, fontWeight: 700, fontSize: 38, lineHeight: '50px', color: C.krem, marginTop: 8}}>Kunci gambar, video, audio: opsional</div>
      <div style={{display: 'flex', gap: 14, marginTop: 20}}>
        {opsi.map((s, i) => <div key={s} style={{padding: '6px 22px', borderRadius: 14, border: `3px solid ${C.garis}`, background: C.gelap, fontFamily: M, fontWeight: 700, fontSize: 32, color: C.krem, opacity: pr(t, 140 + i * 8, 148 + i * 8), transform: `scale(${sp(t, 140 + i * 8, 14)})`}}>{s}</div>)}
      </div>
    </>)}
    <Disc t={t} y={1290} d={16} />
  </AbsoluteFill>;
};

const S6: React.FC<{t: number; L: string[]}> = ({t}) => {
  const on = pr(t, 40, 52);
  const chip = pr(t, 22, 32);
  const folder = <svg width={90} height={90} viewBox="0 0 100 100"><path d="M8 26 H38 L46 36 H92 V84 H8 Z" fill={C.kuning} stroke={C.gelap} strokeWidth={6} strokeLinejoin="round" /></svg>;
  const mata = <svg width={90} height={90} viewBox="0 0 100 100"><path d="M6 50 Q50 8 94 50 Q50 92 6 50 Z" fill="none" stroke={C.krem} strokeWidth={8} /><circle cx={50 + Math.sin(t / 7) * 8} cy={50} r={15} fill={C.pink} /></svg>;
  const kartu = (d: number, y: number, ikon: React.ReactNode, teks: React.ReactNode) => (
    <div style={{position: 'absolute', left: 72, top: y, width: 868, opacity: pr(t, d, d + 8), transform: `translateX(${(1 - sp(t, d)) * 400}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 28px', minHeight: 140, boxSizing: 'border-box', background: C.node, border: `3px solid ${C.garis}`, borderRadius: 22}}>
        {ikon}<div style={{fontFamily: J, fontWeight: 800, fontSize: 50, lineHeight: '60px', color: C.krem}}>{teks}</div>
      </div>
    </div>
  );
  return <AbsoluteFill>
    <Rise t={t} d={0} style={{position: 'absolute', left: 72, top: 215, fontFamily: M, fontWeight: 700, fontSize: 104, lineHeight: '112px', color: C.kuning, whiteSpace: 'nowrap'}}>--yolo</Rise>
    <div style={{position: 'absolute', left: 72, top: 370, opacity: pr(t, 6, 16), transform: `translateY(${(1 - sp(t, 6)) * 140}px)`}}>
      <Node x={0} y={0} w={868} h={330} head={C.pink}>
        <div style={{padding: '22px 34px 0', fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem}}>Perintah shell <Kw>mati</Kw> secara default.</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '34px 34px 0'}}>
          <div style={{width: 200, height: 100, borderRadius: 50, background: on > 0.5 ? C.kuning : C.garis, position: 'relative', border: `4px solid ${on > 0.5 ? C.kuning : C.garis}`}}>
            <div style={{position: 'absolute', top: 8, left: 8 + on * 100, width: 76, height: 76, borderRadius: 38, background: on > 0.5 ? C.gelap : C.krem}} />
          </div>
          <div style={{fontFamily: J, fontWeight: 800, fontSize: 46, lineHeight: '58px', color: C.krem, opacity: pr(t, 20, 30)}}><span style={{fontFamily: M, color: C.pink, transform: `scale(${1 + 0.06 * (1 - chip)})`, display: 'inline-block'}}>--yolo</span> menyalakannya</div>
        </div>
      </Node>
    </div>
    {kartu(60, 780, mata, <>awasi prosesnya</>)}
    {kartu(84, 960, folder, <>Coba di <Kw>folder baru</Kw></>)}
    <Disc t={t} y={1180} d={14} />
  </AbsoluteFill>;
};

const NAMA_DEMO = ['Marvel Avengers: Infinity Strike (platformer sisi)', 'Harry Potter: Arithmancy Academy (duel kartu, menjawab soal)', 'K.O.F: Celestial Showdown (game kuis tarung)'];
const S7: React.FC<{t: number; L: string[]}> = ({t}) => {
  const aktif = t < 84 ? 0 : t < 132 ? 1 : 2;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 72, top: 200, opacity: pr(t, 0, 8), transform: `translateY(${(1 - sp(t, 0)) * 120}px)`}}>
      <Node x={0} y={0} w={868} h={760} head={C.pink}>
        <div style={{position: 'relative', width: 862, height: 702, overflow: 'hidden', background: '#000'}}>
          <Sequence from={HALF} durationInFrames={96} layout="none"><div style={{position: 'absolute', left: -95, top: 0}}><V src="t37/marvel-b.mp4" w={1053} h={702} /></div></Sequence>
          <Sequence from={HALF + 84} durationInFrames={48} layout="none"><div style={{position: 'absolute', left: -95, top: 0}}><V src="t37/hp.mp4" w={1053} h={702} /></div></Sequence>
          <Sequence from={HALF + 132} durationInFrames={105} layout="none"><div style={{position: 'absolute', left: -95, top: 0}}><V src="t37/kof.mp4" w={1053} h={702} /></div></Sequence>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 985, width: 868}}>
      {NAMA_DEMO.map((n, i) => <div key={i} style={{boxSizing: 'border-box', minHeight: 92, marginBottom: 10, padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 16, background: C.node, border: `3px solid ${i === aktif ? C.kuning : C.garis}`, borderRadius: 18, fontFamily: J, fontWeight: 700, fontSize: 30, lineHeight: '38px', color: i === aktif ? C.krem : C.redup}}>
        <div style={{width: 18, height: 18, borderRadius: 9, flex: 'none', background: i === aktif ? C.kuning : C.garis}} />{n}
      </div>)}
    </div>
    <Rise t={t} d={10} dy={10} o0={0.9} style={{position: 'absolute', left: 72, top: 1308, width: 868, fontFamily: M, fontWeight: 700, fontSize: 28, lineHeight: '36px', color: C.kuning}}>Nama demo di README. Tiga dari 6 demo satu prompt (menurut README)</Rise>
    <Disc t={t} y={1396} d={12} />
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
          <Loop durationInFrames={105}><V src="t37/kof.mp4" w={862} h={575} style={{marginTop: -150}} /></Loop>
        </div>
      </Node>
    </div>
    <div style={{position: 'absolute', left: 72, top: 940, transform: `scale(${0.7 * sp(t, 24, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={150} height={150}><circle cx={60} cy={44} r={28} fill={C.kuning} /><path d="M8 130 a52 52 0 0 1 104 0 Z" fill={C.kuning} /><rect x={116} y={52} width={10} height={44} fill={C.pink} /><rect x={99} y={69} width={44} height={10} fill={C.pink} /></svg>
    </div>
    <div style={{position: 'absolute', left: 250, top: 945, transform: `scale(${0.7 * sp(t, 32, 16) * denyut})`, transformOrigin: 'top left'}}>
      <svg width={140} height={130} viewBox="0 0 140 130"><path d="M18 70 V48 a16 16 0 0 1 16 -16 H92" fill="none" stroke={C.pink} strokeWidth={12} strokeLinecap="round" /><polygon points="88,10 120,32 88,54" fill={C.pink} /><path d="M122 60 V82 a16 16 0 0 1 -16 16 H48" fill="none" stroke={C.kuning} strokeWidth={12} strokeLinecap="round" /><polygon points="52,76 20,98 52,120" fill={C.kuning} /></svg>
    </div>
    <Disc t={t} y={1050} d={20} />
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
  return <AbsoluteFill style={{opacity: op}}>
    <Sequence from={from} durationInFrames={Math.max(1, ke + HALF - from)} layout="none">
      <AbsoluteFill style={{overflow: 'hidden'}}><Loop durationInFrames={frames}><V src={src} w={2880} h={1920} style={{position: 'absolute', left: -900, top: 0, filter: 'blur(9px)'}} /></Loop></AbsoluteFill>
    </Sequence>
    <AbsoluteFill style={{background: 'rgba(17,19,26,0.7)'}} />
  </AbsoluteFill>;
};

export const VideoT37: React.FC<Props> = ({vo, voVolume = 1, caption, layar}) => {
  const frame = useCurrentFrame();
  const cap = Array.isArray(caption) ? caption : [];
  const camX = B.slice(1, 7).reduce((a, b) => a + pr(frame, b - HALF, b + HALF, inout) * 1080, 0);
  const camY = pr(frame, B[7] - HALF, B[7] + HALF, inout) * 1920;
  const drift = frame * 0.15;
  const aktif = B.reduce((a, b, i) => (frame >= b ? i : a), 0);
  return <AbsoluteFill style={{background: C.gelap, fontFamily: J, overflow: 'hidden'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle, #2C3244 3px, transparent 3.5px)', backgroundSize: '54px 54px', backgroundPosition: `${-camX * 0.5 - drift}px ${-camY * 0.5 + drift * 0.3}px`}} />
    <BgKlip frame={frame} dari={B[1]} ke={B[2]} src="t37/marvel-b.mp4" frames={96} />
    <BgKlip frame={frame} dari={B[4]} ke={B[5]} src="t37/kof.mp4" frames={105} />
    <BgKlip frame={frame} dari={B[5]} ke={B[6]} src="t37/hp.mp4" frames={96} />
    <BgKlip frame={frame} dari={B[7]} ke={99999} src="t37/hp.mp4" frames={96} />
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
