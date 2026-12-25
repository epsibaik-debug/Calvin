import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from "remotion";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Orang = ({ x, y, scale = 1, run = 0, arm = 0, mouth = "o", baju = "#d92b2b", celana = "#2456c8", rambut = "#222" }: any) => {
  const legSwing = Math.sin(run) * 28;
  const armSwing = Math.sin(run + Math.PI) * 24 + arm;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, width: 180, height: 340 }}>
      <div style={{ position: "absolute", left: 35, top: 0, width: 110, height: 110, background: "#f2c184", border: "6px solid #222" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 34, background: rambut }} />
        <div style={{ position: "absolute", left: 24, top: 52, width: 14, height: 20, background: "#222" }} />
        <div style={{ position: "absolute", right: 24, top: 52, width: 14, height: 20, background: "#222" }} />
        <div style={{ position: "absolute", left: 42, top: 84, width: 26, height: mouth === "o" ? 20 : 8, borderRadius: "50%", background: "#7a2d1d" }} />
      </div>
      <div style={{ position: "absolute", left: 40, top: 112, width: 100, height: 115, background: baju, border: "6px solid #222" }} />
      <div style={{ position: "absolute", left: 8, top: 118, width: 34, height: 105, background: "#f2c184", border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${armSwing}deg)` }} />
      <div style={{ position: "absolute", right: 8, top: 118, width: 34, height: 105, background: "#f2c184", border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${-armSwing}deg)` }} />
      <div style={{ position: "absolute", left: 48, top: 230, width: 38, height: 105, background: celana, border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${legSwing}deg)` }} />
      <div style={{ position: "absolute", right: 48, top: 230, width: 38, height: 105, background: celana, border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${-legSwing}deg)` }} />
      <div style={{ position: "absolute", left: 38, top: 332, width: 58, height: 22, background: "#fff", border: "5px solid #222" }} />
      <div style={{ position: "absolute", right: 38, top: 332, width: 58, height: 22, background: "#fff", border: "5px solid #222" }} />
    </div>
  );
};
const Calvin = (p: any) => <Orang {...p} />;
const Dika = (p: any) => <Orang {...p} baju="#7b2d8b" celana="#333" rambut="#5c3a17" />;
const Raka = (p: any) => <Orang {...p} baju="#2e9e44" celana="#f08c1e" rambut="#111" />;
const Subtitle = ({ text }: { text: string }) => (
  <div style={{ position: "absolute", bottom: 90, left: 50, right: 50, textAlign: "center", fontFamily: "Arial Black, Arial", fontSize: 54, color: "white", textShadow: "4px 4px 0 #000, -2px -2px 0 #000" }}>{text}</div>
);
const Background = ({ sky = "#7ec8ff", ground = "#9a9a9a", sunX = 820, sunY = 120 }: any) => (
  <AbsoluteFill style={{ background: sky }}>
    <div style={{ position: "absolute", left: sunX, top: sunY, width: 150, height: 150, borderRadius: "50%", background: "#ffd93b", border: "8px solid #f0a500" }} />
    <div style={{ position: "absolute", left: 90, top: 180, width: 260, height: 80, borderRadius: 50, background: "white", opacity: 0.9 }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 560, background: ground }} />
    <div style={{ position: "absolute", left: 60, bottom: 500, width: 45, height: 280, background: "#7a4a21" }} />
    <div style={{ position: "absolute", left: -30, bottom: 720, width: 230, height: 230, borderRadius: "50%", background: "#2e9e44" }} />
    <div style={{ position: "absolute", right: 70, bottom: 500, width: 45, height: 240, background: "#7a4a21" }} />
    <div style={{ position: "absolute", right: -10, bottom: 680, width: 210, height: 210, borderRadius: "50%", background: "#37b24d" }} />
  </AbsoluteFill>
);
const Scene1 = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 150], [80, 430], clamp);
  return (<AbsoluteFill><Background /><Calvin x={x} y={1010} run={f < 150 ? f / 3.2 : 0} mouth={f > 170 ? "o" : "-"} />{f > 165 && <Subtitle text="Halo, aku Calvin. Ini sepatuku yang robek." />}</AbsoluteFill>);
};
const Scene2 = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [35, 300], [60, 360], clamp);
  return (<AbsoluteFill><Background ground="#a8a29e" /><Calvin x={x} y={1010} run={f / 2.4} mouth="-" /><Dika x={620} y={1010} arm={-120} /><Subtitle text="Haha! Sepatu Calvin robek! Minggir!" /></AbsoluteFill>);
};
const Scene3 = () => {
  const f = useCurrentFrame();
  return (<AbsoluteFill><Background sky="#aee3ff" ground="#c9b8a3" /><Calvin x={430} y={1010} arm={f > 150 ? -70 : 0} mouth={f > 150 ? "o" : "-"} /><Subtitle text="Setiap hari aku diejek. Aku harus berani." /></AbsoluteFill>);
};
const Scene4 = () => {
  const f = useCurrentFrame();
  const jump = f > 200 ? Math.sin(interpolate(f, [200, 245], [0, Math.PI], clamp)) * 130 : 0;
  return (<AbsoluteFill><Background sky="#8fd0ff" ground="#8fbf6f" /><Dika x={680} y={1010} mouth="-" /><Calvin x={300} y={1030 - jump} arm={-90} /><Subtitle text={f < 200 ? "Cukup, Dika! Jangan ejek aku lagi!" : "Calvin hebat! Berani membela diri!"} />{f >= 200 && <Raka x={80} y={1010} arm={-120} />}</AbsoluteFill>);
};
const Scene5 = () => {
  const f = useCurrentFrame();
  const happyJump = f > 200 ? Math.abs(Math.sin(f / 6)) * 45 : 0;
  return (<AbsoluteFill><Background sunX={760} sunY={90} /><Raka x={590} y={1040 - happyJump} arm={-120} /><Calvin x={210} y={1040} scale={1.08} mouth="o" /><Subtitle text={f < 130 ? "Sekarang kita main bareng, ya!" : "Terima kasih, Raka! Aku nggak takut lagi!"} /></AbsoluteFill>);
};
const Scene6 = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 260], [80, 300], clamp);
  const dark = interpolate(f, [235, 300], [0, 0.72], clamp);
  return (<AbsoluteFill><Background sky="#ff9e4f" ground="#7d746e" sunX={430} sunY={430} /><Calvin x={x} y={1010} run={f / 3.4} mouth="-" arm={f > 150 ? -120 : 0} /><Raka x={x + 260} y={1010} run={f / 3.4} arm={f > 150 ? -120 : 0} /><Subtitle text="Mulai sekarang kita jalan bareng ya." /><AbsoluteFill style={{ background: `rgba(0,0,0,${dark})`, justifyContent: "center", alignItems: "center" }}>{f > 255 && <div style={{ fontFamily: "Arial Black, Arial", fontSize: 120, color: "white", letterSpacing: 8 }}>TAMAT</div>}</AbsoluteFill></AbsoluteFill>);
};
const Suara = ({ from, file }: { from: number; file: string }) => (<Sequence from={from}><Audio src={staticFile(file)} /></Sequence>);
const BayanganCalvin = () => (
  <AbsoluteFill style={{ background: "#7ec8ff" }}>
    <Sequence from={0} durationInFrames={300}><Scene1 /></Sequence>
    <Sequence from={300} durationInFrames={300}><Scene2 /></Sequence>
    <Sequence from={600} durationInFrames={300}><Scene3 /></Sequence>
    <Sequence from={900} durationInFrames={300}><Scene4 /></Sequence>
    <Sequence from={1200} durationInFrames={300}><Scene5 /></Sequence>
    <Sequence from={1500} durationInFrames={300}><Scene6 /></Sequence>
    <Suara from={165} file="suara1.mp3" />
    <Suara from={310} file="suara2.mp3" />
    <Suara from={610} file="suara3.mp3" />
    <Suara from={910} file="suara4.mp3" />
    <Suara from={1110} file="suara5.mp3" />
    <Suara from={1210} file="suara6.mp3" />
    <Suara from={1340} file="suara7.mp3" />
    <Suara from={1510} file="suara8.mp3" />
  </AbsoluteFill>
);
const Root = () => (<Composition id="Bayangan" component={BayanganCalvin} durationInFrames={1800} fps={30} width={1080} height={1920} />);
registerRoot(Root);
