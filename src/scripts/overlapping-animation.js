jQuery(document).ready(function($) {
	if (window.matchMedia("(min-width: 768px)").matches) {
		const cards = gsap.utils.toArray(".card-item");
		const spacer = 30;
		const minScale = 0.8;
		
		const distributor = gsap.utils.distribute({
			base: minScale,
			amount: 0.2
		});
		
		cards.forEach((card, index) => {
			const scaleVal = distributor(index, cards[index], cards);
			
			const tween = gsap.to(card, {
				scrollTrigger: {
					trigger: card,
					start: `top top`,
					scrub: true,
					markers: false,
					invalidateOnRefresh: true
				},
				ease: "none",
				scale: scaleVal
			});
			
			ScrollTrigger.create({
				trigger: card,
				endTrigger: ".card-stack",
				end: `bottom top+=${400 + cards.length * spacer}`,
				pin: true,
				pinSpacing: false,
				markers: false,
				id: "pin",
				invalidateOnRefresh: true
			});
		});
	}
});
