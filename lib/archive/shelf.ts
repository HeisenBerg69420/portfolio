import * as THREE from "three";
import { block, createDrawer } from "./models";
import { createWoodMaterial } from "./materials";
import { archiveLayout as layout } from "./layout";

export function createShelf() {
  const shelf = new THREE.Group();
  const wood = createWoodMaterial();
  wood.color.set("#d9b48c");
  const interiorWood = wood.clone();
  interiorWood.color.set("#ab835c");
  interiorWood.roughness = 0.7;
  const depth = layout.shelfFront - layout.shelfBack;
  const centerZ = (layout.shelfFront + layout.shelfBack) / 2;

  // A compact two-bay cabinet: solid sides, a recessed back and three shelves.
  for (const x of [-1.72, 1.72]) {
    block(shelf, [0.2, 4.91, depth], [x, 2.575, centerZ], wood, 0.035);
  }
  block(
    shelf,
    [3.3, 4.57, 0.13],
    [0, 2.53, layout.shelfBack + 0.065],
    interiorWood,
  );
  for (const y of [0.23, 2.36, 4.93]) {
    block(
      shelf,
      [layout.shelfWidth, 0.2, depth + 0.12],
      [0, y, centerZ + 0.02],
      wood,
      0.035,
    );
  }
  for (const x of [-1.72, 1.72]) {
    block(
      shelf,
      [0.25, 4.91, 0.12],
      [x, 2.575, layout.shelfFront + 0.035],
      wood,
      0.025,
    );
  }
  block(
    shelf,
    [3.8, 0.15, depth + 0.23],
    [0, 5.04, centerZ + 0.02],
    wood,
    0.03,
  );
  block(shelf, [3.52, 0.12, depth - 0.1], [0, 0.08, centerZ], interiorWood);
  const lowerDrawer = createDrawer();
  lowerDrawer.position.set(0, 0.16, layout.drawerClosedZ);
  shelf.add(lowerDrawer);
  return shelf;
}

export function createDrawerRunners() {
  const runners = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({
    color: "#827d70",
    metalness: 0.7,
    roughness: 0.42,
  });
  const insetSteel = steel.clone();
  insetSteel.color.set("#46483e");
  const depth = layout.shelfFront - layout.shelfBack;
  for (const x of [-1.54, 1.54]) {
    // Fixed cabinet rail and two telescoping sections underneath the drawer lip.
    block(
      runners,
      [0.055, 0.15, depth - 0.36],
      [x, 0.36, -2.75],
      insetSteel,
      0.008,
    );
    block(runners, [0.045, 0.1, 4.35], [x * 0.985, 0.37, -0.4], steel, 0.008);
    block(
      runners,
      [0.035, 0.065, 4.3],
      [x * 0.97, 0.38, 1.25],
      insetSteel,
      0.006,
    );
  }
  return runners;
}
