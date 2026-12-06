import * as THREE from "three";
function random(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function canvasTexture(
  draw: (ctx: CanvasRenderingContext2D) => void,
  width = 1024,
  height = 512,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createWoodMaterial() {
  const noise = random(83);
  const map = canvasTexture((ctx) => {
    ctx.fillStyle = "#956038";
    ctx.fillRect(0, 0, 1024, 512);
    for (let y = 0; y < 512; y++) {
      const wave = Math.sin(y * 0.12) * 7 + Math.sin(y * 0.037) * 13;
      ctx.strokeStyle = `rgba(${noise() > 0.5 ? "56,27,10" : "239,190,115"},${0.04 + noise() * 0.16})`;
      ctx.lineWidth = 0.4 + noise() * 1.5;
      ctx.beginPath();
      for (let x = 0; x <= 1024; x += 16) {
        const grain =
          Math.sin(x * 0.008 + y * 0.025) * 3 + Math.sin(x * 0.019 + y) * 0.8;
        ctx.lineTo(x, y + grain + wave * Math.sin(x * 0.003));
      }
      ctx.stroke();
    }
    for (let i = 0; i < 14000; i++) {
      ctx.fillStyle = `rgba(40,20,6,${noise() * 0.06})`;
      ctx.fillRect(noise() * 1024, noise() * 512, 1 + noise() * 9, 0.7);
    }
  });
  return new THREE.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: 0.025,
    roughness: 0.48,
    color: "#e9c39a",
  });
}

export function createPaperMaterial(color: string) {
  const noise = random(19);
  const map = canvasTexture(
    (ctx) => {
      ctx.fillStyle = "#f6f1e4";
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 16000; i++) {
        ctx.fillStyle = `rgba(70,55,30,${noise() * 0.065})`;
        ctx.fillRect(noise() * 256, noise() * 256, 1, 1);
      }
    },
    256,
    256,
  );
  return new THREE.MeshStandardMaterial({ map, color, roughness: 0.97 });
}

export function createLabelTexture(text: string, numbered = false) {
  return canvasTexture(
    (ctx) => {
      ctx.fillStyle = numbered ? "#dfd7bf" : "#e7dfc9";
      ctx.fillRect(0, 0, 512, 192);
      ctx.fillStyle = "#554d40";
      ctx.font = numbered ? "120px Georgia" : "120px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 256, 100);

    },
    512,
    192,
  );
}
