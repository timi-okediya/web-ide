import type { FileNode } from "./types";

export const mockTree: FileNode[] = [
  {
    id: "src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "src-main",
        name: "main.ts",
        type: "file",
      },
      {
        id: "src-app",
        name: "App.tsx",
        type: "file",
      },
      {
        id: "src-components",
        name: "components",
        type: "folder",
        children: [
          {
            id: "button",
            name: "Button.tsx",
            type: "file",
          },
        ],
      },
    ],
  },
  {
    id: "package",
    name: "package.json",
    type: "file",
  },
];
