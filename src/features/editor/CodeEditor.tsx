import { useEffect } from "react";
import Editor from "@monaco-editor/react";
import { useTabsStore } from "../tabs/tabs.store";
import { useEditorStore } from "./editor.store";

export function CodeEditor() {
  const activeTabId = useTabsStore((s) => s.activeTabId);

  const content = useEditorStore((s) => (activeTabId ? s.files[activeTabId] : ""));
  const loadFile = useEditorStore((s) => s.loadFile);
  const updateFile = useEditorStore((s) => s.updateFile);

  useEffect(() => {
    if (!activeTabId) return;
    loadFile(activeTabId);
  }, [activeTabId, loadFile]);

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
      value={content ?? ""}
      onChange={(value) => updateFile(activeTabId, value ?? "")}
      language="typescript"
      theme="vs-dark"
      height="100%"
    />
  );
}
