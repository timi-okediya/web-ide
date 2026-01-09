import { create } from "zustand";
import type { FileNode } from "./types";

type FileExplorerState = {
  tree: FileNode[];
  expanded: Record<string, boolean>;

  toggleFolder: (id: string) => void;
  setTree: (tree: FileNode[]) => void;
};

export const useFileExplorerStore = create<FileExplorerState>((set) => ({
  tree: [],
  expanded: {},

  toggleFolder: (id) =>

    set((state) => ({
      expanded: {
        ...state.expanded,
        [id]: !state.expanded[id],
      },
    })),

  setTree: (tree) => set({ tree }),
}));
