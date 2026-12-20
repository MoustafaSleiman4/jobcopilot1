import type { Metadata } from "next";

// Private area: never index (also blocked in robots.ts).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
