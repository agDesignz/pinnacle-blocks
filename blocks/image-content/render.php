<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';
$textContent = $attributes['textContent'] ?? '';
$imageId = $attributes['imageId'] ?? 0;

?>

    <section {...blockProps}>
      <div class="image-content__container">
        <div class="image-content__text">
            <h2><?php echo wp_kses($heading, []) ?></h2>
            <h3><?php echo wp_kses($textContent, []) ?></h3>
        </div>
        <div class="image-content__image">
          <figure class="overflow-hidden">
            	<?php if ( $imageId ) : ?>
			<?php echo wp_get_attachment_image( $imageId, 'large', false); ?>
	<?php endif; ?>
          </figure>
        </div>
      </div>
    </section>