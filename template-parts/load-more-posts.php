<?php

$post_type = isset($attributes['postType']) ? $attributes['postType'] : 'post';
$count_of_posts = ($post_type == 'klik-academy' || $post_type == 'casestudies' || $post_type == 'portfolios') ? 6 : 9;

switch ($post_type) {
    case 'klik-academy':
        $categories = get_terms([
            'taxonomy' => 'klik_academy_services',
        ]);
        break;
    case 'casestudies':
        $categories = get_terms([
            'taxonomy' => 'services',
        ]);
        break;
    case 'portfolios':
        $categories = get_terms([
            'taxonomy' => 'portfolio_services',
        ]);
        break;
    default:
        $categories = get_categories_by_post_type($post_type);
        break;
}

$paged = (get_query_var('paged')) ? get_query_var('paged') : 1;

$specific_portfolio_ids = ($post_type == 'portfolios') ? [13504108, 13504096, 13504103] : [];

$args_category = array(
    'post_type' => $post_type,
    'post_status' => 'publish',
    'posts_per_page' => $count_of_posts,
    'paged' => $paged,
);

if ($post_type == 'portfolios' && !empty($specific_portfolio_ids)) {
    $args_category['post__not_in'] = $specific_portfolio_ids;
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
}

if ($post_type == 'ebook') {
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
?>
<div class="load-more-posts">
    <?php if ($categories): ?>
        <div class="load-more-posts_cat flex">
            <div class="load-more-filters-item active" data-post-type="<?php echo $post_type ?>">
                <a href="#"
                    data-category-id="0"
                    data-page="1"
                    class="load-more-filters-item__link active"
                    data-post-type="<?php echo $post_type ?>"
                    data-totalpages="<?php echo $category_query->max_num_pages; ?>">
                    <?php if ($post_type == 'webinar'): ?>
                        All Webinars
                    <?php else: ?>
                        View All
                    <?php endif ?>
                </a>
            </div>
            <?php foreach ($categories as $index => $cat): ?>
                <div class="load-more-filters-item" data-post-type="<?php echo $post_type ?>">
                    <a href="#"
                        data-cat-name="<?php echo $cat->name ?>"
                        data-page="1"
                        data-category-id="<?php echo $cat->term_id ?>"
                        data-post-type="<?php echo $post_type ?>"
                        data-totalpages="<?php echo ceil($cat->count / $count_of_posts); ?>"
                        class="load-more-filters-item__link">
                        <?php echo $cat->name ?>
                    </a>
                </div>
            <?php endforeach; ?>
        </div>
        <?php if ($category_query->have_posts()) : ?>
            <div class="load-more-posts__post-inner">
                <?php if ($post_type == 'post'): ?>
                    <h2 id="currentCat"></h2>
                <?php endif; ?>
                <div class="load-more-posts__loader">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="#000053">
                        <circle cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin="0" />
                        </circle>
                        <circle transform="rotate(45 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".125s" />
                        </circle>
                        <circle transform="rotate(90 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".25s" />
                        </circle>
                        <circle transform="rotate(135 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".375s" />
                        </circle>
                        <circle transform="rotate(180 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".5s" />
                        </circle>
                        <circle transform="rotate(225 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".625s" />
                        </circle>
                        <circle transform="rotate(270 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".75s" />
                        </circle>
                        <circle transform="rotate(315 12 12)" cx="12" cy="2" r="2" opacity=".1">
                            <animate attributeName="opacity" from="1" to=".1" dur="1s" repeatCount="indefinite" begin=".875s" />
                        </circle>
                    </svg>
                </div>
                <div class="load-more-posts__wrapper-posts post-query template_default-without-title"
                    data-post-type="<?php echo esc_attr($post_type); ?>"
                    <?php if ($post_type == 'portfolios' && !empty($specific_portfolio_ids) && $paged == 1) : ?>
                    data-pinned-ids="<?php echo esc_attr(implode(',', $specific_portfolio_ids)); ?>"
                    <?php endif; ?>>

                    <?php
                    if ($post_type == 'portfolios' && !empty($specific_portfolio_ids) && $paged == 1) {
                        $original_global_post = isset($GLOBALS['post']) ? $GLOBALS['post'] : null;

                        foreach ($specific_portfolio_ids as $portfolio_id) {
                            $specific_post_object = get_post($portfolio_id);
                            if ($specific_post_object) {
                                $GLOBALS['post'] = $specific_post_object;
                                setup_postdata($specific_post_object);
                                get_template_part('template-parts/post', 'short');
                            }
                        }

                        $GLOBALS['post'] = $original_global_post;
                        wp_reset_postdata();
                    }

                    while ($category_query->have_posts()) : $category_query->the_post();
                        get_template_part('template-parts/post', 'short');
                    endwhile;
                    ?>
                </div>
            <?php wp_reset_postdata();
        endif; ?>
            </div>
            <?php if ($category_query->max_num_pages > 1 && $post_type !== 'ebook') : ?>
                <div id="showAllPosts" class="wp-block-button is-style-yellow-outline" data-post-type="<?php echo $post_type ?>" data-page="1" data-totalpages="<?php echo $category_query->max_num_pages; ?>">
                    <span class="circle"></span>
                    <a class="wp-block-button__link wp-element-button">
                        <?php if ($post_type == 'webinar'): ?>
                            load more webinars
                        <?php elseif ($post_type == 'klik-academy'): ?>
                            load more videos
                        <?php else: ?>
                            Show more
                        <?php endif ?>
                    </a>
                </div>
            <?php endif; ?>
        <?php endif; ?>
</div>