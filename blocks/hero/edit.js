import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  useBlockProps,
  MediaUpload,
  MediaUploadCheck,
} from "@wordpress/block-editor";
import { Button, PanelBody, PanelRow } from "@wordpress/components";
import "./style.css";
import Hero from "./hero-view";

export default function Edit({ attributes, setAttributes }) {
  const { backgroundId, backgroundUrl, backgroundAlt, focalPoint } = attributes;
  const blockProps = useBlockProps({
    className: "hero",
    style: backgroundUrl
      ? {
          backgroundImage: `url(${backgroundUrl})`,
          backgroundPosition: focalPoint
            ? `${focalPoint.x * 100}% ${focalPoint.y * 100}%`
            : "center",
          backgroundSize: "cover",
        }
      : undefined,
  });

  function onFileSelect(img) {
    console.log("backgroundUrl: ", img.url);
    setAttributes({
      backgroundId: img.id,
      backgroundUrl: img.url,
      backgroundAlt: img.alt,
    });
  }

  return (
    <>
      <InspectorControls>
        <PanelBody title="background" initialOpen={true}>
          <PanelRow>
            <MediaUploadCheck>
              <MediaUpload
                onSelect={onFileSelect}
                value={attributes.backgroundId}
                render={({ open }) => {
                  return (
                    <Button onClick={open}>
                      {__("Choose background image", "alexgeer")}
                    </Button>
                  );
                }}
              />
            </MediaUploadCheck>
          </PanelRow>
        </PanelBody>
      </InspectorControls>
      <Hero blockProps={blockProps} />
    </>
  );
}
