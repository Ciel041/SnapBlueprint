const ALLOWED_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

/**
 * Format kilobytes cleanly as KB or MB for UI compression feedback.
 */
export function formatSizeKB(kb) {
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

/**
 * Compress an uploaded PNG/JPG/WEBP file on an offscreen canvas before Vision API upload.
 */
export function compressImageToBase64(file, maxWidth = 1024, quality = 0.75) {
  return new Promise((resolve, reject) => {
    if (!file || (!ALLOWED_TYPES.has(file.type) && !/\.(png|jpe?g|webp)$/i.test(file.name))) {
      reject(new Error('Please select a PNG, JPG, or WEBP screenshot.'));
      return;
    }

    const originalKB = Math.max(1, Math.round(file.size / 1024));
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const base64 = dataUrl.split(',')[1] || '';
        const compressedKB = Math.max(1, Math.round((base64.length * 3) / 4 / 1024));

        URL.revokeObjectURL(objectUrl);
        resolve({ dataUrl, base64, mimeType: 'image/jpeg', originalKB, compressedKB });
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode image file.'));
    };

    img.src = objectUrl;
  });
}
