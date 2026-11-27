// variations.js
import { registerBlockVariation } from "@wordpress/blocks";

export function registerVariations() {
  registerBlockVariation("pinnacle/section-background", {
    name: "hero",
    title: "Hero",
    icon: "cover-image",
    scope: ["inserter"],
    attributes: { variant: "hero" },
    innerBlocks: [
      [
        "core/heading",
        {
          level: 1,
          placeholder: "Headline",
          lock: { move: true, remove: true },
        },
      ],
      [
        "core/paragraph",
        {
          placeholder: "Tagline",
          lock: { move: true, remove: true },
        },
      ],
      // Add your button block here once it exists, e.g. ["pinnacle/button-pair"]
    ],
    isActive: ["variant"],
  });

  // Next section type: add another registerBlockVariation({...}) here.
}
