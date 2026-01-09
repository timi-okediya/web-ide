import { create } from "zustand";

type Tab = {
  fileId: string;
  title: string;
};
type TabsStoreState = {
  tabs: Array<Tab>;
  activeTabId: string | null;

  openTab: (fileId: string, title: string) => void;
  closeTab: (fileId: string) => void;
  setActiveTab: (fileId: string) => void;
};
export const useTabsStore = create<TabsStoreState>((set) => ({
  tabs: [],
  activeTabId: null,

  openTab(fileId, title) {
    set((state) => {
      const exists = state.tabs.some((tab) => tab.fileId === fileId);

      if (exists) {
        return { activeTabId: fileId };
      }

      return {
        activeTabId: fileId,
        tabs: [...state.tabs, { fileId, title }],
      };
    });
  },

  closeTab(fileId) {
    set((state) => ({
      tabs: state.tabs.filter((tab) => tab.fileId !== fileId),
      activeTabId: state.activeTabId === fileId ? null : state.activeTabId,
    }));
  },

  setActiveTab(fileId) {
    set((state) => {
      const exists = state.tabs.some((tab) => tab.fileId === fileId);
      if (!exists) return state;

      return { activeTabId: fileId };
    });
  },
}));
