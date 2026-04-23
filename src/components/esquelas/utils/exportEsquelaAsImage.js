import { toPng, toJpeg } from "html-to-image";

export async function fetchImageAsBase64(url) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadEsquelaPng(node, fileName = "esquela.png") {
  if (!node) {
    throw new Error("No se encontró el nodo a exportar.");
  }

  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
  });

  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportEsquelaAsJpeg(node) {
  if (!node) {
    throw new Error("No se encontró el nodo a exportar.");
  }

  return toJpeg(node, {
    cacheBust: true,
    pixelRatio: 2,
    quality: 0.95,
  });
}

export function downloadDataUrl(dataUrl, fileName = "archivo.jpg") {
  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function buildEsquelaFile(node, fileName = "esquela.png") {
  if (!node) {
    throw new Error("No se encontró el nodo a exportar.");
  }

  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
  });

  const response = await fetch(dataUrl);
  const blob = await response.blob();

  return new File([blob], fileName, {
    type: "image/png",
  });
}
