<?php
/**
 * Title: Mobile Menu — full screen
 * Slug: aucenza/navigation-overlay
 * Categories: header
 * Block Types: core/template-part/navigation-overlay
 * Viewport width: 400
 * Inserter: no
 * Description: The menu that opens from the menu button on phones and tablets (below 900px). Top: logo and a close (X) button. Middle: the Main menu as large serif links divided by hairlines (same menu as the header; edit it once). Bottom: a full-width gold Newsletter button.
 *
 * @package aucenza
 */

?>
<!-- wp:group {"metadata":{"name":"Mobile Menu"},"className":"auc-overlay","backgroundColor":"surface","layout":{"type":"default"}} -->
<div class="wp-block-group auc-overlay has-surface-background-color has-background"><!-- wp:group {"metadata":{"name":"Menu Bar"},"className":"auc-overlay__bar","layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between","verticalAlignment":"center"}} -->
<div class="wp-block-group auc-overlay__bar"><!-- wp:group {"metadata":{"name":"Brand"},"className":"auc-logo","layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"center"}} -->
<div class="wp-block-group auc-logo"><!-- wp:site-logo {"width":38,"shouldSyncIcon":false} /-->

<!-- wp:site-title {"level":0} /--></div>
<!-- /wp:group -->

<!-- wp:navigation-overlay-close /--></div>
<!-- /wp:group -->

<!-- wp:navigation {"overlayMenu":"never","className":"auc-overlay__nav","layout":{"type":"flex","orientation":"vertical"}} /-->

<!-- wp:buttons {"metadata":{"name":"Newsletter Button"},"className":"auc-overlay__cta"} -->
<div class="wp-block-buttons auc-overlay__cta"><!-- wp:button {"className":"auc-icon-mail"} -->
<div class="wp-block-button auc-icon-mail"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/#newsletter' ) ); ?>"><?php echo esc_html_x( 'Newsletter', 'mobile menu button', 'aucenza' ); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group -->
