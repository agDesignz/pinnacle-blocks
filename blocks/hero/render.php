<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';
$textContent = $attributes['textContent'] ?? '';

?>

<div <?php echo get_block_wrapper_attributes( [ 'class' => 'pinnacle-hero' ] ); ?>>
  <h1><?php echo wp_kses($heading, []) ?></h1>
  <p><?php echo wp_kses($textContent, []) ?></p>
  <?php echo $content; ?>
</div>