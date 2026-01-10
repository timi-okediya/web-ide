import { handleEditorMessage } from "./editor.handlers";
import type { EditorMessage } from "./editor.protocol";

class EditorSocket {
  private socket: WebSocket | null = null;

  connect(workspaceId: string) {
    if (this.socket) return;

    this.socket = new WebSocket(`ws://localhost:8000/ws/editor/${workspaceId}/`);

    this.socket.onopen = () => {
      console.log("[WS] Editor connected");
    };

    this.socket.onmessage = (event) => {
      const msg: EditorMessage = JSON.parse(event.data);
      handleEditorMessage(msg);
    };

    this.socket.onclose = () => {
      console.log("[WS] Editor disconnected");
      this.socket = null;
    };
  }

  disconnect() {
    this.socket?.close();
    this.socket = null;
  }

  send(msg: EditorMessage) {
    this.socket?.send(JSON.stringify(msg));
  }
}

export const editorSocket = new EditorSocket();
