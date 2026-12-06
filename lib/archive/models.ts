import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { archiveFiles } from "./files";
import {
  createLabelTexture,
  createPaperMaterial,
  createWoodMaterial,
} from "./materials";

export function block(
  parent: THREE.Group,
  size: [number, number, number],
  position: [number, number, number],
  material: THREE.Material,
  radius = 0.025,
) {
  const mesh = new THREE.Mesh(
    new RoundedBoxGeometry(...size, 2, radius),
    material,
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createDrawer() {
  const group = new THREE.Group();
  const wood = createWoodMaterial();
  const darkWood = wood.clone();
  darkWood.color.set("#a98256");
  const brass = new THREE.MeshStandardMaterial({
    color: "#746048",
    metalness: 0.78,
    roughness: 0.36,
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: "#393830",
    metalness: 0.72,
    roughness: 0.33,
  });

  // Solid bottom, thin long sides and a heavier traditional drawer front.
  block(group, [2.96, 0.13, 4.65], [0, 0.22, 0], darkWood);
  block(group, [0.14, 1.2, 4.48], [-1.43, 0.85, -0.05], wood);
  block(group, [0.14, 1.2, 4.48], [1.43, 0.85, -0.05], wood);
  block(group, [2.96, 1.2, 0.14], [0, 0.85, -2.25], darkWood);
  block(group, [3.15, 1.53, 0.24], [0, 0.89, 2.31], wood, 0.045);

  // Inset end-grain joints along the front edges.
  for (const x of [-1.48, 1.48]) {
    for (let i = 0; i < 5; i++) {
      block(
        group,
        [0.14, 0.12, 0.012],
        [x, 0.35 + i * 0.26, 2.438],
        darkWood,
        0.003,
      );
    }
  }
  // Metal card holder with a real recess, paper insert and four screw heads.
  block(group, [1.19, 0.62, 0.045], [0, 1.04, 2.455], darkMetal, 0.035);
  block(group, [1.04, 0.47, 0.015], [0, 1.04, 2.483], brass, 0.015);
  const label = new THREE.MeshStandardMaterial({
    map: createLabelTexture(`01 — ${String(archiveFiles.length).padStart(2, "0")}`, true),
    roughness: 0.9,
  });
  block(group, [0.89, 0.32, 0.012], [0, 1.05, 2.495], label, 0.005);
  for (const x of [-0.51, 0.51]) {
    for (const y of [0.82, 1.26]) {
      const screw = new THREE.Mesh(
        new THREE.SphereGeometry(0.027, 10, 8),
        brass,
      );
      screw.scale.z = 0.3;
      screw.position.set(x, y, 2.49);
      group.add(screw);
      block(group, [0.025, 0.004, 0.003], [x, y, 2.501], darkMetal, 0.001);
    }
  }
  // Curved cup handle, open underneath rather than a solid painted rectangle.
  const handleShape = new THREE.Shape();
  handleShape.moveTo(-0.43, 0);
  handleShape.bezierCurveTo(-0.4, 0.25, 0.4, 0.25, 0.43, 0);
  handleShape.lineTo(0.34, -0.045);
  handleShape.bezierCurveTo(0.28, 0.09, -0.28, 0.09, -0.34, -0.045);
  handleShape.closePath();
  const handle = new THREE.Mesh(
    new THREE.ExtrudeGeometry(handleShape, {
      depth: 0.17,
      bevelEnabled: true,
      bevelSize: 0.018,
      bevelThickness: 0.018,
      bevelSegments: 3,
      steps: 1,
    }),
    darkMetal,
  );
  handle.position.set(0, 0.49, 2.48);
  handle.rotation.x = 0.18;
  handle.castShadow = true;
  group.add(handle);

  // Long wooden runners beneath the box emphasize its pulled-out construction.
  for (const x of [-1.17, 1.17])
    block(group, [0.16, 0.12, 4.9], [x, 0.1, -0.1], darkWood);
  return group;
}

export function createFolders() {
  return archiveFiles.map((file, index) => {
    const group = new THREE.Group();
    const tabX = [-0.78, 0, 0.78][index % 3];
    const material = createPaperMaterial(file.color);
    const shape = new THREE.Shape();
    shape.moveTo(-1.28, 0);
    shape.lineTo(1.28, 0);
    shape.lineTo(1.28, 1.78);
    shape.quadraticCurveTo(1.28, 1.83, 1.23, 1.83);
    shape.lineTo(tabX + 0.36, 1.83);
    shape.lineTo(tabX + 0.32, 2.02);
    shape.quadraticCurveTo(tabX + 0.31, 2.07, tabX + 0.25, 2.07);
    shape.lineTo(tabX - 0.28, 2.07);
    shape.quadraticCurveTo(tabX - 0.34, 2.07, tabX - 0.35, 2.01);
    shape.lineTo(tabX - 0.38, 1.83);
    shape.lineTo(-1.23, 1.83);
    shape.quadraticCurveTo(-1.28, 1.83, -1.28, 1.78);
    shape.closePath();
    const cover = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth: 0.025,
        bevelEnabled: true,
        bevelThickness: 0.004,
        bevelSize: 0.008,
        bevelSegments: 2,
        steps: 1,
      }),
      material,
    );
    cover.castShadow = true;
    cover.receiveShadow = true;
    group.add(cover);
    // Slightly uneven loose sheets, tucked behind each folder cover.
    const sheetMaterial = createPaperMaterial("#faf7ed");
    for (let sheet = 0; sheet < 5; sheet++) {
      const paper = block(
        group,
        [2.42 - (sheet % 2) * 0.06, 1.69 + (sheet % 3) * 0.025, 0.009],
        [((sheet % 3) - 1) * 0.013, 0.89, -0.025 - sheet * 0.014],
        sheetMaterial,
        0.004,
      );
      paper.rotation.z = Math.sin(index * 3 + sheet) * 0.008;
    }
    const labelMaterial = new THREE.MeshStandardMaterial({
      map: createLabelTexture(String(index + 1).padStart(2, "0")),
      roughness: 0.95,
    });
    block(
      group,
      [0.47, 0.12, 0.006],
      [tabX - 0.025, 1.963, 0.034],
      labelMaterial,
      0.003,
    );
    // Subtle crease and two fastening eyelets, visible when a file is extended.
    const crease = new THREE.MeshStandardMaterial({
      color: file.color,
      roughness: 1,
    });
    crease.color.multiplyScalar(0.84);
    block(group, [2.34, 0.008, 0.004], [0, 0.16, 0.032], crease, 0.001);
    for (const x of [-0.92, 0.92]) {
      const eyelet = new THREE.Mesh(
        new THREE.TorusGeometry(0.025, 0.006, 6, 12),
        crease,
      );
      eyelet.position.set(x, 0.3, 0.035);
      group.add(eyelet);
    }
    const spacing = 3.42 / Math.max(1, archiveFiles.length - 1);
    group.position.set(0, 0.38, 1.7 - index * spacing);
    group.rotation.x = -0.065 + index * 0.012;
    group.userData = {
      index,
      baseZ: group.position.z,
      baseRotation: group.rotation.x,
      tabX,
    };
    group.traverse((object) => {
      object.userData.index = index;
    });
    return group;
  });
}

export function disposeScene(scene: THREE.Scene) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    geometries.add(object.geometry);
    for (const material of Array.isArray(object.material)
      ? object.material
      : [object.material]) {
      materials.add(material);
      for (const value of Object.values(material))
        if (value instanceof THREE.Texture) textures.add(value);
    }
  });
  geometries.forEach((geometry) => geometry.dispose());
  textures.forEach((texture) => texture.dispose());
  materials.forEach((material) => material.dispose());
}
