import PropTypes from "prop-types";
import { FaPen, FaDownload } from "react-icons/fa6";

function EsquelaPreviewActions({
  onDownload,
  onBackToEdit,
  isExporting = false,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5 shadow-sm">
      <h2 className="text-lg font-black leading-tight text-slate-800">
        Acciones
      </h2>

      <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">
        Descarga la esquela desde esta vista final.
      </p>

      <div className="mt-5 flex flex-col gap-3">
        <button
          type="button"
          onClick={onBackToEdit}
          className="mt-1 flex items-center gap-2 self-start text-sm font-extrabold text-slate-500 transition hover:text-[#1f3c88]"
        >
          <FaPen size={14} />
          Volver a editar
        </button>

        <button
          type="button"
          onClick={onDownload}
          disabled={isExporting}
          className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1f3c88] px-4 text-sm font-extrabold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FaDownload size={16} />
          {isExporting ? "Descargando..." : "Descargar imagen"}
        </button>
      </div>
    </div>
  );
}

EsquelaPreviewActions.propTypes = {
  onDownload: PropTypes.func.isRequired,
  onShareWhatsApp: PropTypes.func.isRequired,
  onShareFacebook: PropTypes.func.isRequired,
  onNativeShare: PropTypes.func.isRequired,
  onBackToEdit: PropTypes.func.isRequired,
  isExporting: PropTypes.bool,
  shareWarning: PropTypes.string,
  ui: PropTypes.object,
};
export default EsquelaPreviewActions;
