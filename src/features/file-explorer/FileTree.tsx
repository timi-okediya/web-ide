import { useEffect } from "react";
import { useFileExplorerStore } from "./fileExplorer.store";
import { FileNode } from "./FileNode";
import { mockTree } from "./mockTree";

export function FileTree() {
  const tree = useFileExplorerStore((s) => s.tree);
  const setTree = useFileExplorerStore((s) => s.setTree);

  useEffect(() => {
    setTree(mockTree);
  }, [setTree]);

  return (
    <div className="text-sm text-neutral-200">
      {tree.map((node) => (
        <FileNode
          key={node.id}
          node={node}
          depth={0}
        />
      ))}
    </div>
  );
}
