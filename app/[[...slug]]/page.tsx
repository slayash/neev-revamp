import SitePage from "@/components/SitePage";
import { getPageBySlug, pageSlugs } from "@/content/siteData";
import { notFound } from "next/navigation";

type RouteParams = {
  slug?: string[];
};

export function generateStaticParams() {
  return pageSlugs.map((slug) => ({
    slug: slug === "" ? undefined : slug.split("/")
  }));
}

export default async function Page({ params }: { params: Promise<RouteParams> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.join("/") ?? "";
  const page = getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return <SitePage pageKey={page.key} />;
}
