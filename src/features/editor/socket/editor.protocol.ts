export type FileChangeMessage = {
  type: 'file:change';
  fileId: string;
  payload: {
    content: string;
  }
}

export type FileSaveMessage = {
  type: "file:save";
  fileId: string;
  content: string;
};

export type FileSavedMessage = {
  type: "file:saved";
  fileId: string;
};

export type EditorMessage =
  | FileChangeMessage
  | FileSaveMessage
  | FileSavedMessage;
