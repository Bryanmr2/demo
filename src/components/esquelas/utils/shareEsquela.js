export function buildEsquelaShareText({ fullName, chapel, serviceTime }) {
  const safeName = fullName || "Esquela";
  const safeChapel = chapel ? `\nCapilla: ${chapel}` : "";
  const safeTime = serviceTime ? `\nHora: ${serviceTime}` : "";

  return `Esquela de ${safeName}${safeChapel}${safeTime}`;
}

export function openWhatsAppShare({ text, url }) {
  const composed = [text, url].filter(Boolean).join("\n");
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(composed)}`;
  window.open(shareUrl, "_blank", "noopener,noreferrer");
}

export function openFacebookShare({ url }) {
  if (!url) {
    throw new Error("Facebook requiere una URL pública para compartir.");
  }

  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    url
  )}`;
  window.open(shareUrl, "_blank", "noopener,noreferrer");
}

export async function copyTextToClipboard(text) {
  if (!text) {
    throw new Error("No hay texto para copiar.");
  }

  await navigator.clipboard.writeText(text);
}

export async function shareWithNavigator({ file, title, text, url }) {
  if (!navigator.share) {
    throw new Error("Este navegador no soporta compartir directamente.");
  }

  const payload = {
    title,
    text,
    url,
  };

  if (file && navigator.canShare?.({ files: [file] })) {
    payload.files = [file];
  }

  await navigator.share(payload);
}
