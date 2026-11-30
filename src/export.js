(function (global) {
  let exportCleanupTimer;
  let originalDocumentTitle;
  const PPT_LAYOUTS = ["16-9", "4-3", "1-1", "3-4", "9-16"];

  function clearExportState() {
    document.body.classList.remove(
      "export-pdf",
      "export-ppt",
      "export-current",
      ...PPT_LAYOUTS.map((layout) => `export-layout-${layout}`),
    );
    if (originalDocumentTitle !== undefined) {
      document.title = originalDocumentTitle;
      originalDocumentTitle = undefined;
    }
  }

  function exportPreview({ mode, scope, layout = "16-9", watermark = "" }) {
    const normalizedLayout = layout === "landscape" ? "16-9" : layout === "portrait" ? "9-16" : layout;
    if (!PPT_LAYOUTS.includes(normalizedLayout)) {
      throw new RangeError(`Unsupported presentation layout: ${layout}`);
    }

    window.clearTimeout(exportCleanupTimer);
    clearExportState();
    document.body.classList.add(mode === "ppt" ? "export-ppt" : "export-pdf");
    document.body.classList.toggle("export-ppt", mode === "ppt");
    document.body.classList.toggle("export-current", mode === "ppt" && scope === "current");
    document.body.classList.add(`export-layout-${normalizedLayout}`);
    const watermarkText = String(watermark || "").trim();
    const previewFrame = document.getElementById("preview-frame");
    const watermarkTargets = [previewFrame, ...previewFrame.querySelectorAll(".slide")];
    watermarkTargets.forEach((element) => {
      if (watermarkText) element.setAttribute("data-watermark", watermarkText);
      else element.removeAttribute("data-watermark");
    });
    const date = new Date();
    const dateStamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
    originalDocumentTitle = document.title;
    document.title = `mdx-${mode}-${dateStamp}`;
    try {
      window.print();
    } catch (error) {
      clearExportState();
      throw error;
    }
    exportCleanupTimer = window.setTimeout(clearExportState, 1000);
  }

  window.addEventListener("afterprint", clearExportState);

  global.MDX = Object.assign(global.MDX || {}, { exportPreview });
})(window);
