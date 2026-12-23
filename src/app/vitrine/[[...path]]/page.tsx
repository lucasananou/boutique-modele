import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { front } from "@/stores/current-front";
import type { SearchParams } from "@/stores/front";

// Pages servies à la demande : prix, stock et compte viennent de la base.
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<SearchParams>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { path = [] } = await params;
  const metadata = front?.resolve(path)?.metadata;
  return (typeof metadata === "function" ? metadata({ searchParams: await searchParams }) : metadata) ?? {};
}

export default async function VitrinePage({ params, searchParams }: Props) {
  const { path = [] } = await params;
  const route = front?.resolve(path);
  if (!route) notFound();
  return route.render({ searchParams: await searchParams });
}
