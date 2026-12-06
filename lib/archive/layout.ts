// Shared dimensions keep the drawer, runners and shelf opening aligned.
export const archiveLayout = {
  shelfFront: -0.25,
  shelfBack: -5.35,
  shelfWidth: 3.64,
  shelfTop: 5.03,
  drawerBaseY: 2.3,
  drawerClosedZ: -2.73,
  drawerOpenZ: 1.8,
  openingDuration: 1700,
} as const;

// Runner coordinates are relative to the drawer base; positive Z points forward.
export const runnerLayout = {
  sideX: 1.54,
  baseY: 0.36,
  centerZ: (archiveLayout.shelfBack + archiveLayout.shelfFront) / 2,
  length: archiveLayout.shelfFront - archiveLayout.shelfBack - 0.36,
  travel: archiveLayout.drawerOpenZ - archiveLayout.drawerClosedZ,
  inwardStep: 0.02,
  heightStep: 0.01,
  stages: [
    { width: 0.055, height: 0.15, lengthRatio: 1, travelRatio: 0 },
    { width: 0.045, height: 0.1, lengthRatio: 0.98, travelRatio: 0.5 },
    { width: 0.035, height: 0.065, lengthRatio: 0.96, travelRatio: 1 },
  ],
} as const;
