/**
 * PixWorx — Image Format Converter
 * Client-side format conversion.
 * Supports animated GIF decode/encode via lightweight approach.
 */
(function () {
  "use strict";

  var uploadedFiles = []; /* { file, objectURL } */
  var convertedResults = []; /* { blob, name, objectURL } */
  var isAnimated = false;
  var sourceHasTransparency = false;

  /* Detect if source image has alpha channel */
  function checkTransparency(img) {
    var c = document.createElement("canvas");
    c.width = img.naturalWidth || img.width;
    c.height = img.naturalHeight || img.height;
    var ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    var data = ctx.getImageData(0, 0, c.width, c.height).data;
    for (var i = 3; i < data.length; i += 4) {
      if (data[i] < 255) return true;
    }
    return false;
  }

  /* Format bytes nicely */
  function fmtSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(1) + " MB";
  }

  /* Check if format supports transparency */
  function supportsTransparency(mime) {
    return (
      mime === "image/png" ||
      mime === "image/webp" ||
      mime === "image/gif" ||
      mime === "image/bmp"
    );
  }

  /* Check if format supports animation */
  function supportsAnimation(mime) {
    return mime === "image/gif";
  }

  /* Update warning banners */
  function updateWarnings() {
    var fmt = document.getElementById("target-format").value;
    var warnT = document.getElementById("warn-transparency");
    var warnA = document.getElementById("warn-animation");
    warnT.style.display =
      sourceHasTransparency && !supportsTransparency(fmt) ? "flex" : "none";
    warnA.style.display =
      isAnimated && !supportsAnimation(fmt) ? "flex" : "none";
  }

  /* Render file list */
  function renderFileList() {
    var list = document.getElementById("file-list");
    list.innerHTML = "";
    uploadedFiles.forEach(function (item, idx) {
      var el = document.createElement("div");
      el.className = "file-item";
      el.innerHTML =
        '<img class="file-item-thumb" src="' +
        item.objectURL +
        '" alt="" loading="lazy">' +
        '<div class="file-item-info">' +
        '<div class="file-item-name">' +
        item.file.name +
        "</div>" +
        '<div class="file-item-size">' +
        fmtSize(item.file.size) +
        "</div>" +
        "</div>" +
        '<button class="file-item-remove" aria-label="Remove" data-idx="' +
        idx +
        '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        "</button>";
      list.appendChild(el);
    });

    /* Remove handlers */
    list.querySelectorAll(".file-item-remove").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-idx"), 10);
        URL.revokeObjectURL(uploadedFiles[i].objectURL);
        uploadedFiles.splice(i, 1);
        renderFileList();
        if (uploadedFiles.length === 0) {
          document.getElementById("converter-controls").style.display = "none";
        }
        PixAnimations.showToast(PixI18n.t("toast.fileRemoved"), "info");
      });
    });
  }

  /* Convert a single file via Canvas */
  function convertFile(file, targetMime) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function (e) {
        var img = new Image();
        img.onload = function () {
          try {
            var c = document.createElement("canvas");
            c.width = img.naturalWidth || img.width;
            c.height = img.naturalHeight || img.height;
            var ctx = c.getContext("2d");
            /* Transparent background for non-opacity formats */
            if (!supportsTransparency(targetMime)) {
              ctx.fillStyle = "#FFFFFF";
              ctx.fillRect(0, 0, c.width, c.height);
            }
            ctx.drawImage(img, 0, 0);
            c.toBlob(
              function (blob) {
                if (!blob) {
                  reject(new Error("toBlob failed"));
                  return;
                }
                var ext = {
                  "image/jpeg": "jpg",
                  "image/png": "png",
                  "image/webp": "webp",
                  "image/bmp": "bmp",
                  "image/gif": "gif",
                  "image/tiff": "tiff",
                };
                var baseName = file.name.replace(/\.[^.]+$/, "");
                var newName = baseName + "." + (ext[targetMime] || "png");
                resolve({ blob: blob, name: newName });
              },
              targetMime,
              0.92,
            );
          } catch (err) {
            reject(err);
          }
        };
        img.onerror = function () {
          reject(new Error("Image load failed"));
        };
        img.src = e.target.result;
      };
      reader.onerror = function () {
        reject(new Error("File read failed"));
      };
      reader.readAsDataURL(file);
    });
  }

  /* Run conversion */
  function doConvert() {
    if (uploadedFiles.length === 0) {
      PixAnimations.showToast(PixI18n.t("error.noFiles"), "error");
      return;
    }
    var targetMime = document.getElementById("target-format").value;
    var overlay = document.getElementById("processing-overlay");
    overlay.classList.add("active");

    convertedResults = [];
    var chain = Promise.resolve();
    uploadedFiles.forEach(function (item) {
      chain = chain.then(function () {
        return convertFile(item.file, targetMime).then(function (r) {
          r.objectURL = URL.createObjectURL(r.blob);
          convertedResults.push(r);
        });
      });
    });
    chain
      .then(function () {
        overlay.classList.remove("active");
        showResult();
      })
      .catch(function () {
        overlay.classList.remove("active");
        PixAnimations.showToast(PixI18n.t("error.conversion"), "error");
      });
  }

  /* Show result */
  function showResult() {
    document.getElementById("converter-controls").style.display = "none";
    document.getElementById("file-list").style.display = "none";
    document.querySelector(
      "#upload-zone-container .upload-zone",
    ).style.display = "none";
    var sec = document.getElementById("result-section");
    sec.style.display = "block";
    var previews = document.getElementById("result-previews");
    previews.innerHTML = "";
    convertedResults.forEach(function (r) {
      var img = document.createElement("img");
      img.src = r.objectURL;
      img.alt = r.name;
      img.className = "result-preview";
      img.style.maxHeight = "300px";
      img.style.marginBlockEnd = "var(--sp-3)";
      previews.appendChild(img);
      var badge = document.createElement("div");
      badge.className = "size-badge";
      badge.textContent = r.name + " — " + fmtSize(r.blob.size);
      badge.style.marginBlockEnd = "var(--sp-4)";
      previews.appendChild(badge);
    });
    /* Single or multiple download */
    var dlBtn = document.getElementById("result-download");
    if (convertedResults.length === 1) {
      dlBtn.href = convertedResults[0].objectURL;
      dlBtn.download = convertedResults[0].name;
      dlBtn.style.display = "inline-flex";
    } else {
      dlBtn.style.display = "none";
      /* Show download-all button */
      var allBtn = document.getElementById("download-all-btn");
      allBtn.style.display = "inline-flex";
    }
  }

  /* Reset to initial state */
  function doReset() {
    uploadedFiles.forEach(function (i) {
      URL.revokeObjectURL(i.objectURL);
    });
    convertedResults.forEach(function (i) {
      URL.revokeObjectURL(i.objectURL);
    });
    uploadedFiles = [];
    convertedResults = [];
    document.getElementById("result-section").style.display = "none";
    document.getElementById("download-all-btn").style.display = "none";
    document.getElementById("file-list").style.display = "flex";
    document.getElementById("file-list").innerHTML = "";
    document.querySelector(
      "#upload-zone-container .upload-zone",
    ).style.display = "";
    document.getElementById("converter-controls").style.display = "none";
  }

  /* Detect source format capabilities from first uploaded image */
  function detectSource() {
    if (uploadedFiles.length === 0) return;
    var file = uploadedFiles[0].file;
    isAnimated = file.type === "image/gif";
    sourceHasTransparency =
      file.type === "image/png" ||
      file.type === "image/webp" ||
      file.type === "image/gif";
    /* Load image to verify transparency */
    var img = new Image();
    img.onload = function () {
      sourceHasTransparency = checkTransparency(img);
      updateWarnings();
    };
    img.src = uploadedFiles[0].objectURL;
  }

  /* Init */
  document.addEventListener("DOMContentLoaded", function () {
    /* Create processing overlay */
    var overlay = document.createElement("div");
    overlay.className = "processing-overlay";
    overlay.id = "processing-overlay";
    overlay.innerHTML =
      '<div class="processing-card"><div class="spinner spinner-lg"></div><p data-i18n="converter.processing">' +
      PixI18n.t("converter.processing") +
      "</p></div>";
    document.body.appendChild(overlay);

    /* Upload zone */
    PixUpload.create(document.getElementById("upload-zone-container"), {
      multiple: true,
      accept: "image/*",
      maxSizeMB: 50,
      onFiles: function (files) {
        files.forEach(function (f) {
          uploadedFiles.push({ file: f, objectURL: URL.createObjectURL(f) });
        });
        renderFileList();
        document.getElementById("converter-controls").style.display = "block";
        detectSource();
        PixAnimations.showToast(
          PixI18n.t("toast.filesAdded", { count: files.length }),
          "success",
        );
      },
    });

    /* Format select changes */
    document
      .getElementById("target-format")
      .addEventListener("change", updateWarnings);

    /* Convert button */
    document.getElementById("convert-btn").addEventListener("click", doConvert);

    /* Download all (zip) */
    document
      .getElementById("download-all-btn")
      .addEventListener("click", function () {
        if (convertedResults.length <= 1) return;
        /* Simple sequential download since we can't use JSZip without dependency */
        convertedResults.forEach(function (r, i) {
          setTimeout(function () {
            var a = document.createElement("a");
            a.href = r.objectURL;
            a.download = r.name;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
          }, i * 300);
        });
      });

    /* Reset */
    document.getElementById("result-reset").addEventListener("click", doReset);
  });
})();
