/**
 * Combine HTML, CSS, and JS strings into a safe, self-contained HTML document.
 */
export function buildSrcDoc({ html = '', css = '', js = '' } = {}) {
  const safeCss = String(css).replace(/<\/style/gi, '<\\/style');
  const safeJs = String(js).replace(/<\/script/gi, '<\\/script');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SnapBlueprint Preview</title>
    <style>${safeCss}</style>
  </head>
  <body>
    ${html}
    <script>
      try {
        ${safeJs}
      } catch (err) {
        console.error('[SnapBlueprint Preview]', err);
      }
    </script>
  </body>
</html>`;
}

/**
 * Download a standalone HTML bundle named snapblueprint-<slug>.html.
 */
export function exportHtmlFile(slug = 'project', code = {}) {
  const safeSlug = String(slug || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '');
  const htmlDoc = buildSrcDoc(code);
  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `snapblueprint-${safeSlug || 'project'}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
