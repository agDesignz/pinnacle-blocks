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
      ["pinnacle/contact-link"],
    ],
    isActive: ["variant"],
  });
  registerBlockVariation("pinnacle/section-background", {
    name: "bg-img",
    title: "Background Img Section",
    icon: "smiley",
    scope: ["inserter"],
    attributes: { variant: "bg-img" },
    innerBlocks: [
      [
        "core/heading",
        {
          level: 2,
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
    ],
    isActive: ["variant"],
  });
}
