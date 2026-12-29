import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  useBlockProps,
  MediaUpload,
  MediaUploadCheck,
  InnerBlocks,
} from "@wordpress/block-editor";
import {
  Button,
  PanelBody,
  ToggleControl,
  FocalPointPicker,
} from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
  const { isHero, fixed, backgroundId, backgroundUrl, focalPoint } = attributes;

  const blockProps = useBlockProps({
    className: `pinnacle-background-img${variant}${fixed ? " is-fixed" : ""}`,
  });

  const position = focalPoint
    ? `${focalPoint.x * 100}% ${focalPoint.y * 100}%`
    : "50% 50%";

  return (
    <>
      <InspectorControls>
        <PanelBody title={__("Background", "pinnacle")}>
          <MediaUploadCheck>
            <MediaUpload
              allowedTypes={["image"]}
              value={backgroundId}
              onSelect={(img) =>
                setAttributes({ backgroundId: img.id, backgroundUrl: img.url })
              }
              render={({ open }) => (
                <Button variant="secondary" onClick={open}>
                  {backgroundUrl
                    ? __("Replace image", "pinnacle")
                    : __("Choose background image", "pinnacle")}
                </Button>
              )}
            />
          </MediaUploadCheck>

          {backgroundUrl && (
            <>
              <Button
                variant="link"
                isDestructive
                onClick={() =>
                  setAttributes({
                    backgroundId: undefined,
                    backgroundUrl: undefined,
                    focalPoint: undefined,
                  })
                }
              >
                {__("Remove image", "pinnacle")}
              </Button>
              <FocalPointPicker
                url={backgroundUrl}
                value={focalPoint}
                onChange={(fp) => setAttributes({ focalPoint: fp })}
              />
              <ToggleControl
                label={__("Fixed background", "pinnacle")}
                checked={fixed}
                onChange={(v) => setAttributes({ fixed: v })}
              />
              <ToggleControl
                label={__("Hero Section", "pinnacle")}
                checked={isHero}
                onChange={(v) => setAttributes({ isHero: v })}
              />
            </>
          )}
        </PanelBody>
      </InspectorControls>

      <section {...blockProps}>
        {backgroundUrl && (
          <div className="pinnacle-section__bg">
            <img
              src={backgroundUrl}
              alt=""
              style={{ objectPosition: position }}
            />
          </div>
        )}
        <InnerBlocks />
      </section>
    </>
  );
}
