import { DrawEditor } from "@/components/tldraw/editor";

export default function Home() {
  return (
    <main style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <DrawEditor />
    </main>
  );
}
