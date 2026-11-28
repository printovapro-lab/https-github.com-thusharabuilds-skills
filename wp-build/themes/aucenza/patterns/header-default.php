<?php
/**
 * Title: Header — logo, menu and Newsletter button
 * Slug: aucenza/header-default
 * Categories: header
 * Block Types: core/template-part/header
 * Viewport width: 1400
 * Inserter: no
 * Description: Site header. Left: the AUCENZA arch logo and wordmark (change the logo once under Site Logo; it updates here, in the mobile menu and in the footer). Centre: the Main menu (edit it under Appearance > Editor > Navigation). Right: a gold Newsletter button that links to the newsletter section on the home page. Below 900px the menu and button move into the full-screen Mobile Menu.
 *
 * @package aucenza
 */

?>
<!-- wp:group {"metadata":{"name":"Header"},"align":"full","className":"auc-header","backgroundColor":"surface","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull auc-header has-surface-background-color has-background"><!-- wp:group {"metadata":{"name":"Header Row"},"align":"wide","className":"auc-header__inner","layout":{"type":"flex","flexWrap":"nowrap","justifyContent":"space-between","verticalAlignment":"center"}} -->
<div class="wp-block-group alignwide auc-header__inner"><!-- wp:group {"metadata":{"name":"Brand"},"className":"auc-logo","layout":{"type":"flex","flexWrap":"nowrap","verticalAlignment":"center"}} -->
<div class="wp-block-group auc-logo"><!-- wp:site-logo {"width":38,"shouldSyncIcon":false} /-->

<!-- wp:site-title {"level":0} /--></div>
<!-- /wp:group -->

<!-- wp:navigation {"overlayMenu":"mobile","overlay":"navigation-overlay","icon":"handle","className":"auc-nav","layout":{"type":"flex","justifyContent":"center"}} /-->

<!-- wp:buttons {"metadata":{"name":"Newsletter Button"},"className":"auc-header__cta"} -->
<div class="wp-block-buttons auc-header__cta"><!-- wp:button {"className":"auc-button-small auc-icon-mail"} -->
<div class="wp-block-button auc-button-small auc-icon-mail"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/#newsletter' ) ); ?>"><?php echo esc_html_x( 'Newsletter', 'header button', 'aucenza' ); ?></a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
