import React from "react";
import { SubNavigation } from "@canopy-iiif/app/ui/server";
// eslint-disable-next-line @typescript-eslint/no-var-requires
import navigationHelpers from "@canopy-iiif/app/lib/components/navigation.js";
import { features } from "./features.ts";

type NavNode = { slug: string };

const rank = ({ slug }: NavNode) => {
  const index = features.findIndex((feature) => `feature/${feature.slug}` === slug);
  return index === -1 ? features.length : index;
};

/**
 * Canopy's section sidebar, with the features in the curators' order instead
 * of alphabetical by file name. Pass to <Layout sidebar>.
 */
export default function FeatureNavigation() {
  const context = React.useContext(navigationHelpers.getPageContext()) as any;
  const navigation = context?.navigation;
  if (!navigation?.root) return <SubNavigation />;
  const children = [...navigation.root.children].sort((a, b) => rank(a) - rank(b));
  return <SubNavigation navigation={{ ...navigation, root: { ...navigation.root, children } }} />;
}
