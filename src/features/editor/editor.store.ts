import { create } from "zustand";
import { mockFiles } from "./mockFiles";

type EditorState = {
  files: Record<string, string>;

  loadFile: (id: string) => void;
  updateFile: (id: string, content: string) => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  files: {},

  loadFile: (id) =>
    set((state) => {
      if (state.files[id]) return state;

      return {
        files: {
          ...state.files,
          [id]: mockFiles[id] ?? "",
        },
      };
    }),

  updateFile: (id, content) =>
    set((state) => ({
      files: {
        ...state.files,
        [id]: content,
      },
    })),
}));
