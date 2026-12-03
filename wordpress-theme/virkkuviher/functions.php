<?php
/** Virkkuviher theme functions. */
if (!defined('ABSPATH')) { exit; }
function virkkuviher_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
    add_theme_support('wc-product-gallery-zoom');
    add_theme_support('wc-product-gallery-lightbox');
    add_theme_support('wc-product-gallery-slider');
    register_nav_menus(array('primary' => __('Päävalikko', 'virkkuviher')));
}
add_action('after_setup_theme', 'virkkuviher_setup');
function virkkuviher_assets() {
    wp_enqueue_style('virkkuviher-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:wght@400;500;600&display=swap', array(), null);
    wp_enqueue_style('virkkuviher-style', get_stylesheet_uri(), array('virkkuviher-fonts'), '1.0.0');
    wp_enqueue_script('virkkuviher-menu', get_template_directory_uri() . '/menu.js', array(), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'virkkuviher_assets');
function virkkuviher_cart_count() {
    if (!function_exists('WC') || !WC()->cart) return '0';
    return (string) WC()->cart->get_cart_contents_count();
}
function virkkuviher_cart_url() {
    return function_exists('wc_get_cart_url') ? wc_get_cart_url() : home_url('/ostoskori/');
}
function virkkuviher_menu_fallback() {
    echo '<ul><li><a href="' . esc_url(home_url('/')) . '">Etusivu</a></li><li><a href="' . esc_url(home_url('/kauppa/')) . '">Kauppa</a></li><li><a href="' . esc_url(home_url('/meista/')) . '">Meistä</a></li><li><a href="' . esc_url(home_url('/yhteystiedot/')) . '">Yhteystiedot</a></li></ul>';
}
function virkkuviher_admin_menu() {
    add_theme_page('Virkkuviher-asennus', 'Virkkuviher-asennus', 'manage_options', 'virkkuviher-setup', 'virkkuviher_setup_page');
}
add_action('admin_menu', 'virkkuviher_admin_menu');
function virkkuviher_setup_page() {
    if (!current_user_can('manage_options')) return;
    if (isset($_POST['virkkuviher_create_content']) && check_admin_referer('virkkuviher_create_content_action')) {
        if (!class_exists('WooCommerce')) {
            echo '<div class="notice notice-error"><p>Asenna ja aktivoi ensin WooCommerce-lisäosa.</p></div>';
        } else {
            virkkuviher_create_store_content();
            echo '<div class="notice notice-success"><p>Sivut ja esimerkkituotteet luotiin (olemassa olevia ei korvattu).</p></div>';
        }
    }
    echo '<div class="wrap"><h1>Virkkuviher – käyttöönotto</h1><p>Asenna ensin WooCommerce, määritä kaupan osoite ja valuutaksi euro. Painike lisää puuttuvat perussivut ja kahdeksan esimerkkituotetta; jo olemassa olevia samannimisiä tuotteita tai sivuja ei muuteta.</p><form method="post">';
    wp_nonce_field('virkkuviher_create_content_action');
    echo '<p><button class="button button-primary" name="virkkuviher_create_content" value="1">Luo sivut ja esimerkkituotteet</button></p></form><p>Lisää tuotetekstit, kuvat, verotiedot ja toimitustavat ennen julkaisua. Maksunvälittäjä määritetään WooCommercen kohdasta WooCommerce → Asetukset → Maksut.</p></div>';
}
function virkkuviher_create_store_content() {
    $pages = array(
        'Etusivu' => array('slug' => 'etusivu', 'content' => ''),
        'Kauppa' => array('slug' => 'kauppa', 'content' => '[products limit="12" columns="3"]'),
        'Meistä' => array('slug' => 'meista', 'content' => '<h2>Käsintehtyä lämpöä kasveillesi</h2><p>Virkkuviher syntyi rakkaudesta huonekasveihin ja käsillä tekemiseen. Jokainen kasviasuste virkataan huolella pienissä erissä.</p><h3>Meille tärkeää</h3><p><strong>Käsityö:</strong> tuotteet tehdään yksitellen. <strong>Vastuullisuus:</strong> suosimme kestäviä materiaaleja ja ajattomia tuotteita. <strong>Kasvien ehdoilla:</strong> suunnittelemme asusteet kodin kasvien arkeen.</p>'),
        'Yhteystiedot' => array('slug' => 'yhteystiedot', 'content' => '<h2>Ota yhteyttä</h2><p>Kysyttävää tuotteista tai tilauksesta? Lähetä viesti sivuston ylläpitäjälle yhteydenottolomakkeella tai lisää tähän oma sähköpostiosoitteesi ja toimitustietosi.</p>'),
        'Ostoskori' => array('slug' => 'ostoskori', 'content' => '[woocommerce_cart]'),
        'Kassa' => array('slug' => 'kassa', 'content' => '[woocommerce_checkout]'),
        'Oma tili' => array('slug' => 'oma-tili', 'content' => '[woocommerce_my_account]'),
    );
    $ids = array();
    foreach ($pages as $title => $page) {
        $existing = get_page_by_path($page['slug']);
        $ids[$page['slug']] = $existing ? $existing->ID : wp_insert_post(array('post_title' => $title, 'post_name' => $page['slug'], 'post_status' => 'publish', 'post_type' => 'page', 'post_content' => $page['content']));
    }
    update_option('woocommerce_cart_page_id', $ids['ostoskori']);
    update_option('woocommerce_checkout_page_id', $ids['kassa']);
    update_option('woocommerce_myaccount_page_id', $ids['oma-tili']);
    $catalog = array(
        array('sammal','Sammal-ruukunsuoja',19.90,'Ruukunsuojat','S,M,L','Vihreä,Beige,Valkoinen'),
        array('aalto','Aalto-ruukunsuoja',22.90,'Ruukunsuojat','S,M,L','Beige,Valkoinen,Ruskea'),
        array('koynnos','Köynnös-ruukunsuoja',24.90,'Ruukunsuojat','M,L','Vihreä,Beige'),
        array('lehti','Lehti-koriste',12.90,'Kasvikoristeet','',''),
        array('kukka','Kukka-koriste',14.90,'Kasvikoristeet','',''),
        array('alusta-pyorea','Kasvialusta Pyöreä',9.90,'Kasvialustat','',''),
        array('lahja-pieni','Lahjapaketti Pieni',29.90,'Lahjapaketit','',''),
        array('lahja-iso','Lahjapaketti Iso',34.90,'Lahjapaketit','',''),
    );
    foreach ($catalog as $item) {
        if (get_page_by_path($item[0], OBJECT, 'product')) continue;
        $cat = term_exists($item[3], 'product_cat');
        if (!$cat) $cat = wp_insert_term($item[3], 'product_cat');
        $cat_id = is_array($cat) ? (int)$cat['term_id'] : (int)$cat;
        if ($item[4] && class_exists('WC_Product_Variable')) {
            $product = new WC_Product_Variable();
            $product->set_name($item[1]); $product->set_status('publish'); $product->set_catalog_visibility('visible'); $product->set_category_ids(array($cat_id));
            $attributes = array();
            foreach (array('Koko' => explode(',', $item[4]), 'Väri' => explode(',', $item[5])) as $label => $options) {
                $attribute = new WC_Product_Attribute(); $attribute->set_name($label); $attribute->set_options($options); $attribute->set_visible(true); $attribute->set_variation(true); $attributes[] = $attribute;
            }
            $product->set_attributes($attributes); $parent_id = $product->save();
            foreach (explode(',', $item[4]) as $size) foreach (explode(',', $item[5]) as $color) {
                $variation = new WC_Product_Variation(); $variation->set_parent_id($parent_id); $variation->set_attributes(array('koko' => $size, 'vari' => $color)); $variation->set_regular_price((string)$item[2]); $variation->set_status('publish'); $variation->save();
            }
            WC_Product_Variable::sync($parent_id);
        } else {
            $product = new WC_Product_Simple(); $product->set_name($item[1]); $product->set_status('publish'); $product->set_regular_price((string)$item[2]); $product->set_catalog_visibility('visible'); $product->set_category_ids(array($cat_id)); $product->save();
        }
    }
}
