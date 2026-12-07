import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  MediaUploadCheck,
  MediaUpload,
  useBlockProps,
  InnerBlocks,
} from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
  const { logoId, logoUrl, logoAlt, logoTitle } = attributes;
  const blockProps = useBlockProps({
    className: "pinnacle-header",
  });

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Logo", "pinnacle")}>
          <MediaUploadCheck>
            <MediaUpload
              allowedTypes={["image"]}
              value={logoId}
              onSelect={(img) =>
                setAttributes({
                  logoId: img.id,
                  logoUrl: img.url,
                  logoAlt: img.alt,
                  logoTitle: img.title,
                })
              }
              multiple={false}
              render={({ open }) => (
                <>
                  <button onClick={open}>
                    {logoUrl === null
                      ? __("Upload", "pinnacle")
                      : __("Upload new file", "pinnacle")}
                  </button>
                  <p>{logoTitle && logoTitle}</p>
                </>
              )}
            />
          </MediaUploadCheck>
        </PanelBody>
      </InspectorControls>
      <header {...blockProps}>
        <div className="u-container-wide flex justify-between items-center">
          <img className="pinnacle-header__logo" src={logoUrl} alt={logoAlt} />
          <div className="pinnacle-header__end-content">
            <InnerBlocks />
          </div>
        </div>
      </header>
    </>
  );
}
