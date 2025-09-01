<?php
add_action('wp_enqueue_scripts', 'klikdigital_theme_enqueue_scripts');
function klikdigital_theme_enqueue_scripts()
{
    wp_enqueue_style('klikdigital-theme-style', get_template_directory_uri() . '/dist/styles/global.css', array(), filemtime(get_template_directory() . '/dist/styles/global.css'));
    wp_enqueue_script('klikdigital-theme-script', get_template_directory_uri() . '/dist/scripts/script.js', array('jquery'), filemtime(get_template_directory() . '/dist/scripts/script.js'), true);

    // Lenis
    wp_enqueue_script('lenis', 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js', array(), null, true);

    // Gsap
    wp_enqueue_script('gsap-js', 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js', array(), false, true);

    // ScrollTrigger - with gsap.js passed as a dependency
    wp_enqueue_script('gsap-st', 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js', array('gsap-js'), false, true);

    // Fancybox
    wp_enqueue_script('klikdigital-theme-script-fancybox', '//cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.umd.js', array('jquery'), '1.0.4', true);
    wp_enqueue_style('klikdigital-theme-style-fancybox', '//cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.css');

    //Tilt
    wp_enqueue_script('klikdigital-theme-script-tilt', 'https://cdnjs.cloudflare.com/ajax/libs/tilt.js/1.2.1/tilt.jquery.min.js', array('jquery'), '1.2.1', true);

    // Swiper
    wp_enqueue_style('swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css');

    // Swiper JS
    wp_enqueue_script('swiper-js', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array(), null, true);
}

function enqueue_my_custom_block()
{
    wp_enqueue_script(
        'my-custom-block',
        get_template_directory_uri() . '/dist/scripts/editor.js',
        array('wp-blocks', 'wp-components', 'wp-element', 'wp-editor'),
        filemtime(get_template_directory() . '/dist/scripts/editor.js'),
        true
    );
}
add_action('enqueue_block_editor_assets', 'enqueue_my_custom_block');

function enqueue_admin_styles()
{
    wp_enqueue_style(
        'custom-admin-styles',
        get_template_directory_uri() . '/dist/styles/admin.css',
        array(),
        filemtime(get_template_directory() . '/dist/styles/admin.css')
    );
}
add_action('admin_enqueue_scripts', 'enqueue_admin_styles');
