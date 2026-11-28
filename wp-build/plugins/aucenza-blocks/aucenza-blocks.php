<?php
/**
 * Plugin Name:       AUCENZA Blocks
 * Description:       AUCENZA's page sections as editable blocks (one folder per block in /blocks). Click text in the editor to type; click photos and buttons to change them.
 * Version:           0.1.0
 * Requires at least: 7.0
 * Requires PHP:      8.0
 * Requires Plugins:  secure-custom-fields
 * Update URI:        false
 * Text Domain:       aucenza-blocks
 *
 * @package aucenza-blocks
 */

defined( 'ABSPATH' ) || exit;

define( 'AUC_BLOCKS_VERSION', '0.1.0' );

foreach ( glob( __DIR__ . '/inc/*.php' ) as $auc_file ) {
	require $auc_file;
}

// Shared handles first: block.json can only name handles that are already registered.
add_action(
	'init',
	function () {
		wp_register_style( 'aucenza-blocks-common', plugins_url( 'assets/common.css', __FILE__ ), array(), AUC_BLOCKS_VERSION );
		wp_style_add_data( 'aucenza-blocks-common', 'path', __DIR__ . '/assets/common.css' ); // Lets WP inline it.
	},
	4
);

// One block per folder; block.json holds the SCF settings ("acf" key, blockVersion 3).
add_action(
	'init',
	function () {
		foreach ( glob( __DIR__ . '/blocks/*/block.json' ) as $file ) {
			register_block_type( dirname( $file ) );
		}
	},
	5
);

// Field groups ship as read-only local JSON next to the code (no save path on purpose: the dashboard can't drift from the code).
add_filter(
	'acf/settings/load_json',
	function ( $paths ) {
		$paths[] = __DIR__ . '/fields';
		foreach ( glob( __DIR__ . '/blocks/*/fields', GLOB_ONLYDIR ) as $dir ) {
			$paths[] = $dir;
		}
		return $paths;
	}
);

/**
 * Inline SVG icons for blocks, picked by name from a fixed list (raw SVG never comes from a field).
 *
 * @param string $name Icon name.
 * @return string SVG markup, or '' for an unknown name.
 */
function auc_icon( $name ) {
	$stroke = array(
		'arrow' => '<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
		'bell'  => '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
	);
	$filled = array(
		'pause' => '<rect x="6.5" y="5" width="3.5" height="14" rx="0.5"/><rect x="14" y="5" width="3.5" height="14" rx="0.5"/>',
		'play'  => '<path d="M8 5.2v13.6a.6.6 0 0 0 .9.5l10.6-6.8a.6.6 0 0 0 0-1L8.9 4.7a.6.6 0 0 0-.9.5z"/>',
	);
	if ( isset( $stroke[ $name ] ) ) {
		return '<svg class="auc-icon auc-icon--' . $name . '" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $stroke[ $name ] . '</svg>';
	}
	if ( isset( $filled[ $name ] ) ) {
		return '<svg class="auc-icon auc-icon--' . $name . '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">' . $filled[ $name ] . '</svg>';
	}
	return '';
}
