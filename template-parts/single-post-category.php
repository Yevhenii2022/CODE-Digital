<?php if(get_post_type() === 'klik-academy'): ?>
    <div class="cat blue-bg">
        <?php
        $term = get_the_terms(get_the_ID(), 'klik_academy_services');
        echo $term[0]->name;
        ?>
    </div>
    <div class="reading-time flex flex-align-center">
        <?php the_field('video_duration'); ?> min to watch
    </div>
<?php elseif(get_post_type() === 'casestudies'): ?>
    <div class="cat outline-bg">
        <?php
        $term = get_the_terms(get_the_ID(), 'services');
        echo $term[0]->name ?? 'Uncategories';
        ?>
    </div>
    <div class="reading-time flex flex-align-center">
        <?php echo calculate_reading_time(); ?> min to read
    </div>
<?php elseif(get_post_type() === 'webinar'): ?>
    <div class="cat yellow-bg">
        <?php
        $term = get_the_terms(get_the_ID(), 'webinar-category');
        echo $term[0]->name ?? 'Uncategories';
        ?>
    </div>
    <div class="publish-date flex flex-align-center">
        <?php echo get_field('date') ?>
    </div>
    <div class="reading-time flex flex-align-center">
        <?php echo get_field('video_duration'); ?> min to watch
    </div>
<?php elseif(get_post_type() === 'ebook'): ?>
    <div class="cat yellow-bg-outline">
        <?php
        $term = get_the_terms(get_the_ID(), 'ebooks-category');
        echo $term[0]->name ?? 'Uncategories';
        ?>
    </div>
<?php else: ?>
    <div class="cat grey-bg">
        <?php
        $categories = get_the_category();
        if ( ! empty( $categories ) ) {
            echo esc_html( $categories[0]->name );
        }
        ?>
    </div>
    <div class="reading-time flex flex-align-center">
        <?php echo calculate_reading_time(); ?> min to read
    </div>
<?php endif; ?>