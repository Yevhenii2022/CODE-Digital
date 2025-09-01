!(function (t) {
  t.extend(t.easing, {
    spincrementEasing: function (t, a, e, n, r) {
      return a === r ? e + n : n * (-Math.pow(2, (-10 * a) / r) + 1) + e;
    },
  });

  t.fn.spincrement = function (a) {
    function formatNumber(value, decimalPlaces) {
      value = value.toFixed(decimalPlaces);
      if (decimalPlaces > 0 && r.decimalPoint !== ".") {
        value = value.replace(".", r.decimalPoint);
      }

      if (r.thousandSeparator && r.thousandSeparator !== r.decimalPoint) {
        while (thousandsRegex.test(value)) {
          value = value.replace(
            thousandsRegex,
            "$1" + r.thousandSeparator + "$2"
          );
        }
      }
      return value;
    }

    const defaults = {
      from: 0,
      to: null,
      decimalPlaces: null,
      decimalPoint: ",",
      thousandSeparator: " ",
      duration: 1500,
      leeway: 50,
      easing: "spincrementEasing",
      fade: true,
      complete: null,
    };

    const r = t.extend(defaults, a);
    const thousandsRegex = new RegExp(/^(-?[0-9]+)([0-9]{3})/);

    return this.each(function () {
      const el = t(this);
      let from = r.from;

      if (el.attr("data-from")) {
        const cleanedFrom = el
          .attr("data-from")
          .replace(/^[^\d-]+/, "")
          .replace(new RegExp(r.thousandSeparator, "g"), "")
          .replace(r.decimalPoint, ".");
        from = parseFloat(cleanedFrom);
      }

      let to;
      if (el.attr("data-to")) {
        const cleanedTo = el
          .attr("data-to")
          .replace(/^[^\d-]+/, "")
          .replace(new RegExp(r.thousandSeparator, "g"), "")
          .replace(r.decimalPoint, ".");
        to = parseFloat(cleanedTo);
      } else if (r.to !== null) {
        to = r.to;
      } else {
        const cleanedText = el
          .text()
          .replace(/^[^\d-]+/, "")
          .replace(new RegExp(r.thousandSeparator, "g"), "")
          .replace(r.decimalPoint, ".");
        to = parseFloat(cleanedText);
      }

      let duration = r.duration;
      if (r.leeway) {
        duration += Math.round(
          (r.duration * (2 * Math.random() - 1) * r.leeway) / 100
        );
      }

      let decimalPlaces;
      if (el.attr("data-dp")) {
        decimalPlaces = parseInt(el.attr("data-dp"), 10);
      } else if (r.decimalPlaces !== null) {
        decimalPlaces = r.decimalPlaces;
      } else {
        const dpIndex = el.text().indexOf(r.decimalPoint);
        decimalPlaces = dpIndex > -1 ? el.text().length - (dpIndex + 1) : 0;
      }

      const suffixMatch = el.text().match(/[^\d\.,\s]+$/);
      const prefixMatch = el.text().match(/^[^\d-]+/);
      const suffix = suffixMatch ? suffixMatch[0] : "";
      const prefix = prefixMatch ? prefixMatch[0] : "";

      el.css("counter", from);
      if (r.fade) el.css("opacity", 0);

      el.animate(
        { counter: to, opacity: 1 },
        {
          easing: r.easing,
          duration: duration,
          step: function (now) {
            el.html(prefix + formatNumber(now * to, decimalPlaces) + suffix);
          },
          complete: function () {
            el.css("counter", null);
            el.html(prefix + formatNumber(to, decimalPlaces) + suffix);
            if (r.complete) r.complete(el);
          },
        }
      );
    });
  };
})(jQuery);

jQuery(window).on("scroll load resize", function () {
  jQuery(".number").each(function () {
    const $this = jQuery(this);
    if ($this.hasClass("spincrement-animated")) return;

    const w_top = jQuery(window).scrollTop();
    const w_height = jQuery(window).height();
    const e_top = $this.offset().top;
    const e_height = $this.outerHeight();

    if (w_top + w_height >= e_top + e_height / 2) {
      $this.addClass("spincrement-animated");
      $this.css("opacity", "1");
      $this.spincrement({
        thousandSeparator: " ",
        decimalPoint: ",",
        duration: 1500,
      });
    }
  });
});
