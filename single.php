<?php get_header(); ?>

<div id="content" class="site-content">
    <?php
    while (have_posts()) : the_post();
        // Check if the post type is 'page'
        if (get_post_type() == 'page' || get_post_type() == 'our-services' || get_post_type() == 'proposals') {
            // Use the template part for 'page'
            get_template_part('template-parts/content', get_post_type());
        } elseif (get_post_type() == 'ebook') {
            // Get the terms of the post in the 'category' taxonomy
            $categories = wp_get_post_terms(get_the_ID(), 'ebooks-category', array('fields' => 'slugs'));
            // Check if 'thank-you-page' is not in the categories
            if (!in_array('thank-you-page', $categories)) {
                // Use the template part for 'ebook'
                get_template_part('template-parts/content', 'post');
            } else {
                // Use the generic post content template part
                ?>
                <div class="site-content_thank-you">
                    <?php
                    get_template_part('template-parts/content', 'page');
                    ?>
                </div>
                <?php
            }
        } else {
            // Use the generic post content template part
            get_template_part('template-parts/content', 'post');
        }
    endwhile;
    ?>
</div>

<?php get_footer(); ?>
