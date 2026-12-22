import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  RichText,
  MediaUpload,
  MediaUploadCheck,
} from "@wordpress/block-editor";
import { Button } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { store as coreStore } from "@wordpress/core-data";

export default function Edit({ attributes, setAttributes }) {
  const { heading, textContent, imageId, imageUrl, imageTitle, imageAlt } =
    attributes;
  const blockProps = useBlockProps({ className: "savings" });

  const media = useSelect(
    (select) => (imageId ? select(coreStore).getMedia(imageId) : null),
    [imageId],
  );

  const src =
    media?.media_details?.sizes?.large?.source_url ?? media?.source_url;

  return (
    <section {...blockProps}>
      <div className="savings__container">
        <div className="savings__text">
          <RichText
            tagName="h2"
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
        </div>
        <div className="savings__image">
          <figure>
            <MediaUploadCheck>
              <MediaUpload
                onSelect={(m) => setAttributes({ imageId: m.id })}
                allowedTypes={["image"]}
                value={imageId}
                render={({ open }) =>
                  src ? (
                    <>
                      <img src={src} alt={media?.alt_text || ""} />
                      <div className="savings__controls">
                        <Button variant="secondary" onClick={open}>
                          {__("Replace", "pinnacle")}
                        </Button>
                        <Button
                          variant="tertiary"
                          isDestructive
                          onClick={() => onRemove(index)}
                        >
                          {__("Remove", "pinnacle")}
                        </Button>
                      </div>
                    </>
                  ) : (
                    <Button variant="primary" onClick={open}>
                      {__("Select image", "pinnacle")}
                    </Button>
                  )
                }
              />
            </MediaUploadCheck>
          </figure>
        </div>
      </div>
    </section>
  );
}
