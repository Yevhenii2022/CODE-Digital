<?php wp_footer(); ?>
<button id="scrollToTopBtn" title="Go to top" data-test-id="scrollToTopBtn">
    <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/simple-arrow-to-top.svg" alt="top" />
</button>
<footer class="footer" data-test-id="footer">
    <div class="container">
        <div class="footer-top flex">
            <div>
                <a href="<?php print esc_url(home_url('/')); ?>" class="logo" data-test-id="footer-logo-link">
                    <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/white-logo.svg" alt="Klik Digital Logo"
                         data-test-id="footer-logo-img"/>
                </a>
                <div class="footer-top_form">
                    <p class="title" data-test-id="footer-text-1">Subscribe to our newsletter</p>
                    <p class="description" data-test-id="footer-text-2">Keep up with the latest news in the digital marketing arena with Klik Digital. Subscribe Now!</p>
                    <?php echo do_shortcode('[contact-form-7 id="95c1bb3" title="Footer: Subscribe"]'); ?>
                </div>
            </div>
            <div class="footer-top_menus flex">
                <div class="col">
                    <div class="col-title" data-test-id="footer-text-3">Services</div>
                    <?php wp_nav_menu(array('menu' => 'Footer menu first', 'menu_class' => 'footer-menu')); ?>
                </div>
                <div class="col">
                    <div class="col-title" data-test-id="footer-text-4">Resources</div>
                    <?php wp_nav_menu(array('menu' => 'Footer menu second', 'menu_class' => 'footer-menu')); ?>
                </div>
                <div class="col col-contact">
                    <div class="col-title" data-test-id="footer-text-5">Contacts</div>
                    <div class="section-line">
                        <a href="tel:<?php echo get_option('kd_options')['phone_number']; ?>" data-test-id="footer-phone">
                            <?php echo get_option('kd_options')['phone_number']; ?>
                        </a>
                    </div>
                    <div class="section-line">
                        <a href="mailto:<?php echo get_option('kd_options')['email']; ?>" data-test-id="footer-email">
                            <?php echo get_option('kd_options')['email']; ?>
                        </a>
                    </div>
                    <div class="section-line" data-test-id="footer-address">
                        <?php echo get_option('kd_options')['address']; ?>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-bottom flex">
            <div class="flex">
                <p data-test-id="footer-text-6"><?php echo get_option('kd_options')['copyright_message']; ?></p>
                <?php wp_nav_menu(array('menu' => 'Terms of use', 'menu_class' => 'policy-menu flex')); ?>
            </div>
            <?php
            get_template_part( 'template-parts/social-buttons', null, array( 'unique_attr' => 'footer' ) );
            ?>
        </div>
    </div>
</footer>
<div id="registerModal" class="modal">
    <div class="modal-content">
        <div class="modal-get-website">
            <span class="close-modal">
                <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/close-btn.svg" alt="close" />
            </span>
            <h4>
                Register to take part in our events
            </h4>
            <?php echo do_shortcode('[contact-form-7 id="31003c1" title="Register to event form"]'); ?>
        </div>
    </div>
</div>

<div id="getWebsiteModal" class="modal">
    <div class="modal-content">
        <div class="modal-get-website">
            <span class="close-modal">
                <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/close-btn.svg" alt="close" />
            </span>
            <h4>
                GET YOUR WEBSITE SECURE AND PROTECTED WITH 3 MONTH HOSTING FOR FREE
            </h4>

            <?php echo do_shortcode('[contact-form-7 id="099823b" title="Get your new website"]'); ?>
        </div>
    </div>
</div>

<div id="getSeoAuditModal" class="modal">
    <div class="modal-content">
        <div class="modal-get-website">
            <span class="close-modal">
                <img src="<?php echo get_template_directory_uri(); ?>/src/images/svg/close-btn.svg" alt="close" />
            </span>
            <h4>
                ENTER YOUR WEBSITE URL AND GET <span class="text-yellow">FREE SEO AUDIT</span> ON YOUR EMAIL
            </h4>

            <?php echo do_shortcode('[contact-form-7 id="aecc2fc" title="Seo audit form"]'); ?>
        </div>
    </div>
</div>

</body>

</html>