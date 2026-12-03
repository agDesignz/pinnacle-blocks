import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  useBlockProps,
  URLInput,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody, TextControl } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
  const { variant, url, label } = attributes;
  const blockProps = useBlockProps({
    className: `pinnacle-btn pinnacle-btn--text is-variant-${variant}`,
  });

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Link", "pinnacle")}>
          <TextControl
            label={__("Accessible label", "pinnacle")}
            help={__("Describes where the link goes.", "pinnacle")}
            value={label}
            onChange={(textInput) => setAttributes({ label: textInput })}
          />

          <URLInput
            value={url}
            onChange={(urlInput) => setAttributes({ url: urlInput })}
          />
        </PanelBody>

        <TextControl
          label={__("Accessible label", "pinnacle")} /* ...as before */
        />
      </InspectorControls>
      <a
        {...blockProps}
        href={url}
        onClick={(e) => e.preventDefault()}
        aria-label={undefined}
      >
        <RichText
          tagName="span"
          value={label}
          onChange={(textInput) => setAttributes({ label: textInput })}
          allowedFormats={[]}
          disableLineBreaks
          placeholder={__("Link text", "pinnacle")}
        />
      </a>
    </>
  );
}
