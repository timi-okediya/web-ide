import { create } from "zustand";

type EditorState = {
  activeFileId: string | null;
  files: Record<string, string>;

  openFile: (id: string, content: string) => void;
  updateFile: (id: string, content: string) => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  activeFileId: null,
  files: {},

  openFile: (id, content) =>
    set((state) => ({
      activeFileId: id,
      files: {
        ...state.files,
        [id]: content,
      },
    })),

  updateFile: (id, content) =>
    set((state) => ({
      files: {
        ...state.files,
        [id]: content,
      },
    })),
}));
