/**
 * PixWorx — Image Enhancer & Upscaler
 * Sharpening, denoising, and upscaling.
 * Structured for easy ML model swap-in later.
 */
(function () {
  "use strict";

  var originalFile = null;
  var originalObjectURL = null;
  var enhancedBlob = null;
  var enhancedURL = null;
  var scale = 2;

  function fmtSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  /* ---- Image Processing ---- */

  /* Sharpen using unsharp mask technique */
  function sharpenCanvas(ctx, w, h) {
    var imgData = ctx.getImageData(0, 0, w, h);
    var d = imgData.data;
    var copy = new Uint8ClampedArray(d);
    /* 3x3 sharpen kernel (center = 5, neighbors = -1) applied to each channel */
    for (var y = 1; y < h - 1; y++) {
      for (var x = 1; x < w - 1; x++) {
        var idx = (y * w + x) * 4;
        for (var c = 0; c < 3; c++) {
          var val =
            copy[((y - 1) * w + (x - 1)) * 4 + c] * -1 +
            copy[((y - 1) * w + x) * 4 + c] * -1 +
            copy[((y - 1) * w + (x + 1)) * 4 + c] * -1 +
            copy[(y * w + (x - 1)) * 4 + c] * -1 +
            copy[(y * w + x) * 4 + c] * 5 +
            copy[(y * w + (x + 1)) * 4 + c] * -1 +
            copy[((y + 1) * w + (x - 1)) * 4 + c] * -1 +
            copy[((y + 1) * w + x) * 4 + c] * -1 +
            copy[((y + 1) * w + (x + 1)) * 4 + c] * -1;
          d[idx + c] = val < 0 ? 0 : val > 255 ? 255 : val;
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  /* Denoise using box blur (3x3 average) */
  function denoiseCanvas(ctx, w, h) {
    var imgData = ctx.getImageData(0, 0, w, h);
    var d = imgData.data;
    var copy = new Uint8ClampedArray(d);
    for (var y = 1; y < h - 1; y++) {
      for (var x = 1; x < w - 1; x++) {
        var idx = (y * w + x) * 4;
        for (var c = 0; c < 3; c++) {
          var sum = 0;
          for (var dy = -1; dy <= 1; dy++) {
            for (var dx = -1; dx <= 1; dx++) {
              sum += copy[((y + dy) * w + (x + dx)) * 4 + c];
            }
          }
          d[idx + c] = Math.round(sum / 9);
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  /* Enhance: upscale + optional sharpen + optional denoise */
  function enhanceImage(img, scaleFactor, doSharpen, doDenoise) {
    var ow = img.naturalWidth || img.width;
    var oh = img.naturalHeight || img.height;
    var nw = ow * scaleFactor;
    var nh = oh * scaleFactor;

    var c = document.createElement("canvas");
    c.width = nw;
    c.height = nh;
    var ctx = c.getContext("2d");

    /* Use high-quality interpolation */
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, nw, nh);

    if (doDenoise) denoiseCanvas(ctx, nw, nh);
    if (doSharpen) sharpenCanvas(ctx, nw, nh);

    return new Promise(function (resolve) {
      c.toBlob(function (blob) {
        resolve({ blob: blob, width: nw, height: nh });
      }, "image/png");
    });
  }

  /* ---- Comparison Slider ---- */
  function initSlider() {
    var container = document.getElementById("comparison-container");
    var slider = document.getElementById("comparison-slider");
    var before = document.getElementById("comparison-before");
    var isDragging = false;

    function setPosition(pct) {
      pct = Math.max(0, Math.min(100, pct));
      slider.style.left = pct + "%";
      before.style.width = pct + "%";
    }

    function getPercent(e) {
      var rect = container.getBoundingClientRect();
      var clientX = e.touches ? e.touches[0].clientX : e.clientX;
      return ((clientX - rect.left) / rect.width) * 100;
    }

    slider.addEventListener("mousedown", function (e) {
      isDragging = true;
      e.preventDefault();
    });
    slider.addEventListener(
      "touchstart",
      function () {
        isDragging = true;
      },
      { passive: true },
    );
    document.addEventListener("mousemove", function (e) {
      if (isDragging) setPosition(getPercent(e));
    });
    document.addEventListener(
      "touchmove",
      function (e) {
        if (isDragging) setPosition(getPercent(e));
      },
      { passive: true },
    );
    document.addEventListener("mouseup", function () {
      isDragging = false;
    });
    document.addEventListener("touchend", function () {
      isDragging = false;
    });

    setPosition(50);
  }

  /* ---- Init ---- */
  document.addEventListener("DOMContentLoaded", function () {
    /* Processing overlay */
    var overlay = document.createElement("div");
    overlay.className = "processing-overlay";
    overlay.id = "processing-overlay";
    overlay.innerHTML =
      '<div class="processing-card"><div class="spinner spinner-lg"></div><p data-i18n="enhancer.processing">' +
      PixI18n.t("enhancer.processing") +
      "</p></div>";
    document.body.appendChild(overlay);

    /* Upload */
    PixUpload.create(document.getElementById("upload-zone-container"), {
      multiple: false,
      accept: "image/*",
      maxSizeMB: 50,
      onFiles: function (files) {
        if (files.length === 0) return;
        originalFile = files[0];
        if (originalObjectURL) URL.revokeObjectURL(originalObjectURL);
        originalObjectURL = URL.createObjectURL(originalFile);
        document.getElementById("enhancer-options").style.display = "block";
        document.querySelector(
          "#upload-zone-container .upload-zone",
        ).style.display = "none";
        PixAnimations.showToast(
          PixI18n.t("toast.filesAdded", { count: 1 }),
          "success",
        );
      },
    });

    /* Scale buttons */
    document.querySelectorAll(".scale-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".scale-btn").forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-checked", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-checked", "true");
        scale = parseInt(btn.getAttribute("data-scale"), 10);
      });
    });

    /* Enhance button */
    document
      .getElementById("enhance-btn")
      .addEventListener("click", function () {
        if (!originalFile) {
          PixAnimations.showToast(PixI18n.t("error.noFiles"), "error");
          return;
        }
        var overlay2 = document.getElementById("processing-overlay");
        overlay2.classList.add("active");

        var doSharpen = document.getElementById("opt-sharpen").checked;
        var doDenoise = document.getElementById("opt-denoise").checked;

        var img = new Image();
        img.onload = function () {
          enhanceImage(img, scale, doSharpen, doDenoise)
            .then(function (result) {
              overlay2.classList.remove("active");
              enhancedBlob = result.blob;
              if (enhancedURL) URL.revokeObjectURL(enhancedURL);
              enhancedURL = URL.createObjectURL(enhancedBlob);
              showResult(img, result);
            })
            .catch(function () {
              overlay2.classList.remove("active");
              PixAnimations.showToast(PixI18n.t("error.enhancement"), "error");
            });
        };
        img.onerror = function () {
          overlay2.classList.remove("active");
          PixAnimations.showToast(PixI18n.t("error.enhancement"), "error");
        };
        img.src = originalObjectURL;
      });

    /* Download */
    document
      .getElementById("result-download")
      .addEventListener("click", function (e) {
        /* The <a> tag handles download via href */
      });

    /* Reset */
    document
      .getElementById("result-reset")
      .addEventListener("click", function () {
        if (originalObjectURL) URL.revokeObjectURL(originalObjectURL);
        if (enhancedURL) URL.revokeObjectURL(enhancedURL);
        originalFile = null;
        originalObjectURL = null;
        enhancedBlob = null;
        enhancedURL = null;
        document.getElementById("result-section").style.display = "none";
        document.getElementById("enhancer-options").style.display = "none";
        document.querySelector(
          "#upload-zone-container .upload-zone",
        ).style.display = "";
      });

    function showResult(originalImg, result) {
      document.getElementById("enhancer-options").style.display = "none";
      var sec = document.getElementById("result-section");
      sec.style.display = "block";

      /* Set images */
      document.getElementById("img-before").src = originalObjectURL;
      document.getElementById("img-after").src = enhancedURL;

      /* Size info */
      var sizeInfo = document.getElementById("result-size-info");
      sizeInfo.innerHTML =
        '<span class="size-badge">' +
        PixI18n.t("converter.size.before") +
        " " +
        originalImg.naturalWidth +
        "×" +
        originalImg.naturalHeight +
        "</span> " +
        '<span class="size-badge">' +
        PixI18n.t("converter.size.after") +
        " " +
        result.width +
        "×" +
        result.height +
        " (" +
        fmtSize(result.blob.size) +
        ")</span>";

      /* Download link */
      var dlBtn = document.getElementById("result-download");
      dlBtn.href = enhancedURL;
      dlBtn.download =
        originalFile.name.replace(/\.[^.]+$/, "") + "_enhanced.png";

      initSlider();
    }
  });
})();
