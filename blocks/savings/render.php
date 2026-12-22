<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';
$textContent = $attributes['textContent'] ?? '';
$imageId = $attributes['imageId'] ?? 0;

?>

    <section <?php echo get_block_wrapper_attributes( [ 'class' => 'savings' ] ); ?>>
      <div class="savings__container">
        <div class="savings__text">
            <h2><?php echo wp_kses($heading, []) ?></h2>
            <h3><?php echo wp_kses($textContent, []) ?></h3>
        </div>
        <div class="savings__image">
          <figure class="overflow-hidden">
            	<?php if ( $imageId ) : ?>
			<?php echo wp_get_attachment_image( $imageId, 'large', false); ?>
	<?php endif; ?>
          </figure>
        </div>
      </div>
    </section>