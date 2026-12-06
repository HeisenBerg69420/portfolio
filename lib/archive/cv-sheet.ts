import * as THREE from "three";
import { archiveLayout } from "./layout";

export function createCVSheet() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1086;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#faf7ed";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#756b59";
  ctx.font = "22px monospace";
  ctx.fillText("CV / PORTFOLIO", 68, 96);
  ctx.fillStyle = "#373b35";
  ctx.font = "bold 66px Georgia";
  ctx.fillText("CV", 64, 194);
  ctx.fillStyle = "#aaa88c";
  ctx.fillRect(68, 232, 632, 4);
  ["PROFIL / PROFILE", "ERFAHRUNG / EXPERIENCE", "AUSBILDUNG / EDUCATION"].forEach((heading, index) => {
    const y = 320 + index * 218;
    ctx.fillStyle = "#4f5c4d";
    ctx.font = "bold 25px monospace";
    ctx.fillText(heading, 68, y);
    ctx.fillStyle = "#d2cdbd";
    for (let line = 0; line < 4; line++) {
      ctx.fillRect(68, y + 30 + line * 26, line === 3 ? 360 : 590, 7);
    }
  });
  ctx.fillStyle = "#756b59";
  ctx.font = "20px monospace";
  ctx.fillText("PDF ÖFFNEN / OPEN PDF", 68, 1018);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3*1.7, 1.3*(1.7 * canvas.height) / canvas.width),
    new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.95,
      side: THREE.DoubleSide,
    }),
  );
  sheet.name = "cv-sheet";
  sheet.rotation.set(-Math.PI / 2, 0, -0.12);
  sheet.position.set(
    0.1,
    archiveLayout.shelfTop + 0.1,
    (archiveLayout.shelfFront + archiveLayout.shelfBack) / 2,
  );
  sheet.castShadow = true;
  sheet.receiveShadow = true;
  sheet.userData.isCV = true;
  return sheet;
}
