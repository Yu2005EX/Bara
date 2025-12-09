import TubesCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";

const canvas = document.getElementById("canvas");

// ▼ 前の柔らかい七色セット（あなたの指定色）
const circleColors = [
  "#ff3b3bff", // 赤
  "#ffa53bff", // オレンジ
  "#ffe93bff", // 黄
  "#59ff3bff", // 緑
  "#3bd0ffff", // 青
  "#3b74ffff", // 藍
  "#a33bffff"  // 紫
];

// ▼ TubesCursor（光弱く + 細いライン）
const app = TubesCursor(canvas, {
  tubes: {
    colors: circleColors,
    radius: 1.2,     // ← 細くした（前は2.0）
    noise: 0.5,
    curl: 0.5,
    followCursor: false,
    speed: 0.7,
    lights: {
      intensity: 40,
      colors: ["#ff0000ff", "#ff9900ff"]
    }
  }
});

// ▼ 円運動（まとまりのある綺麗な回転）
let angle = 0;
function circleMotion() {
  angle += 0.008;

  app.tubes.setCurl(0.5 + Math.sin(angle) * 0.15);
  app.tubes.setNoise(0.5 + Math.cos(angle) * 0.15);
  app.tubes.setSpeed(0.7 + Math.sin(angle * 0.7) * 0.15);

  requestAnimationFrame(circleMotion);
}
circleMotion();

// ▼ マウスに反応（近づくとゆらぐ）
window.addEventListener("mousemove", (e) => {
  const mx = e.clientX / window.innerWidth - 0.5;
  const my = e.clientY / window.innerHeight - 0.5;

  const strength = 1.1;

  app.tubes.setCurl(0.5 + mx * strength);
  app.tubes.setNoise(0.5 + my * strength);
  app.tubes.setSpeed(0.8 + Math.abs(mx + my) * 0.5);
});
