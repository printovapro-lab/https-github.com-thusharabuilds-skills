<?php
/**
 * Plugin Name: AUCENZA Build Ops
 * Description: Build helper for agents without an execute-php ability. On activation it runs the tasks named in tasks.json (fixed, reviewed functions below), writes report.json, and does nothing else. Deactivate after each run; activate again to run the next task list. Safe to delete when the build is done.
 * Version: 0.1.0
 * Update URI: false
 */
defined( 'ABSPATH' ) || exit;

/** Zip the parent theme into uploads so it can be read as a reference copy. */
function auc_ops_zip_parent_theme( $args ) {
	$src = get_theme_root() . '/' . sanitize_file_name( $args['theme'] ?? 'twentytwentyfive' );
	$up  = wp_upload_dir();
	$dir = $up['basedir'] . '/auc-ops';
	wp_mkdir_p( $dir );
	$name = 'ref-' . wp_generate_password( 12, false ) . '.zip';
	$zip  = new ZipArchive();
	if ( true !== $zip->open( $dir . '/' . $name, ZipArchive::CREATE | ZipArchive::OVERWRITE ) ) {
		return array( 'error' => 'zip open failed' );
	}
	$it    = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $src, FilesystemIterator::SKIP_DOTS ) );
	$count = 0;
	foreach ( $it as $file ) {
		$rel = substr( $file->getPathname(), strlen( $src ) + 1 );
		if ( preg_match( '#^(node_modules|assets/fonts)/#', $rel ) || preg_match( '#\.(png|jpe?g|webp|woff2?)$#i', $rel ) ) {
			continue;
		}
		$zip->addFile( $file->getPathname(), $rel );
		$count++;
	}
	$zip->close();
	return array( 'url' => $up['baseurl'] . '/auc-ops/' . $name, 'path' => 'uploads/auc-ops/' . $name, 'files' => $count );
}

/** List FluentSnippets with their status. */
function auc_ops_list_snippets( $args ) {
	if ( ! class_exists( '\FluentSnippets\App\Model\Snippet' ) ) {
		return array( 'error' => 'FluentSnippets not loaded' );
	}
	$out = array();
	foreach ( (array) ( new \FluentSnippets\App\Model\Snippet() )->get() as $item ) {
		$out[] = array(
			'file'   => basename( $item['file'] ),
			'name'   => $item['meta']['name'] ?? '',
			'status' => $item['meta']['status'] ?? '',
		);
	}
	return $out;
}

/** Set named FluentSnippets to draft (switch them off without deleting the code). */
function auc_ops_disable_snippets( $args ) {
	if ( ! class_exists( '\FluentSnippets\App\Helpers\Helper' ) ) {
		return array( 'error' => 'FluentSnippets not loaded' );
	}
	$names = (array) ( $args['names'] ?? array() );
	$done  = array();
	foreach ( (array) ( new \FluentSnippets\App\Model\Snippet() )->get() as $item ) {
		$meta = $item['meta'];
		if ( ! in_array( $meta['name'] ?? '', $names, true ) ) {
			continue;
		}
		$meta['status'] = 'draft';
		// FluentSnippets adds the opening tag itself and refuses PHP code that starts with one.
		$code = 'PHP' === ( $meta['type'] ?? '' ) ? preg_replace( '/^\s*<\?php\s*/', '', $item['code'] ) : $item['code'];
		$res  = \FluentSnippets\App\Helpers\Helper::updateSnippet(
			array(
				'meta'      => $meta,
				'code'      => $code,
				'file_name' => basename( $item['file'] ),
			)
		);
		$done[] = array( 'name' => $meta['name'], 'ok' => ! is_wp_error( $res ), 'msg' => is_wp_error( $res ) ? $res->get_error_message() : '' );
	}
	\FluentSnippets\App\Helpers\Helper::cacheSnippetIndex( '', true );
	return $done;
}

/**
 * Deploy folders from a pinned commit of the project's public GitHub repo (the wp-build/ tree is the source of truth).
 * Only this repository, only a full 40-char commit SHA, only into themes/ or plugins/. Returns every file written with its md5.
 */
