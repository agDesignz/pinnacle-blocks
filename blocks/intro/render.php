<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';
$textContent = $attributes['textContent'] ?? '';

?>
    <section <?php echo get_block_wrapper_attributes( [ 'class' => 'intro' ] ); ?>>
      <div class="intro__container">
        <div class="intro__lg">
            <h2><?php echo wp_kses($heading, []) ?></h2>
            <h3><?php echo wp_kses($textContent, []) ?></h3>
            <?php echo $content; ?>
        </div>
        <div class="intro__divider intro__divider--horizontal"></div>
        <div class="intro__divider intro__divider--vertical"></div>
        <div class="intro__sm"></div>
      </div>
    </section>