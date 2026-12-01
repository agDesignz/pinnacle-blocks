import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  useBlockProps,
  URLInput,
  RichText,
} from "@wordpress/block-editor";
import { PanelBody, TextControl } from "@wordpress/components";
import { ReactComponent as Email } from "./icons/email.svg";
import { ReactComponent as Phone } from "./icons/phone.svg";
const ICONS = { email: Email, phone: Phone };

export default function Edit({ attributes, setAttributes }) {
  const { variant, url, label } = attributes;
  const Icon = ICONS[variant];
  const isText = variant === "gold";
  const blockProps = useBlockProps({
    className: `pinnacle-btn is-variant-${isText ? variant : "icon"}`,
  });

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Link", "pinnacle")}>
          {!isText && (
            <TextControl
              label={__("Accessible label", "pinnacle")}
              help={__("Describes where the link goes.", "pinnacle")}
              value={label}
              onChange={(v) => setAttributes({ label: v })}
            />
          )}
          <URLInput value={url} onChange={(v) => setAttributes({ url: v })} />
        </PanelBody>
        {!isText && (
          <TextControl
            label={__("Accessible label", "pinnacle")} /* ...as before */
          />
        )}
      </InspectorControls>
      <a
        {...blockProps}
        href={url}
        onClick={(e) => e.preventDefault()}
        aria-label={isText ? undefined : label || undefined}
      >
        {isText ? (
          <RichText
            tagName="span"
            value={label}
            onChange={(v) => setAttributes({ label: v })}
            allowedFormats={[]}
            disableLineBreaks
            placeholder={__("Link text", "pinnacle")}
          />
        ) : (
          <Icon className={`pinnacle-btn__icon is-variant-${variant}`} />
        )}
      </a>
    </>
  );
}
