import type { Metadata } from "next";
import AllMessages from "@/components/AllMessages";

// Private area: never index (also blocked in robots.ts).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return <AllMessages>{children}</AllMessages>;
}
