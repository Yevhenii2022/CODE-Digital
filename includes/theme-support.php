<?php

add_action('after_setup_theme', 'hope_theme_setup');
function hope_theme_setup()
{
    // Add support for post thumbnails
    add_theme_support('post-thumbnails');

    // Add support for automatic title tag
    add_theme_support('title-tag');

    // Add support for HTML5 features
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));

    // Add support for editor styles
    // add_editor_style('assets/css/editor-style.css');

    // Add support for custom navigation menus
    register_nav_menus(array(
        'primary' => esc_html__('Primary Menu', 'hopechildrenua'),
        'footer_main_menu' => esc_html__('Footer Main Menu', 'hopechildrenua'),
        'footer_sub_menu' => esc_html__('Footer Sub Menu', 'hopechildrenua'),
    ));

    remove_theme_support('widgets-block-editor');
}

class Custom_Walker_Nav_Menu extends Walker_Nav_Menu
{

    // Counter for unique data-test-id values.
    private $data_test_counter = 0;

    // Returns a unique data-test-id string using an optional prefix.
    private function get_unique_data_test_id($prefix = 'test-id')
    {
        $this->data_test_counter++;
        return $prefix . '-' . $this->data_test_counter;
    }

    /**
     * Starts the list before the elements are added.
     *
     * @param string $output Passed by reference. Used to append additional content.
     * @param int    $depth  Depth of menu item. Used for padding.
     * @param array  $args   An array of arguments. @see wp_nav_menu()
     */
    function start_lvl(&$output, $depth = 0, $args = array())
    {
        $unique_id_wrapper   = $this->get_unique_data_test_id('sub-menu-wrapper');
        $unique_id_container = $this->get_unique_data_test_id('container');
        $unique_id_ul        = $this->get_unique_data_test_id('sub-menu');

        $indent = str_repeat("\t", $depth);
        $output .= "\n$indent<div class=\"sub-menu-wrapper\" data-test-id=\"$unique_id_wrapper\"><div class=\"container\" data-test-id=\"$unique_id_container\"><ul class=\"sub-menu\" data-test-id=\"$unique_id_ul\">\n";
    }

