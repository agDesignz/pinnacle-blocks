import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText, InnerBlocks } from "@wordpress/block-editor";

export default function Edit({ attributes, setAttributes }) {
  const { heading, textContent } = attributes;
  const blockProps = useBlockProps({ className: "pinnacle-hero" });

  const media = useSelect(
    (select) => (imageId ? select(coreStore).getMedia(imageId) : null),
    [imageId],
  );

  const src =
    media?.media_details?.sizes?.large?.source_url ?? media?.source_url;

  return (
    <div {...blockProps}>
      <div className="savings__text">
        <RichText
          tagName="h1"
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
        <InnerBlocks />
      </div>
    </div>
  );
}
