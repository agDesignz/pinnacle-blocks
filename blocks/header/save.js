import { RichText, useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes }) {
  const blockProps = useBlockProps.save({
    className: "w-full h-48 bg-golden-100",
  });

  return (
    <header {...blockProps}>
      <h2>This is the header</h2>
    </header>
  );
}
