import { useEffect, useMemo } from "react";
import { useFileExplorerStore } from "./fileExplorer.store";
import { FileNode } from "./FileNode";

export function FileTree() {
  const workspaces = useFileExplorerStore((s) => s.workspaces);
  const activeWorkspaceId = useFileExplorerStore((s) => s.activeWorkspaceId);
  const setActiveWorkspace = useFileExplorerStore((s) => s.setActiveWorkspace);
  const loadTree = useFileExplorerStore((s) => s.loadTree);
  const trees = useFileExplorerStore((s) => s.trees);
  const getWorkspaces = useFileExplorerStore((s) => s.getWorkspaces);

  /**
   * Load available workspaces ONCE
   */
  useEffect(() => {
    getWorkspaces();
  }, [getWorkspaces]);

  /**
   * Ensure activeWorkspaceId is ALWAYS valid
   *    (fixes stale localStorage bugs)
   */
  useEffect(() => {
    if (workspaces.length === 0) return;

    const exists = workspaces.some((w) => w.id === activeWorkspaceId);

    if (!exists) {
      setActiveWorkspace(workspaces[0].id);
    }
  }, [workspaces, activeWorkspaceId, setActiveWorkspace]);

  /**
   * Memoize active tree reference
   *    (prevents effect loops)
   */
  const activeTree = useMemo(() => {
    if (!activeWorkspaceId) return null;
    return trees[activeWorkspaceId] ?? null;
  }, [activeWorkspaceId, trees]);

  /**
   * Load tree ONLY when missing
   */
  useEffect(() => {
    if (!activeWorkspaceId) return;
    if (activeTree) return;

    loadTree(activeWorkspaceId);
  }, [activeWorkspaceId, activeTree, loadTree]);

  /**
   * Render
   */
  if (!activeWorkspaceId || !activeTree) {
    return <div className="text-sm text-neutral-500 p-2">Loading workspace…</div>;
  }

  return (
    <div className="text-sm text-neutral-200">
      {activeTree.map((node) => (
        <FileNode
          key={node.id}
          node={node}
          depth={0}
        />
      ))}
    </div>
  );
}
