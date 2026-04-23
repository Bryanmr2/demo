import { useMemo, useRef, useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import EsquelaTemplateNight from "../../components/esquelas/templates/EsquelaTemplateNight";
import EsquelaTemplateSky from "../../components/esquelas/templates/EsquelaTemplateSky";
import EsquelaTemplateWarm from "../../components/esquelas/templates/EsquelaTemplateWarm";
import EsquelaTemplateRibbon from "../../components/esquelas/templates/EsquelaTemplateRibbon";
import EsquelaTemplateFloral from "../../components/esquelas/templates/EsquelaTemplateFloral";
import {
  buildEsquelaFile,
  downloadEsquelaPng,
} from "../../components/esquelas/utils/exportEsquelaAsImage";
import {
  buildEsquelaShareText,
  openWhatsAppShare,
  openFacebookShare,
  shareWithNavigator,
} from "../../components/esquelas/utils/shareEsquela";
import EsquelaPreviewActions from "../../components/esquelas/components/EsquelaPreviewActions";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function EsquelaPreviewPage() {
  const { templateId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const exportRef = useRef(null);

  const ui = useMemo(
    () => ({
      blue: "rgb(38,92,154)",
      blueDark: "rgb(28,74,124)",
      ink: "rgba(15,23,42,.94)",
      inkSoft: "rgba(15,23,42,.62)",
      inkMute: "rgba(15,23,42,.46)",
      line: "rgba(15,23,42,.10)",
      lineSoft: "rgba(15,23,42,.06)",
      page: "#f6f8fb",
      white: "#ffffff",
      card: "#fbfcfe",
      serif: '"Roboto", system-ui, -apple-system, sans-serif',
      sans: '"Roboto", system-ui, -apple-system, sans-serif',
    }),
    [],
  );

  const templateComponents = useMemo(
    () => ({
      night: EsquelaTemplateNight,
      sky: EsquelaTemplateSky,
      warm: EsquelaTemplateWarm,
      ribbon: EsquelaTemplateRibbon,
      floral: EsquelaTemplateFloral,
    }),
    [],
  );

  const safeTemplateId =
    templateId && templateComponents[templateId] ? templateId : "night";

  const TemplateComponent =
    templateComponents[safeTemplateId] || EsquelaTemplateNight;

  const esquelaData = state?.esquelaData || state?.obituaryData || null;

  const [isExporting, setIsExporting] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    if (snackbar.open) {
      const timer = setTimeout(() => {
        setSnackbar((prev) => ({ ...prev, open: false }));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [snackbar.open]);

  const previewTitle = useMemo(() => {
    if (!esquelaData?.fullName) return "Vista final";
    return esquelaData.fullName;
  }, [esquelaData]);

  const shareText = useMemo(
    () =>
      buildEsquelaShareText({
        fullName: esquelaData?.fullName,
        chapel: esquelaData?.chapel,
        serviceTime: esquelaData?.serviceTime,
      }),
    [esquelaData],
  );

  const publicShareUrl = state?.publicShareUrl || "";

  const showMessage = (message, severity = "success") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleBackToEdit = () => {
    navigate(`/esquelas/editor/${safeTemplateId}`, {
      state: {
        obituaryData: esquelaData,
      },
    });
  };

  const handleDownload = async () => {
    try {
      setIsExporting(true);
      if (!exportRef.current)
        throw new Error("No se encontró el nodo a exportar.");
      await downloadEsquelaPng(
        exportRef.current,
        `esquela-${safeTemplateId}.png`,
      );
      showMessage("La esquela se descargó correctamente.");
    } catch (error) {
      console.error("Error al descargar la imagen:", error);
      showMessage("No fue posible descargar la imagen.", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareWhatsApp = () => {
    try {
      openWhatsAppShare({ text: shareText, url: publicShareUrl });
    } catch (error) {
      console.error(error);
      showMessage("No fue posible abrir WhatsApp.", "error");
    }
  };

  const handleShareFacebook = () => {
    try {
      if (!publicShareUrl) {
        showMessage("Necesitas una URL pública real para Facebook.", "info");
        return;
      }
      openFacebookShare({ url: publicShareUrl });
    } catch (error) {
      console.error(error);
      showMessage("No fue posible abrir Facebook.", "error");
    }
  };

  const handleNativeShare = async () => {
    try {
      setIsExporting(true);
      if (!exportRef.current)
        throw new Error("No se encontró el nodo a compartir.");
      const file = await buildEsquelaFile(
        exportRef.current,
        `esquela-${safeTemplateId}.png`,
      );
      await shareWithNavigator({
        file,
        title: `Esquela - ${previewTitle}`,
        text: shareText,
        url: publicShareUrl || undefined,
      });
    } catch (error) {
      if (error?.name !== "AbortError") {
        console.error(error);
        showMessage(
          "Este navegador no permitió compartir directamente.",
          "info",
        );
      }
    } finally {
      setIsExporting(false);
    }
  };

  if (!esquelaData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f8fb] p-4 font-sans">
        <div className="w-full max-w-[520px] rounded-3xl border border-slate-100 bg-white p-6 shadow-xl text-center">
          <h2 className="text-2xl font-black text-slate-800">
            No hay una esquela para mostrar
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Primero guarda o genera una esquela desde el editor.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-6 h-11 rounded-xl bg-[#1f3c88] px-6 text-sm font-extrabold text-white transition hover:bg-blue-900"
          >
            Regresar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fb] font-sans">
      <Header isSolid={true} />

      <main className="flex-grow px-3 pb-16 pt-32 sm:pt-40 md:px-6 xl:mx-auto xl:w-full xl:max-w-7xl">
        <div className="grid items-start gap-4 md:gap-5 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-6">
          <aside className="flex flex-col gap-4 lg:sticky lg:top-[100px]">
            <EsquelaPreviewActions
              onDownload={handleDownload}
              onShareWhatsApp={handleShareWhatsApp}
              onShareFacebook={handleShareFacebook}
              onNativeShare={handleNativeShare}
              onBackToEdit={handleBackToEdit}
              isExporting={isExporting}
              shareWarning={
                publicShareUrl
                  ? ""
                  : "WhatsApp puede compartir texto. Facebook requiere una URL pública real."
              }
            />

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-[11.5px] font-black uppercase tracking-wider text-slate-800 mb-4">
                Información
              </h3>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-[11px] font-bold text-slate-500">Nombre</p>
                  <p className="text-[15px] font-black leading-tight text-slate-800">
                    {esquelaData.fullName}
                  </p>
                </div>
                <hr className="border-slate-100" />
                <div>
                  <p className="text-[11px] font-bold text-slate-500">Fechas</p>
                  <p className="text-[13.5px] text-slate-800">
                    {String(esquelaData.bornAt).replace(/-/g, " ")} —{" "}
                    {String(esquelaData.diedAt).replace(/-/g, " ")}
                  </p>
                </div>
                <hr className="border-slate-100" />
                <div>
                  <p className="text-[11px] font-bold text-slate-500">
                    Capilla
                  </p>
                  <p className="text-[13.5px] text-slate-800">
                    {esquelaData.chapel}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <section className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl min-h-[calc(100vh-200px)]">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-gradient-to-b from-[#1f3c88]/5 to-transparent px-4 py-4 md:px-5">
              <div>
                <h2 className="text-lg font-black text-slate-800 md:text-xl">
                  Resultado final
                </h2>
                <p className="text-[11.5px] text-slate-500">
                  Esta es la versión lista para descargar y compartir.
                </p>
              </div>
              <span className="rounded-full bg-[#1f3c88]/10 px-2.5 py-1 text-[10.5px] font-extrabold text-[#1f3c88]">
                Final
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#1f3c88]/5 to-transparent p-4 md:p-8">
              <div
                ref={exportRef}
                className="w-full max-w-[768px] aspect-[768/1086] bg-white shadow-2xl overflow-hidden"
              >
                <TemplateComponent data={esquelaData} ui={ui} mode="full" />
              </div>
            </div>
          </section>
        </div>
      </main>

      {snackbar.open && (
        <div className="fixed bottom-8 left-1/2 z-[100] -translate-x-1/2 transform px-4 w-full max-w-md">
          <div
            className={`flex items-center justify-between rounded-xl px-4 py-3 shadow-2xl animate-bounce-short ${
              snackbar.severity === "error"
                ? "bg-red-600"
                : snackbar.severity === "info"
                  ? "bg-blue-600"
                  : "bg-green-600"
            } text-white`}
          >
            <span className="text-sm font-bold">{snackbar.message}</span>
            <button
              onClick={() => setSnackbar((prev) => ({ ...prev, open: false }))}
              className="ml-4 font-black"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default EsquelaPreviewPage;
