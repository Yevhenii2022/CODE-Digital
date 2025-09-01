<article id="post-<?php the_ID(); ?>" <?php post_class('article-content'); ?>>
    <?php
    if (function_exists('yoast_breadcrumb')) {
        yoast_breadcrumb('<p id="breadcrumbs" class="single-breadcrumbs container">', '</p>');
    }
    ?>

    <?php
    if (get_post_type() == 'webinar' && (has_term('live-qa-session', 'webinar-category', get_the_ID()) || has_term('webinar-hidden', 'webinar-category', get_the_ID()))) :
    ?>
        <?php the_content(); ?>
    <?php endif; ?>

    <div class="entry-content container">
        <?php if (get_post_type() == 'portfolios') : ?>
            <div class="portfolio-category">
                <?php
                $terms = get_the_terms(get_the_ID(), 'portfolio_services');

                if (!empty($terms) && !is_wp_error($terms)) {
                    foreach ($terms as $term) {
                        echo '<p>' . esc_html($term->name) . '</p>';
                    }
                } else {
                    echo '<p>Uncategorized</p>';
                }
                ?>
            </div>
            <?php the_content(); ?>
        <?php elseif (is_singular()) : ?>
            <h1 class="entry-title"><?php the_title(); ?></h1>
        <?php else : ?>
            <h2 class="entry-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
        <?php endif; ?>

        <?php if (get_post_type() == 'webinar') : ?>
            <div class="entry-meta">
                <div class="post-info flex flex-justify-<?php echo (get_post_type() == 'post' ? 'space-between' : 'center'); ?>">
                    <div class="post-info_flex flex flex-align-center">
                        <?php get_template_part('template-parts/single-post-category'); ?>
                        <span class="publish-date flex"><?php echo get_the_date(); ?></span>
                    </div>
                    <?php if (get_post_type() == 'post') : ?>
                        <span class="publish-author">By: <?php echo get_the_author(); ?></span>
                    <?php endif; ?>
                </div>
            </div>
            <div class="webinar-inner" id="webinar-inner">
                <div class="blinking-effect"></div>
                <div class="subscribe subscribe-webinar">
                    <!-- <p class="title">register to the event</p> -->
                    <div class="description">Welcome! To join the event, please register below</div>
                    <script charset="utf-8" type="text/javascript" src="//js.hsforms.net/forms/embed/v2.js"></script>
                    <script>
                        hbspt.forms.create({
                            region: "na1",
                            portalId: "8602946",
                            formId: "<?php the_field('hubspot_form_id') ?>"
                        });
                    </script>
                </div>

                <?php if (has_post_thumbnail()) : ?>
                    <?php $thumb = wp_get_attachment_image_src(get_post_thumbnail_id(), 'large'); ?>
                    <div class="thumbnail">
                        <img src="<?php echo esc_url($thumb[0]); ?>" alt="<?php the_title(); ?>">
                    </div>
                <?php endif; ?>
            </div>
        <?php endif; ?>

        <?php if (get_post_type() == 'ebook') : ?>
            <div class="wp-block-button is-style-pulse subscribe-button">
                <a href="#subscribeEbook" class="wp-block-button is-style-pulse">download ebook</a>
            </div>
            <div class="entry-meta">
                <div class="post-info flex flex-justify-center">
                    <div class="post-info_flex flex flex-align-center">
                        <?php get_template_part('template-parts/single-post-category'); ?>
                        <span class="publish-date flex"><?php echo get_the_date(); ?></span>
                    </div>
                </div>
            </div>
        <?php endif; ?>

        <div class="single-container">
            <div class="sticky-area">
                <div class="sticky-area-wrapper">
                    <?php if (get_post_type() == 'post') : ?>
                        <div class="share-area">
                            <div class="share-area_inner inner">
                                <div class="share-container">
                                    <div class="share-title">Share this article</div>
                                    <?php if (function_exists('ADDTOANY_SHARE_SAVE_KIT')) {
                                        ADDTOANY_SHARE_SAVE_KIT();
                                    } ?>
                                </div>
                            </div>
                        </div>
                        <div class="subscribe">
                            <p class="title">Subscribe to our newsletter</p>
                            <p class="description">Keep up with the latest news in the digital marketing arena with Klik Digital. Subscribe Now!</p>
                            <?php echo do_shortcode('[contact-form-7 id="95c1bb3" title="Footer: Subscribe"]'); ?>
                        </div>

                    <?php elseif (get_post_type() == 'casestudies') : ?>
                        <div class="subscribe subscribe-casestudy">
                            <p class="title">let`s connect with klik digital!</p>
                            <div class="description">Book a meeting at any time convenient for you</div>
                            <a href="<?php the_field('free_consultation_link', 'option'); ?>" class="btn-yellow">
                                <?php the_field('free_consultation_button_name', 'option'); ?>
                            </a>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
            <div class="<?php echo (get_post_type() == 'ebook' ? 'container' : 'container-sm'); ?>">
                <?php if (get_post_type() !== 'ebook') : ?>
                    <div class="entry-meta">
                        <div class="post-info flex flex-justify-<?php echo (get_post_type() == 'post' ? 'space-between' : 'center'); ?>">
                            <div class="post-info_flex flex flex-align-center">
                                <?php get_template_part('template-parts/single-post-category'); ?>
                                <span class="publish-date flex"><?php echo get_the_date(); ?></span>
                            </div>
                            <?php if (get_post_type() == 'post') : ?>
                                <span class="publish-author">By: <?php echo get_the_author(); ?></span>
                            <?php endif; ?>
                        </div>
                    </div>
                <?php endif; ?>
                <div class="ebook-flex">
                    <div class="thumbnail">
                        <?php
                        if (has_post_thumbnail()) :
                            $thumb = wp_get_attachment_image_src(
                                get_post_thumbnail_id(),
                                'large'
                            );
                            $thumb_url = $thumb[0];
                        ?>
                            <img src="<?php echo $thumb_url; ?>" alt="<?php the_title(); ?>">
                            <?php if (get_post_type() === 'webinar') : ?>
                                <div class="webinar-box">
                                    <div class="webinar-meta-data">
                                        <div class="publish-date">
                                            <?php
                                            $date = get_field('date');

                                            if ($date) {
                                                $date_object = DateTime::createFromFormat('d M', $date);

                                                if ($date_object) {
                                                    $formatted_date = date_i18n('d F', $date_object->getTimestamp());
                                                    echo $formatted_date;
                                                }
                                            }
                                            ?>
                                        </div>
                                        <div class="reading-time">
                                            <?php echo get_field('time'); ?>
                                        </div>
                                    </div>
                                    <?php
                                    $link = get_field('link_to_calendar');
                                    if ($link) : ?>
                                        <div class="webinar-calendar">
                                            <p>Add this event to your calendar</p>
                                            <a href="<?php echo get_field('link_to_calendar') ?>">
                                                <p>add to calendar</p>
                                            </a>
                                        </div>
                                    <?php endif; ?>
                                </div>
                                <div class="countdowm-timer">
                                    <?php
                                    $date_string = get_field('date');
                                    $time_string = get_field('time');

                                    if ($date_string && $time_string) {
                                        $date = new DateTime($date_string);
                                        $time = new DateTime($time_string);

                                        $year = $date->format('Y');
                                        $month = $date->format('m');
                                        $day = $date->format('d');

                                        $hour = $time->format('H');
                                        $minute = $time->format('i');
                                        $second = $time->format('s');

                                        echo '<div id="countdown-webinar"';
                                        echo 'data-year="' . $year . '" ';
                                        echo 'data-month="' . $month . '" ';
                                        echo 'data-day="' . $day . '" ';
                                        echo 'data-hour="' . $hour . '" ';
                                        echo 'data-minute="' . $minute . '" ';
                                        echo 'data-second="' . $second . '"';
                                        echo '></div>';
                                    }
                                    ?>
                                </div>
                            <?php endif; ?>

                        <?php
                        endif;
                        ?>
                    </div>

                    <?php if (get_post_type() == 'ebook') : ?>
                        <div id="subscribeEbook" class="subscribe subscribe-ebook">
                            <p class="title">Get this Ebook now!</p>
                            <?php if (get_field('ebook_short_desciption')) : ?>
                                <div class="description"><?php the_field('ebook_short_desciption') ?></div>
                            <?php endif; ?>

                            <script charset="utf-8" type="text/javascript" src="//js.hsforms.net/forms/embed/v2.js"></script>
                            <script>
                                hbspt.forms.create({
                                    region: "na1",
                                    portalId: "8602946",
                                    formId: "<?php the_field('hubspot_form_id') ?>"
                                });
                            </script>
                        </div>
                    <?php endif; ?>
                </div>
                <div class="<?php echo (get_post_type() == 'ebook' ? 'container-sm' : ''); ?>">
                    <?php the_content(); ?>
                </div>
            </div>
        </div>
    </div>
    <?php
    $pattern_post_id = 0;
    switch (get_post_type()) {
        case 'post':
            $pattern_post_id = get_option('post_pattern_post_id');
            break;
        case 'casestudies':
            $pattern_post_id = get_option('case_study_pattern_post_id');
            break;
        case 'ebook':
            $pattern_post_id = get_option('ebook_pattern_post_id');
            break;
        case 'webinar':
            $pattern_post_id = get_option('webinar_pattern_post_id');
            break;
    }
    if ($pattern_post_id) {
        $pattern_post = get_post($pattern_post_id);
        if (has_blocks($pattern_post->post_content)) {
            $blocks = parse_blocks($pattern_post->post_content);
            foreach ($blocks as $block) {
                echo do_shortcode(render_block($block));
            }
        }
    }
    ?>
</article>