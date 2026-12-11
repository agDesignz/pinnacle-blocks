import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText, InnerBlocks } from "@wordpress/block-editor";
const TEMPLATE = [
  ["pinnacle/button", { variant: "blue", url: "/about", label: "About Us" }],
];

export default function Edit({ attributes, setAttributes }) {
  const { heading, textContent } = attributes;
  const blockProps = useBlockProps({ className: "intro" });

  return (
    <section {...blockProps}>
      <div className="intro__container">
        <div className="intro__lg">
          <RichText
            tagName="h2"
            placeholder={__("Sub-heading", "pinnacle")}
            value={heading}
            onChange={(newVal) => setAttributes({ heading: newVal })}
          />
          <RichText
            tagName="p"
            placeholder={__("Intro content here", "pinnacle")}
            value={textContent}
            onChange={(newVal) => setAttributes({ textContent: newVal })}
          />
          <InnerBlocks
            template={TEMPLATE}
            allowedBlocks={["pinnacle/button"]}
            templateLock="all"
          />
        </div>
        <div className="intro__divider intro__divider--horizontal"></div>
        <div className="intro__divider intro__divider--vertical"></div>
        <div className="intro__sm"></div>
      </div>
    </section>
  );
}
