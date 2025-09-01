<?php
function custom_register_query_loop_block() {
    register_block_type('kd/query-loop', array(
        'render_callback' => 'query_loop_block_render_callback',
    ));

    register_block_type('kd/filtered-post-type', array(
        'render_callback' => 'filtered_post_type_block_render_callback',
    ));
}
add_action('init', 'custom_register_query_loop_block');

function filtered_post_type_block_render_callback($attributes) {
    if (defined( 'REST_REQUEST' ) && REST_REQUEST) {
        return false;
    } else {
        ob_start();
        include(locate_template('template-parts/load-more-posts.php',false,true, $attributes));
        return ob_get_clean();
    }
}

function query_loop_block_render_callback($attributes, $content) {
    // Capture all output starting here
    ob_start();

    // Retrieve attributes or set defaults
    $numberOfPosts = !empty($attributes['numberOfPosts']) ? $attributes['numberOfPosts'] : 1;
    $postType = !empty($attributes['postType']) ? $attributes['postType'] : 'post';
    $blockTemplate = !empty($attributes['templateChoice']) ? $attributes['templateChoice'] : 'default';
    $webinarBlockTemplate = !empty($attributes['webinarTemplateChoice']) ? $attributes['webinarTemplateChoice'] : 'upcoming-webinar';
    // Define your custom query arguments
    if($postType === 'webinar') {
        $args = array(
            'post_type' => $postType,
            'post_status' => 'publish',
            'order' => 'asc',
        );
        switch ($webinarBlockTemplate) {
            case 'upcoming-webinar':
                $args['posts_per_page'] = '1';
                $args['meta_query'] = array(
                    array(
                        'key' => 'date',
                        'value' => date('Y-m-d'),
                        'type' => 'date',
                        'compare' => '>='
                    )
                );
                break;
            case 'latest-webinars':
                $args['posts_per_page'] =  $numberOfPosts;
                $args['meta_query'] = array(
                    array(
                        'key' => 'date',
                        'value' => date('Y-m-d'),
                        'type' => 'date',
                        'compare' => '<'
                    )
                );
                break;
            case 'simple-webinar-block':
            default:
                $args['posts_per_page'] =  $numberOfPosts;
        }
    } else {
        $args = array(
            'post_type'      => $postType,
            'posts_per_page' => $postType === 'ebook' ? -1 : $numberOfPosts,
        );
    }

    // Create a new WP_Query instance
    $query = new WP_Query($args);

    // Check if the query has posts and loop through them
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();

            // Include the template part and pass the current post to it
            get_template_part('template-parts/post', 'short');
            if($postType == 'webinar' && $webinarBlockTemplate == 'upcoming-webinar') {
                echo '<div class="wp-block-buttons is-content-justification-center is-layout-flex wp-container-core-buttons-is-layout-1 wp-block-buttons-is-layout-flex">
<div class="wp-block-button is-style-yellow-fill"><div class="circle"></div><a href="'.get_permalink().'" class="wp-block-button__link wp-element-button">register to this event</a></div>
</div>';
            }
            echo $content;
        }
    }

    // Reset post data to avoid conflicts
    wp_reset_postdata();

    // Get the contents of the buffer and clean it
    $output = ob_get_clean();
    $block_class = 'post-query ';
    $block_class .= $postType == 'webinar' ? 'template_'.$webinarBlockTemplate : 'template_'.$blockTemplate;
    return '<div class="'.$block_class.'">'.$output.'</div>';
}
