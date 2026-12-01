import { registerBlockVariation } from "@wordpress/blocks";

export function registerVariations() {
  registerBlockVariation("pinnacle/button", {
    name: "gold",
    title: "Gold",
    icon: "smiley",
    scope: ["inserter"],
    attributes: { variant: "gold" },
    isActive: ["variant"],
    scope: ["inserter"],
    // innerBlocks: [
    //   [
    //     "core/paragraph",
    //     {
    //       placholder: "Content",
    //       lock: { move: true, remove: true },
    //     },
    //   ],
    // ],
  });
  registerBlockVariation("pinnacle/button", {
    name: "email",
    title: "Email Button",
    attributes: { variant: "email", label: "Email" },
    isActive: ["variant"],
    scope: ["inserter"],
  });
  registerBlockVariation("pinnacle/button", {
    name: "phone",
    title: "Phone Button",
    attributes: { variant: "phone", label: "Phone" },
    isActive: ["variant"],
    scope: ["inserter"],
  });
}
