<?php
// Don't load directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Register all blocks from the manifest
add_action( 'init', function () {
	$dir      = get_theme_file_path( 'build/blocks' );
	$manifest = $dir . '/blocks-manifest.php';

	if ( ! file_exists( $manifest ) ) {
		return; // fresh clone, not built yet
	}

	// WP 6.8+: one call registers everything.
	if ( function_exists( 'wp_register_block_types_from_metadata_collection' ) ) {
		wp_register_block_types_from_metadata_collection( $dir, $manifest );
		return;
	}

	// WP 6.7 fallback. Delete this block if you require 6.8+.
	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		wp_register_block_metadata_collection( $dir, $manifest );
	}
	foreach ( array_keys( require $manifest ) as $block ) {
		register_block_type( $dir . '/' . $block );
	}
} );

// Frontend styles (add_editor_style does NOT load on the frontend)
add_action( 'wp_enqueue_scripts', function () {
	$file = 'build/css/theme.css';
	wp_enqueue_style( 'my-theme', get_theme_file_uri( $file ), [], filemtime( get_theme_file_path( $file ) ) );
} );

// Editor styles (loads inside the editor iframe)
add_action( 'after_setup_theme', function () {
	add_theme_support( 'editor-styles' );
	add_editor_style( 'build/css/theme.css' );
} );


// Custom Contact DB
function get_site_contact_info() {
    if ( class_exists( 'Custom_Contact_DB' ) ) {
        return Custom_Contact_DB::get_contact_info();
    }
    return null;
}

function getIcon($folder, $fileName){
    $file = get_theme_file_path( "blocks/{$folder}/icons/{$fileName}.svg" );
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