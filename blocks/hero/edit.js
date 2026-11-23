import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  useBlockProps,
  MediaUpload,
  MediaUploadCheck,
} from "@wordpress/block-editor";
import { Button, PanelBody, PanelRow } from "@wordpress/components";
import "./style.css";

export default function Edit({ attributes, setAttributes }) {
  const { backgroundId, backgroundUrl, backgroundAlt, focalPoint } = attributes;
  const blockProps = useBlockProps({
    className: "w-full h-[90dvh] bg-blue-200",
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
    <section {...blockProps}>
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
      <h1 className="text-5xl">Hero Section Here</h1>
    </section>
  );
}
