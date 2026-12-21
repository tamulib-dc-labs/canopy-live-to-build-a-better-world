/**
 * The exhibit's curated features, in the curators' order. Canopy sorts section
 * navigation by file name, so this list is what keeps the original sequence in
 * <FeatureGrid /> and <FeatureNavigation />. Titles come from each page's
 * frontmatter (content/feature/<slug>.mdx).
 */
export type Feature = { slug: string; image: string };

export const features: Feature[] = [
  {
    slug: "when-it-rains-it-pours",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/449%2Fimage-scifi2021ming-yithe-185b3672-b7dc-42b0-8936-701346583a3c.jpg/15,128,2449,1840/800,/0/default.jpg",
  },
  {
    slug: "science-gone-awry",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/295%2Fimage-scifi2021atwoodmaddaddam-79c40187-b0f6-4d29-9050-6662812c78d6.jpg/11,302,2458,1843/800,/0/default.jpg",
  },
  {
    slug: "cloudy-with-a-chance-of-disaster",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/05a%2Fimage-scifi2021jemisinthe-481cd3a7-79ba-4121-98a3-d322a01054a0.jpg/17,908,2159,1619/800,/0/default.jpg",
  },
  {
    slug: "it-s-getting-hot-in-here",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/bf6%2Fimage-scifi2021clarkparched-06d8e745-e034-4ac1-bb4c-580c2dc42979.jpg/48,848,2173,1629/800,/0/default.jpg",
  },
  {
    slug: "evolution-leaps-forward",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/8c7%2Fimage-scifi2021indianatentacle-c7636a88-c92a-4382-86be-e7f799074b22.jpg/581,1520,1387,1042/800,/0/default.jpg",
  },
  {
    slug: "the-sea-takes-us",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/1c4%2Fimage-scifi2021robinsonnew-3ca8f55a-f036-4212-9d5e-483b5baa3053.jpg/27,1425,2404,1808/800,/0/default.jpg",
  },
  {
    slug: "i-m-going-to-have-to-science-the-out-of-this",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/8b0%2Fimage-scifi2021solar-2de9206d-c503-4174-a960-87a8cfaadf8f.jpg/653,1566,1658,1243/800,/0/default.jpg",
  },
  {
    slug: "dark-skies",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/119%2Fimage-scifi2021brackettlong-f5941910-b2a3-40de-92a0-54ffb6a317c3.jpg/83,1331,1312,984/800,/0/default.jpg",
  },
  {
    slug: "hope-in-darkness",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/957%2Fimage-scifi2021butlerparable-025da90c-14ff-48ac-9797-7969c6f96326.jpg/26,319,1213,909/800,/0/default.jpg",
  },
  {
    slug: "eco-politics",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/397%2Fimage-scifi2021millerblackfish-4da5b021-c41a-4849-9a47-0ad527b84531.jpg/81,1637,2254,1690/800,/0/default.jpg",
  },
  {
    slug: "escape-from-earth",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/638%2Fimage-scifi2021balmer-wyliewhen-1aeb93dd-8b5c-4abf-acad-4088a04036d4.jpg/2,705,2051,1539/800,/0/default.jpg",
  },
  {
    slug: "urgency",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/efa%2Fimage-scifi2021seussthe-0a8a0096-da69-428c-bc6c-61cc0cae7923.jpg/418,2114,1390,1042/800,/0/default.jpg",
  },
  {
    slug: "hope-and-community",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/bd3%2Fimage-scifi2021vaughnbannerless-d99ece0f-de95-4974-a891-8eb961032f43.jpg/0,503,2056,1548/800,/0/default.jpg",
  },
  {
    slug: "human-reaction",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/24d%2Fimage-scifi2021kingsolverflight-6def2cdf-9038-4d6b-b370-6d8200663247.jpg/8,894,2465,1849/800,/0/default.jpg",
  },
  {
    slug: "screening-the-apocalypse",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/dd8%2Fimage-silentrunning-8254ded0-cc43-4824-8239-9366191e6a78.jpg/340,469,247,185/full/0/default.jpg",
  },
  {
    slug: "tempestries-of-aggieland",
    image: "https://digitalcollections.library.tamu.edu/iiif/2/e79%2Fimage-scifi2021imwiththebears-5e33f56e-53ff-4f66-8924-3c104d7707da.jpg/544,1963,1006,754/800,/0/default.jpg",
  },
];
