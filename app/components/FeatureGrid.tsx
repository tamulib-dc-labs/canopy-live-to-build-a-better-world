import React from "react";
import { ReferencedItems } from "@canopy-iiif/app/ui/server";
// eslint-disable-next-line @typescript-eslint/no-var-requires
import navigationHelpers from "@canopy-iiif/app/lib/components/navigation.js";
import { features } from "./features.ts";

type NavNode = { slug: string; title: string; href: string };

/**
 * Card grid linking to every curated feature. Uses the manual `items` list of
 * Canopy's <ReferencedItems>, with titles and links read from the pages
 * themselves.
 */
export default function FeatureGrid() {
  const navigation = navigationHelpers.buildNavigationForFile("feature/index.mdx");
  const pages: NavNode[] = navigation?.root?.children ?? [];
  const items = features.flatMap(({ slug, image }) => {
    const page = pages.find((node) => node.slug === `feature/${slug}`);
    if (!page) return [];
    return [{ href: page.href, title: page.title, thumbnail: image, thumbnailWidth: 4, thumbnailHeight: 3 }];
  });
  return <ReferencedItems items={items} />;
}
