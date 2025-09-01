jQuery(function ($) {
  $(document).ready(function () {
    const filterPosts = $(".load-more-filters-item__link");
    $(filterPosts).each(function () {
      $(this).on("click", function (e) {
        e.preventDefault();
        $(".load-more-filters-item__link").removeClass("active");
        $(this).addClass("active");

        const catID = $(this).data("category-id");
        const postType = $(this).data("post-type");
        const totalPages = $(this).attr("data-totalpages");
        const currentPage = $(this).attr("data-page");
        const contentTypeId = $(this).attr("data-content-type-id");

        $("#showAllPosts")
          .attr("data-category-id", catID)
          .show()
          .attr("data-page", 1)
          .text("Load more")
          .attr("data-totalpages", totalPages);

        $.ajax({
          type: "post",
          url: "/wp-admin/admin-ajax.php",
          data: {
            action: "filter_case_studies",
            catID: catID,
            paged: currentPage,
            postType: postType,
            contentTypeId: contentTypeId,
          },
          beforeSend: function (xhr) {
            $(".load-more-posts__loader").addClass("loading");
            $("#showAllPosts").hide();
          },
          success: function (response) {
            $(".load-more-posts__loader").removeClass("loading");
            $(".load-more-case-studies__wrapper").empty().html(response);
            if (currentPage == totalPages && catID !== "0") {
              $("#showAllPosts").hide();
            } else {
              $("#showAllPosts").show();
            }
          },
          error: function (error) {
            console.error("Failed to fetch posts. Error:", error);
          },
        });
      });
    });

    /* Load more posts */
    $("#showAllPosts").on("click", function (e) {
      e.preventDefault();
      const button = $(this);
      const buttonText = $(button).text();
      const totalPages = $(button).attr("data-totalpages");
      const contentTypeId = $(button).attr("data-content-type-id");
      const currentCategory = $(button).attr("data-category-id");
      let currentPage = parseInt($(button).attr("data-page"));
      const postType = $(this).data("post-type");

      if (buttonText === "Hide" && currentCategory === "0") {
        $.ajax({
          type: "post",
          url: "/wp-admin/admin-ajax.php",
          data: {
            action: "load_more_case_studies",
            currentCategory: currentCategory,
            paged: 1,
            postType: postType,
            contentTypeId: contentTypeId,
          },
          beforeSend: function (xhr) {
            $(".load-more-posts__loader").addClass("loading");
            $(button).text("Loading...");
          },
          success: function (response) {
            $(".load-more-posts__loader").removeClass("loading");
            $(".load-more-case-studies__wrapper").html(response);
            $(button).text("Load More");
            $(button).attr("data-page", 1);
            $("html, body").animate(
              {
                scrollTop: $(".load-more-case-studies").offset().top - 90,
              },
              100
            );
          },
          error: function (error) {
            console.error("Failed to fetch posts. Error:", error);
          },
        });
        return;
      }

      if (buttonText === "Hide") {
        $.ajax({
          type: "post",
          url: "/wp-admin/admin-ajax.php",
          data: {
            action: "filter_case_studies",
            catID: currentCategory,
            postType: postType,
            contentTypeId: contentTypeId,
            paged: 1,
          },
          beforeSend: function () {
            $(".load-more-posts__loader").addClass("loading");
            $(button).text("Loading...");
          },
          success: function (response) {
            $(".load-more-posts__loader").removeClass("loading");
            $(".load-more-case-studies__wrapper").html(response);
            $(button).attr("data-page", 1).text("Load More");
            // $(button).text("Load More");
            $("html, body").animate(
              {
                scrollTop: $(".load-more-case-studies").offset().top - 90,
              },
              100
            );
          },
          error: function (error) {
            console.error("Failed to fetch posts. Error:", error);
          },
        });
        return;
      }

      currentPage++;
      $(button).attr("data-page", currentPage);

      $.ajax({
        type: "post",
        url: "/wp-admin/admin-ajax.php",
        data: {
          action: "load_more_case_studies",
          currentCategory: currentCategory,
          paged: currentPage,
          postType: postType,
          contentTypeId: contentTypeId,
        },
        beforeSend: function (xhr) {
          $(".load-more-posts__loader").addClass("loading");
          $(button).text("Loading..."); // change the button text, you can also add a preloader image
        },
        success: function (response) {
          $(".load-more-posts__loader").removeClass("loading");
          $(".load-more-case-studies__wrapper").append(response);
          if (currentPage == totalPages) {
            $(button).text("Hide");
          } else {
            $(button).text(buttonText);
          }
        },
        error: function (error) {
          console.error("Failed to fetch posts. Error:", error);
        },
      });
    });
  });
});
