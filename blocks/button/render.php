<?php
$allowed = [ 'email', 'phone' ];   // icon variants; "gold" is the text variant
$variant = $attributes['variant'] ?? '';
$url     = $attributes['url'] ?? '';
$label   = $attributes['label'] ?? '';

$is_text = 'gold' === $variant;
$is_icon = in_array( $variant, $allowed, true );

// Unknown variant: render nothing rather than a broken link.
if ( ! $is_text && ! $is_icon ) {
	return;
}

// Same class logic as edit.js: text variants keep their name, icons share "icon".
$classes = 'pinnacle-btn is-variant-' . ( $is_text ? $variant : 'icon' );

$svg = '';
if ( $is_icon ) {
	// Use your real block folder name here.
	$file = get_theme_file_path( "blocks/button/icons/{$variant}.svg" );
	if ( is_readable( $file ) ) {
		$svg = file_get_contents( $file );
		$svg = preg_replace(
			'/<svg/',
			'<svg class="pinnacle-btn__icon is-variant-' . esc_attr( $variant ) . '" aria-hidden="true" focusable="false"',
			$svg,
			1
		);
	}
}

// Icon links have no visible text, so the name goes on the <a>.
$aria = ( $is_icon && $label ) ? ' aria-label="' . esc_attr( $label ) . '"' : '';
?>
<a <?php echo get_block_wrapper_attributes( [ 'class' => $classes ] ); ?>
   href="<?php echo esc_url( $url ); ?>"<?php echo $aria; ?>>
	<?php
	if ( $is_text ) {
		echo '<span>' . wp_kses( $label, [] ) . '</span>';
	} else {
		echo $svg; // trusted theme file
	}
	?>
</a>