import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CodeEditor } from "./features/editor/CodeEditor";
import { FileTree } from "./features/file-explorer/FileTree";
import Tabs from "./features/tabs/Tabs";
import { FileExplorerProvider } from "./features/file-explorer/fileExplorerProvider";

function App() {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <FileExplorerProvider>
        <div className="h-screen flex bg-neutral-900 text-white">
          {/* Sidebar */}
          <div className="w-64 border-r border-neutral-800 overflow-auto">
            <FileTree />
          </div>

          {/* Editor Area */}
          <div className="flex-1 flex flex-col gap-1 overflow-hidden">
            <Tabs />
            <CodeEditor />
          </div>
        </div>
      </FileExplorerProvider>
    </QueryClientProvider>
  );
}

export default App;
