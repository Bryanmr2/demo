import PropTypes from "prop-types";
import { FaDownload, FaImage } from "react-icons/fa6";

function EsquelaDownloadActions({
  onDownloadPng,
  onDownloadJpeg,
  isLoading = false,
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <button
        type="button"
        onClick={onDownloadPng}
        disabled={isLoading}
        className="flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#1f3c88] text-white text-sm font-extrabold transition-colors hover:bg-blue-900 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <FaDownload size={18} />
        {isLoading ? "Procesando..." : "Descargar PNG"}
      </button>

      <button
        type="button"
        onClick={onDownloadJpeg}
        disabled={isLoading}
        className="flex items-center justify-center gap-2 h-11 px-5 rounded-xl border border-gray-300 text-gray-700 text-sm font-extrabold transition-colors hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <FaImage size={18} />
        JPG
      </button>
    </div>
  );
}

EsquelaDownloadActions.propTypes = {
  onDownloadPng: PropTypes.func.isRequired,
  onDownloadJpeg: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default EsquelaDownloadActions;
