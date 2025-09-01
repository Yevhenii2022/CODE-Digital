jQuery(function($) {
    // gsap.registerPlugin(ScrollTrigger);

// Select the `.leads` container to get its dimensions for centering the images
    const leadsContainer = document.querySelector('.leads');
// Select all the images within the `.leads` container
    const leads = document.querySelectorAll('.leads img');
// Loop through each `img` and create an animation
    leads.forEach((lead, index) => {
        gsap.to(lead, {
            x: () => (leadsContainer.offsetWidth / 2) - (lead.offsetWidth / 2) - lead.offsetLeft, // Center horizontally in the `.leads` container
            y: () => leadsContainer.offsetHeight - lead.offsetTop - (lead.offsetHeight / 2), // Move towards the bottom of the `.leads` container
            autoAlpha: 0, // Fade out the image to make it "hide"
            ease: 'none',
            duration: 0.2 + index * 0.2, // Each subsequent image takes slightly longer to complete its animation
            scrollTrigger: {
                trigger: lead,
                start: 'top center',
                toggleActions: 'play none none reverse',
            }
        });
    });
    gsap.utils.toArray('.coins img').forEach((img, index) => {
        gsap.timeline({
            scrollTrigger: {
                trigger: '.funnel',
                start: "bottom bottom", // Adjust the trigger points as needed
                // end: "+=100%", // Adjust the animation length as needed
                // scrub: true,
                toggleActions: "play none none reverse",
                ease: 'none',
            }
        }).from(img, {
             y: -50, // Start from above
             opacity: 0, // Start invisible
             delay: 0.2 + index * 0.1, // Delay each subsequent animation
        });
    });
});