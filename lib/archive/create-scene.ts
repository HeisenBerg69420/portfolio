import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createDrawer, createFolders, disposeScene } from "./models";
import { createShelf, createDrawerRunners } from "./shelf";
import { archiveLayout } from "./layout";
import type { ArchiveCallbacks } from "./files";
import { createCVSheet } from "./cv-sheet";

export function createArchiveScene(
  host: HTMLElement,
  callbacks: ArchiveCallbacks,
) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e9e7e2");
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
  camera.position.set(10, 8.5, 12);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 2.8, -0.45);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minPolarAngle = Math.PI * 0.22;
  controls.maxPolarAngle = Math.PI * 0.43;
  controls.minAzimuthAngle = -0.8;
  controls.maxAzimuthAngle = 1.25;
  controls.update();

  const environment = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const environmentMap = generator.fromScene(environment, 0.04);
  scene.environment = environmentMap.texture;
  scene.environmentIntensity = 0.42;
  environment.dispose();
  generator.dispose();

  scene.add(new THREE.HemisphereLight("#fff9ee", "#999485", 1.8));
  const light = new THREE.DirectionalLight("#fff5df", 2.5);
  light.position.set(-3.5, 9, 6);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.camera.left = -7;
  light.shadow.camera.right = 7;
  light.shadow.camera.top = 7;
  light.shadow.camera.bottom = -7;
  light.shadow.normalBias = 0.025;
  light.shadow.bias = -0.00015;
  light.shadow.radius = 10;
  scene.add(light);
  const fill = new THREE.DirectionalLight("#e3e9f2", 1.0);
  fill.position.set(5, 4, -5);
  scene.add(fill);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.ShadowMaterial({ color: "#55462f", opacity: 0.12 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.075;
  floor.receiveShadow = true;
  scene.add(floor);

  const shelf = createShelf();
  const runners = createDrawerRunners();
  runners.group.position.y = archiveLayout.drawerBaseY;
  scene.add(shelf, runners.group);
  const cvSheet = createCVSheet();
  scene.add(cvSheet);

  const archive = new THREE.Group();
  archive.position.y = archiveLayout.drawerBaseY;
  const drawer = createDrawer();
  const folders = createFolders();
  archive.add(drawer, ...folders);
  scene.add(archive);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let selected: number | null = null;
  let hovered: number | null = null;
  let frame = 0;
  let disposed = false;
  let previousTime = 0;
  let intro = reducedMotion.matches ? 1 : 0;
  let introStart: number | null = null;
  let width = 1;
  let height = 1;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const projected = new THREE.Vector3();
  const pointerStart = new THREE.Vector2();
  let dragging = false;

  function requestRender() {
    if (!frame && !disposed && !document.hidden)
      frame = requestAnimationFrame(render);
  }

  function render(time: number) {
    frame = 0;
    if (disposed) return;
    const delta = Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;
    const ease = reducedMotion.matches ? 1 : 1 - Math.exp(-delta * 9);
    introStart ??= time;
    intro = reducedMotion.matches
      ? 1
      : THREE.MathUtils.clamp(
          (time - introStart - 180) / archiveLayout.openingDuration,
          0,
          1,
        );
    const opening = intro * intro * (3 - 2 * intro);
    archive.position.z = THREE.MathUtils.lerp(
      archiveLayout.drawerClosedZ,
      archiveLayout.drawerOpenZ,
      opening,
    );
    runners.setOpening(opening);
    let moving = intro < 1;
    for (let index = 0; index < folders.length; index++) {
      const folder = folders[index];
      const active = selected === index;
      const lift = active ? 1.85 : hovered === index ? 0.23 : 0;
      const targetY = 0.38 + lift;
      folder.position.y = THREE.MathUtils.lerp(
        folder.position.y,
        targetY,
        ease,
      );
      folder.position.z = THREE.MathUtils.lerp(
        folder.position.z,
        folder.userData.baseZ + (active ? 0.4 : 0),
        ease,
      );
      folder.rotation.x = THREE.MathUtils.lerp(
        folder.rotation.x,
        active ? -0.17 : folder.userData.baseRotation,
        ease,
      );
      moving ||= Math.abs(folder.position.y - targetY) > 0.001;
    }
    controls.update();
    renderer.render(scene, camera);
    callbacks.onProject(
      [...folders, cvSheet].map((folder) => {
        if (folder === cvSheet) {
          projected.copy(cvSheet.position);
        } else {
          projected.set(
            folder.userData.tabX - 0.025,
            1.97 -
              (selected === folder.userData.index ? 0 : folder.position.y - 0.38),
            0.045,
          );
          folder.localToWorld(projected);
        }
        projected.project(camera);
        return {
          x: (projected.x * 0.5 + 0.5) * width,
          y: (-projected.y * 0.5 + 0.5) * height,
          visible: intro === 1 && projected.z > -1 && projected.z < 1,
        };
      }),
    );
    if (moving) requestRender();
  }

  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    const aspect = width / Math.max(height, 1);
    // Fit the complete cabinet, open drawer and extended folder on narrow screens.
    const viewHeight = Math.max(10.4, 10.2 / aspect);
    camera.left = (-viewHeight * aspect) / 2;
    camera.right = (viewHeight * aspect) / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    requestRender();
  }

  function pick(event: PointerEvent) {
    if (intro < 1) return null;
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      (-(event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(
      [shelf, drawer, ...folders, cvSheet],
      true,
    )[0];
    if (hit?.object.userData.isCV) return "cv" as const;
    return typeof hit?.object.userData.index === "number"
      ? (hit.object.userData.index as number)
      : null;
  }

  function setHovered(index: number | "cv" | null) {
    hovered = typeof index === "number" ? index : null;
    renderer.domElement.style.cursor = index === null ? "grab" : "pointer";

    requestRender();
  }

  function setSelected(index: number | "cv" | null) {
    if (index !== null && intro < 1) return;
    if (index === "cv") {
      callbacks.onOpenCV();
      return;
    }
    selected = index;
    callbacks.onSelect(selected);
    requestRender();
    if (index !== null) callbacks.onOpen(index);
  }

  function pointerDown(event: PointerEvent) {
    pointerStart.set(event.clientX, event.clientY);
    dragging = false;
  }
  function pointerMove(event: PointerEvent) {
    if (
      event.buttons &&
      pointerStart.distanceTo(new THREE.Vector2(event.clientX, event.clientY)) >
        6
    )
      dragging = true;
    if (!event.buttons) setHovered(pick(event));
  }
  function pointerUp(event: PointerEvent) {
    if (!dragging) setSelected(pick(event));
  }
  function pointerLeave() {
    setHovered(null);
  }
  function visibilityChange() {
    if (!document.hidden) {
      previousTime = performance.now();
      requestRender();
    }
  }
  function motionChange() {
    controls.enableDamping = !reducedMotion.matches;
    requestRender();
  }

  controls.addEventListener("change", requestRender);
  renderer.domElement.addEventListener("pointerdown", pointerDown);
  renderer.domElement.addEventListener("pointermove", pointerMove);
  renderer.domElement.addEventListener("pointerup", pointerUp);
  renderer.domElement.addEventListener("pointerleave", pointerLeave);
  document.addEventListener("visibilitychange", visibilityChange);
  reducedMotion.addEventListener("change", motionChange);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  motionChange();
  resize();

  return {
    select: setSelected,
    hover: setHovered,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.removeEventListener("change", requestRender);
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", pointerDown);
      renderer.domElement.removeEventListener("pointermove", pointerMove);
      renderer.domElement.removeEventListener("pointerup", pointerUp);
      renderer.domElement.removeEventListener("pointerleave", pointerLeave);
      document.removeEventListener("visibilitychange", visibilityChange);
      reducedMotion.removeEventListener("change", motionChange);
      disposeScene(scene);
      environmentMap.dispose();
      light.shadow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

export type ArchiveScene = ReturnType<typeof createArchiveScene>;
