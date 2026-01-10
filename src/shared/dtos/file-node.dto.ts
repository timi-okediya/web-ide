export type FileNodeType = "file" | "folder";

export interface FileNodeDTO {
  id: string;
  project: string;
  parent: string | null;
  name: string;
  type: FileNodeType;
}
