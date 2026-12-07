<?php
// Don't load directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id = $attributes['logoId'] ?? 0;
$alt = $attributes['logoAlt'] ?? '';
$title = $attributes['logoTitle'] ?? '';

$img_attr = ['alt' => $alt, 'class' => 'pinnacle-header__logo', 'loading' => 'eager', 'fetchpriority' => 'high'];

?>
<header <?php echo get_block_wrapper_attributes( [ 'class' => 'pinnacle-header' ] ); ?>>
    <div class="u-container-wide flex justify-between items-center">
        <?php echo wp_get_attachment_image( $id, 'full', false, $img_attr ); ?>
        <div class="pinnacle-header__end-content"><?php echo $content ?></div>
    </div>
</header>