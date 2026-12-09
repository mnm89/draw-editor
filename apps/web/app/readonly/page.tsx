import { SlideDeckEditor } from "@/components/slide-deck/editor";

export default function Home() {
  return (
    <main className="relative flex h-screen w-full flex-col bg-zinc-950 text-white overflow-hidden">
      <SlideDeckEditor readOnly />
    </main>
  );
}
