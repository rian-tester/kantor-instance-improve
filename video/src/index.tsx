import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, OffthreadVideo, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import contoh from '../contoh.json';
import {Affiliate, type DataAffiliate} from './affiliate/Affiliate';
import produk from '../public/produk/contoh/data.json';
import {loadFont} from '@remotion/fonts';
import {VideoT19} from './T19';
import naskahT19 from '../naskah-T-19.json';
import {VideoT26} from './T26';
import naskahT26 from '../naskah-T-26.json';
import {VideoT25} from './T25';
import naskahT25 from '../naskah-T-25.json';
import {VideoT28} from './T28';
import {VideoT34} from './T34';
import {VideoT41} from './T41';
import naskahT41 from '../naskah-T-41.json';
import {VideoT38} from './T38';
import naskahT38 from '../naskah-T-38.json';
import {VideoT32} from './T32';
import naskahT32 from '../naskah-T-32.json';
import naskahT34 from '../naskah-T-34.json';
import naskahT28 from '../naskah-T-28.json';
import {VideoT29} from './T29';
import naskahT29 from '../naskah-T-29.json';
import {VideoT36} from './T36';
import naskahT36 from '../naskah-T-36.json';
import {VideoT37} from './T37';
import naskahT37 from '../naskah-T-37.json';
import {VideoT40} from './T40';
import naskahT40 from '../naskah-T-40.json';
import {VideoT39} from './T39';
import naskahT39 from '../naskah-T-39.json';
import {VideoT44} from './T44';
import naskahT44 from '../naskah-T-44.json';
import {VideoT45} from './T45';
import naskahT45 from '../naskah-T-45.json';
import {VideoT49} from './T49';
import naskahT49 from '../naskah-T-49.json';
import {VideoT49v2} from './T49v2';
import naskahT49v2 from '../naskah-T-49v2.json';
import {VideoT52} from './T52';
import naskahT52 from '../naskah-T-52.json';
import {VideoT59} from './T59';
import naskahT59 from '../naskah-T-59.json';
import {VideoT60} from './T60';
import naskahT60 from '../naskah-T-60.json';
import {VideoT61} from './T61';
import naskahT61 from '../naskah-T-61.json';
import {VideoT62} from './T62';
import naskahT62 from '../naskah-T-62.json';

// Jakarta lokal menjaga huruf yang sama saat render tanpa internet.
loadFont({family: 'Jakarta', url: staticFile('font/jakarta.woff2'), weight: '100 900'});

