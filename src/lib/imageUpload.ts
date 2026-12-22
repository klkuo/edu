const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_INPUT_BYTES = 15 * 1024 * 1024; // 15 MB raw upload cap
const MAX_DATA_URL_LENGTH = 800_000; // ~600 KB binary cap for localStorage safety

/**
 * Validates that an imported/stored image URL is a safe raster data URL
 * (blocks SVG XSS payloads and oversized blobs).
 */
export function isSafeImageDataUrl(url: unknown): url is string {
  if (typeof url !== "string" || url.length === 0 || url.length > MAX_DATA_URL_LENGTH) {
    return false;
  }
  return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(url);
}

/**
 * Validates that an imported/stored relative asset path points strictly to an app CAP image.
 */
export function isSafeAssetPath(url: unknown): url is string {
  if (typeof url !== "string" || url.length === 0 || url.length > 200) {
    return false;
  }
  return /^(\/edu)?\/cap-imgs\/[a-zA-Z0-9._-]+\.(webp|png|jpe?g)$/.test(url);
}

/**
 * Validates, resizes, and compresses a user-uploaded image to JPEG via <canvas>
 * so localStorage won't hit the ~5 MB quota after 2-3 phone photos.
 */
export async function compressImageFile(
  file: File,
  maxDim = 1280,
  quality = 0.78
): Promise<string> {
  if (!ALLOWED_IMAGE_MIMES.has(file.type)) {
    throw new Error("僅支援 JPG、PNG 或 WebP 圖片格式（不支援 SVG 或其他檔案）。");
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("圖片檔案過大（上限 15 MB），請重新拍攝或裁切後再上傳。");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("無法讀取圖片內容，請確認檔案未損毀。"));
      el.src = objectUrl;
    });

    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("瀏覽器不支援圖片壓縮，請改用現代瀏覽器。");
    }
    ctx.drawImage(img, 0, 0, width, height);

    let dataUrl = canvas.toDataURL("image/jpeg", quality);
    if (dataUrl.length > MAX_DATA_URL_LENGTH) {
      dataUrl = canvas.toDataURL("image/jpeg", 0.55);
    }
    if (!isSafeImageDataUrl(dataUrl)) {
      throw new Error("壓縮後的圖片仍過大，請裁切局部題目後再上傳。");
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
