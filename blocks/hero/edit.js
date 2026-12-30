import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText, InnerBlocks } from "@wordpress/block-editor";
const TEMPLATE = [["pinnacle/contact-link"]];

export default function Edit({ attributes, setAttributes }) {
  const { heading, textContent } = attributes;
  const blockProps = useBlockProps({ className: "pinnacle-hero" });

  return (
    <div {...blockProps}>
      <RichText
        tagName="h1"
        placeholder={__("Subheading Here", "pinnacle")}
        value={heading}
        onChange={(newVal) => setAttributes({ heading: newVal })}
      />
      <RichText
        tagName="p"
        placeholder={__("Type your tagline here!", "pinnacle")}
        value={textContent}
        onChange={(newVal) => setAttributes({ textContent: newVal })}
      />
      <InnerBlocks
        template={TEMPLATE}
        allowedBlocks={["pinnacle/contact-link"]}
        templateLock="all"
      />
    </div>
  );
}
