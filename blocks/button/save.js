import { useBlockProps } from "@wordpress/block-editor";

export default function Edit() {
  const blockProps = useBlockProps.save({
    className: "pinnacle-btn",
  });

  return (
    <>
      <a {...blockProps} href="#">
        <h3>Button Here</h3>
      </a>
    </>
  );
}
