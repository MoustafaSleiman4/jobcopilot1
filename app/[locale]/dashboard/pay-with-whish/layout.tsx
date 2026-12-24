import { redirect } from "next/navigation";
import { getSite } from "@/lib/site/server";

// Whish is offered on the Gulf site only.
export default async function PayWithWhishLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  if (!(await getSite()).whish) redirect(`/${(await params).locale}/pricing`);
  return children;
}
