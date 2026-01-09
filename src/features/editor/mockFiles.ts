// src/features/editor/mockFiles.ts
export const mockFiles: Record<string, string> = {
  "src-main": `console.log("Hello from main.ts")`,

  "src-app": `function App() {
  return <div>Hello App</div>
}

export default App
`,

  button: `type ButtonProps = {
  label: string
}

export function Button({ label }: ButtonProps) {
  return <button>{label}</button>
}
`,

  package: `{
  "name": "online-ide",
  "private": true
}`,
};
