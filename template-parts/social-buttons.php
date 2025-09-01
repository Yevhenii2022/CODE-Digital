<?php
$unique_attr = $args['unique_attr'] ?? '';
?>
<div class="social-navs flex flex-align-center" data-test-id="<?php echo esc_attr( $unique_attr ); ?>-social-navs">
    <a href="<?php echo get_option('kd_options')['behance']; ?>" target="_blank" data-test-id="<?php echo esc_attr( $unique_attr ); ?>-behance-link">
        <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/behance.svg" alt="klik digital behance"
             data-test-id="<?php echo esc_attr( $unique_attr ); ?>-behance-image">
    </a>
    <a href="<?php echo get_option('kd_options')['linkedin']; ?>" target="_blank" data-test-id="<?php echo esc_attr( $unique_attr ); ?>-linkedin-link">
        <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/linkedin.svg" alt="klik digital linkedin"
             data-test-id="<?php echo esc_attr( $unique_attr ); ?>-behance-image">
    </a>
    <a href="<?php echo get_option('kd_options')['instagram']; ?>" target="_blank" data-test-id="<?php echo esc_attr( $unique_attr ); ?>-instagram-link">
        <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/instagram.svg" alt="klik digital instagram"
             data-test-id="<?php echo esc_attr( $unique_attr ); ?>-instagram-image">
    </a>
    <a href="<?php echo get_option('kd_options')['facebook']; ?>" target="_blank" data-test-id="<?php echo esc_attr( $unique_attr ); ?>-facebook-link">
        <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/facebook.svg" alt="klik digital facebook"
             data-test-id="<?php echo esc_attr( $unique_attr ); ?>-facebook-image">
    </a>
    <a href="<?php echo get_option('kd_options')['youtube']; ?>" target="_blank" data-test-id="<?php echo esc_attr( $unique_attr ); ?>-youtube-link">
        <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/youtube.svg" alt="klik digital youtube"
             data-test-id="<?php echo esc_attr( $unique_attr ); ?>-youtube-image">
    </a>
</div>