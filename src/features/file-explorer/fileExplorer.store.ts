import { create } from "zustand";
import type { FileNode } from "./types";
import type { ProjectDTO } from "../../shared/dtos/project.dto";
import { FileTreeService } from "../../services/files.services";

const fileTreeServices = new FileTreeService();

type FileExplorerState = {
  workspaces: ProjectDTO[];
  activeWorkspaceId: string | null;

  trees: Record<string, FileNode[]>; // workspaceId → tree
  expanded: Record<string, boolean>;

  getWorkspaces: () => Promise<void>;
  setActiveWorkspace: (id: string | null) => void;
  loadTree: (workspaceId: string) => Promise<void>;
  toggleFolder: (id: string) => void;
};

export const useFileExplorerStore = create<FileExplorerState>((set) => ({
  workspaces: [],
  activeWorkspaceId: localStorage.getItem("ide_workspace"),
  trees: {},
  expanded: {},

  async getWorkspaces() {
    const projects = await fileTreeServices.getProjects();
    set({ workspaces: projects });
  },

  setActiveWorkspace(id) {
    if (id) localStorage.setItem("ide_workspace", id);
    set({ activeWorkspaceId: id });
  },
  async loadTree(workspaceId) {
    const tree = await fileTreeServices.getProjectTree(workspaceId);

    set((state) => ({
      trees: {
        ...state.trees,
        [workspaceId]: tree,
      },
    }));
  },

  toggleFolder(id) {
    set((state) => ({
      expanded: {
        ...state.expanded,
        [id]: !state.expanded[id],
      },
    }));
  },
}));
