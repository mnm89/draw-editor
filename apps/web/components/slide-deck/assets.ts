import type { TLAssetStore } from "@draw-editor/core";
import { payloadClient } from "@/lib/sdk";

/** Next's default deviceSizes + imageSizes; /_next/image rejects any other width. */
const IMAGE_WIDTHS = [256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];

const optimizedImageURL = (src: string, width: number) => {
  const w =
    IMAGE_WIDTHS.find((size) => size >= width) ??
    IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
};

/** Creates a drawing-asset, or replaces the file of an existing one when `id` is given. */
export async function uploadDrawingAsset(
  file: File,
  { id, signal }: { id?: string; signal?: AbortSignal } = {},
): Promise<{ id: string; url: string }> {
  console.debug("TODO: Uploading a file", { file });
  throw new Error("Not Implemented");
}

export const assets: TLAssetStore = {
  async upload(_asset, file, signal) {
    const { id, url } = await uploadDrawingAsset(file, { signal });
    return { src: url, meta: { mediaId: id } };
  },
  resolve(asset, ctx) {
    const { src } = asset.props;
    if (
      !src ||
      asset.type !== "image" ||
      asset.props.isAnimated ||
      ctx.shouldResolveToOriginal ||
      !src.startsWith("http")
    ) {
      return src;
    }
    return optimizedImageURL(
      src,
      asset.props.w * ctx.steppedScreenScale * ctx.dpr,
    );
  },
};
