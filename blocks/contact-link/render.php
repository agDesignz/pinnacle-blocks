<?php

// Don't load directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$contact = get_site_contact_info();

if ( ! $contact ) {
    return;
    }
    
$classes = 'flex gap-2 items-center';

function getIcon($fileName){
    $file = get_theme_file_path( "blocks/button/icons/{$fileName}.svg" );
    if ( is_readable( $file ) ) {
		$svg = file_get_contents( $file );
		$svg = preg_replace(
			'/<svg/',
			'<svg aria-hidden="true" focusable="false"',
			$svg,
			1
		);
        }
    return $svg;
}

$phoneIcon = getIcon('phone');
$emailIcon = getIcon('email')

?>
<div <?php echo get_block_wrapper_attributes([ 'class' => $classes ] ); ?>>
    <a class="pinnacle-btn is-variant-white" href="mailto:<?php echo esc_attr( $contact->email_address ); ?>">
        <?php echo $emailIcon; ?>
    </a>
    <a class="pinnacle-btn is-variant-white" href="tel:<?php echo esc_attr( $contact->phone_number ); ?>">
        <?php echo $phoneIcon; ?>
    </a>
</div>
