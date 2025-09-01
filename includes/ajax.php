<?php

add_action('wp_ajax_filter_posts', 'filter_posts');
add_action('wp_ajax_nopriv_filter_posts', 'filter_posts');
function filter_posts()
{
    $category = $_POST['catID'];
    $post_type = $_POST['postType'] ?: 'post';

    $response = '';

    $paged = (get_query_var('paged')) ? get_query_var('paged') : 1;

    $posts_per_page = 6; // Default value
    if ($post_type == 'ebook') {
        $posts_per_page = 8;
    } elseif ($post_type == 'portfolios') {
        $posts_per_page = 6;
    } elseif ($post_type == 'webinar') {
        $posts_per_page = 9;
    }

    $args_category = array(
        'post_type' => $post_type,
        'post_status' => 'publish',
        'posts_per_page' => $posts_per_page,
        'paged' => $paged,
    );

    if ($post_type == 'post' && $category != 0) {
        $args_category['cat'] = $category;
    }

    if ($post_type == 'klik-academy' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'klik_academy_services',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    }

    if ($post_type == 'casestudies' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'services',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    }

    if ($post_type == 'portfolios' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'portfolio_services',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    }

    if ($post_type == 'webinar' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'webinar-category',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
        $args_category['meta_query'] = array(
            array(
                'key' => 'date',
                'value' => date('Y-m-d'),
                'type' => 'date',
                'compare' => '<'
            )
        );
    }

    if ($post_type == 'ebook' && $category != '0') {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'ebooks-category',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    } elseif ($post_type == 'ebook' && $category === '0') {
        $thank_you_page_category = get_term_by('slug', 'thank-you-page', 'ebooks-category');
        if ($thank_you_page_category) {
            $args_category['tax_query'] = array(
                array(
                    'taxonomy' => 'ebooks-category',
                    'field'    => 'term_id',
                    'terms'    => array($thank_you_page_category->term_id),
                    'operator' => 'NOT IN',
                ),
            );
        }
    }
    $category_query = new WP_Query($args_category);

    if ($category_query->have_posts()) {
        while ($category_query->have_posts()) : $category_query->the_post();
            $response .= get_template_part('template-parts/post', 'short');
        endwhile;

        wp_reset_postdata();
    } else {
        $response .= '<p class="no-posts">No posts found</p>';
    }

    echo $response;
    die;
}

add_action('wp_ajax_load_more_posts', 'load_more_posts');
add_action('wp_ajax_nopriv_load_more_posts', 'load_more_posts');
function load_more_posts()
{
    $category = $_POST['currentCategory'];
    $paged = $_POST['paged'];
    $post_type = $_POST['postType'];
    $pinned_ids_str = isset($_POST['pinned_ids']) ? sanitize_text_field($_POST['pinned_ids']) : '';
    $response = '';

    $posts_per_page = 6; // Default value
    if ($post_type == 'ebook') {
        $posts_per_page = 8;
    } elseif ($post_type == 'portfolios') {
        $posts_per_page = 6;
    } elseif ($post_type == 'webinar') {
        $posts_per_page = 9;
    }

    $args_category = array(
        'post_type' => $post_type,
        'post_status' => 'publish',
        'posts_per_page' => $posts_per_page,
        'paged' => $paged
    );

    if (!empty($pinned_ids_str)) {
        $pinned_ids_array = array_map('intval', explode(',', $pinned_ids_str));
        if (!empty($pinned_ids_array)) {
            $args_category['post__not_in'] = $pinned_ids_array;
        }
    }

    if ($post_type == 'post' && $category != 0) {
        $args_category['cat'] = $category;
    }

    if ($post_type == 'klik-academy' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'klik_academy_services',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    }

    if ($post_type == 'casestudies' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'services',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    }

    if ($post_type == 'portfolios' && $category != 0) {
        $args_category['tax_query'] = array(
            array(
                'taxonomy' => 'portfolio_services',
                'field'    => 'id',
                'terms'    => $category
            ),
        );
    }

    if ($post_type == 'webinar') {
        $args_category['meta_query'] = array(
            array(
                'key' => 'date',
                'value' => date('Y-m-d'),
                'type' => 'date',
                'compare' => '<'
            )
        );
        if ($category != 0) {
            $args_category['tax_query'] = array(
                array(
                    'taxonomy' => 'webinar-category',
                    'field'    => 'id',
                    'terms'    => $category
                ),
            );
        }
    }

    $category_query = new WP_Query($args_category);

    if ($category_query->have_posts()) {
        while ($category_query->have_posts()) : $category_query->the_post();
            $response .= get_template_part('template-parts/post', 'short');
        endwhile;

        wp_reset_postdata();
    } else {
        $response .= '<p class="no-posts">No posts found</p>';
    }

    echo $response;
    die;
}