    /**
     * Ends the list of after the elements are added.
     *
     * @param string $output Passed by reference. Used to append additional content.
     * @param int    $depth  Depth of menu item. Used for padding.
     * @param array  $args   An array of arguments. @see wp_nav_menu()
     */
    function end_lvl(&$output, $depth = 0, $args = array())
    {
        $indent = str_repeat("\t", $depth);
        $template_directory_uri = get_template_directory_uri();

        $header_banner = '';

        $has_about_us  = str_contains($output, 'href="#about-us"');
        $has_industries = str_contains($output, 'href="#industries"');
        $has_resources = str_contains($output, 'href="#resources"');
        $has_services  = str_contains($output, 'href="#services"');

        if ($has_about_us) {
            $unique_id_charity_link = $this->get_unique_data_test_id('charity-link');
            $unique_id_charity_img  = $this->get_unique_data_test_id('charity-img');

            $header_banner = "
            <a class='charity-link' data-test-id='$unique_id_charity_link' href='https://hopechildrenua.org/' target='_blank' rel='noreferrer noopener'>
                <img src='{$template_directory_uri}/src/images/png/hope.png' data-test-id='$unique_id_charity_img' class='' alt='support children'>
            </a>\n";
        } elseif ($has_industries || $has_resources) {
            $unique_id_banner         = $this->get_unique_data_test_id('header-banner');
            $unique_id_banner_inner   = $this->get_unique_data_test_id('header-banner-inner');
            $unique_id_hint           = $this->get_unique_data_test_id('hint');
            $unique_id_heading        = $this->get_unique_data_test_id('heading');
            $unique_id_button_div     = $this->get_unique_data_test_id('button-div');
            $unique_id_circle         = $this->get_unique_data_test_id('circle');
            $unique_id_button_link    = $this->get_unique_data_test_id('button-link');
            $unique_id_banner_img     = $this->get_unique_data_test_id('banner-gif');

            $header_banner = "
            <div class='header-banner' data-test-id='$unique_id_banner'>
                <div data-test-id='$unique_id_banner_inner'>
                    <span class='hint' data-test-id='$unique_id_hint'>klik digital special offer</span>
                    <h5 data-test-id='$unique_id_heading'>managed hosting</h5>
                    <div class='wp-block-button is-style-yellow-fill' data-test-id='$unique_id_button_div'>
                        <div class='circle' data-test-id='$unique_id_circle'></div>
                        <a class='wp-block-button__link wp-element-button' data-test-id='$unique_id_button_link' href='/proposals/managed-hosting/' target='_blank' rel='noreferrer noopener'>
                            buy now
                        </a>
                    </div>
                </div>
                <img src='{$template_directory_uri}/src/images/header-banner-gif.gif' class='banner-gif' data-test-id='$unique_id_banner_img' alt=''>
            </div>\n";
        } elseif ($has_services) {
            $unique_id_banner         = $this->get_unique_data_test_id('header-banner');
            $unique_id_banner_inner   = $this->get_unique_data_test_id('header-banner-inner');
            $unique_id_hint           = $this->get_unique_data_test_id('hint');
            $unique_id_heading        = $this->get_unique_data_test_id('heading');
            $unique_id_button_div     = $this->get_unique_data_test_id('button-div');
            $unique_id_circle         = $this->get_unique_data_test_id('circle');
            $unique_id_button_link    = $this->get_unique_data_test_id('button-link');
            $unique_id_banner_img     = $this->get_unique_data_test_id('banner-gif');
            $unique_id_services_wrapper = $this->get_unique_data_test_id('services-wrapper');
            $unique_id_custom_list      = $this->get_unique_data_test_id('custom-list');
            $unique_id_list_title       = $this->get_unique_data_test_id('list-title');

            $menu_items = wp_get_nav_menu_items('primary');
            $menu_list = '';
            if ($menu_items) {
                foreach ($menu_items as $item) {
                    $menu_list .= '<li><a href="' . esc_url($item->url) . '">' . esc_html($item->title) . '</a></li>';
                }
            }

            $custom_list = '
            <li><a href="/our-services/high-quality-wordpress-development-with/">WordPress Development with Free 3-Month Hosting</a></li>
            <li><a href="/proposals/free-seo-audit-offers/">Free SEO Audit</a></li>
            <li><a href="/our-services/website-audit/">Website Audit</a></li>
        ';

            $header_banner = "
            <div class=\"special-offers\" data-test-id=\"$unique_id_services_wrapper\">
                <p data-test-id=\"$unique_id_list_title\">special offers</p>
                <ul data-test-id=\"$unique_id_custom_list\">
                    $custom_list
                </ul>
            </div>
             <div class='header-banner' data-test-id='$unique_id_banner'>
                <div data-test-id='$unique_id_banner_inner'>
                    <span class='hint' data-test-id='$unique_id_hint'>klik digital special offer</span>
                    <h5 data-test-id='$unique_id_heading'>managed hosting</h5>
                    <div class='wp-block-button is-style-yellow-fill' data-test-id='$unique_id_button_div'>
                        <div class='circle' data-test-id='$unique_id_circle'></div>
                        <a class='wp-block-button__link wp-element-button' data-test-id='$unique_id_button_link' href='/proposals/managed-hosting/' target='_blank' rel='noreferrer noopener'>
                            buy now
                        </a>
                    </div>
                </div>
                <img src='{$template_directory_uri}/src/images/header-banner-gif.gif' class='banner-gif' data-test-id='$unique_id_banner_img' alt=''>
            </div>\n";
        }

        $output .= "$indent</ul>\n" . $header_banner;
    }

    /**
     * Starts the element output.
     *
     * @param string $output Passed by reference. Used to append additional content.
     * @param object $item   Menu item data object.
     * @param int    $depth  Depth of menu item. Used for padding.
     * @param array  $args   An array of arguments. @see wp_nav_menu()
     * @param int    $id     Current item ID.
     */
    function start_el(&$output, $item, $depth = 0, $args = array(), $id = 0)
    {
        $indent = ($depth) ? str_repeat("\t", $depth) : '';

        // Generate unique data-test-id for the <li> and <a> tags.
        $unique_id_li = $this->get_unique_data_test_id('menu-li');
        $unique_id_a  = $this->get_unique_data_test_id('menu-a');

        $classes = empty($item->classes) ? array() : (array) $item->classes;
        $classes[] = 'menu-item-' . $item->ID;
        $class_names = join(' ', apply_filters('nav_menu_css_class', array_filter($classes), $item, $args));
        $class_names = $class_names ? ' class="' . esc_attr($class_names) . '"' : '';

        $id_attr = apply_filters('nav_menu_item_id', 'menu-item-' . $item->ID, $item, $args);
        $id_attr = $id_attr ? ' id="' . esc_attr($id_attr) . '"' : '';

        // Append the <li> with a unique data-test-id.
        $output .= $indent . '<li' . $id_attr . $class_names . ' data-test-id="' . $unique_id_li . '">';

        $atts = array();
        $atts['title']  = ! empty($item->attr_title) ? $item->attr_title : '';
        $atts['target'] = ! empty($item->target)     ? $item->target     : '';
        $atts['rel']    = ! empty($item->xfn)        ? $item->xfn        : '';
        $atts['href']   = ! empty($item->url)        ? $item->url        : '';

        $atts = apply_filters('nav_menu_link_attributes', $atts, $item, $args);
        $attributes = '';
        foreach ($atts as $attr => $value) {
            if (! empty($value)) {
                $value = ('href' === $attr) ? esc_url($value) : esc_attr($value);
                $attributes .= ' ' . $attr . '="' . $value . '"';
            }
        }
        // Append unique data-test-id for the <a> tag.
        $attributes .= ' data-test-id="' . $unique_id_a . '"';

        $item_output  = $args->before;
        $item_output .= '<a' . $attributes . '>';
        $item_output .= $args->link_before . apply_filters('the_title', $item->title, $item->ID) . $args->link_after;
        $item_output .= '</a>';
        $item_output .= $args->after;

        $output .= apply_filters('walker_nav_menu_start_el', $item_output, $item, $depth, $args);
    }
}

