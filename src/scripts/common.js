jQuery(function ($) {
  $(document).ready(function () {
    initMarquee();

    $(".show-hidden-p").click(function () {
      const $this = $(this);
      const $hiddenContent = $this.siblings(".hidden-p");
      const $buttonLink = $this.find(".wp-block-button__link");
      const isGutenbergButton = $buttonLink.length > 0;
      const showText =
        isGutenbergButton ||
        $hiddenContent.parent().hasClass("speaker-card__description")
          ? "Read more"
          : "Learn more";
      const hideText =
        $this.closest(".wp-block-klik-expanded-text").length > 0
          ? $this.closest(".wp-block-klik-expanded-text").data("hidebtntitle")
          : "Hide info";

      $hiddenContent.slideToggle(300, function () {
        const newText = $hiddenContent.is(":hidden") ? showText : hideText;
        if (isGutenbergButton) {
          $buttonLink.html(newText);
        } else {
          $this.html(newText);
        }
      });

      return false;
    });

    $(".slider").on("beforeChange", function () {
      $(".hidden-p").slideUp(300);

      $(".show-hidden-p").each(function () {
        const $this = $(this);
        const $buttonLink = $this.find(".wp-block-button__link");
        if ($buttonLink.length > 0) {
          $buttonLink.html("Read more");
        } else {
          $this.html("Read more");
        }
      });
    });

    $("#homePageBtn").click(function () {
      $("#footer .modal").addClass("showed");
    });

    $(window).scroll(function () {
      let ScrollTop = parseInt($(window).scrollTop());

      if (ScrollTop > 43) {
        $("#header .header-section-wrapper").addClass("fixed");
      } else {
        $("#header .header-section-wrapper").removeClass("fixed");
      }
    });
    //# Picnic Modal
    let modalJoinUsButton = $("#joinUsButton");
    $(".joinUsButton").click(function (e) {
      modalJoinUsButton.show();
      $("body").addClass("picnic-modal-no-scroll");
    });

    $(".picnic-close-modal").click(function (e) {
      modalJoinUsButton.hide();
      $("body").removeClass("picnic-modal-no-scroll");
    });

    $(window).click(function (event) {
      if ($(event.target).is(modalJoinUsButton)) {
        modalJoinUsButton.hide();
      }
    });

    //# Picnic Modal Thanks
    const wpcf7Elm = document.querySelector("#wpcf7-f22026513-o1");
    const popupThanks = document.querySelector(".picnic-modal-thanks");

    if (wpcf7Elm) {
      wpcf7Elm.addEventListener(
        "wpcf7mailsent",

        (event) => {
          popupThanks.style.display = "block";

          modalJoinUsButton.hide();

          const form = event.target;
          form.reset();
        },
        false
      );
    }

    let modalPicnicThanks = $(".picnic-modal-thanks");
    $(".picnic-close-modal-thanks").click(function (e) {
      modalPicnicThanks.hide();
    });
    $(window).click(function (event) {
      if ($(event.target).is(modalPicnicThanks)) {
        modalPicnicThanks.hide();
      }
    });
    //# Picnic Modal
  });

  function initMarquee() {
    jQuery(".running-line-wrapper").marquee({
      line: ".running-line",
      animSpeed: 150,
      pauseOnHover: false,
    });

    jQuery(".running-line-wrapper.reverse").marquee({
      direction: "right",
      line: ".running-line",
      animSpeed: 150,
      pauseOnHover: false,
    });
  }

  //Cutting Edge scroll
  $(".cutting-edge-btn-scroll").on("click", function () {
    if ($(window).width() <= 768) {
      $("html, body").animate(
        {
          scrollTop: $("#mobileCuttingEdgeForm").offset().top - 180,
        },
        500
      );
    } else {
      $("html, body").animate({ scrollTop: 0 }, 500);
    }
  });

  if ($('.tts_play_button').length > 0) {
    $('.tts_play_button').each(function() {
      const $this = $(this);
      $this.before('<h4>Don`t have time to read? Just listen the audio of this article</h4>');
      $this.prev('h4').add($this).wrapAll('<div class="ks-blog-post-audio"></div>');
    });
  }
});

jQuery(function ($) {
  const headerHeight = $("header").outerHeight();

  function scrollToAnchor(anchor) {
    if ($(anchor).length) {
      $("html, body").animate(
        {
          scrollTop: $(anchor).offset().top - headerHeight - 50,
        },
        1000
      );
    }
  }

  if (window.location.hash) {
    scrollToAnchor(window.location.hash);
  }

  $('a[href*="#"]').on("click", function (e) {
    var target = $(this).attr("href");
    if (target.startsWith("#")) {
      e.preventDefault();
      scrollToAnchor(target);
    }
  });
});