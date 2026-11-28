<?php
/**
 * Hero block: photo slideshow, moving words, heading with a gold italic word, intro, two buttons, floating card.
 *
 * Variables from SCF: $block, $content, $is_preview, $post_id.
 * Every field is escaped where it is printed.
 *
 * @package aucenza-blocks
 */

defined( 'ABSPATH' ) || exit;

// Inline-editing attributes belong to the editor preview only.
$txt = fn( $field ) => $is_preview && function_exists( 'acf_inline_text_editing_attrs' ) ? acf_inline_text_editing_attrs( $field ) : '';
$bar = fn( $fields ) => $is_preview && function_exists( 'acf_inline_toolbar_editing_attrs' ) ? acf_inline_toolbar_editing_attrs( $fields ) : '';

$image_id     = (int) get_field( 'image' );
$more         = get_field( 'slides' );
$ticker       = get_field( 'ticker' );
$title_before = trim( (string) get_field( 'title_before' ) );
$title_accent = trim( (string) get_field( 'title_accent' ) );
$title_after  = trim( (string) get_field( 'title_after' ) );
$lead         = (string) get_field( 'lead' );
$primary      = get_field( 'primary_link' );
$secondary    = get_field( 'secondary_link' );
$note_num     = (string) get_field( 'note_number' );
$note_text    = (string) get_field( 'note_text' );

// Slides: the first photo, then the gallery photos (duplicates skipped).
$slides = $image_id ? array( $image_id ) : array();
foreach ( (array) $more as $item ) {
	$id = is_array( $item ) ? (int) ( $item['ID'] ?? 0 ) : (int) $item;
	if ( $id && ! in_array( $id, $slides, true ) ) {
		$slides[] = $id;
	}
}
$count = count( $slides );

// Wrapper: block class, section class, alignment, the owner's extra class and anchor.
$classes = array( 'wp-block-auc-hero', 'auc-hero', 'auc-section', 'alignfull' );
if ( ! empty( $block['className'] ) ) {
	$classes[] = $block['className'];
}
$anchor   = $block['anchor'] ?? '';
$uid      = substr( md5( $block['id'] ?? 'auc-hero' ), 0, 6 );
$title_id = 'auc-hero-title-' . $uid;

// Moving words: one line, repeated twice so the loop is seamless.
$words = array();
foreach ( (array) $ticker as $row ) {
	if ( ! empty( $row['text'] ) ) {
		$words[] = trim( $row['text'] );
	}
}
$ticker_line = $words ? implode( ' · ', $words ) . ' ·' : '';

