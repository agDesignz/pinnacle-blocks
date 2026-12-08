import { registerBlockVariation } from "@wordpress/blocks";

export function registerVariations() {
  // Variant: Gold
  registerBlockVariation("pinnacle/button", {
    name: "gold",
    title: "Gold Button",
    icon: "button",
    scope: ["inserter"],
    attributes: { variant: "gold" },
    isActive: ["variant"],
    scope: ["inserter"],
    innerBlocks: [
      [
        "core/paragraph",
        {
          placholder: "Content",
          lock: { move: true, remove: true },
        },
      ],
    ],
  });

  // Variant: Blue
  registerBlockVariation("pinnacle/button", {
    name: "blue",
    title: "Blue Button",
    icon: "button",
    scope: ["inserter"],
    attributes: { variant: "blue" },
    isActive: ["variant"],
    scope: ["inserter"],
    innerBlocks: [
      [
        "core/paragraph",
        {
          placholder: "Content",
          lock: { move: true, remove: true },
        },
      ],
    ],
  });
  // Add more variants below this line.
}
