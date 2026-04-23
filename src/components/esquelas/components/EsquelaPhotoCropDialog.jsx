import { useCallback, useState } from "react";
import PropTypes from "prop-types";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "../utils/getCroppedImg";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}

function EsquelaPhotoCropDialog({
  open,
  imageSrc,
  onClose,
  onConfirm,
  cropShape = "round",
  aspect = 1,
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isApplying, setIsApplying] = useState(false);

  const handleCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const resetLocalState = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
  };

  const handleClose = () => {
    if (isApplying) return;
    resetLocalState();
    onClose();
  };

  const handleConfirm = async () => {
    if (!imageSrc || !croppedAreaPixels) return;

    try {
      setIsApplying(true);

      const result = await getCroppedImg(imageSrc, croppedAreaPixels);
      const dataUrl = await readFileAsDataUrl(result.file);

      onConfirm({
        ...result,
        dataUrl,
      });

      resetLocalState();
    } catch (error) {
      console.error("Error al recortar imagen:", error);
    } finally {
      setIsApplying(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div
        className="flex w-full max-w-[600px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-black text-[#1f3c88]">
            Ajustar fotografía
          </h2>
        </div>

        <div className="relative h-[360px] w-full bg-slate-900 sm:h-[430px]">
          {imageSrc ? (
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              cropShape={cropShape}
              showGrid={false}
              restrictPosition={false}
              objectFit="contain"
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={handleCropComplete}
            />
          ) : null}
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 bg-white px-5 py-4">
          <label className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
            Zoom
          </label>

          <input
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full cursor-pointer accent-[#1f3c88]"
          />

          <p className="text-[13px] leading-relaxed text-slate-500">
            Arrastra la imagen para acomodarla dentro del recorte.
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={isApplying}
            className="h-10 px-4 text-sm font-extrabold text-slate-700 transition hover:text-slate-900 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={isApplying || !imageSrc}
            className="h-10 rounded-xl bg-[#1f3c88] px-5 text-sm font-extrabold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isApplying ? "Aplicando..." : "Usar imagen"}
          </button>
        </div>
      </div>
    </div>
  );
}

EsquelaPhotoCropDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  imageSrc: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  ui: PropTypes.shape({
    radiusLg: PropTypes.number,
    radiusMd: PropTypes.number,
    sans: PropTypes.string,
    blueDark: PropTypes.string,
    lineSoft: PropTypes.string,
    inkMute: PropTypes.string,
    blue: PropTypes.string,
    inkSoft: PropTypes.string,
    ink: PropTypes.string,
  }).isRequired,
  cropShape: PropTypes.string,
  aspect: PropTypes.number,
};

export default EsquelaPhotoCropDialog;
