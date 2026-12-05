<?php
// Don't load directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$variant = $attributes['variant'] ?? '';
$url     = $attributes['url'] ?? '';
$label   = $attributes['label'] ?? '';

$classes = 'pinnacle-btn  pinnacle-btn--text  is-variant-' . ( $variant );

?>
<a <?php echo get_block_wrapper_attributes( [ 'class' => $classes ] ); ?>
   href="<?php echo esc_url( $url ); ?>"<?php echo $aria; ?>>
	<?php
		echo '<span>' . wp_kses( $label, [] ) . '</span>';

	?>
</a>