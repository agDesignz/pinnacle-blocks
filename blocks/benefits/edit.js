import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText, InnerBlocks } from "@wordpress/block-editor";
import { ReactComponent as Sun } from "./icons/sun.svg";

export default function Edit({ attributes, setAttributes }) {
  const { heading } = attributes;
  const blockProps = useBlockProps({ className: "benefits" });

  return (
    <section {...blockProps}>
      <div className="benefits__container">
        <div className="benefits__content">
          <RichText
            tagName="h2"
            placeholder={__("Sub-heading", "pinnacle")}
            value={heading}
            onChange={(newVal) => setAttributes({ heading: newVal })}
          />
          <div className="benefits__list">
            <InnerBlocks allowedBlocks={["pinnacle/benefit-item"]} />
          </div>
        </div>
        <div className="benefits__graphics">
          <Sun />
        </div>
      </div>
    </section>
  );
}