$has_title = $is_preview || '' !== $title_before . $title_accent . $title_after;
$has_link  = fn( $link ) => is_array( $link ) && ! empty( $link['url'] );
$link_attr = fn( $link ) => ! empty( $link['target'] ) ? ' target="' . esc_attr( $link['target'] ) . '" rel="noopener"' : '';
?>
<section<?php echo $anchor ? ' id="' . esc_attr( $anchor ) . '"' : ''; ?> class="<?php echo esc_attr( implode( ' ', $classes ) ); ?>"<?php echo $has_title ? ' aria-labelledby="' . esc_attr( $title_id ) . '"' : ''; ?> data-auc-hero data-interval="6500">
	<?php if ( $count || $is_preview ) : ?>
	<figure class="auc-hero__media" data-auc-hero-slides <?php echo $bar( array( 'image', 'slides' ) ); ?>>
		<?php
		foreach ( $slides as $i => $slide_id ) {
			$attrs = array(
				'class'    => 'auc-hero__slide' . ( 0 === $i ? ' is-active' : '' ),
				'sizes'    => '100vw',
				'decoding' => 'async',
			);
			if ( 0 === $i ) {
				$attrs['loading']       = 'eager';
				$attrs['fetchpriority'] = 'high';
			} else {
				$attrs['loading']     = 'lazy';
				$attrs['aria-hidden'] = 'true';
			}
			echo wp_get_attachment_image( $slide_id, 'full', false, $attrs );
		}
		if ( ! $count ) {
			echo '<span class="auc-hero__empty">' . esc_html__( 'Click to choose the hero photo', 'aucenza-blocks' ) . '</span>';
		}
		?>
	</figure>
	<?php endif; ?>
	<div class="auc-container auc-hero__inner">
		<div class="auc-hero__copy">
			<?php if ( $ticker_line || $is_preview ) : ?>
			<p class="auc-hero__ticker" <?php echo $bar( array( 'ticker' ) ); ?>>
				<span class="auc-visually-hidden"><?php echo esc_html( $ticker_line ); ?></span>
				<span class="auc-hero__ticker-window" aria-hidden="true">
					<span class="auc-hero__ticker-track">
						<span class="auc-hero__ticker-item"><?php echo esc_html( $ticker_line ? $ticker_line : __( 'Click to add moving words', 'aucenza-blocks' ) ); ?></span>
						<span class="auc-hero__ticker-item"><?php echo esc_html( $ticker_line ); ?></span>
					</span>
				</span>
			</p>
			<?php endif; ?>
			<?php if ( $has_title ) : ?>
			<h1 class="auc-hero__title" id="<?php echo esc_attr( $title_id ); ?>">
				<span class="auc-hero__title-part" <?php echo $txt( 'title_before' ); ?>><?php echo esc_html( $title_before ); ?></span>
				<em class="auc-hero__title-accent" <?php echo $txt( 'title_accent' ); ?>><?php echo esc_html( $title_accent ); ?></em>
				<span class="auc-hero__title-part" <?php echo $txt( 'title_after' ); ?>><?php echo esc_html( $title_after ); ?></span>
			</h1>
			<?php endif; ?>
			<?php if ( '' !== $lead || $is_preview ) : ?>
			<p class="auc-hero__lead" <?php echo $txt( 'lead' ); ?>><?php echo esc_html( $lead ); ?></p>
			<?php endif; ?>
			<?php if ( $has_link( $primary ) || $has_link( $secondary ) || $is_preview ) : ?>
			<div class="auc-hero__actions">
				<?php if ( $has_link( $primary ) || $is_preview ) : ?>
				<a class="wp-element-button auc-hero__button" href="<?php echo esc_url( $primary['url'] ?? '#' ); ?>"<?php echo $link_attr( $primary ); ?> <?php echo $bar( array( 'primary_link' ) ); ?>><?php echo esc_html( $primary['title'] ?? __( 'Main button', 'aucenza-blocks' ) ); ?> <?php echo auc_icon( 'arrow' ); // Fixed SVG. ?></a>
				<?php endif; ?>
				<?php if ( $has_link( $secondary ) || $is_preview ) : ?>
				<a class="wp-element-button is-style-outline auc-hero__button" href="<?php echo esc_url( $secondary['url'] ?? '#' ); ?>"<?php echo $link_attr( $secondary ); ?> <?php echo $bar( array( 'secondary_link' ) ); ?>><?php echo auc_icon( 'bell' ); // Fixed SVG. ?><?php echo esc_html( $secondary['title'] ?? __( 'Second button', 'aucenza-blocks' ) ); ?></a>
				<?php endif; ?>
			</div>
			<?php endif; ?>
			<?php if ( $count > 1 ) : ?>
			<div class="auc-hero__controls is-hidden" data-auc-hero-controls hidden>
				<button type="button" class="auc-hero__pause" data-auc-hero-pause data-label-pause="<?php esc_attr_e( 'Pause hero animation', 'aucenza-blocks' ); ?>" data-label-play="<?php esc_attr_e( 'Play hero animation', 'aucenza-blocks' ); ?>">
					<?php echo auc_icon( 'pause' ); // Fixed SVG. ?>
					<?php echo auc_icon( 'play' ); // Fixed SVG. ?>
					<span class="auc-visually-hidden"><?php esc_html_e( 'Pause hero animation', 'aucenza-blocks' ); ?></span>
				</button>
				<ul class="auc-hero__dots" aria-label="<?php esc_attr_e( 'Background photos', 'aucenza-blocks' ); ?>">
					<?php for ( $i = 0; $i < $count; $i++ ) : ?>
					<li><button type="button" class="auc-hero__dot" data-auc-hero-dot="<?php echo (int) $i; ?>"<?php echo 0 === $i ? ' aria-current="true"' : ''; ?>><span class="auc-visually-hidden"><?php echo esc_html( sprintf( /* translators: 1: photo number, 2: photo count */ __( 'Show photo %1$d of %2$d', 'aucenza-blocks' ), $i + 1, $count ) ); ?></span></button></li>
					<?php endfor; ?>
				</ul>
			</div>
			<?php endif; ?>
		</div>
	</div>
	<?php if ( '' !== $note_text || $is_preview ) : ?>
	<div class="auc-container auc-hero__card-wrap">
		<aside class="auc-hero__card" aria-label="<?php echo esc_attr( sprintf( /* translators: %s: site name */ __( 'About %s', 'aucenza-blocks' ), get_bloginfo( 'name' ) ) ); ?>">
			<span class="auc-hero__card-num" aria-hidden="true" <?php echo $txt( 'note_number' ); ?>><?php echo esc_html( $note_num ); ?></span>
			<p class="auc-hero__card-text" <?php echo $txt( 'note_text' ); ?>><?php echo esc_html( $note_text ); ?></p>
		</aside>
	</div>
	<?php endif; ?>
</section>
