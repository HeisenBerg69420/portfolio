import * as THREE from "three";
import { block, createDrawer } from "./models";
import { createWoodMaterial } from "./materials";
import { archiveLayout as layout, runnerLayout } from "./layout";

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
  const movingSections: { mesh: THREE.Mesh; travel: number }[] = [];
  for (const side of [-1, 1]) {
    runnerLayout.stages.forEach((stage, index) => {
      // The three sections nest at the same Z, with smaller cross-sections inside.
      const mesh = block(
        runners,
        [stage.width, stage.height, runnerLayout.length * stage.lengthRatio],
        [
          side * (runnerLayout.sideX - index * runnerLayout.inwardStep),
          runnerLayout.baseY + index * runnerLayout.heightStep,
          runnerLayout.centerZ,
        ],
        index === 1 ? steel : insetSteel,
        0.006,
      );
      mesh.name = `runner-${index + 1}-${side === -1 ? "left" : "right"}`;
      if (stage.travelRatio > 0) {
        movingSections.push({
          mesh,
          travel: runnerLayout.travel * stage.travelRatio,
        });
      }
    });
  }
  return {
    group: runners,
    setOpening(opening: number) {
      const progress = THREE.MathUtils.clamp(opening, 0, 1);
      for (const { mesh, travel } of movingSections) {
        mesh.position.z = runnerLayout.centerZ + travel * progress;
      }
    },
  };
}
