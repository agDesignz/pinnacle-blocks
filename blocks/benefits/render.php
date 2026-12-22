<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$heading = $attributes['heading'] ?? '';

$sunIcon = getIcon('benefits','sun');

?>

<section <?php echo get_block_wrapper_attributes( [ 'class' => 'benefits' ] ); ?>>
    <div class="benefits__container">
        <div class="benefits__content">
            <h2><?php echo wp_kses($heading, []) ?></h2>
            <div class="benefits__list">
                <?php echo $content; ?>
            </div>
        </div>
        <div class="benefits__graphics"><?php echo $sunIcon; ?></div>
    </div>
</section>