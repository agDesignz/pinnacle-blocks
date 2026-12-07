import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { ReactComponent as Email } from "./icons/email.svg";
import { ReactComponent as Phone } from "./icons/phone.svg";

export default function Edit() {
  const blockProps = useBlockProps({
    className: "flex gap-2 items-center",
  });

  return (
    <div {...blockProps}>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-label="email"
        className="pinnacle-btn is-variant-white"
      >
        <Email />
      </a>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-label="phone"
        className="pinnacle-btn is-variant-white"
      >
        <Phone />
      </a>
    </div>
  );
}
