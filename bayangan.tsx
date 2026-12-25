import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from "remotion";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Muka = ({ mouth = "o" }: any) => (<>
  <div style={{ position: "absolute", left: 18, top: 38, width: 30, height: 7, background: "#222" }} />
  <div style={{ position: "absolute", right: 18, top: 38, width: 30, height: 7, background: "#222" }} />
  <div style={{ position: "absolute", left: 20, top: 50, width: 26, height: 30, background: "white", border: "4px solid #222" }}><div style={{ width: 12, height: 16, background: "#5c3a17", margin: "7px auto" }} /></div>
  <div style={{ position: "absolute", right: 20, top: 50, width: 26, height: 30, background: "white", border: "4px solid #222" }}><div style={{ width: 12, height: 16, background: "#5c3a17", margin: "7px auto" }} /></div>
  <div style={{ position: "absolute", left: 52, top: 82, width: 14, height: 12, background: "#e8a87c" }} />
  <div style={{ position: "absolute", left: 12, top: 84, width: 20, height: 10, background: "#f2a0a0", opacity: 0.8 }} />
  <div style={{ position: "absolute", right: 12, top: 84, width: 20, height: 10, background: "#f2a0a0", opacity: 0.8 }} />
  <div style={{ position: "absolute", left: 42, top: 102, width: 34, height: mouth === "o" ? 16 : 6, background: "#7a2d1d", borderRadius: mouth === "senyum" ? "0 0 20px 20px" : 4 }} />
</>);
const Orang = ({ x, y, scale = 2.3, run = 0, arm = 0, mouth = "o", baju = "#1450d8", celana = "#101c4e", rambut = "#1a120b", tas = true }: any) => {
  const legSwing = Math.sin(run) * 16;
  const armSwing = Math.sin(run + Math.PI) * 14 + arm;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, transformOrigin: "top left", width: 180, height: 360 }}>
      <div style={{ position: "absolute", left: 30, top: 0, width: 120, height: 128, background: "#f6cf9f", border: "5px solid #222" }}>
        <div style={{ position: "absolute", left: -5, top: -5, width: 130, height: 42, background: rambut }} />
        <div style={{ position: "absolute", left: -5, top: 30, width: 18, height: 42, background: rambut }} />
        <Muka mouth={mouth} />
      </div>
      <div style={{ position: "absolute", left: 35, top: 128, width: 110, height: 118, background: baju, border: "5px solid #222" }}>
        <div style={{ position: "absolute", left: 38, top: 0, width: 16, height: 118, background: "white", opacity: 0.9 }} />
        <div style={{ position: "absolute", right: 38, top: 0, width: 16, height: 118, background: "white", opacity: 0.9 }} />
        <div style={{ position: "absolute", left: 28, top: -2, width: 24, height: 24, background: "white", transform: "rotate(45deg)", border: "4px solid #222" }} />
        <div style={{ position: "absolute", right: 28, top: -2, width: 24, height: 24, background: "white", transform: "rotate(45deg)", border: "4px solid #222" }} />
        {tas && <div style={{ position: "absolute", left: 8, top: 52, width: 130, height: 16, background: "#7a4a21", transform: "rotate(38deg)" }} />}
      </div>
      {tas && <div style={{ position: "absolute", right: -6, top: 205, width: 58, height: 48, background: "#8b5a2b", border: "5px solid #5c3a17" }} />}
      <div style={{ position: "absolute", left: 0, top: 134, width: 38, height: 104, background: baju, border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${armSwing}deg)` }}><div style={{ position: "absolute", bottom: -34, left: 2, width: 30, height: 34, background: "#f6cf9f", border: "4px solid #222" }} /></div>
      <div style={{ position: "absolute", right: 0, top: 134, width: 38, height: 104, background: baju, border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${-armSwing}deg)` }}><div style={{ position: "absolute", bottom: -34, left: 2, width: 30, height: 34, background: "#f6cf9f", border: "4px solid #222" }} /></div>
      <div style={{ position: "absolute", left: 42, top: 246, width: 42, height: 96, background: celana, border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${legSwing}deg)` }} />
      <div style={{ position: "absolute", right: 42, top: 246, width: 42, height: 96, background: celana, border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${-legSwing}deg)` }} />
      <div style={{ position: "absolute", left: 34, top: 338, width: 58, height: 22, background: "white", border: "5px solid #222" }} />
      <div style={{ position: "absolute", right: 34, top: 338, width: 58, height: 22, background: "white", border: "5px solid #222" }} />
      <div style={{ position: "absolute", left: 58, top: 346, width: 26, height: 8, background: "#222" }} />
    </div>
  );
};
const Ibu = ({ x, y, scale = 2.3 }: any) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, transformOrigin: "top left", width: 180, height: 360 }}>
    <div style={{ position: "absolute", left: 22, top: 0, width: 136, height: 170, background: "#f49ac1", border: "5px solid #222" }}>
      <div style={{ position: "absolute", left: 18, top: 22, width: 100, height: 118, background: "#f6cf9f", border: "4px solid #e58bb0" }}><Muka mouth="senyum" /></div>
    </div>
    <div style={{ position: "absolute", left: 30, top: 165, width: 120, height: 150, background: "#f49ac1", border: "5px solid #222" }}>
      <div style={{ position: "absolute", left: 52, top: 18, width: 14, height: 14, borderRadius: "50%", background: "#ffd93b" }} />
      <div style={{ position: "absolute", left: 55, top: 55, width: 10, height: 10, background: "white" }} />
      <div style={{ position: "absolute", left: 55, top: 85, width: 10, height: 10, background: "white" }} />
      <div style={{ position: "absolute", left: 0, bottom: 12, width: 120, height: 10, background: "white" }} />
    </div>
    <div style={{ position: "absolute", left: -4, top: 175, width: 36, height: 100, background: "#f49ac1", border: "5px solid #222" }}><div style={{ position: "absolute", bottom: -32, left: 2, width: 28, height: 32, background: "#f6cf9f", border: "4px solid #222" }} /></div>
    <div style={{ position: "absolute", right: -4, top: 175, width: 36, height: 100, background: "#f49ac1", border: "5px solid #222" }}><div style={{ position: "absolute", bottom: -32, left: 2, width: 28, height: 32, background: "#f6cf9f", border: "4px solid #222" }} /></div>
    <div style={{ position: "absolute", left: 42, top: 315, width: 42, height: 30, background: "#e58bb0", border: "5px solid #222" }} />
    <div style={{ position: "absolute", right: 42, top: 315, width: 42, height: 30, background: "#e58bb0", border: "5px solid #222" }} />
  </div>
);
const Calvin = (p: any) => <Orang {...p} />;
const Dika = (p: any) => <Orang {...p} baju="#7b2d8b" celana="#333" tas={false} />;
const Raka = (p: any) => <Orang {...p} baju="#2e9e44" celana="#14532d" tas={false} />;
const Subtitle = ({ name, text }: any) => (
  <div style={{ position: "absolute", bottom: 70, left: 40, right: 40, textAlign: "center" }}>
    <div style={{ display: "inline-block", background: "#1e88e5", color: "white", fontFamily: "Arial", fontWeight: "bold", fontSize: 34, padding: "4px 22px", borderRadius: 8 }}>{name}</div>
    <div style={{ fontFamily: "Arial Black, Arial", fontSize: 58, color: "white", textTransform: "uppercase", textShadow: "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000" }}>{text}</div>
  </div>
);
const Ruangan = ({ papan = false }: any) => (
  <AbsoluteFill style={{ background: "#e8dcc3" }}>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 430, background: "#b07a45" }} />
    {[0,1,2,3].map(i => <div key={i} style={{ position: "absolute", left: 0, right: 0, bottom: i * 108, height: 6, background: "#8b5a2b" }} />)}
    {papan ? <div style={{ position: "absolute", left: 140, top: 150, width: 800, height: 420, background: "#1e6b4f", border: "18px solid #7a4a21" }} /> :
    <><div style={{ position: "absolute", right: 70, top: 260, width: 300, height: 360, background: "#bfe3ff", border: "16px solid #7a4a21" }} /><div style={{ position: "absolute", left: 0, top: 430, width: 180, height: 760, background: "#8b5a2b", border: "8px solid #5c3a17" }} /></>}
  </AbsoluteFill>
);
const Scene1 = () => { const f = useCurrentFrame(); return (<AbsoluteFill><Ruangan /><Calvin x={90} y={560} mouth={f > 165 ? "o" : "-"} /><Ibu x={560} y={560} />{f > 165 && <Subtitle name="Calvin" text="Di rumah, Ibu. Ini sepatuku yang robek." />}</AbsoluteFill>); };
const Scene2 = () => { const f = useCurrentFrame(); return (<AbsoluteFill><Ruangan papan /><Calvin x={70} y={560} mouth="-" /><Dika x={580} y={560} arm={-55} mouth="o" /><Subtitle name="Dika" text="Haha! Sepatu Calvin robek! Minggir!" /></AbsoluteFill>); };
const Scene3 = () => { const f = useCurrentFrame(); return (<AbsoluteFill><Ruangan papan /><Calvin x={320} y={560} arm={f > 150 ? -45 : 0} mouth={f > 150 ? "o" : "-"} /><Subtitle name="Calvin" text="Setiap hari aku diejek. Aku harus berani." /></AbsoluteFill>); };
const Scene4 = () => { const f = useCurrentFrame(); const jump = f > 200 ? Math.sin(interpolate(f, [200, 245], [0, Math.PI], clamp)) * 70 : 0; return (<AbsoluteFill><Ruangan papan />{f >= 200 && <Raka x={40} y={560} arm={-55} />}<Calvin x={380} y={560 - jump} arm={-50} /><Dika x={720} y={560} scale={2.0} mouth="-" /><Subtitle name={f < 200 ? "Calvin" : "Raka"} text={f < 200 ? "Cukup, Dika! Jangan ejek aku lagi!" : "Calvin hebat! Berani membela diri!"} /></AbsoluteFill>); };
const Scene5 = () => { const f = useCurrentFrame(); const j = f > 200 ? Math.abs(Math.sin(f / 6)) * 30 : 0; return (<AbsoluteFill><Ruangan papan /><Calvin x={90} y={560} mouth="o" /><Raka x={580} y={560 - j} arm={-55} /><Subtitle name={f < 130 ? "Raka" : "Calvin"} text={f < 130 ? "Sekarang kita main bareng, ya!" : "Terima kasih, Raka! Aku nggak takut lagi!"} /></AbsoluteFill>); };
const Suara = ({ from, file }: { from: number; file: string }) => (<Sequence from={from}><Audio src={staticFile(file)} /></Sequence>);
const BayanganCalvin = () => (
  <AbsoluteFill style={{ background: "#e8dcc3" }}>
    <Sequence from={0} durationInFrames={300}><Scene1 /></Sequence>
    <Sequence from={300} durationInFrames={300}><Scene2 /></Sequence>
    <Sequence from={600} durationInFrames={300}><Scene3 /></Sequence>
    <Sequence from={900} durationInFrames={300}><Scene4 /></Sequence>
    <Sequence from={1200} durationInFrames={300}><Scene5 /></Sequence>
    <Sequence from={1500} durationInFrames={300}><Scene6 /></Sequence>
    <Suara from={165} file="suara1.mp3" /><Suara from={310} file="suara2.mp3" /><Suara from={610} file="suara3.mp3" /><Suara from={910} file="suara4.mp3" />
    <Suara from={1110} file="suara5.mp3" /><Suara from={1210} file="suara6.mp3" /><Suara from={1340} file="suara7.mp3" /><Suara from={1510} file="suara8.mp3" />
  </AbsoluteFill>
);
const Root = () => (<Composition id="Bayangan" component={BayanganCalvin} durationInFrames={1800} fps={30} width={1080} height={1920} />);
registerRoot(Root);
const Scene6 = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 260], [40, 180], clamp);
  return (<AbsoluteFill><Ruangan />
    <Calvin x={x} y={560} run={f / 3.4} mouth="-" />
    <Raka x={x + 430} y={560} run={f / 3.4} />
    <Subtitle name="Calvin" text="Mulai sekarang kita jalan bareng ya." />
  </AbsoluteFill>);
};
