<?php
// Don't load directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id      = $attributes['backgroundId'] ?? 0;
$variant = $attributes['variant'] ?? 'default';
$fp      = $attributes['focalPoint'] ?? null;
$pos     = $fp ? round( $fp['x'] * 100 ) . '% ' . round( $fp['y'] * 100 ) . '%' : '50% 50%';

$classes = [ 'pinnacle-section', 'is-variant-' . $variant ];
if ( ! empty( $attributes['fixed'] ) ) {
	$classes[] = 'is-fixed';
}

// The hero image is the LCP element: load it eagerly.
$img_attr = [ 'alt' => '', 'sizes' => '100vw', 'style' => 'object-position:' . $pos ];
if ( 'hero' === $variant ) {
	$img_attr['loading']       = 'eager';
	$img_attr['fetchpriority'] = 'high';
}
?>
<section <?php echo get_block_wrapper_attributes( [ 'class' => implode( ' ', $classes ) ] ); ?>>
	<?php if ( $id ) : ?>
		<div class="pinnacle-section__bg">
			<?php echo wp_get_attachment_image( $id, 'full', false, $img_attr ); ?>
		</div>
	<?php endif; ?>
	<div class="pinnacle-section__content u-container-wide"><?php echo $content; ?></div>
</section>