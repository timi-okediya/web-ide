import { create } from "zustand";
import { FileTreeService } from "../../services/files.services";

type EditorState = {
  files: Record<string, string>;

  loadFile: (id: string) => Promise<void>;
  updateFile: (id: string, content: string) => void;
};

const fileTreeServices = new FileTreeService();

export const useEditorStore = create<EditorState>((set, get) => ({
  files: {},

  async loadFile(id) {
    if (get().files[id] !== undefined) return;

    const data = await fileTreeServices.getNodeContent(id);

    set((state) => ({
      files: {
        ...state.files,
        [id]: data.content,
      },
    }));
  },

  updateFile(id, content) {
    set((state) => ({
      files: {
        ...state.files,
        [id]: content,
      },
    }));
  },
}));
