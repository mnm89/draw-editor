import type { ReactNode } from "react";

export const metadata = {
  title: "draw-editor",
  description: "Workspace smoke test",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
