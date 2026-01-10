import { useEffect } from "react";
import { editorSocket } from "../editor/socket/editor.socket";
import { useFileExplorerStore } from "../file-explorer/fileExplorer.store";

export function FileExplorerProvider({ children }: { children: React.ReactNode }) {
  const activeWorkspaceId = useFileExplorerStore((s) => s.activeWorkspaceId);

  useEffect(() => {
    if (!activeWorkspaceId) return;

    editorSocket.connect(activeWorkspaceId);

    return () => {
      editorSocket.disconnect();
    };
  }, [activeWorkspaceId]);

  return <>{children}</>;
}
