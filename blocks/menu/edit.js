import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";

export default function Edit() {
  const blockProps = useBlockProps({ className: "menu" });

  return (
    <section {...blockProps}>
      <button className="pinnacle-btn is-variant-gold">Menu</button>
      <div className="menu__content">MENU CONTENTS GO HERE</div>
    </section>
  );
}
