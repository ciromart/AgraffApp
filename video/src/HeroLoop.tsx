import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, random} from 'remotion';
import {theme, TAU} from './theme';

const C = theme.colors;
// all motion is periodic over the whole composition so the video loops seamlessly
const usePhase = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (f / durationInFrames) * TAU;
};

const BgMesh: React.FC = () => {
  const p = usePhase();
  const blobs = [
    {x: 30, y: 25, r: 46, c: C.blue, a: 0.22, k: 1},
    {x: 75, y: 70, r: 52, c: C.pink, a: 0.35, k: 2},
    {x: 80, y: 20, r: 34, c: C.creamLight, a: 0.9, k: 1},
  ];
  return (
    <AbsoluteFill style={{background: C.cream}}>
      {blobs.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: `${b.x + 6 * Math.sin(p * b.k + i)}%`, top: `${b.y + 6 * Math.cos(p * b.k + i)}%`,
          width: `${b.r * 2}%`, height: `${b.r * 2}%`, transform: 'translate(-50%,-50%)', borderRadius: '50%',
          background: `radial-gradient(circle, ${b.c} 0%, transparent 65%)`, opacity: b.a, filter: 'blur(20px)'}} />
      ))}
      <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.blue}33 2.5px, transparent 3px)`, backgroundSize: '44px 44px',
        backgroundPosition: `${(p / TAU) * 44}px ${(p / TAU) * 44}px`}} />
    </AbsoluteFill>
  );
};

const Plate: React.FC = () => {
  const p = usePhase();
  const s = 1 + 0.015 * Math.sin(p * 2);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 760, height: 760, borderRadius: '50%', transform: `scale(${s})`,
        background: `radial-gradient(circle at 40% 35%, ${C.creamLight}, #efe5d3 70%)`,
        boxShadow: `0 40px 0 -12px ${C.blue}55, inset 0 0 0 26px ${C.blue}22, 0 60px 90px -30px ${C.choc}55`}} />
      {/* dashed orbit ring rotating */}
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', border: `6px dashed ${C.blue}66`, transform: `rotate(${(p / TAU) * 90}deg)`}} />
    </AbsoluteFill>
  );
};

type Pastry = {src: string; size: number; cx: number; cy: number; orbit: number; spin: number; k: number; off: number; z: number};
const pastries: Pastry[] = [
  {src: 'graffa.png', size: 470, cx: 540, cy: 560, orbit: 18, spin: 10, k: 1, off: 0, z: 3},
  {src: 'crepe.png', size: 330, cx: 250, cy: 290, orbit: 26, spin: 14, k: 1, off: 2.1, z: 2},
  {src: 'cornetto.png', size: 360, cx: 820, cy: 800, orbit: 24, spin: 12, k: 1, off: 4.2, z: 4},
  {src: 'graffa.png', size: 200, cx: 860, cy: 230, orbit: 30, spin: 25, k: 2, off: 1, z: 1},
  {src: 'cornetto.png', size: 180, cx: 210, cy: 840, orbit: 28, spin: 20, k: 2, off: 3, z: 1},
];

const Pastries: React.FC = () => {
  const p = usePhase();
  return (
    <AbsoluteFill>
      {pastries.map((s, i) => {
        const x = s.cx + s.orbit * Math.cos(p * s.k + s.off);
        const y = s.cy + s.orbit * Math.sin(p * s.k * 2 + s.off) - 10;
        const rot = s.spin * Math.sin(p * s.k + s.off);
        const sc = 1 + 0.04 * Math.sin(p * 2 + s.off);
        return (
          <Img key={i} src={staticFile(s.src)} style={{position: 'absolute', left: x - s.size / 2, top: y - s.size / 2, width: s.size, height: s.size,
            zIndex: s.z, transform: `rotate(${rot}deg) scale(${sc})`, filter: `drop-shadow(0 ${30 + 10 * Math.sin(p + s.off)}px 24px ${C.choc}66)`}} />
        );
      })}
    </AbsoluteFill>
  );
};

// powdered sugar: each grain falls an integer number of screen heights per loop -> seamless
const Sugar: React.FC = () => {
  const p = usePhase();
  const t = p / TAU;
  const H = theme.size + 60;
  return (
    <AbsoluteFill style={{zIndex: 5}}>
      {new Array(170).fill(0).map((_, i) => {
        const laps = 1 + Math.floor(random(`l${i}`) * 2);
        const y = ((random(`y${i}`) * H + t * laps * H) % H) - 30;
        const x = random(`x${i}`) * theme.size + 20 * Math.sin(p * laps + i);
        const r = 3 + random(`r${i}`) * 8;
        const tw = 0.55 + 0.45 * Math.sin(p * 3 + i);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', background: C.sugar,
          opacity: tw, boxShadow: `0 0 ${r * 1.5}px ${C.sugar}, 0 0 1px ${C.blue}55`}} />;
      })}
    </AbsoluteFill>
  );
};

// sprinkles orbiting (pink/blue/choc) as brand accents
const Sprinkles: React.FC = () => {
  const p = usePhase();
  const cols = [C.pink, C.blue, C.choc];
  return (
    <AbsoluteFill style={{zIndex: 2}}>
      {new Array(18).fill(0).map((_, i) => {
        const a = (i / 18) * TAU + p;
        const R = 470 + 20 * Math.sin(p * 2 + i);
        const x = 540 + R * Math.cos(a), y = 540 + R * Math.sin(a);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 34, height: 12, borderRadius: 6, background: cols[i % 3],
          transform: `translate(-50%,-50%) rotate(${(a * 180) / Math.PI + 40 * Math.sin(p * 2 + i)}deg)`}} />;
      })}
    </AbsoluteFill>
  );
};

const Grade: React.FC = () => (
  <AbsoluteFill style={{zIndex: 8, background: `linear-gradient(160deg, ${C.creamLight}22, transparent 40%, ${C.blue}14)`, mixBlendMode: 'soft-light'}} />
);
const Vignette: React.FC = () => (
  <AbsoluteFill style={{zIndex: 9, background: `radial-gradient(circle, transparent 60%, ${C.choc}30 100%)`}} />
);
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{zIndex: 10, opacity: 0.06, mixBlendMode: 'multiply',
      backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' seed='${f % 8}'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`}} />
  );
};

export const HeroLoop: React.FC = () => (
  <AbsoluteFill>
    <BgMesh />
    <Plate />
    <Sprinkles />
    <Pastries />
    <Sugar />
    <Grade />
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
