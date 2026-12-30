import { __ } from "@wordpress/i18n";
import { useSelect } from "@wordpress/data";
import {
  InnerBlocks,
  store as blockEditorStore,
  InspectorControls,
  useBlockProps,
  useInnerBlocksProps,
  MediaUpload,
  MediaUploadCheck,
} from "@wordpress/block-editor";
import {
  Button,
  PanelBody,
  ToggleControl,
  FocalPointPicker,
} from "@wordpress/components";

export default function Edit({ attributes, setAttributes, clientId }) {
  const { variant, fixed, backgroundId, backgroundUrl, focalPoint } =
    attributes;

  const blockProps = useBlockProps({
    className: `pinnacle-background-img is-variant-${variant}${fixed ? " is-fixed" : ""}`,
  });

  const childCount = useSelect(
    (select) => select(blockEditorStore).getBlockCount(clientId),
    [clientId],
  );

  const innerProps = useInnerBlocksProps(
    {
      className: "pinnacle-background-img__content u-container-wide",
    },
    variant === "hero"
      ? {
          allowedBlocks: ["pinnacle/contact-link"],
          renderAppender:
            childCount < 3 ? InnerBlocks.ButtonBlockAppender : false,
        }
      : {},
  );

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
            </>
          )}
        </PanelBody>
      </InspectorControls>

      <section {...blockProps}>
        {backgroundUrl && (
          <div className="pinnacle-background-img__bg">
            <img
              src={backgroundUrl}
              alt=""
              style={{ objectPosition: position }}
            />
          </div>
        )}
        <div {...innerProps} />
      </section>
    </>
  );
}
