import { useEditorStore } from "../editor.store";
import type { EditorMessage } from "./editor.protocol";

export function handleEditorMessage(msg: EditorMessage) {
  const store = useEditorStore.getState();

  switch (msg.type) {
    case "file:change":
      store.updateFile(msg.fileId, msg.payload.content);
      break;

    case "file:saved":
      store.markSaved(msg.fileId);
      break;

    default:
      console.warn("Unknown editor message", msg);
  }
}