function auc_ops_deploy_from_github( $args ) {
	$sha = (string) ( $args['sha'] ?? '' );
	if ( ! preg_match( '/^[0-9a-f]{40}$/', $sha ) ) {
		return array( 'error' => 'sha must be a full commit hash' );
	}
	require_once ABSPATH . 'wp-admin/includes/file.php';
	$url = 'https://codeload.github.com/printovapro-lab/https-github.com-thusharabuilds-skills/tar.gz/' . $sha;
	$tmp = download_url( $url, 120 );
	if ( is_wp_error( $tmp ) ) {
		return array( 'error' => 'download: ' . $tmp->get_error_message() );
	}
	$work = get_temp_dir() . 'auc-deploy-' . $sha;
	wp_mkdir_p( $work );
	$tgz = $work . '/src.tar.gz';
	rename( $tmp, $tgz );
	try {
		$phar = new PharData( $tgz );
		$phar->extractTo( $work, null, true );
	} catch ( Exception $e ) {
		return array( 'error' => 'extract: ' . $e->getMessage() );
	}
	$top = glob( $work . '/*', GLOB_ONLYDIR );
	if ( ! $top ) {
		return array( 'error' => 'empty archive' );
	}
	$root    = $top[0];
	$written = array();
	foreach ( (array) ( $args['map'] ?? array() ) as $from => $to ) {
		if ( ! preg_match( '#^(themes|plugins)/[a-z0-9-]+$#', $to ) || false !== strpos( $from, '..' ) ) {
			$written[] = array( 'error' => "refused map $from => $to" );
			continue;
		}
		$src = $root . '/' . trim( $from, '/' );
		$dst = WP_CONTENT_DIR . '/' . $to;
		if ( ! is_dir( $src ) ) {
			$written[] = array( 'error' => "missing $from" );
			continue;
		}
		$it = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $src, FilesystemIterator::SKIP_DOTS ) );
		foreach ( $it as $file ) {
			$rel    = substr( $file->getPathname(), strlen( $src ) + 1 );
			$target = $dst . '/' . $rel;
			wp_mkdir_p( dirname( $target ) );
			copy( $file->getPathname(), $target );
			$written[ $to . '/' . $rel ] = md5_file( $target );
		}
	}
	// Clean up the temp copy.
	$it = new RecursiveIteratorIterator( new RecursiveDirectoryIterator( $work, FilesystemIterator::SKIP_DOTS ), RecursiveIteratorIterator::CHILD_FIRST );
	foreach ( $it as $f ) {
		$f->isDir() ? rmdir( $f->getPathname() ) : unlink( $f->getPathname() );
	}
	rmdir( $work );
	wp_cache_flush();
	wp_clean_themes_cache();
	return $written;
}

function auc_ops_run() {
	$dir   = plugin_dir_path( __FILE__ );
	$tasks = json_decode( (string) @file_get_contents( $dir . 'tasks.json' ), true );
	$map   = array(
		'zip_parent_theme' => 'auc_ops_zip_parent_theme',
		'list_snippets'    => 'auc_ops_list_snippets',
		'disable_snippets' => 'auc_ops_disable_snippets',
		'deploy'           => 'auc_ops_deploy_from_github',
	);
	$report = array( 'time' => gmdate( 'c' ), 'results' => array() );
	foreach ( (array) $tasks as $task ) {
		$fn = $map[ $task['task'] ?? '' ] ?? null;
		try {
			$report['results'][] = array( 'task' => $task['task'] ?? '?', 'result' => $fn ? call_user_func( $fn, $task['args'] ?? array() ) : 'unknown task' );
		} catch ( Throwable $e ) {
			$report['results'][] = array( 'task' => $task['task'] ?? '?', 'error' => $e->getMessage() );
		}
	}
	file_put_contents( $dir . 'report.json', wp_json_encode( $report, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES ) );
}
register_activation_hook( __FILE__, 'auc_ops_run' );
