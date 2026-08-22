/**
 * PixWorx — Images to PDF
 * Drag-and-drop reordering, client-side PDF generation via jsPDF.
 */
(function () {
  "use strict";

  var images = []; /* { file, objectURL, img, width, height } */
  var pdfBlob = null;
  var pdfURL = null;
  var dragSrcIndex = null;

  function fmtSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  /* Load image and get dimensions */
  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        resolve({
          file: file,
          objectURL: url,
          img: img,
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Failed to load image"));
      };
      img.src = url;
    });
  }

  /* Render thumbnails grid */
  function renderGrid() {
    var grid = document.getElementById("pdf-grid");
    grid.innerHTML = "";
    images.forEach(function (item, idx) {
      var el = document.createElement("div");
      el.className = "pdf-thumb";
      el.draggable = true;
      el.setAttribute("data-index", idx);
      el.innerHTML =
        '<img src="' +
        item.objectURL +
        '" alt="' +
        item.file.name +
        '" loading="lazy">' +
        '<span class="pdf-thumb-number">' +
        (idx + 1) +
        "</span>" +
        '<button class="pdf-thumb-remove" aria-label="' +
        PixI18n.t("pdf.remove") +
        '" data-rm="' +
        idx +
        '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        "</button>";
      grid.appendChild(el);
    });

    /* Remove buttons */
    grid.querySelectorAll(".pdf-thumb-remove").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var i = parseInt(btn.getAttribute("data-rm"), 10);
        URL.revokeObjectURL(images[i].objectURL);
        images.splice(i, 1);
        renderGrid();
        PixAnimations.showToast(PixI18n.t("toast.fileRemoved"), "info");
        if (images.length === 0) {
          document.getElementById("pdf-workspace").style.display = "none";
        }
      });
    });

    /* Drag and drop reorder */
    grid.querySelectorAll(".pdf-thumb").forEach(function (el) {
      el.addEventListener("dragstart", function (e) {
        dragSrcIndex = parseInt(el.getAttribute("data-index"), 10);
        el.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", dragSrcIndex);
      });
      el.addEventListener("dragend", function () {
        el.classList.remove("dragging");
        grid.querySelectorAll(".pdf-thumb").forEach(function (t) {
          t.classList.remove("drag-over");
        });
      });
      el.addEventListener("dragover", function (e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        el.classList.add("drag-over");
      });
      el.addEventListener("dragleave", function () {
        el.classList.remove("drag-over");
      });
      el.addEventListener("drop", function (e) {
        e.preventDefault();
        el.classList.remove("drag-over");
        var fromIdx = dragSrcIndex;
        var toIdx = parseInt(el.getAttribute("data-index"), 10);
        if (fromIdx === null || fromIdx === toIdx) return;
        var moved = images.splice(fromIdx, 1)[0];
        images.splice(toIdx, 0, moved);
        dragSrcIndex = null;
        renderGrid();
      });

      /* Touch-based reorder (simplified: long-press to pick up) */
      var longPressTimer = null;
      var touchStartIdx = null;
      el.addEventListener(
        "touchstart",
        function (e) {
          touchStartIdx = parseInt(el.getAttribute("data-index"), 10);
          longPressTimer = setTimeout(function () {
            el.classList.add("dragging");
            dragSrcIndex = touchStartIdx;
          }, 400);
        },
        { passive: true },
      );
      el.addEventListener("touchend", function (e) {
        clearTimeout(longPressTimer);
        el.classList.remove("dragging");
        if (dragSrcIndex !== null) {
          /* Find which thumb the touch ended on */
          var touch = e.changedTouches[0];
          var target = document.elementFromPoint(touch.clientX, touch.clientY);
          var targetThumb = target ? target.closest(".pdf-thumb") : null;
          if (targetThumb) {
            var toIdx2 = parseInt(targetThumb.getAttribute("data-index"), 10);
            if (dragSrcIndex !== toIdx2) {
              var moved2 = images.splice(dragSrcIndex, 1)[0];
              images.splice(toIdx2, 0, moved2);
              renderGrid();
            }
          }
          dragSrcIndex = null;
        }
      });
      el.addEventListener(
        "touchmove",
        function () {
          clearTimeout(longPressTimer);
        },
        { passive: true },
      );
    });
  }

  /* Generate PDF using jsPDF */
  function generatePDF() {
    if (images.length === 0) {
      PixAnimations.showToast(PixI18n.t("error.noFiles"), "error");
      return;
    }

    var overlay = document.getElementById("processing-overlay");
    overlay.classList.add("active");

    try {
      var jsPDF = window.jspdf ? window.jspdf.jsPDF : window.jsPDF || null;
      if (!jsPDF) {
        overlay.classList.remove("active");
        PixAnimations.showToast(PixI18n.t("error.pdf"), "error");
        return;
      }

      var doc = null;
      var chain = Promise.resolve();

      images.forEach(function (item, idx) {
        chain = chain.then(function () {
          return new Promise(function (resolve) {
            var c = document.createElement("canvas");
            c.width = item.width;
            c.height = item.height;
            var ctx = c.getContext("2d");
            ctx.drawImage(item.img, 0, 0);
            /* Convert to JPEG data URL for embedding */
            var dataURL = c.toDataURL("image/jpeg", 0.92);

            /* Calculate PDF page size to fit the image proportionally */
            var imgW = item.width;
            var imgH = item.height;
            /* Use A4-ish proportions: fit within 210x297mm with margins */
            var marginMM = 10;
            var maxW = 210 - marginMM * 2;
            var maxH = 297 - marginMM * 2;
            var ratio = Math.min(maxW / imgW, maxH / imgH);
            var pdfW = imgW * ratio;
            var pdfH = imgH * ratio;
            /* Center on page */
            var offsetX = (210 - pdfW) / 2;
            var offsetY = (297 - pdfH) / 2;

            if (idx === 0) {
              doc = new jsPDF({
                orientation: pdfW > pdfH ? "landscape" : "portrait",
                unit: "mm",
                format: "a4",
              });
            } else {
              doc.addPage([210, 297], pdfW > pdfH ? "landscape" : "portrait");
            }
            doc.addImage(dataURL, "JPEG", offsetX, offsetY, pdfW, pdfH);
            resolve();
          });
        });
      });

      chain
        .then(function () {
          pdfBlob = doc.output("blob");
          if (pdfURL) URL.revokeObjectURL(pdfURL);
          pdfURL = URL.createObjectURL(pdfBlob);

          overlay.classList.remove("active");
          document.getElementById("pdf-workspace").style.display = "none";
          document.querySelector(
            "#upload-zone-container .upload-zone",
          ).style.display = "none";
          var sec = document.getElementById("result-section");
          sec.style.display = "block";
          document.getElementById("pdf-page-info").textContent =
            images.length +
            " " +
            PixI18n.t("pdf.pageCount") +
            " · " +
            fmtSize(pdfBlob.size);
          var dlBtn = document.getElementById("result-download");
          dlBtn.href = pdfURL;
          dlBtn.download = "pixworx_document.pdf";
        })
        .catch(function () {
          overlay.classList.remove("active");
          PixAnimations.showToast(PixI18n.t("error.pdf"), "error");
        });
    } catch (err) {
      overlay.classList.remove("active");
      PixAnimations.showToast(PixI18n.t("error.pdf"), "error");
    }
  }

  /* Reset */
  function doReset() {
    images.forEach(function (i) {
      URL.revokeObjectURL(i.objectURL);
    });
    if (pdfURL) URL.revokeObjectURL(pdfURL);
    images = [];
    pdfBlob = null;
    pdfURL = null;
    document.getElementById("result-section").style.display = "none";
    document.getElementById("pdf-workspace").style.display = "none";
    document.querySelector(
      "#upload-zone-container .upload-zone",
    ).style.display = "";
  }

  /* Init */
  document.addEventListener("DOMContentLoaded", function () {
    /* Processing overlay */
    var overlay = document.createElement("div");
    overlay.className = "processing-overlay";
    overlay.id = "processing-overlay";
    overlay.innerHTML =
      '<div class="processing-card"><div class="spinner spinner-lg"></div><p data-i18n="pdf.processing">' +
      PixI18n.t("pdf.processing") +
      "</p></div>";
    document.body.appendChild(overlay);

    /* Upload */
    PixUpload.create(document.getElementById("upload-zone-container"), {
      multiple: true,
      accept: "image/*",
      maxSizeMB: 50,
      onFiles: function (files) {
        var chain = Promise.resolve();
        var newItems = [];
        files.forEach(function (f) {
          chain = chain.then(function () {
            return loadImage(f)
              .then(function (item) {
                images.push(item);
                newItems.push(item);
              })
              .catch(function () {
                /* skip bad files */
              });
          });
        });
        chain.then(function () {
          if (newItems.length > 0) {
            renderGrid();
            document.getElementById("pdf-workspace").style.display = "block";
            document.querySelector(
              "#upload-zone-container .upload-zone",
            ).style.display = "none";
            PixAnimations.showToast(
              PixI18n.t("toast.filesAdded", { count: newItems.length }),
              "success",
            );
          }
        });
      },
    });

    /* Generate */
    document
      .getElementById("generate-btn")
      .addEventListener("click", generatePDF);

    /* Reset */
    document.getElementById("result-reset").addEventListener("click", doReset);
  });
})();
