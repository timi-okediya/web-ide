import { useTabsStore } from "./tabs.store";

const Tabs = () => {
  const tabs = useTabsStore((s) => s.tabs);
  const activeTabId = useTabsStore((s) => s.activeTabId);
  const setActiveTab = useTabsStore((s) => s.setActiveTab);
  const closeTab = useTabsStore((s) => s.closeTab);

  return (
    <div className="w-full flex gap-1 px-2 py-1 border-b border-neutral-800 bg-neutral-900">
      {tabs.map((tab) => {
        const isActive = tab.fileId === activeTabId;

        return (
          <div
            key={tab.fileId}
            onClick={() => setActiveTab(tab.fileId)}
            className={`flex items-center gap-2 px-3 py-1 text-sm cursor-pointer rounded-t
              ${
                isActive
                  ? "bg-neutral-800 text-white"
                  : "bg-neutral-900 text-neutral-400 hover:bg-neutral-800"
              }`}
          >
            <span>{tab.title}</span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.fileId);
              }}
              className="text-neutral-400 hover:text-white"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Tabs;
