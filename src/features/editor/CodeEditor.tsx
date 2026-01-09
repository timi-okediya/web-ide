import { useEditorStore } from "./editor.store";

export function CodeEditor() {
  const activeFileId = useEditorStore((s) => s.activeFileId)
  const files = useEditorStore((s) => s.files)
  const updateFile = useEditorStore((s) => s.updateFile)

  if (!activeFileId) {
    return (
      <div className="h-full flex items-center justify-center text-neutral-400">
        Open a file to start editing
      </div>
    );
  }

  return (
    <textarea
      value={files[activeFileId]}
      onChange={(e) => updateFile(activeFileId, e.target.value)}
      className="w-full h-full bg-neutral-900 text-white p-4 outline-none"
    />
  );
}
