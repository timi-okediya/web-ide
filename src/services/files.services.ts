import { http } from "./http";
import type { FileNodeDTO } from "../shared/dtos/file-node.dto";
import type { ProjectDTO } from "../shared/dtos/project.dto";
import type { FileContentDTO } from "../shared/dtos/file-content.dto";

export class FileTreeService {
  async getProjects(): Promise<ProjectDTO[]> {
    return http<ProjectDTO[]>("/projects");
  }

  async getProjectTree(projectId: string): Promise<FileNodeDTO[]> {
    return http<FileNodeDTO[]>(`/projects/${projectId}/nodes`);
  }

  async getNodeContent(fileId: string): Promise<FileContentDTO> {
    return http<FileContentDTO>(`/files/${fileId}/content/`)
  }
}
