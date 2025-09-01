jQuery(document).ready(function ($) {
  const table = $(".wp-block-table:not(.without-btn)");

  table.each(function () {
    const parentClass = $(this).parent().hasClass("wp-block-gutena-tab");
    if ($(window).width() > 768 || parentClass) {
      $(this).after(
        '<div id="showAllRows" class="show-all-rows wp-block-button is-style-yellow-outline"><span class="circle"></span><a class="wp-block-button__link wp-element-button">expand table</a></div>'
      );
    }
  });

  // Handle click on the button
  $(".show-all-rows").click(function (e) {
    e.preventDefault();

    const isHomePage = $("body").hasClass("home");
    
      $(this).prev(".wp-block-table").each(function () {
          const $table = $(this);
        
          let rowsToShow;
        
          if ($table.hasClass("show-first-three")) {
              rowsToShow = 3; // hard override
          } else if (isHomePage) {
              rowsToShow = $table.hasClass("is-style-pricing-table-2") ? 1 : 3;
          } else {
              rowsToShow = $table.hasClass("is-style-pricing-table-2") ? 3 : 5;
          }
        
          $table.find("tr").each(function (index) {
              if (index >= rowsToShow) {
                  $(this).toggle();
              }
          });
      });
      
    // Change button text
    const button = $(this).find(".wp-element-button");
    if (button.text() === "expand table") {
      button.text("hide");
    } else {
      button.text("expand table");
    }
  });
});
