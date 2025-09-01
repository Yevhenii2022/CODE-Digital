<?php
/**
 * The template for displaying all pages.
 *
 * This is the template that displays all pages by default.
 * Please note that this is the WordPress construct of pages and that other
 * 'pages' on your WordPress site will use a different template.
 *
 * @package WordPress
 * @subpackage Developers_theme
 * @since Developer's Theme
 */

get_header(); ?>
    <section class="container-404">
        <div class="content">
            <h1>404</h1>
            <p>this page was <br/> stolen</p>
            <div class="wp-block-button is-style-yellow-fill">
                <div class="circle"></div>
                <a class="wp-block-button__link wp-element-button" href="<?php echo get_home_url()  ?>">go to the home page</a>
            </div>
        </div>
    </section>
<?php get_footer(); ?>
