jQuery(function ($) {
    //When mouse leaves #scrollWrapper, reset transformations on #scrollDown and #scrollDownWrapper
    $('#scrollWrapper').mouseleave(function (e) {
        TweenMax.to('#scrollDown', 0.3, { scale: 1, x: 0, y: 0, ease: Power2.easeOut });
        TweenMax.to('#scrollDownWrapper', 0.3, { x: 0, y: 0, ease: Power2.easeOut });
    });

    // When mouse enters #scrollWrapper, scale up #scrollDown
    $('#scrollWrapper').mouseenter(function (e) {
        TweenMax.to('#scrollDown', 0.3, { scale: 1.1, ease: Power2.easeOut });
    });

    // Apply parallax effects based on mouse movement within #scrollWrapper
    $('#scrollWrapper').mousemove(function (e) {
        callParallax(e);
    });

    // Function to apply parallax effects to specified elements
    function callParallax(e) {
        parallaxIt(e, '#scrollDown', 40);
        parallaxIt(e, '#scrollDownWrapper', 40);
    }

    // Function to calculate and apply parallax transformations
    function parallaxIt(e, target, movement) {
        var $this = $('#scrollWrapper');
        var relX = e.pageX - $this.offset().left;
        var relY = e.pageY - $this.offset().top;

        TweenMax.to(target, 0.3, {
            x: ((relX - $this.width() / 2) / $this.width()) * movement,
            y: ((relY - $this.height() / 2) / $this.height()) * movement,
            ease: Power2.easeOut,
        });
    }
    
    let isProgrammaticScroll = false;
    
    $('#scrollDown').click(function (e) {
        e.preventDefault();
        const header = $('#header');
        isProgrammaticScroll = true; // Programmatic scroll starts
        
        const targetElement = $('body').hasClass('home') ? $('.scrolling-funnel') : $('.wp-block-media-text');
        let scrollTarget;
        if (!header.hasClass('scrolled')) {
            header.addClass('scrolled');
        }
        if (targetElement.length) {
            const prevH2 = $(targetElement).prev('h2');
            if (prevH2.length) {
                scrollTarget = $(prevH2).offset().top - 100;
            } else {
                scrollTarget = $(targetElement).offset().top - 100;
            }
        } else {
            scrollTarget = $("#scrollToBlock").length() ? $("#scrollToBlock").offset().top - 150 : 500;
        }
        $('html, body').animate({scrollTop: scrollTarget}, 800, function() {
            $('html, body').stop();
        });
    
        isProgrammaticScroll = false;
    });
    
    $(window).scroll(function(){
        const ScrollTop = $(window).scrollTop();
        if (ScrollTop > 40 && !isProgrammaticScroll) {
            $('#header').addClass('scrolled');
        }
        
        if(ScrollTop < 40) {
            $('#header').removeClass('scrolled');
        }
    });
});
