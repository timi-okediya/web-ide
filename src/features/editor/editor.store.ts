import { create } from "zustand";
import { FileTreeService } from "../../services/files.services";

type FileState = {
  content: string;
  version: number;
  savedVersion: number;
};


type EditorState = {
  files: Record<string, FileState>;

  loadFile: (id: string) => Promise<void>;
  updateFile: (id: string, content: string) => void;
  markSaved(id: string): void;
};

const fileTreeServices = new FileTreeService();

export const useEditorStore = create<EditorState>((set, get) => ({
  files: {},

  async loadFile(id) {
    if (get().files[id]) return;

    const data = await fileTreeServices.getNodeContent(id);

    set((state) => ({
      files: {
        ...state.files,
        [id]: {
          content: data.content,
          version: 1,
          savedVersion: 1,
        },
      },
    }));
  },

  updateFile(id, content) {
    set((state) => {
      const file = state.files[id];

      //File not loaded yet (remote update)
      if (!file) {
        return {
          files: {
            ...state.files,
            [id]: {
              content,
              version: 1,
              savedVersion: 0,
            },
          },
        };
      }

      // Normal local update
      return {
        files: {
          ...state.files,
          [id]: {
            ...file,
            content,
            version: file.version + 1,
          },
        },
      };
    });
  },
  
  markSaved(id) {
    set((state) => {
      const file = state.files[id];

      return {
        files: {
          ...state.files,
          [id]: {
            ...file,
            savedVersion: file.version,
          },
        },
      };
    });
  },
}));
