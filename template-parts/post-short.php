<?php ?>
<div class="single-post-item" data-post-type="<?php echo get_post_type(); ?>"
    <?php
    if (get_post_type() === 'webinar') {
        $terms = get_the_terms(get_the_ID(), 'webinar-category');
        if (!empty($terms) && !is_wp_error($terms)) {
            $category_slug = $terms[0]->slug;
            echo ' data-category-slug="' . esc_attr($category_slug) . '"';
        }
    }
    ?>>
    <div class="item-wrapper">
        <div class="item-subtitle">
            <?php if (get_post_type() === 'klik-academy'): ?>
                <p class="academy">Klik Academy</p>
            <?php elseif (get_post_type() === 'casestudies'): ?>
                <p class="case-study">Case Study</p>
            <?php elseif (get_post_type() === 'post'): ?>
                <p class="blog">Blog</p>
            <?php elseif (get_post_type() === 'webinar'): ?>
                <p class="webinar">Webinar</p>
            <?php endif; ?>
        </div>
        <?php if (get_post_type() === 'klik-academy'):
            $link = get_field('video_link');
            $video_cover = get_field('video_cover');
        ?>
            <a href="<?php echo $link; ?>?autoplay=1" data-fancybox class="fancybox item-img">
                <div class="item-img-wrapper" style="background-image: url('<?php echo $video_cover; ?>');"></div>
            </a>
        <?php elseif (get_post_type() === 'ebook'): ?>
            <a href="<?php echo get_permalink(); ?>" class="item-img_ebook">
                <img src="<?php echo get_field('preview_image')['url']; ?>" alt="<?php echo the_title(); ?>" />
            </a>
        <?php elseif (has_post_thumbnail()): ?>
            <?php $image = wp_get_attachment_image_src(get_post_thumbnail_id(), 'single-post-thumbnail'); ?>
            <a href="<?php echo get_permalink(); ?>" class="item-img">
                <div class="item-img-wrapper" style="background-image: url('<?php echo $image[0]; ?>');"></div>
            </a>
        <?php endif; ?>
        <div class="item-attributes flex flex-align-center">
            <?php get_template_part('template-parts/single-post-category'); ?>
        </div>
        <?php if (get_post_type() === 'klik-academy'): ?>
            <p class="post-title">
                <?php echo get_the_title(); ?>
            </p>
        <?php else: ?>
            <a href="<?php echo get_permalink(); ?>" class="post-title" target="_blank">
                <?php echo get_the_title(); ?>
            </a>
        <?php endif; ?>
        <span class="description">
            <?php if (get_post_type() === 'casestudies'):
                echo get_field('top_section_short_description');
            elseif (get_post_type() === 'post' || get_post_type() === 'webinar'):
                echo get_custom_excerpt();
            endif; ?>
        </span>
        <?php if (get_post_type() === 'ebook'): ?>
            <a href="<?php echo get_permalink(); ?>" class="btn-yellow">get e-book now</a>
        <?php endif; ?>
        <?php if (get_post_type() === 'portfolios' && has_post_thumbnail()): ?>
            <a href="<?php echo get_permalink(); ?>" class="post-link">
                <?php $image = wp_get_attachment_image_src(get_post_thumbnail_id(), 'single-post-thumbnail'); ?>
                <div class="img-wrapper">
                    <div class="img" style="background-image: url('<?php echo $image[0]; ?>');"></div>
                </div>
                <div class="portfolio-category">
                    <?php
                    $term = get_the_terms(get_the_ID(), 'portfolio_services');
                    $primary_service_id = get_post_meta(get_the_ID(), '_yoast_wpseo_primary_portfolio_services', true);

                    if ($primary_service_id && !empty($primary_service_id)) {
                        $primary_term = get_term_by('id', $primary_service_id, 'portfolio_services');
                        if ($primary_term && !is_wp_error($primary_term)) {
                            echo '<p>' . esc_html($primary_term->name) . '</p>';
                        }
                    } else {
                        if (!empty($term) && !is_wp_error($term)) {
                            echo '<p>' . esc_html($term[0]->name) . '</p>';
                        } else {
                            echo '<p>Uncategorized</p>';
                        }
                    }
                    ?>
                </div>
                <div>
                    <p class="posts-title">
                        <?php echo get_the_title(); ?>
                    </p>
                    <p class="organization"><?php echo get_field('organization') ?? ''; ?></p>
                </div>
                <div class="portfolio-flex">
                    <div class="increase">
                        <h3><?php echo get_field('portfolio_increase_percentage') ?? ''; ?></h3>
                        <p><?php echo get_field('portfolio_increase') ?? ''; ?></p>
                    </div>
                    <p class="portfolio-excerpt"><?php echo esc_html(mb_strimwidth(get_the_excerpt(), 0, 150, '...')); ?></p>
                </div>
                <div class="wp-block-button is-style-yellow-with-arrow">
                    <p class="wp-block-button__link wp-element-button">view project</p>
                </div>
            </a>
        <?php endif; ?>
    </div>
</div>