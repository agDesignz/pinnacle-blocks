<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';
$textContent = $attributes['textContent'] ?? '';

?>

    <section {...blockProps}>
      <div class="image-content__container">
        <div class="image-content__text">
            <h2><?php echo wp_kses($heading, []) ?></h2>
            <h3><?php echo wp_kses($textContent, []) ?></h3>
        </div>
        <div class="image-content__image">
          <?php echo $content; ?>
        </div>
      </div>
    </section>