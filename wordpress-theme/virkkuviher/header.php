<?php
if (!defined('ABSPATH')) { exit; }
?><!doctype html>
<html <?php language_attributes(); ?>><head><meta charset="<?php bloginfo('charset'); ?>"><meta name="viewport" content="width=device-width, initial-scale=1"><?php wp_head(); ?></head>
<body <?php body_class(); ?>><?php wp_body_open(); ?>
<header class="site-header"><div class="vv-wrap header-inner">
<a class="site-title" href="<?php echo esc_url(home_url('/')); ?>">Virkkuviher</a>
<button class="menu-toggle" aria-expanded="false" aria-controls="vv-primary-menu">Valikko</button>
<nav class="main-navigation" id="vv-primary-menu" aria-label="Päävalikko"><?php wp_nav_menu(array('theme_location'=>'primary','container'=>false,'fallback_cb'=>'virkkuviher_menu_fallback')); ?></nav>
<a class="vv-cart-link" href="<?php echo esc_url(virkkuviher_cart_url()); ?>">Ostoskori <span aria-label="tuotteita"><?php echo esc_html(virkkuviher_cart_count()); ?></span></a>
</div></header>
