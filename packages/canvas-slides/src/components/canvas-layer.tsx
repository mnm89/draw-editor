import { SlideInstrumentsOverlay } from "./instruments-overlay";
import { SlideSurface } from "./slide/surface";

export function CanvasLayer() {
  return (
    <>
      <SlideSurface />
      <SlideInstrumentsOverlay />
    </>
  );
}
