<!DOCTYPE html>
<html <?php language_attributes(); ?> class="wow-animation">

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="google-site-verification" content="Rm1Q_gfv5gTESgbK5QEgLWFO9bj58PkxX8mOnuGp4AA" />
    <link rel="apple-touch-icon" sizes="180x180" href="/wp-content/uploads/2022/11/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/wp-content/uploads/2022/11/favicon-32x32-1.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/wp-content/uploads/2022/11/favicon-16x16-1.png">
    <title><?php wp_title('|', true, 'right'); ?></title>
    <?php wp_head(); ?>
    <!--     Google Tag Manager-->
    <script>
        (function(w, d, s, l, i) {
            w[l] = w[l] || [];
            w[l].push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
            });
            var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s),
                dl = l != 'dataLayer' ? '&l=' + l : '';
            j.async = true;
            j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
            f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', 'GTM-T7CL2ZH');
    </script>
    <!--     End Google Tag Manager-->
</head>
<?php
$custom_bg_image = get_post_meta(get_the_ID(), '_custom_bg_image', true) ?: 'https://klikdigital.co/wp-content/themes/klikdigital-theme/src/images/home-bg.jpg';
$custom_mobile_bg_image = get_post_meta(get_the_ID(), '_custom_mobile_bg_image', true);

$style = $custom_bg_image ? "background-image: url('{$custom_bg_image}');" : '';
$mobile_bg_image_var = $custom_mobile_bg_image ? "--mobile-bg-image: url('{$custom_mobile_bg_image}');" : "--mobile-bg-image: url('{$custom_bg_image}');";
?>
<body <?php body_class(); ?> style="<?php echo $style . ' ' . $mobile_bg_image_var; ?>">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T7CL2ZH" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
    <header id="header" data-test-id="header">
        <div class="container" data-test-id="header-container">
            <div class="header-wrapper flex flex-align-center">
                <a href="<?php print esc_url(home_url('/')); ?>" class="logo" data-test-id="header-logo-link">
                    <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/white-logo.svg" alt="Klik Digital Logo" data-test-id="header-logo-img"/>
                </a>
                <div class="burger mobile" id="mobileMenu" data-test-id="mobileMenu">
                    <span></span>
                </div>
                <div class="header-wrapper-right">
                    <div class="header-wrapper-top flex flex-align-center flex-justify-space-between">
                        <div class="flex flex-align-center flex-btns">
                            <a href="<?php echo get_option('kd_options')['support_247_page_link']; ?>" class="rounded-btn wp-block-button is-style-yellow-outline" data-test-id="header-button">
                                <span class="circle"></span>
                                support 24/7
                            </a>
                            <a href="tel:<?php echo str_replace('-', '', get_option('kd_options')['phone_number']) ?>" class="tel" data-test-id="header-phone">
                                <?php echo get_option('kd_options')['phone_number'] ?>
                            </a>
                            <a href="mailto:<?php echo get_option('kd_options')['email']; ?>" class="tel" data-test-id="header-email">
                                <?php echo get_option('kd_options')['email']; ?>
                            </a>
                        </div>
                        <?php
                        get_template_part( 'template-parts/social-buttons', null, array( 'unique_attr' => 'header' ) );
                        ?>
                    </div>
                    <div class="header-wrapper-bottom flex flex-align-center">
                        <?php
                        wp_nav_menu(
                            array(
                                'theme_location' => 'primary',
                                'menu_class' => 'header-menu flex flex-align-center',
                                'before' => '<div class="wrapper">',
                                'after' => '</div>',
                                'walker' => new Custom_Walker_Nav_Menu()
                            )
                        );
                        ?>
                        <a href="<?php echo get_option('kd_options')['free_consultation_link']; ?>" class="wp-block-button btn btn-yellow"
                        data-test-id="free_consultation_link">
                            <span class="circle"></span>
                            <span class="btn-title"><?php echo get_option('kd_options')['free_consultation_button_name']; ?></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </header>