type Adegan = {teks: string; catatan: string; frame: number; mulai?: number; latar?: string; jenis?: 'gambar' | 'video'};
type Kalimat = {kalimat: string; mulai: number; akhir: number};
type DataVideo = {vo?: string; voDurasi?: number; voVolume?: number; caption?: Kalimat[]; adegan: Adegan[]; musik?: string; musikVolume?: number; sfx?: {file: string; frame: number}[]};
const Babak: React.FC<Adegan & {nomor: number; denganCaption: boolean}> = ({teks, catatan, latar, jenis, nomor, frame: durasi, denganCaption}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const masuk = spring({frame, fps, config: {damping: 22, stiffness: 110}});
  const maju = interpolate(frame, [0, durasi], [0, 110], {extrapolateRight: 'clamp'});
  const akhir = nomor === 2;
  const keluar = Math.pow(Math.max(0, (frame - durasi + 8) / 8), 4) * 65;
  return <AbsoluteFill style={{backgroundColor: akhir ? '#d6ef63' : '#20291e', color: akhir && !latar ? '#20291e' : '#fbfcf4', fontFamily: 'Jakarta', overflow: 'hidden'}}>
    {latar && (jenis === 'video' ? <OffthreadVideo src={staticFile(latar)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Img src={staticFile(latar)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />)}
    {latar && <AbsoluteFill style={{backgroundColor: 'rgba(0,0,0,0.6)'}} />}
    <div style={{position: 'absolute', left: 80, top: 220, fontSize: 32}}>kantor kamu / video pendek</div>
    <div style={{position: 'absolute', left: nomor === 1 ? 120 : 80, right: 160, top: nomor === 1 ? 760 : 430, fontSize: akhir ? 132 : 106, fontWeight: 800, lineHeight: 1.08, transform: `translateY(${(1 - masuk) * 65 - keluar}px)`, overflowWrap: 'normal'}}>{teks.split(/\s+/).map((kata, i) => {
      const bagian = kata.match(/^(.*?)([.,!?;:]+)$/);
      return <React.Fragment key={i}>{i > 0 ? ' ' : ''}<span style={{whiteSpace: 'nowrap', display: 'inline-block'}}>{bagian ? <>{bagian[1]}<span style={{marginLeft: '-0.08em'}}>{bagian[2]}</span></> : kata}</span></React.Fragment>;
    })}</div>
    {!denganCaption && <div style={{position: 'absolute', left: 80, right: 180, bottom: 310, fontSize: 40, lineHeight: 1.4}}>{catatan}</div>}
    <div style={{position: 'absolute', left: 80, top: nomor === 1 ? 570 : 1060, height: 18, width: akhir ? interpolate(frame, [0, 36], [260, 780], {extrapolateRight: 'clamp'}) : 260 + maju, backgroundColor: akhir ? '#20291e' : '#d6ef63'}} />
  </AbsoluteFill>;
};
const VideoKantor: React.FC<DataVideo> = ({adegan, musik, musikVolume, sfx = [], vo, voVolume = 1, caption = []}) => {
  const {fps, durationInFrames} = useVideoConfig();
  let mulai = 0;
  return <AbsoluteFill style={{backgroundColor: '#20291e'}}>
    {adegan.map((babak, nomor) => { const from = babak.mulai ?? mulai; mulai = from + babak.frame; const durasi = nomor === adegan.length - 1 ? Math.max(babak.frame, durationInFrames - from) : babak.frame; return <Sequence key={nomor} from={from} durationInFrames={durasi}><Babak {...babak} frame={durasi} nomor={nomor} denganCaption={caption.length > 0} /></Sequence>; })}
    {musik && <Audio src={staticFile(musik)} volume={vo ? Math.min(musikVolume ?? 0.08, 0.12) : musikVolume ?? 0.16} />}
    {vo && <Audio src={staticFile(vo)} volume={voVolume} />}
    {caption.map((c, i) => <Sequence key={`caption-${i}`} from={Math.floor(c.mulai * fps)} durationInFrames={Math.max(1, Math.ceil(c.akhir * fps) - Math.floor(c.mulai * fps))}>
      <div style={{position: 'absolute', left: 80, right: 160, bottom: 220, color: '#fbfcf4', backgroundColor: 'rgba(0,0,0,0.75)', padding: '16px 24px', borderRadius: 12, fontFamily: 'Jakarta', fontSize: 42, lineHeight: 1.35}}>{c.kalimat}</div>
    </Sequence>)}
    {sfx.map((bunyi, i) => <Sequence key={i} from={bunyi.frame}><Audio src={staticFile(bunyi.file)} volume={0.3} /></Sequence>)}
  </AbsoluteFill>;
};
const Root = () => <><Composition id="ReelsT19" component={VideoT19} width={1080} height={1920} fps={30} durationInFrames={1323} defaultProps={naskahT19 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 41.7) * 30 + 72)})} />
<Composition id="ReelsT26" component={VideoT26} width={1080} height={1920} fps={30} durationInFrames={1405} defaultProps={naskahT26 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 44.41) * 30 + 72)})} />
<Composition id="ReelsT25" component={VideoT25} width={1080} height={1920} fps={30} durationInFrames={1623} defaultProps={naskahT25 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 52.6) * 30 + 45)})} />
<Composition id="ReelsT29" component={VideoT29} width={1080} height={1920} fps={30} durationInFrames={1478} defaultProps={naskahT29 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 46.86) * 30 + 36)})} />
<Composition id="ReelsT38" component={VideoT38} width={1080} height={1920} fps={30} durationInFrames={1523} defaultProps={naskahT38 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 49.24) * 30 + 45)})} />
<Composition id="ReelsT41"component={VideoT41} width={1080} height={1920} fps={30} durationInFrames={1516} defaultProps={naskahT41 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 48.12) * 30 + 72)})} />
<Composition id="ReelsT32"component={VideoT32} width={1080} height={1920} fps={30} durationInFrames={1532} defaultProps={naskahT32 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 49.55) * 30 + 45)})} />
<Composition id="ReelsT36"component={VideoT36} width={1080} height={1920} fps={30} durationInFrames={1362} defaultProps={naskahT36 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 44.2) * 30 + 36)})} />
<Composition id="ReelsT37"component={VideoT37} width={1080} height={1920} fps={30} durationInFrames={1314} defaultProps={naskahT37 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 42.6) * 30 + 36)})} />
<Composition id="ReelsT39" component={VideoT39} width={1080} height={1920} fps={30} durationInFrames={1305} defaultProps={naskahT39 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 42.3) * 30 + 36)})} />
<Composition id="ReelsT45" component={VideoT45} width={1080} height={1920} fps={30} durationInFrames={1124} defaultProps={naskahT45 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 36.65) * 30 + 24)})} />
<Composition id="ReelsT44"component={VideoT44} width={1080} height={1920} fps={30} durationInFrames={1230} defaultProps={naskahT44 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 40.2) * 30 + 24)})} />
<Composition id="ReelsT40" component={VideoT40} width={1080} height={1920} fps={30} durationInFrames={1263} defaultProps={naskahT40 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 40.9) * 30 + 36)})} />
<Composition id="ReelsT34"component={VideoT34} width={1080} height={1920} fps={30} durationInFrames={1473} defaultProps={naskahT34 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 47.57) * 30 + 45)})} />
<Composition id="ReelsT28"component={VideoT28} width={1080} height={1920} fps={30} durationInFrames={1710} defaultProps={naskahT28 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 55.48) * 30 + 45)})} />
<Composition id="ReelsT49" component={VideoT49} width={1080} height={1920} fps={30} durationInFrames={1290} defaultProps={naskahT49 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 41.78) * 30 + 36)})} />
<Composition id="ReelsT49v2" component={VideoT49v2} width={1080} height={1920} fps={30} durationInFrames={1150} defaultProps={naskahT49v2 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 37.4) * 30 + 30)})} />
<Composition id="ReelsT52" component={VideoT52} width={1080} height={1920} fps={30} durationInFrames={1182} defaultProps={naskahT52 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 37.8) * 30 + 66)})} />
<Composition id="ReelsT59" component={VideoT59} width={1080} height={1920} fps={30} durationInFrames={1332} defaultProps={naskahT59 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 43.4) * 30 + 30)})} />
<Composition id="ReelsT62" component={VideoT62} width={1080} height={1920} fps={30} durationInFrames={1299} defaultProps={naskahT62 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 42.1) * 30 + 36)})} />
<Composition id="ReelsT61"component={VideoT61} width={1080} height={1920} fps={30} durationInFrames={1253} defaultProps={naskahT61 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 40.23) * 30 + 45)})} />
<Composition id="ReelsT60" component={VideoT60} width={1080} height={1920} fps={30} durationInFrames={1292} defaultProps={naskahT60 as any} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(((props as any).voDurasi ?? 41.85) * 30 + 36)})} />
<Composition id="ContohKantor"component={VideoKantor} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={contoh as DataVideo} calculateMetadata={({props}) => ({durationInFrames: props.vo && props.voDurasi ? Math.ceil(props.voDurasi * 30) : props.adegan.reduce((total, babak) => total + babak.frame, 0)})} />
<Composition id="ContohAffiliate" component={Affiliate} width={1080} height={1920} fps={30} durationInFrames={450} defaultProps={produk as DataAffiliate} calculateMetadata={({props}) => ({durationInFrames: Math.ceil(props.durasi * 30)})} />
</>;
registerRoot(Root);
