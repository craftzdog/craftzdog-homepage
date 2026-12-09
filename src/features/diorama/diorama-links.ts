/** What the hologram walls show while an object is highlighted. */
export type LinkPreview = {
  /** Short lines under the page name on the left wall */
  lines: ReadonlyArray<string>;
  /** A small image of the page, pixelated on the right wall */
  thumbnailUrl: string;
};

/** A page or site that an object in the diorama opens. */
export type DioramaLink = {
  id: string;
  label: string;
  href: string;
  opensInNewTab: boolean;
  /** The glb nodes that make up the object, highlighted and clicked together */
  nodeNames: ReadonlyArray<string>;
  preview: LinkPreview;
};

const thumbnailUrlFor = (id: string) => `/images/thumbnails/${id}.png`;

/** The clickable objects, in the order the text links list them. */
export const DIORAMA_LINKS: ReadonlyArray<DioramaLink> = [
  {
    id: "about",
    label: "About me",
    href: "/about",
    opensInNewTab: false,
    nodeNames: ["dog"],
    preview: {
      lines: ["Takuya Matsuyama", "Indie developer in Osaka", "Maker of Inkdrop"],
      thumbnailUrl: thumbnailUrlFor("about"),
    },
  },
  {
    id: "works",
    label: "Works",
    href: "/works",
    opensInNewTab: false,
    nodeNames: ["stump_notebook"],
    preview: {
      lines: [
        "Inkdrop",
        "Solarized Osaka",
        "react-native-quick-base64",
        "+ collaborations, old works",
      ],
      thumbnailUrl: thumbnailUrlFor("works"),
    },
  },
  {
    id: "videos",
    label: "Videos",
    href: "/videos",
    opensInNewTab: false,
    nodeNames: ["photo_camera"],
    preview: {
      lines: ["Dev as Life on YouTube", "200k+ subscribers"],
      thumbnailUrl: thumbnailUrlFor("videos"),
    },
  },
  {
    id: "blogs",
    label: "Blogs",
    href: "/blogs",
    opensInNewTab: false,
    nodeNames: ["fire_stones", "fire_logs", "fire_embers", "spit", "kettle"],
    preview: {
      lines: ["Dev as Life (English)", "and my Japanese blog"],
      thumbnailUrl: thumbnailUrlFor("blogs"),
    },
  },
  {
    id: "illustrations",
    label: "Illustrations",
    href: "/illustrations",
    opensInNewTab: false,
    nodeNames: ["easel", "painting"],
    preview: {
      lines: ["27 drawings", "from 2006 to 2019"],
      thumbnailUrl: thumbnailUrlFor("illustrations"),
    },
  },
  {
    id: "store",
    label: "Store",
    href: "https://store.craftz.dog/",
    opensInNewTab: true,
    nodeNames: ["lantern", "lantern_glass"],
    preview: {
      lines: ["Wallpapers and more", "store.craftz.dog"],
      thumbnailUrl: thumbnailUrlFor("store"),
    },
  },
  {
    id: "uses",
    label: "Uses",
    href: "https://uses.craftz.dog/",
    opensInNewTab: true,
    nodeNames: ["backpack"],
    preview: {
      lines: ["My desk, gear and apps", "uses.craftz.dog"],
      thumbnailUrl: thumbnailUrlFor("uses"),
    },
  },
];

const linksByNodeName = new Map(
  DIORAMA_LINKS.flatMap((link) => link.nodeNames.map((nodeName) => [nodeName, link] as const)),
);

/** The link that a glb node belongs to, or `undefined` when the node is not clickable. */
export function findLinkForNodeName(nodeName: string): DioramaLink | undefined {
  return linksByNodeName.get(nodeName);
}

/** The link with the given id, or `undefined` for an unknown id. */
export function findLinkById(id: string): DioramaLink | undefined {
  return DIORAMA_LINKS.find((link) => link.id === id);
}
