import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText, InnerBlocks } from "@wordpress/block-editor";
import { ReactComponent as Plus } from "./icons/plus.svg";

export default function Edit({ attributes, setAttributes }) {
  const { heading, textContent } = attributes;
  const blockProps = useBlockProps({ className: "benefit-item show" });

  return (
    <li {...blockProps}>
      <Plus />
      <RichText
        tagName="h3"
        placeholder={__("Item Title", "pinnacle")}
        value={heading}
        onChange={(newVal) => setAttributes({ heading: newVal })}
      />
      <div className="benefit-item__dropdown">
        <RichText
          tagName="p"
          placeholder={__("Text Content", "pinnacle")}
          value={textContent}
          onChange={(newVal) => setAttributes({ textContent: newVal })}
        />
      </div>
    </li>
  );
}
