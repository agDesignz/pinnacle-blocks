import { useBlockProps, useInnerBlocksProps } from "@wordpress/block-editor";

export default function save({ attributes }) {
  const { backgroundUrl, focalPoint } = attributes;
  const blockProps = useBlockProps.save({
    className: "w-full h-full bg-teal-200",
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
  //   const innerBlocksProps = useInnerBlocksProps.save({
  //     className: "hero-content relative z-10",
  //   });

  return (
    <section {...blockProps}>
      {/* <div {...innerBlocksProps} /> */}
      <h1 className="text-5xl relative z-10">Hero Section Here</h1>
    </section>
  );
}
