jQuery(document).ready(function($) {
    // Select all .circle elements within .wp-block-button elements
    let $circles = $(".wp-block-button .circle");

    // Apply mousemove event listener to each button containing a circle
    $circles.each(function() {
        let $circle = $(this); // Cache the jQuery object of the circle

        // Attach mousemove event listener to the parent of each circle
        $circle.parent().on("mousemove", function(event) {
            // Log the circle's jQuery object if needed (commented out by default)

            // Adjust the position of the circle based on mouse coordinates relative to the parent
            $circle.css({
                top: event.offsetY + 'px',
                left: event.offsetX + 'px'
            });
        });
    });
});
