import { useEffect } from "react";
import Editor from "@monaco-editor/react";
import { useTabsStore } from "../tabs/tabs.store";
import { useEditorStore } from "./editor.store";

export function CodeEditor() {
  const activeTabId = useTabsStore((s) => s.activeTabId);

  const files = useEditorStore((s) => s.files);
  const loadFile = useEditorStore((s) => s.loadFile);
  const updateFile = useEditorStore((s) => s.updateFile);

  // Ensure file content is loaded when tab changes
  useEffect(() => {
    if (activeTabId && !files[activeTabId]) {
      loadFile(activeTabId);
    }
  }, [activeTabId, files, loadFile]);

  // No active tab → placeholder
  if (!activeTabId) {
    return (
      <div className="h-full flex items-center justify-center text-neutral-400">
        Open a file to start editing
      </div>
    );
  }

  return (
    <Editor
      key={activeTabId}
      value={files[activeTabId] ?? ""}
      onChange={(value) => updateFile(activeTabId, value ?? "")}
      language="typescript"
      theme="vs-dark"
      height="100%"
    />
  );
}
