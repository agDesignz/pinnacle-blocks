import { useBlockProps, useInnerBlocksProps } from "@wordpress/block-editor";
import Hero from "./hero-view";

export default function save({ attributes }) {
  const { backgroundUrl, focalPoint } = attributes;
  const blockProps = useBlockProps.save({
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

  return <Hero blockProps={blockProps} />;
}
