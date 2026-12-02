/** A page or site that an object in the diorama opens. */
export type DioramaLink = {
  id: string;
  label: string;
  href: string;
  opensInNewTab: boolean;
  /** The glb nodes that make up the object, highlighted and clicked together */
  nodeNames: ReadonlyArray<string>;
};

/** The clickable objects, in the order the text links list them. */
export const DIORAMA_LINKS: ReadonlyArray<DioramaLink> = [
  { id: "about", label: "About me", href: "/about", opensInNewTab: false, nodeNames: ["dog"] },
  {
    id: "works",
    label: "Works",
    href: "/works",
    opensInNewTab: false,
    nodeNames: ["stump_notebook"],
  },
  {
    id: "videos",
    label: "Videos",
    href: "/videos",
    opensInNewTab: false,
    nodeNames: ["photo_camera"],
  },
  {
    id: "blogs",
    label: "Blogs",
    href: "/blogs",
    opensInNewTab: false,
    nodeNames: ["fire_stones", "fire_logs", "fire_embers", "spit", "kettle"],
  },
  {
    id: "illustrations",
    label: "Illustrations",
    href: "/illustrations",
    opensInNewTab: false,
    nodeNames: ["easel", "painting"],
  },
  {
    id: "store",
    label: "Store",
    href: "https://store.craftz.dog/",
    opensInNewTab: true,
    nodeNames: ["lantern", "lantern_glass"],
  },
  {
    id: "uses",
    label: "Uses",
    href: "https://uses.craftz.dog/",
    opensInNewTab: true,
    nodeNames: ["backpack"],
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
