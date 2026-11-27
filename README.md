# mdx.openlib.in
Mark Down Extender For Presentation and PPT

Getting started guide: [getting-started/index.html](getting-started/index.html).

## MDX JS bundle

`js/mdx.min.js` is a standalone browser bundle containing Marked 15.0.7,
DOMPurify 3.2.5, html2canvas 1.4.1, the Markdown renderer, and the preview
export helper. Load it with a script tag; it exposes `window.MDX`:

```html
<script src="https://mdx.openlib.in/js/mdx.min.js" defer></script>
<script>
	document.addEventListener("DOMContentLoaded", () => {
		const html = MDX.renderPreview("# Hello", "pdf", "warm");
		document.querySelector("#preview").innerHTML = html;
	});
</script>
```

The optional theme is `classic`, `executive`, `warm`, `dark`, `ocean`,
`forest`, `midnight`, `lavender`, `graphite`, `rose`, or `elevate` (the dark
Elevate theme). Include
`css/mdx.theme.css` to apply those theme styles. Include
`css/mdx-app-ui.css` for the MDX app interface and preview layout. The renderer
also works without a theme parameter, returning only the rendered content.
`MDX.exportPreview({ mode: "pdf", scope: "all" })` prints an MDX preview using
the browser's print dialog.
For `"ppt"` exports, pass `layout: "landscape"` or `layout: "portrait"`;
the app defaults to landscape.

The app also provides an MD2IMG mode that previews the current slide or all
slides as PNG images rendered from the preview's HTML styles. Navigate the
image preview with the left/right arrow keys or on-screen controls, and use the
download button to save the displayed image. MD2PPT and MD2IMG share a layout
selector (landscape by default); image exports use 1920 × 1080 for landscape
and 1080 × 1920 for portrait mobile viewing. Downloaded images use
`mdx-image-YYYYMMDD-NN.png` names; PDF and PPT print exports use
`mdx-pdf-YYYYMMDD` and `mdx-ppt-YYYYMMDD` as their suggested filenames.
Markdown drafts are automatically saved in the current browser's local storage
and restored when the app is reopened in that browser.

The editable sources are `src/markdown.js` and `src/export.js`; pinned
dependencies are `src/marked.min.js`, `src/purify.min.js`, and
`src/html2canvas.min.js` (MIT license in `src/html2canvas.LICENSE`). To
regenerate the browser bundle after changing a source file, run:

```sh
npx --yes terser src/marked.min.js src/purify.min.js src/html2canvas.min.js src/markdown.js src/export.js --compress --mangle --output js/mdx.min.js
```
