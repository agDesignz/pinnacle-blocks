import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";

export default function Edit({ attributes, setAttributes }) {
  const blockProps = useBlockProps({
    className: "pinnacle-btn",
  });

  return (
    <>
      <a {...blockProps} href="#">
        {/* <div className="pinnacle-btn__content">Button Here</div>
        <div className="pinnacle-btn__content pinnacle-btn__content--overlay"> */}
        <h3>Button Here</h3>
        {/* </div> */}
      </a>
    </>
  );
}
