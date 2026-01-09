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
    set((state) => {
      const index = state.tabs.findIndex((t) => t.fileId === fileId);
      if (index === -1) return state;

      const newTabs = state.tabs.filter((t) => t.fileId !== fileId);

      // Closing inactive tab → no active change
      if (state.activeTabId !== fileId) {
        return { tabs: newTabs };
      }

      // Pick neighbor
      const left = newTabs[index - 1];
      const right = newTabs[index];

      return {
        tabs: newTabs,
        activeTabId: left?.fileId ?? right?.fileId ?? null,
      };
    });
  },

  setActiveTab(fileId) {
    set((state) => {
      const exists = state.tabs.some((tab) => tab.fileId === fileId);
      if (!exists) return state;

      return { activeTabId: fileId };
    });
  },
}));
