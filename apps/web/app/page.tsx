import { DrawEditor } from "@/components/tldraw/editor";

export default function Home() {
  return (
    <main style={{  height: '100vh', display:"flex", flexDirection:"column"}}>
      <h1>draw-editor</h1>
      <DrawEditor />
    </main>
  );
}
