<?php
// Don't load directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id      = $attributes['backgroundId'] ?? 0;
$isHero = $attributes['isHero'] ?? 'default';
$fp      = $attributes['focalPoint'] ?? null;
$pos     = $fp ? round( $fp['x'] * 100 ) . '% ' . round( $fp['y'] * 100 ) . '%' : '50% 50%';

$classes = [ 'pinnacle-background-img'];
if ( ! empty( $attributes['fixed'] ) ) {
	$classes[] = 'is-fixed';
}

// The hero image is the LCP element: load it eagerly.
$img_attr = [ 'alt' => '', 'sizes' => '100vw', 'style' => 'object-position:' . $pos ];
if ( $isHero === true ) {
	$img_attr['loading']       = 'eager';
	$img_attr['fetchpriority'] = 'high';
}
?>
<section <?php echo get_block_wrapper_attributes( [ 'class' => implode( ' ', $classes ) ] ); ?>>
	<?php if ( $id ) : ?>
		<div class="pinnacle-background-img__bg">
			<?php echo wp_get_attachment_image( $id, 'full', false, $img_attr ); ?>
		</div>
	<?php endif; ?>
	<div class="pinnacle-background-img__content"><?php echo $content; ?></div>
</section>