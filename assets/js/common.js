$(document).ready(function () {
  // Preview standalone hex colors without adding markup to Markdown source.
  document.querySelectorAll("article code").forEach(function (code) {
    const color = code.textContent.trim();
    if (code.closest("pre") || code.children.length || !/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color)) {
      return;
    }
    code.classList.add("inline-color-preview");
    code.style.setProperty("--inline-preview-color", color);
  });

  // add toggle functionality to abstract, award and bibtex buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.award").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".award.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    var getTocActivationLine = function () {
      var navbarHeight = $(".navbar.fixed-top").outerHeight() || 56;
      return navbarHeight + Math.min($(window).height() * 0.3, 180);
    };
    $myNav.empty();
    Toc.init($myNav);
    var updateTocActiveLink = function () {
      var activationLine = getTocActivationLine();
      var activeId = null;

      $myNav.find(".nav-link").each(function () {
        var targetId = $(this).attr("href");
        var target = targetId && document.querySelector(targetId);

        if (target && target.getBoundingClientRect().top <= activationLine) {
          activeId = targetId;
        }
      });

      if (!activeId) {
        activeId = $myNav.find(".nav-link").first().attr("href");
      }

      $myNav.find(".nav-link").removeClass("active");
      $myNav.find('.nav-link[href="' + activeId + '"]').addClass("active");
    };

    updateTocActiveLink();
    $(window).on("load scroll resize", updateTocActiveLink);
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
