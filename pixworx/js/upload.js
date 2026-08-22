/** PixWorx Shared Upload Component */
const PixUpload = (() => {
  const DEFAULTS = {
    multiple: false,
    accept: "image/*",
    maxSizeMB: 50,
    onFiles: null,
  };
  function create(container, opts) {
    const cfg = Object.assign({}, DEFAULTS, opts || {});
    const files = [];
    const zone = document.createElement("div");
    zone.className = "upload-zone";
    zone.setAttribute("role", "button");
    zone.setAttribute("tabindex", "0");
    zone.setAttribute("aria-label", "Upload files");
    zone.innerHTML =
      '<div class="upload-zone-inner"><svg class="upload-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg><p class="upload-text" data-i18n="converter.dropzone">Drag & drop images here</p><p class="upload-or" data-i18n="converter.dropzone.or">or</p><button class="btn btn-primary upload-btn" data-i18n="converter.dropzone.browse">Choose Files</button><p class="upload-paste" data-i18n="converter.dropzone.paste">or paste from clipboard</p></div>';
    const input = document.createElement("input");
    input.type = "file";
    input.accept = cfg.accept;
    input.multiple = cfg.multiple;
    input.style.display = "none";
    zone.appendChild(input);
    container.appendChild(zone);
    if (typeof PixI18n !== "undefined") PixI18n.applyTranslations();
    function addFiles(fileList) {
      Array.from(fileList).forEach((f) => {
        if (f.size > cfg.maxSizeMB * 1024 * 1024) {
          PixAnimations.showToast(
            PixI18n.t("error.fileSize", { size: cfg.maxSizeMB }),
            "error",
          );
          return;
        }
        if (!f.type.startsWith("image/") && cfg.accept === "image/*") {
          PixAnimations.showToast(
            PixI18n.t("error.fileType", { types: "JPG, PNG, WebP, GIF, BMP" }),
            "error",
          );
          return;
        }
        files.push(f);
      });
      if (files.length > 0) {
        PixAnimations.showToast(
          PixI18n.t("toast.filesAdded", { count: files.length }),
          "success",
        );
        if (cfg.onFiles) cfg.onFiles(files.slice());
      }
    }
    zone.addEventListener("click", () => input.click());
    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        input.click();
      }
    });
    input.addEventListener("change", () => {
      if (input.files.length) addFiles(input.files);
      input.value = "";
    });
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("dragover");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("dragover"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dragover");
      if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
    });
    document.addEventListener("paste", (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      const imageFiles = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith("image/")) {
          const f = items[i].getAsFile();
          if (f) imageFiles.push(f);
        }
      }
      if (imageFiles.length) addFiles(imageFiles);
    });
    function clear() {
      files.length = 0;
    }
    function getFiles() {
      return files.slice();
    }
    return { zone: zone, addFiles: addFiles, clear: clear, getFiles: getFiles };
  }
  return { create: create };
})();
