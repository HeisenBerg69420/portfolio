export const archiveFiles = [
  { id: "physics", label: "AR-Physics", color: "#d8ceb2" },
  { id: "cad", label: "AR-CAD", color: "#b8c2ad" },
  { id: "povi", label: "Povi-Bot", color: "#d5c6ac" },
  { id: "vision", label: "Computer Vision", color: "#cbc5b7" },
  { id: "hmi", label: "HMI", color: "#bac2b1" },
  { id: "backend", label: "Company API", color: "#b8bdc6" },
  { id: "awards", label: "Awards", color: "#c2b79a" },
] as const;

export type ArchiveFileId = (typeof archiveFiles)[number]["id"];

export type ArchiveCallbacks = {
  onOpen: (index: number) => void;
  onOpenCV: () => void;
  onSelect: (index: number | null) => void;
  onProject: (positions: { x: number; y: number; visible: boolean }[]) => void;
};
