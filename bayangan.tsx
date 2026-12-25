import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Calvin = ({ x, y, scale = 1, run = 0, arm = 0, mouth = "o" }: any) => {
  const legSwing = Math.sin(run) * 28;
  const armSwing = Math.sin(run + Math.PI) * 24 + arm;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, width: 180, height: 340 }}>
      <div style={{ position: "absolute", left: 35, top: 0, width: 110, height: 110, background: "#f2c184", border: "6px solid #222" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 34, background: "#222" }} />
        <div style={{ position: "absolute", left: 24, top: 52, width: 14, height: 20, background: "#222" }} />
        <div style={{ position: "absolute", right: 24, top: 52, width: 14, height: 20, background: "#222" }} />
        <div style={{ position: "absolute", left: 42, top: 84, width: 26, height: mouth === "o" ? 20 : 8, borderRadius: "50%", background: "#7a2d1d" }} />
      </div>
      <div style={{ position: "absolute", left: 40, top: 112, width: 100, height: 115, background: "#d92b2b", border: "6px solid #222" }} />
      <div style={{ position: "absolute", left: 8, top: 118, width: 34, height: 105, background: "#f2c184", border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${armSwing}deg)` }} />
      <div style={{ position: "absolute", right: 8, top: 118, width: 34, height: 105, background: "#f2c184", border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${-armSwing}deg)` }} />
      <div style={{ position: "absolute", left: 48, top: 230, width: 38, height: 105, background: "#2456c8", border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${legSwing}deg)` }} />
      <div style={{ position: "absolute", right: 48, top: 230, width: 38, height: 105, background: "#2456c8", border: "5px solid #222", transformOrigin: "top center", transform: `rotate(${-legSwing}deg)` }} />
    </div>
  );
};

const Shadow = ({ x, y, scale = 1, run = 0, wave = 0, flat = 0.45 }: any) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale}, ${scale * flat})`, transformOrigin: "bottom center", opacity: 0.85, filter: "brightness(0)" }}>
    <Calvin x={0} y={0} run={run} arm={wave} />
  </div>
);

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
  const shadowX = interpolate(f, [0, 110, 150], [95, 360, 360], clamp);
  const wave = f > 200 ? Math.sin(f / 4) * 45 - 120 : 0;
  return (
    <AbsoluteFill>
      <Background />
      <Shadow x={shadowX} y={1240} run={f < 110 ? f / 3.2 : 0} wave={wave} />
      <Calvin x={x} y={1010} run={f < 150 ? f / 3.2 : 0} mouth={f > 170 ? "o" : "-"} />
      {f > 165 && <Subtitle text="Loh... bayanganku kok ketinggalan?" />}
    </AbsoluteFill>
  );
};

const Scene2 = () => {
  const f = useCurrentFrame();
  const shadowX = interpolate(f, [0, 300], [120, 780], clamp);
  const x = interpolate(f, [35, 300], [60, 560], clamp);
  const jump = Math.max(0, Math.sin(interpolate(f, [120, 180], [0, Math.PI], clamp))) * 90;
  return (
    <AbsoluteFill>
      <Background ground="#a8a29e" />
      <div style={{ position: "absolute", left: 520, bottom: 430, width: 260, height: 35, background: "#8b5a2b", border: "5px solid #5c3a17" }} />
      <div style={{ position: "absolute", left: 550, bottom: 330, width: 30, height: 110, background: "#5c3a17" }} />
      <div style={{ position: "absolute", left: 720, bottom: 330, width: 30, height: 110, background: "#5c3a17" }} />
      <Shadow x={shadowX} y={1240 - jump} run={f / 2.2} flat={0.55} />
      <Calvin x={x} y={1010} run={f / 2.4} arm={-55} />
      <Subtitle text="Hei! Balik! Itu bayanganku!" />
    </AbsoluteFill>
  );
};

