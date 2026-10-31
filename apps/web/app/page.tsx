import { DrawEditor } from "@/components/tldraw/editor";

export default function Home() {
  return (
    <main>
      <h1>draw-editor</h1>
      <div style={{ width: '100vw', height: '100vh' }}>
      <DrawEditor />
      </div>
    </main>
  );
}
