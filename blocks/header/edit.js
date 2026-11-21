import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";

export default function Edit() {
  const blockProps = useBlockProps({ className: "w-full h-48 bg-golden-100" });

  return (
    <header {...blockProps}>
      <h2>The is the header</h2>
    </header>
  );
}
