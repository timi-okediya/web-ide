import { CodeEditor } from "./features/editor/CodeEditor";
import { FileTree } from "./features/file-explorer/FileTree";

function App() {
  return (
    <div className="h-screen flex bg-neutral-900 text-white">
      {/* Sidebar */}
      <div className="w-64 border-r border-neutral-800 overflow-auto">
        <FileTree />
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-hidden">
        <CodeEditor />
      </div>
    </div>
  );
}

export default App;