const Scene3 = () => {
  const f = useCurrentFrame();
  const shadowX = interpolate(f, [0, 120, 200, 300], [80, 430, 430, 700], clamp);
  const cat = f > 200;
  return (
    <AbsoluteFill>
      <Background sky="#aee3ff" ground="#c9b8a3" />
      <div style={{ position: "absolute", left: 430, top: 980, width: 150, height: 360 }}>
        <div style={{ width: 105, height: 105, margin: "0 auto", background: "#f2c184", border: "6px solid #222", borderRadius: "50%" }} />
        <div style={{ width: 150, height: 190, background: "#7b2d8b", border: "6px solid #222" }} />
        <div style={{ position: "absolute", right: -95, top: 145, width: 130, height: 18, background: "#ddd", border: "4px solid #222" }} />
      </div>
      <div style={{ position: "absolute", left: 720, bottom: 455, width: 170, height: 85, background: "#f08c1e", border: "6px solid #222", borderRadius: 45 }}>
        <div style={{ position: "absolute", right: -45, top: -25, width: 80, height: 80, background: "#f08c1e", border: "6px solid #222", borderRadius: "50%" }} />
        <div style={{ position: "absolute", left: -55, top: 5, width: 70, height: 22, background: "#f08c1e", border: "5px solid #222", transform: `rotate(${Math.sin(f / 5) * 25}deg)`, transformOrigin: "right center" }} />
      </div>
      <Shadow x={shadowX} y={cat ? 1310 : 1240} scale={cat ? 0.55 : 0.9} run={f / 3} flat={cat ? 0.35 : 0.45} />
      <Calvin x={90} y={1010} arm={-35} />
      <Subtitle text="Jangan ganti-ganti gitu dong!" />
    </AbsoluteFill>
  );
};

const Scene4 = () => {
  const f = useCurrentFrame();
  const shadowX = interpolate(f, [0, 190], [760, 500], clamp);
  const jump = f > 200 ? Math.sin(interpolate(f, [200, 245], [0, Math.PI], clamp)) * 130 : 0;
  const stretch = f > 245 ? 1 + Math.sin((f - 245) / 4) * 0.18 : 1;
  return (
    <AbsoluteFill>
      <Background sky="#8fd0ff" ground="#8fbf6f" />
      <div style={{ position: "absolute", left: 330, bottom: 480, width: 420, height: 150, borderRadius: "50%", background: "rgba(0,0,0,0.22)" }} />
      <Shadow x={shadowX} y={1250} scale={stretch} run={f < 190 ? f / 6 : 0} />
      <Calvin x={330} y={1030 - jump} mouth={f < 190 ? "-" : "o"} />
      <Subtitle text={f < 200 ? "Aku nggak lihat... aku nggak lihat..." : "Kena!"} />
    </AbsoluteFill>
  );
};

const Scene5 = () => {
  const f = useCurrentFrame();
  const fan = Math.sin(f / 3) * 40 - 90;
  const umbrella = interpolate(f, [130, 175], [0, 1], clamp);
  const happyJump = f > 200 ? Math.abs(Math.sin(f / 6)) * 45 : 0;
  return (
    <AbsoluteFill>
      <Background sunX={760} sunY={90} />
      <Shadow x={590} y={1260 - happyJump} scale={0.95} wave={f < 130 ? fan : -130} flat={0.62} />
      <Calvin x={210} y={1040} scale={1.08} arm={f > 130 ? -70 : 0} mouth={f > 60 ? "o" : "-"} />
      <div style={{ position: "absolute", left: 430, top: 820, width: 520, height: 190, background: "#2456c8", border: "7px solid #162f66", borderRadius: "260px 260px 0 0", transform: `scale(${umbrella})`, transformOrigin: "bottom center" }} />
      <div style={{ position: "absolute", left: 682, top: 990, width: 14, height: 300, background: "#333", transform: `scaleY(${umbrella})`, transformOrigin: "top center" }} />
      <Subtitle text={f < 130 ? "Oh... kamu kepanasan tiap hari ya?" : "Nah, sekarang adem kan?"} />
    </AbsoluteFill>
  );
};

const Scene6 = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 260], [120, 430], clamp);
  const dark = interpolate(f, [235, 300], [0, 0.72], clamp);
  return (
    <AbsoluteFill>
      <Background sky="#ff9e4f" ground="#7d746e" sunX={430} sunY={430} />
      <Shadow x={x + 235} y={1255} scale={1.15} run={f / 3.4} wave={f > 150 ? Math.sin(f / 4) * 40 - 120 : 0} flat={0.38} />
      <Calvin x={x} y={1010} run={f / 3.4} mouth="-" arm={f > 150 ? -120 : 0} />
      <div style={{ position: "absolute", left: x + 105, top: 790, width: 430, height: 155, background: "#2456c8", border: "7px solid #162f66", borderRadius: "215px 215px 0 0" }} />
      <Subtitle text="Mulai sekarang kita jalan bareng ya." />
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})`, justifyContent: "center", alignItems: "center" }}>
        {f > 255 && <div style={{ fontFamily: "Arial Black, Arial", fontSize: 120, color: "white", letterSpacing: 8 }}>TAMAT</div>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Suara = ({ from, file }: { from: number; file: string }) => (
  <Sequence from={from}>
    <Audio src={staticFile(file)} />
  </Sequence>
);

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

const Root = () => (
  <Composition id="Bayangan" component={BayanganCalvin} durationInFrames={1800} fps={30} width={1080} height={1920} />
);

registerRoot(Root);
