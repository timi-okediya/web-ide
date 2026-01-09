import { useEffect } from "react";
import { useTabsStore } from "../tabs/tabs.store";
import { useEditorStore } from "./editor.store";

export function CodeEditor() {
  const activeTabId = useTabsStore((s) => s.activeTabId);

  const files = useEditorStore((s) => s.files);
  const loadFile = useEditorStore((s) => s.loadFile);
  const updateFile = useEditorStore((s) => s.updateFile);

  //  Ensure file content is loaded when tab changes
  useEffect(() => {
    if (activeTabId && !files[activeTabId]) {
      loadFile(activeTabId);
    }
  }, [activeTabId, files, loadFile]);

  //  No active tab → placeholder
  if (!activeTabId) {
    return (
      <div className="h-full flex items-center justify-center text-neutral-400">
        Open a file to start editing
      </div>
    );
  }

  //  Active tab → editor
  return (
    <textarea
      value={files[activeTabId] ?? ""}
      onChange={(e) => updateFile(activeTabId, e.target.value)}
      className="w-full h-full bg-neutral-900 text-white p-4 outline-none"
    />
  );
}
