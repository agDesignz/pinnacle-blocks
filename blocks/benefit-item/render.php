<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';
$textContent = $attributes['textContent'] ?? '';

$plusIcon = getIcon('benefit-item','plus');

?>

    <div <?php echo get_block_wrapper_attributes( [ 'class' => 'benefit-item' ] ); ?>>
      <!-- <div class="benefit-item__row benefit-item__row--toggle"> -->
      <?php echo $plusIcon; ?>
      <!-- <div class="benefit-item__content"> -->
        <h3><?php echo wp_kses($heading, []) ?></h3>
      <!-- </div> -->

        <div class="benefit-item__dropdown">
          <p><?php echo wp_kses($textContent, []) ?></p>
        </div>
      <!-- </div> -->
    </div>