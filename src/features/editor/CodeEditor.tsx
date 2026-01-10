import { useEffect } from "react";
import Editor from "@monaco-editor/react";
import { useTabsStore } from "../tabs/tabs.store";
import { useEditorStore } from "./editor.store";
import { editorSocket } from "./socket/editor.socket";

export function CodeEditor() {
  const activeTabId = useTabsStore((s) => s.activeTabId);

  const file = useEditorStore((s) => (activeTabId ? s.files[activeTabId] : null));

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

  if (!file) {
    return (
      <div className="h-full flex items-center justify-center text-neutral-400">Loading file…</div>
    );
  }

  return (
    <Editor
      key={activeTabId}
      value={file.content}
      onChange={(value) => {
        const text = value ?? "";

        updateFile(activeTabId, text);

        editorSocket.send({
          type: "file:change",
          fileId: activeTabId,
          payload: {
            content: text
          },
        });
      }}
      language="typescript"
      theme="vs-dark"
      height="100%"
    />
  );
}
