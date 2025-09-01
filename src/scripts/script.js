import "../scss/main.scss";

require("./horizontalLoop");
require("./funnelAnimation");
require("./table");
require("./buttonCircleAnimation");
require("./scrollDownWrapper");
require("./header");
require("./postsFilter");
require("./countdown");
require("./animation-on-scroll");
require("./overlapping-animation");
require("./spincrement");

jQuery(function ($) {
  $(document).ready(function () {
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      direction: "vertical", // vertical, horizontal
      gestureDirection: "vertical", // vertical, horizontal, both
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    if (
      $(".wp-block-kd-fixed-scrollable-block").length &&
      $(window).width() > 1200
    ) {
      const staggerTime = 0.3;
      const itemCount = $(
        ".wp-block-kd-fixed-scrollable-block-item-container"
      ).length;
      const scrollDuration = staggerTime * (itemCount - 1); // Calculate the scroll duration based on the number of items

      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".scrollable-block-container",
          scrub: true,
          pin: ".wp-block-kd-fixed-scrollable-block",
          start: "top top",
          ease: Power3.easy,
          anticipatePin: 1,
          end: () => `+=${scrollDuration * window.innerHeight} - 300px`, // Adjust the end value
        },
      });

      // Animate the first item out
      tl.to(
        ".wp-block-kd-fixed-scrollable-block-item-container:first-of-type",
        {
          y: 0,
          x: 0,
          autoAlpha: 0,
          duration: staggerTime,
          ease: Power4.easy,
        }
      );

      // Animate the middle items in and then out sequentially
      $(".wp-block-kd-fixed-scrollable-block-item-container")
        .not(":first-of-type")
        .not(":last-of-type")
        .each(function (index) {
          tl.fromTo(
            this,
            { y: 0, x: 0, autoAlpha: 0 },
            { y: 0, x: 0, autoAlpha: 1, duration: staggerTime }
          ).to(this, {
            y: 0,
            x: 0,
            autoAlpha: 0,
            duration: staggerTime,
            ease: Power4.easy,
          });
        });

      // Animate the last item in only (no out animation)
      tl.fromTo(
        ".wp-block-kd-fixed-scrollable-block-item-container:last-of-type",
        { y: 0, x: 0, autoAlpha: 0 },
        { y: 0, x: 0, autoAlpha: 1, duration: staggerTime, ease: Power4.easy }
      );
    }

    if (
      $(".is-style-scrollable-logo-gallery").length &&
      $(window).width() > 1200
    ) {
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".is-style-scrollable-logo-gallery",
          delay: 0.5,
        },
      });

      $(".is-style-scrollable-logo-gallery .wp-block-image a").each(function (
        index
      ) {
        $(this).addClass("fancybox");
        $(this).attr("data-fancybox", "preview");
      });

      $(".is-style-scrollable-logo-gallery .wp-block-image").each(function (
        index
      ) {
        let fromProps = {
          y: -50 - index * 10,
          x: -50 - index * 10,
          opacity: 0,
        }; // Default animation properties
        if (index === 0 || index === 2) {
          fromProps = { y: 0, x: 100, opacity: 0 };
        }

        tl.fromTo(this, fromProps, {
          y: 0,
          x: 0,
          opacity: 1,
          duration: 0.3,
          ease: Power1.easeOut,
        });
      });
    }
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    lenis.on("scroll", ScrollTrigger.update);
    requestAnimationFrame(raf);
  });
  // Funnel animation

  Fancybox.bind("[data-fancybox]", {});
  Fancybox.bind("[data-video]", {});

  $("#content > *:not(.card-container)").each(function () {
    gsap.set($(this), { opacity: 0, y: 80 });
    gsap.to($(this), {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power1.out",
      scrollTrigger: {
        trigger: $(this),
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  });

  // Create GSAP timeline with ScrollTrigger
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".wp-block-group.step-1", // Start the sequence when step-1 is visible
      start: "top 80%",
      toggleActions: "play none none none",
    },
  });

  // Add each step to the timeline in exact order
  tl.from(".wp-block-group.step-1", {
    opacity: 0,
    y: 30,
    duration: 0.3,
    ease: "power2.out",
  })
    .from(".wp-block-group.step-2", {
      opacity: 0,
      y: 30,
      duration: 0.3,
      ease: "power2.out",
    })
    .from(".wp-block-group.step-3", {
      opacity: 0,
      y: 30,
      duration: 0.3,
      ease: "power2.out",
    })
    .from(".wp-block-group.step-4", {
      opacity: 0,
      y: 30,
      duration: 0.3,
      ease: "power2.out",
    })
    .from(".wp-block-group.step-5", {
      opacity: 0,
      y: 30,
      duration: 0.3,
      ease: "power2.out",
    })
    .from(".wp-block-group.step-6", {
      opacity: 0,
      y: 30,
      duration: 0.3,
      ease: "power2.out",
    });

  $(".wp-block-media-text__media img").tilt({ scale: 1.01 });

  if ($(".faq-block-item").length > 0) {
    $(".faq-block-item").click(function () {
      $(this).toggleClass("active");
    });
  }

  if ($(".wp-block-media-text__media").length > 0) {
    // Find all <a> tags within the div
    $(".wp-block-media-text__media a").each(function () {
      // Add the 'fancybox item-img' class to each <a> tag found
      $(this).addClass("fancybox item-img test1");
      $(this).append("<span></span>");
      // Set the 'data-fancybox' attribute
      $(this).attr("data-fancybox", "gallery");
    });
  }

  if ($(".is-style-expanded-list").length > 0) {
    $(".is-style-expanded-list").each(function () {
      // Hide all list items beyond the first three in this list
      $(this).find("li:gt(2)").hide();
      // Also hide the following <p> tag if it exists
      const $nextP = $(this).next("p");
      if ($nextP.length) {
        $nextP.hide();
      }

      // Define the button HTML
      const buttonHTML =
        '<div class="wp-block-buttons is-layout-flex wp-block-buttons-is-layout-flex">\n' +
        '<div class="wp-block-button is-style-yellow-outline toggleListButton"><div class="circle" style="top: 3px; left: 242px;"></div><a class="wp-block-button__link wp-element-button">Show more</a></div>\n' +
        "</div>";

      // Append the button after the <p> if it exists, otherwise after the list
      if ($nextP.length) {
        $nextP.after(buttonHTML);
      } else {
        $(this).after(buttonHTML);
      }
    });

    $(".toggleListButton").click(function () {
      // Find the associated list to this button
      let $list = $(this)
        .closest(".wp-block-buttons")
        .prevAll(".is-style-expanded-list")
        .first();
      let $listItems = $list.find("li:gt(2)");
      let $nextP = $list.nextAll("p").first(); // Get the next <p> tag following the list
      $list.toggleClass("is-style-expanded-list-open");

      // Toggle visibility of the list items beyond the third one and the <p> tag
      if ($listItems.is(":hidden")) {
        $listItems.show();
        if ($nextP.length) {
          $nextP.show(); // Show the <p> tag
        }
        $(this).find(".wp-element-button").text("Hide");
      } else {
        $(".wp-block-media-text__media").removeClass("fixed");
        $listItems.hide();
        if ($nextP.length) {
          $nextP.hide(); // Hide the <p> tag
        }
        $(this).find(".wp-element-button").text("Show more");
      }
    });
  }

  $(document).ready(function () {
    const headerHeight = $("header").outerHeight();
    const desktopMinWidth = 1024; // Define the minimum width for desktops

    if ($(window).width() >= desktopMinWidth) {
      $(".wp-block-media-text").each(function () {
        const $block = $(this);
        const $mediaFigure = $block.find(".wp-block-media-text__media");
        $(window).scroll(function () {
          if (
            $block.find(".is-style-expanded-list-open").length > 0 &&
            $block.data("isImageSticky")
          ) {
            const scrollPos = $(window).scrollTop();
            const figureTop = $block.offset().top - headerHeight;
            const blockHeight = $block.outerHeight();
            const figureBottom = figureTop + blockHeight;

            if (scrollPos >= figureTop && scrollPos + 300 < figureBottom) {
              $mediaFigure.addClass("static");
              $mediaFigure.find("img").css({
                top: headerHeight,
              });
            }
          } else {
            $mediaFigure.removeClass("static");
            $mediaFigure.find("img").css({
              top: "auto",
            });
          }
        });
      });
    }

    if ($(".is-style-with-hidden-content-columns").length) {
      $(
        ".is-style-with-hidden-content-columns .wp-block-column .wp-block-button"
      ).on("click", function (e) {
        e.preventDefault();
        const $column = $(this).closest(".wp-block-column");
        $column.toggleClass("mobile-active");

        // Check the current button text and toggle between "Read More" and "Hide"
        var $button = $(this).find(".wp-block-button__link");
        if ($button.text() === "Read More") {
          $button.text("Hide");
        } else {
          $button.text("Read More");
        }
      });
    }
  });

  $(document).ready(function () {
    $(".template_big-first-preview, .template_latest-webinars").each(
      function () {
        const lastFourPosts = $(this).find(".single-post-item").slice(-4);
        lastFourPosts.wrapAll('<div class="samples"></div>');
      }
    );
  });

  $(window).scroll(function () {
    if ($(this).scrollTop() > 20) {
      $("#scrollToTopBtn").fadeIn();
    } else {
      $("#scrollToTopBtn").fadeOut();
    }
  });

  $("#scrollToTopBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
    return false;
  });

  if ($("body").hasClass("single-post") && $(".a2a_kit").length) {
    $(".a2a_button_facebook").html(
      '<img data-pin-nopin="true" alt="Facebook" title="Facebook" src="/wp-content/themes/klikdigital-theme/src/images/svg/icons_only_facebook.svg" width="24" height="24" class="sfcm sfsi_wicon">'
    );
    $(".a2a_button_linkedin").html(
      '<img data-pin-nopin="true" alt="Linkedin" title="Linkedin" src="/wp-content/themes/klikdigital-theme/src/images/svg/icons_only_linkedin.svg" width="24" height="24" class="sfcm sfsi_wicon">'
    );
    $(".a2a_button_x").html(
      '<img data-pin-nopin="true" alt="X" title="X" src="/wp-content/themes/klikdigital-theme/src/images/svg/icons_only_x.svg" width="24" height="24" class="sfcm sfsi_wicon">'
    );
    $(".a2a_button_copy_link").html(
      '<img data-pin-nopin="true" alt="copylink" title="copylink" src="/wp-content/themes/klikdigital-theme/src/images/svg/icons_only_copy_link.svg" width="24" height="24" class="sfcm sfsi_wicon">'
    );
  }

  $(
    'a.wp-block-button__link.wp-element-button[href^="#"], .subscribe-button a'
  ).click(function (e) {
    e.preventDefault();
    const targetId = $(this).attr("href");
    if ($(targetId).length) {
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: $(targetId).offset().top - 100,
          },
          800
        );
    }
  });

  let modal = $("#registerModal");
  $("#registerButton").click(function (e) {
    modal.show();
    $("body").addClass("no-scroll");
  });

  $(".close-modal").click(function (e) {
    modal.hide();
    $("body").removeClass("no-scroll");
  });

  $(window).click(function (event) {
    if ($(event.target).is(modal)) {
      modal.hide();
    }
  });

  // get Website Modal
  let modalGetWebsite = $("#getWebsiteModal");

  $(".getWebsiteButton").on("click touchstart", function (e) {
    e.preventDefault();
    modalGetWebsite.show();
    $("body").addClass("no-scroll");
  });

  $(".close-modal").click(function (e) {
    modalGetWebsite.hide();
    $("body").removeClass("no-scroll");
  });

  $(window).click(function (event) {
    if ($(event.target).is(modalGetWebsite)) {
      modalGetWebsite.hide();
    }
  });
  // get Website Modal

  // get Seo Audit Modal
  let modalGetSeoAudit = $("#getSeoAuditModal");
  $(".getSeoAuditButton").on("click touchstart", function (e) {
    e.preventDefault();
    modalGetSeoAudit.show();
    $("body").addClass("no-scroll");
  });

  $(".close-modal").click(function (e) {
    modalGetSeoAudit.hide();
    $("body").removeClass("no-scroll");
  });

  $(window).click(function (event) {
    if ($(event.target).is(modalGetSeoAudit)) {
      modalGetSeoAudit.hide();
    }
  });
  // get Seo Audit Modal

  $(".countdown-timer").each(function () {
    const $this = $(this);
    $this.countdown({
      year: parseInt($this.data("year")),
      month: parseInt($this.data("month")),
      day: parseInt($this.data("day")),
      hour: parseInt($this.data("hour")),
      minute: parseInt($this.data("minute")),
      second: parseInt($this.data("second")),
    });
  });

  if ($(".tts_play_button").length > 0) {
    $(".tts_play_button").each(function () {
      const $this = $(this);
      $this.before(
        "<p>Don`t have time to read? Just listen the audio of this article</p>"
      );
      $this
        .prev("p")
        .add($this)
        .wrapAll('<div class="kd-blog-post-audio"></div>');
    });
  }

  $(".show-hidden-p").click(function () {
    const $this = $(this);
    const $hiddenContent = $this.siblings(".hidden-p");
    const $buttonLink = $this.find(".wp-block-button__link");
    console.log($buttonLink);
    $hiddenContent.slideToggle(300, function () {
      console.log($hiddenContent.is(":hidden"));
      const newText = $hiddenContent.is(":hidden") ? "load more" : "Hide";
      $buttonLink.html(newText);
    });
  });

  const swiper = new Swiper(".swiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: false,
    slidesPerView: "auto",
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2,
      slideShadows: true,
    },
    autoplay: {
      delay: 3000,
    },
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    on: {
      init: function () {
        updateSlideCounter(this);
      },
      slideChange: function () {
        updateSlideCounter(this);
      },
    },
  });

  function updateSlideCounter(swiper) {
    const current = swiper.realIndex + 1;
    const total = swiper.slides.length;

    $(".swiper-current").text(current);
    $(".swiper-total").text(total);
  }

  //animation word
  let index = 0,
    interval = 1000;

  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const animate = (star) => {
    star.style.setProperty("--star-left", `${rand(-10, 100)}%`);
    star.style.setProperty("--star-top", `${rand(-40, 80)}%`);

    star.style.animation = "none";
    star.offsetHeight;
    star.style.animation = "";
  };

  for (const star of document.getElementsByClassName("magic-star")) {
    setTimeout(() => {
      animate(star);
      setInterval(() => animate(star), 1000);
    }, index++ * (interval / 3));
  }
  //animation word
});
