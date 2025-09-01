jQuery(function ($) {
  $(document).ready(function () {
    const filterPosts = $(".load-more-filters-item__link");
    $(filterPosts).each(function () {
      $(this).on("click", function (e) {
        e.preventDefault();
        $(".load-more-filters-item").removeClass("active");
        $(this).parent(".load-more-filters-item").addClass("active");

        const catID = $(this).data("category-id");
        const catName = $(this).data("cat-name");
        const postType = $(this).data("post-type");
        const totalPages = $(this).attr("data-totalpages");
        const currentPage = $(this).attr("data-page");

        $("#currentCat").text(catName ? catName : "");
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
            action: "filter_posts",
            catID: catID,
            paged: currentPage,
            postType: postType,
          },
          beforeSend: function (xhr) {
            $(".load-more-posts__loader").addClass("loading");
            $("#showAllPosts").hide();
          },
          success: function (response) {
            $(".load-more-posts__loader").removeClass("loading");
            $(".load-more-posts__wrapper-posts").empty().html(response);
            // console.log(response);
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
      const currentCategory = $(button).attr("data-category-id");
      let currentPage = $(button).attr("data-page");
      const postType = $(this).data("post-type");
      const postsWrapper = $(
        `.load-more-posts__wrapper-posts[data-post-type="${postType}"]`
      );
      const pinnedIDs = postsWrapper.attr("data-pinned-ids");

      currentPage++;
      $(button).attr("data-page", currentPage);

      let ajaxData = {
        action: "load_more_posts",
        currentCategory: currentCategory,
        paged: currentPage,
        postType: postType,
      };

      if (pinnedIDs) {
        ajaxData.pinned_ids = pinnedIDs;
      }

      $.ajax({
        type: "post",
        url: "/wp-admin/admin-ajax.php",
        data: ajaxData,
        beforeSend: function (xhr) {
          $(button).text("Loading..."); // change the button text, you can also add a preloader image
        },
        success: function (response) {
          $(".load-more-posts__wrapper-posts").append(response);
          if (currentPage == totalPages) {
            $(button).hide();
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
