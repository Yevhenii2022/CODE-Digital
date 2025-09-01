jQuery(function($) {
    
    const mobileBurger = $('#mobileMenu');
    mobileBurger.click(function() {
        $(this).toggleClass('active');
        $('#header').toggleClass('active');
        $('#content').toggleClass('no-scroll');
    });

    const submenuToggle = function(e) {
        const $submenu = $(this).parent().next('.sub-menu-wrapper');
        const $parentMenuItem = $(this).parent().closest('.menu-item-has-children');

        // If the submenu exists, toggle it
        if ($submenu.length > 0) {
            e.preventDefault(); // Prevent the default action only if there's a submenu

            // Hide all submenus and remove active class from all menu items except the current one
            $('.sub-menu-wrapper').not($submenu).slideUp('fast').removeClass('active');
            $('.menu-item-has-children').not($parentMenuItem).removeClass('active');

            // Toggle the current submenu
            if ($submenu.hasClass('active')) {
                $submenu.removeClass('active').slideUp('fast');
                $parentMenuItem.removeClass('active');
            } else {
                $submenu.addClass('active').slideDown('fast');
                $parentMenuItem.addClass('active');
            }
        }
    };

    if ($(window).width() < 890) {
        const menuMain = $('#menu-header-menu');
        menuMain.on('click', '.menu-item-has-children a', function(e) {
            submenuToggle.call(this, e);
        });
    }
});