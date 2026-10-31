import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "es2022",
  platform: "browser",
  sourcemap: true,
  clean: true,
  splitting: false,
  banner: { js: '"use client";' },
  // Inline every @draw-editor/* package. Leave real npm packages external.
  noExternal: [/^@draw-editor\//],
  dts: {
    resolve: true,
  },
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "react/jsx-dev-runtime",
  ],
  loader: {
    ".png": "dataurl",
    ".woff2": "file",
    ".svg": "file",
  },
  minify:true,
  minifyIdentifiers:true,
  minifySyntax:true,
  minifyWhitespace:true,
});