/**
 * Update breadcrumb links with a unique data-test-id for each breadcrumb.
 *
 * @param array $links Array of breadcrumb links.
 * @return array
 */
function kd_custom_breadcrumbs($links)
{
    $post_type_breadcrumbs = array(
        'ebook'       => array(
            'url'  => '/klik-digital-ebooks/',
            'text' => 'Ebooks',
        ),
        'webinar'     => array(
            'url'  => '/webinars/',
            'text' => 'Klik Digital Webinars',
        ),
        'post'        => array(
            'url'  => '/blog/',
            'text' => 'Klik Digital Blog',
        ),
        'casestudies' => array(
            'url'  => '/case-studies/',
            'text' => 'Klik Digital Case Studies',
        ),
        'portfolios' => array(
            'url'  => '/portfolio/',
            'text' => 'Klik Digital Portfolio',
        ),
    );

    foreach ($post_type_breadcrumbs as $post_type => $breadcrumb) {
        if (is_singular($post_type)) {
            // Insert the new breadcrumb after "Home"
            array_splice($links, 1, 0, array($breadcrumb));
            break;
        }
    }

    // Add a unique data-test-id attribute for each breadcrumb element.
    foreach ($links as $index => &$link) {
        $link['data-test-id'] = 'breadcrumb-' . ($index + 1);
    }

    return $links;
}
add_filter('wpseo_breadcrumb_links', 'kd_custom_breadcrumbs');


function add_unique_data_test_id_to_menu_ul($args)
{
    static $menu_ul_counter = 0;
    $menu_ul_counter++;
    $data_test_id = 'menu-ul-' . $menu_ul_counter;
    $args['items_wrap'] = '<ul id="%1$s" class="%2$s" data-test-id="' . $data_test_id . '">%3$s</ul>';
    return $args;
}
add_filter('wp_nav_menu_args', 'add_unique_data_test_id_to_menu_ul');

function kd_custom_nav_menu_item_attributes_list($li_atts, $menu_item, $args, $depth)
{
    $li_atts['data-test-id'] = 'list-menu-item-' . $menu_item->ID;
    return $li_atts;
}
add_filter('nav_menu_item_attributes', 'kd_custom_nav_menu_item_attributes_list', 10, 4);

function kd_custom_nav_menu_link_attributes_link($atts, $menu_item, $args, $depth = 0)
{
    $atts['data-test-id'] = 'menu-item-' . $menu_item->ID;
    return $atts;
}
add_filter('nav_menu_link_attributes', 'kd_custom_nav_menu_link_attributes_link', 10, 4);

function kd_add_data_test_id_to_cf7_fields($form)
{
    libxml_use_internal_errors(true);
    $dom = new DOMDocument();
    $dom->loadHTML(mb_convert_encoding($form, 'HTML-ENTITIES', 'UTF-8'));
    libxml_clear_errors();

    $counter = 0;
    $field_tags = array('input', 'textarea', 'select', 'p', 'span', 'h2', 'h3', 'h4', 'h5', 'h6');
    foreach ($field_tags as $tag) {
        $elements = $dom->getElementsByTagName($tag);
        foreach ($elements as $element) {
            // Set a unique data-test-id attribute for each field.
            $element->setAttribute('data-test-id', 'cf7-field-' . $counter);
            $counter++;
        }
    }

    $body = $dom->getElementsByTagName('body')->item(0);
    $new_form = '';
    foreach ($body->childNodes as $child) {
        $new_form .= $dom->saveHTML($child);
    }

    return $new_form;
}
add_filter('wpcf7_form_elements', 'kd_add_data_test_id_to_cf7_fields');
