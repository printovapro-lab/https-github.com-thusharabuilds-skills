<?php
/**
 * AUCENZA child theme. Design tokens: theme.json. Frame: patterns/. Sections: AUCENZA Blocks plugin.
 *
 * @package aucenza
 */

defined( 'ABSPATH' ) || exit;

/**
 * Front end: child style.css after the parent's (inlined by WP via the 'path' data), and the frame script.
 */
add_action(
	'wp_enqueue_scripts',
	function () {
		$version = wp_get_theme()->get( 'Version' );
		wp_enqueue_style( 'aucenza-style', get_stylesheet_uri(), array( 'twentytwentyfive-style' ), $version );
		wp_style_add_data( 'aucenza-style', 'path', get_stylesheet_directory() . '/style.css' );
		wp_enqueue_script(
			'aucenza-frame',
			get_stylesheet_directory_uri() . '/assets/js/frame.js',
			array(),
			$version,
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	}
);

/**
 * Editor: the same global CSS inside the editor iframe, so buttons and the header look right while editing.
 */
add_action(
	'after_setup_theme',
	function () {
		add_editor_style( 'style.css' );
	},
	11
);

/**
 * Hide the parent's style variations (they set Twenty Twenty-Five's colour slugs, which this theme doesn't have,
 * so applying one would break the look). Core has no filter for this; empty the Site Editor's REST response.
 */
add_filter(
	'rest_request_after_callbacks',
	function ( $response, $handler, $request ) {
		if ( $response instanceof WP_REST_Response && 'GET' === $request->get_method()
			&& preg_match( '#^/wp/v2/global-styles/themes/[^/]+/variations$#', $request->get_route() ) ) {
			$response->set_data( array() );
		}
		return $response;
	},
	10,
	3
);

/**
 * Remove the parent's demo patterns from the inserter: they use Twenty Twenty-Five's slugs and look off-brand.
 * The ones the templates need are copied into /patterns as aucenza/* (generated, see AGENTS.md).
 */
add_action(
	'init',
	function () {
		$registry = WP_Block_Patterns_Registry::get_instance();
		foreach ( $registry->get_all_registered() as $pattern ) {
			if ( 0 === strpos( $pattern['name'], 'twentytwentyfive/' ) ) {
				unregister_block_pattern( $pattern['name'] );
			}
		}
	},
	99
);
