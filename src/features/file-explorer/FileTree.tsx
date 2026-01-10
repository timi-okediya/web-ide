import { useEffect } from "react";
import { useFileExplorerStore } from "./fileExplorer.store";
import { FileNode } from "./FileNode";

export function FileTree() {
  const workspaces = useFileExplorerStore((s) => s.workspaces);
  const activeWorkspaceId = useFileExplorerStore((s) => s.activeWorkspaceId);
  const setActiveWorkspace = useFileExplorerStore((s) => s.setActiveWorkspace);
  const loadTree = useFileExplorerStore((s) => s.loadTree);
  const trees = useFileExplorerStore((s) => s.trees);
  const getWorkspaces = useFileExplorerStore((s) => s.getWorkspaces);

  useEffect(() => {
    getWorkspaces();
  }, [getWorkspaces]);

  useEffect(() => {
    if (!activeWorkspaceId && workspaces.length > 0) {
      setActiveWorkspace(workspaces[0].id);
    }

  }, [workspaces, activeWorkspaceId, setActiveWorkspace]);

  useEffect(() => {
    if (!activeWorkspaceId) return;

    if (!trees[activeWorkspaceId]) {
      loadTree(activeWorkspaceId);
    }

        console.log(trees);
  }, [activeWorkspaceId, loadTree, trees]);

  return (
    <div className="text-sm text-neutral-200">
      {activeWorkspaceId &&
        trees[activeWorkspaceId]?.map((node) => (
          <FileNode
            key={node.id}
            node={node}
            depth={0}
          />
        ))}
    </div>
  );
}
