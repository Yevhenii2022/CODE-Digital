<?php

function setup_custom_options_page() {
    add_menu_page(
        'KD Website Options', // Page title
        'KD Website Options', // Menu title
        'manage_options', // Capability
        'kd-info', // Menu slug
        'custom_options_page_html' // Callback function
    );
}
add_action('admin_menu', 'setup_custom_options_page');

function custom_options_page_html() {
    if (!current_user_can('manage_options')) {
        return;
    }

    // Get the current tab; default to 'general' if not set
    $tab = isset($_GET['tab']) ? $_GET['tab'] : 'general';
    ?>
    <div class="wrap">
        <h1><?php echo esc_html(get_admin_page_title()); ?></h1>

        <h2 class="nav-tab-wrapper">
            <a href="?page=kd-info&tab=general" class="nav-tab <?php echo $tab == 'general' ? 'nav-tab-active' : ''; ?>">General</a>
            <a href="?page=kd-info&tab=social_links" class="nav-tab <?php echo $tab == 'social_links' ? 'nav-tab-active' : ''; ?>">Social Links</a>
            <a href="?page=kd-info&tab=patterns" class="nav-tab <?php echo $tab == 'patterns' ? 'nav-tab-active' : ''; ?>">Patterns</a>
        </h2>

        <form action="options.php" method="post">
            <?php
            settings_fields('kd_options_group'); // Option group name
            do_settings_sections('kd-info-' . $tab); // Page slug with current tab
            submit_button('Save Settings');
            ?>
        </form>
    </div>
    <?php
}

function custom_settings_init() {
    // Register settings with a custom sanitize callback
    register_setting('kd_options_group', 'kd_options', 'kd_options_sanitize');

    // General Settings Section
    add_settings_section(
        'kd_general_section',
        'General Settings',
        'kd_general_section_callback',
        'kd-info-general'
    );

    // General Settings Fields
    $general_fields = [
        'phone_number' => 'Phone Number',
        'address' => 'Address',
        'email' => 'Email',
        'free_consultation_link' => 'Free Consultation Link',
        'free_consultation_button_name' => 'Free Consultation Button Name',
        'copyright_message' => 'Copyright Message',
        'support_247_page_link' => 'Support 24/7 Page Link',
    ];

    foreach ($general_fields as $field_id => $field_title) {
        add_settings_field(
            $field_id,
            $field_title,
            'kd_text_field_render',
            'kd-info-general',
            'kd_general_section',
            [
                'label_for' => $field_id,
                'option_name' => 'kd_options',
                'placeholder' => 'Enter ' . strtolower($field_title),
            ]
        );
    }

    // Social Links Section
    add_settings_section(
        'kd_social_links_section',
        'Social Links',
        'kd_social_links_section_callback',
        'kd-info-social_links'
    );

    // Social Links Fields
    $social_fields = [
        'linkedin' => 'LinkedIn',
        'youtube' => 'YouTube',
        'facebook' => 'Facebook',
        'instagram' => 'Instagram',
        'behance' => 'Behance',
    ];

    foreach ($social_fields as $field_id => $field_title) {
        add_settings_field(
            $field_id,
            $field_title,
            'kd_text_field_render',
            'kd-info-social_links',
            'kd_social_links_section',
            [
                'label_for' => $field_id,
                'option_name' => 'kd_options',
                'placeholder' => 'Enter ' . $field_title . ' URL',
            ]
        );
    }

    // Patterns Section
    add_settings_section(
        'kd_patterns_section',
        'Patterns',
        'kd_patterns_section_callback',
        'kd-info-patterns'
    );

    // Patterns Fields
    $patterns_fields = [
        'case_study_pattern_post_id' => 'Case Study Pattern Post ID',
        'post_pattern_post_id' => 'Post Pattern Post ID',
        'ebook_pattern_post_id' => 'Ebook Pattern Post ID',
        'webinar_pattern_post_id' => 'Webinar Pattern Post ID',
    ];

    foreach ($patterns_fields as $field_id => $field_title) {
        add_settings_field(
            $field_id,
            $field_title,
            'kd_text_field_render',
            'kd-info-patterns',
            'kd_patterns_section',
            [
                'label_for' => $field_id,
                'option_name' => 'kd_options',
                'placeholder' => 'Enter ' . $field_title,
            ]
        );
    }
}
add_action('admin_init', 'custom_settings_init');

// Sanitize callback to merge settings
function kd_options_sanitize($input) {
    $options = get_option('kd_options');
    if (!is_array($options)) {
        $options = [];
    }
    $options = array_merge($options, $input);
    return $options;
}

// Section Callbacks
function kd_general_section_callback() {
    echo '<p>Enter the general settings for the website.</p>';
}

function kd_social_links_section_callback() {
    echo '<p>Enter the URLs for your social media profiles.</p>';
}

function kd_patterns_section_callback() {
    echo '<p>Enter the post IDs for the various patterns.</p>';
}

// Field Rendering Callback
function kd_text_field_render($args) {
    $options = get_option($args['option_name']);
    $value = isset($options[$args['label_for']]) ? $options[$args['label_for']] : '';
    ?>
    <input type="text" id="<?php echo esc_attr($args['label_for']); ?>"
           name="<?php echo esc_attr($args['option_name'] . '[' . $args['label_for'] . ']'); ?>"
           value="<?php echo esc_attr($value); ?>"
           placeholder="<?php echo esc_attr($args['placeholder']); ?>" class="regular-text"/>
    <?php
}
