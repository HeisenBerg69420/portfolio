export const archiveFiles = [
  { id: "physics", label: "AR Physics", color: "#d8ceb2" },
  { id: "cad", label: "Spatial CAD", color: "#b8c2ad" },
  { id: "orbit", label: "Orbit", color: "#d5c6ac" },
  { id: "experiments", label: "Experimente", color: "#cbc5b7" },
  { id: "prototypes", label: "Prototypen", color: "#c2b79a" },
  { id: "ideas", label: "Ideen", color: "#bac2b1" },
  { id: "notes", label: "Notizen", color: "#d5ccb7" },
] as const;

export type ArchiveCallbacks = {
  onOpen: (index: number) => void;
  onSelect: (index: number | null) => void;
  onProject: (positions: { x: number; y: number; visible: boolean }[]) => void;
};
