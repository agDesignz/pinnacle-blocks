import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText, InnerBlocks } from "@wordpress/block-editor";

export default function Edit({ attributes, setAttributes }) {
  const { heading, textContent } = attributes;
  const blockProps = useBlockProps({ className: "image-content" });

  return (
    <section {...blockProps}>
      <div className="image-content__container">
        <div className="image-content__text">
          <RichText
            tagName="h2"
            placeholder={__("Sub-heading", "pinnacle")}
            value={heading}
            onChange={(newVal) => setAttributes({ heading: newVal })}
          />
          <RichText
            tagName="p"
            placeholder={__("Text here", "pinnacle")}
            value={textContent}
            onChange={(newVal) => setAttributes({ textContent: newVal })}
          />
        </div>
        <div className="image-content__image">
          <InnerBlocks allowedBlocks={["core/image"]} templateLock="all" />
        </div>
      </div>
    </section>
  );
}
