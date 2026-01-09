// import { useEditorStore } from "../editor/editor.store";
import type { FileNode as FileNodeType } from "./types";
import { useFileExplorerStore } from "./fileExplorer.store";
import { mockFiles } from "../editor/mockFiles";
import { useTabsStore } from "../tabs/tabs.store";

type Props = {
  node: FileNodeType;
  depth: number;
};

export function FileNode({ node, depth }: Props) {
  const toggleFolder = useFileExplorerStore((s) => s.toggleFolder);
  const expanded = useFileExplorerStore((s) => s.expanded[node.id]);
  // const openFile = useEditorStore((s) => s.openFile);
  const openTab = useTabsStore((s) => s.openTab);
  const tabs = useTabsStore(s => s.tabs)

  const paddingLeft = depth * 12;

  // 📁 Folder
  if (node.type === "folder") {
    return (
      <div>
        <div
          style={{ paddingLeft }}
          onClick={() => toggleFolder(node.id)}
          className="flex items-center gap-1 px-1 py-0.5 cursor-pointer hover:bg-neutral-800"
        >
          <span>{expanded ? "📂" : "📁"}</span>
          <span>{node.name}</span>
        </div>

        {expanded &&
          node.children?.map((child) => (
            <FileNode
              key={child.id}
              node={child}
              depth={depth + 1}
            />
          ))}
      </div>
    );
  }

  // 📄 File
  return (
    <div
      style={{ paddingLeft }}
      // onClick={() => openFile(node.id, mockFiles[node.id] ?? "")}
      onClick={() => {
        openTab(node.id, mockFiles[node.id] ?? "");
        console.log(tabs)
      }}
      className="flex items-center gap-1 px-1 py-0.5 cursor-pointer hover:bg-neutral-800"
    >
      <span>📄</span>
      <span>{node.name}</span>
    </div>
  );
}
