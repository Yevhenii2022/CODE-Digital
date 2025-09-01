<?php

require_once 'includes/enqueue-scripts.php';
require_once 'includes/theme-support.php';
require_once 'includes/option-page.php';
require_once 'includes/ajax.php';
require_once 'includes/menu-walker.php';
require_once 'includes/business-email.php';
require_once dirname(__FILE__) . '/src/gutenberg/editor/index.php';

add_filter('nav_menu_link_attributes', 'add_nav_menu_attrs', 10, 3);
function add_nav_menu_attrs($atts, $item, $args)
{
    $atts['data-hover'] = $item->title;
    return $atts;
}

function calculate_reading_time()
{
    $content = get_post_field('post_content', get_the_ID());
    $word_count = str_word_count(strip_tags($content));
    $reading_speed = 200; // Average reading speed (words per minute)
    return ceil($word_count / $reading_speed);
}

function custom_register_meta()
{
    $post_types = ['page', 'proposals', 'our-services']; // Add all relevant post types here

    foreach ($post_types as $type) {
        register_post_meta($type, '_custom_bg_image', [
            'show_in_rest' => true,
            'single' => true,
            'type' => 'string',
            'auth_callback' => function () {
                return true;
            }
        ]);
        register_post_meta($type, '_custom_mobile_bg_image', [
            'show_in_rest' => true,
            'single' => true,
            'type' => 'string',
            'auth_callback' => function () {
                return true;
            }
        ]);
    }
}
add_action('init', 'custom_register_meta');

function get_categories_by_post_type($post_type)
{
    // Get the taxonomies associated with the post type
    $taxonomies = get_object_taxonomies($post_type, 'names');

    // Filter out non-category-like taxonomies if needed (optional)
    $category_taxonomies = array_filter($taxonomies, function ($taxonomy) {
        return str_contains($taxonomy, 'cat') || $taxonomy === 'category';
    });

    // Fetch the terms for each taxonomy and flatten them into a single array
    $categories = [];
    foreach ($category_taxonomies as $taxonomy) {
        $args = [
            'taxonomy' => $taxonomy,
            'hide_empty' => true, // Set to true if you want to hide empty categories
        ];

        // If the post type is 'ebook', exclude the category with the slug 'thank-you-page'
        if ($post_type === 'ebook') {
            $args['exclude'] = get_term_by('slug', 'thank-you-page', $taxonomy)->term_id;
        }

        $terms = get_terms($args);

        if (!is_wp_error($terms)) {
            $categories = array_merge($categories, $terms);
        }
    }

    return $categories;
}

function get_custom_excerpt($length = 95)
{ // Adjust $length to control character count
    if (has_excerpt()) {
        $excerpt = get_the_excerpt();
    } else {
        $content = get_the_content();
        $excerpt = wp_strip_all_tags($content, true); // Strip HTML and formatting
    }

    if (strlen($excerpt) > $length) {
        $excerpt = substr($excerpt, 0, $length) . '...'; // Truncate and add ellipsis
    }

    return $excerpt;
}

function kd_add_custom_post_type_category_to_body_class($classes)
{
    if (is_singular('ebook')) {
        $terms = get_the_terms(get_the_ID(), 'ebooks-category');
        if ($terms && !is_wp_error($terms)) {
            foreach ($terms as $term) {
                $classes[] = 'category-' . $term->slug;
            }
        }
    } elseif (is_singular('webinar')) {
        $terms = get_the_terms(get_the_ID(), 'webinar-category');
        if ($terms && !is_wp_error($terms)) {
            foreach ($terms as $term) {
                $classes[] = 'category-' . $term->slug;
            }
        }
    }
    // Check if we are on a single post of the custom post type
    if (is_singular('ebook')) {
        // Get the terms for the post
        $terms = get_the_terms(get_the_ID(), 'ebooks-category');
        // If terms exist, add them as classes
        if ($terms && !is_wp_error($terms)) {
            foreach ($terms as $term) {
                $classes[] = 'category-' . $term->slug;
            }
        }
    }
    return $classes;
}
add_filter('body_class', 'kd_add_custom_post_type_category_to_body_class');

add_filter('big_image_size_threshold', '__return_false');

add_filter('render_block', 'add_data_test_id_to_block', 10, 2);
function add_data_test_id_to_block($block_content, $block)
{
    static $global_block_index = 0;
    $current_block_index = $global_block_index;
    $global_block_index++;

    $block_name = isset($block['blockName']) ? $block['blockName'] : 'block';
    $base_id = $block_name . '-' . $current_block_index . '-' . substr(md5($block_content), 0, 8);

    $dom = new DOMDocument();
    libxml_use_internal_errors(true);

    // Wrap the block content in a temporary container.
    $html = '<div id="temp-wrapper">' . $block_content . '</div>';
    $html = mb_convert_encoding($html, 'HTML-ENTITIES', 'UTF-8');
    $dom->loadHTML('<?xml encoding="utf-8" ?>' . $html, LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();

    // Get the temporary wrapper.
    $wrapper = $dom->getElementById('temp-wrapper');
    if ($wrapper) {
        $elements = $wrapper->getElementsByTagName('*');
        $element_index = 0;
        foreach ($elements as $element) {
            $unique_id = $base_id . '-' . $element_index;
            $element->setAttribute('data-test-id', $unique_id);
            $element_index++;
        }

        // Rebuild the content by extracting the inner HTML of the temporary wrapper.
        $new_content = '';
        foreach ($wrapper->childNodes as $child) {
            $new_content .= $dom->saveHTML($child);
        }
        return $new_content;
    }
    return $block_content;
}
