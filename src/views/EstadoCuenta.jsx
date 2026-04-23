import { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

const INITIAL_FORM = {
  clave: "",
  fechaNacimiento: "",
};
const easePremium = [0.22, 1, 0.36, 1];

async function downloadEstadoCuenta({ clave, fechaNacimiento }) {
  const params = new URLSearchParams({
    _Clave: clave,
    _FechaNacimiento: fechaNacimiento,
  });

  const response = await fetch(
    `https://hmo.corporativoreco.com:8099/Cliente/ImprimirEstadoCuenta?${params.toString()}`,
    { method: "GET" },
  );

  if (!response.ok) {
    let message = "No fue posible obtener el estado de cuenta.";
    try {
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await response.json();
        message = data?.message || message;
      } else {
        const text = await response.text();
        if (text) message = text;
      }
    } catch (error) {
      console.error("Error al procesar la respuesta:", error);
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  if (!blob || blob.size === 0) {
    throw new Error("El archivo recibido no es válido.");
  }
  return blob;
}

function triggerBrowserDownload(blob, filename) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

const EstadoCuenta = () => {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [viewState, setViewState] = useState("form");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormValues(INITIAL_FORM);
    setErrorMessage("");
    setViewState("form");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formValues.clave.trim()) {
      setErrorMessage("Ingresa tu número de contrato o clave.");
      return;
    }

    if (!formValues.fechaNacimiento) {
      setErrorMessage("Selecciona tu fecha de nacimiento.");
      return;
    }

    setErrorMessage("");
    setViewState("loading");

    try {
      const blob = await downloadEstadoCuenta({
        clave: formValues.clave.trim(),
        fechaNacimiento: formValues.fechaNacimiento,
      });

      triggerBrowserDownload(blob, "estado-de-cuenta.pdf");
      setViewState("success");
    } catch (error) {
      setErrorMessage(
        error?.message || "No fue posible descargar el estado de cuenta.",
      );
      setViewState("error");
    }
  };

  const statusContent = {
    loading: {
      title: "Generando tu estado de cuenta",
      description: "Estamos procesando tu información y preparando tu archivo.",
    },
    success: {
      title: "Tu archivo está listo",
      description:
        "La descarga se inició correctamente. Si no comenzó de forma automática, intenta nuevamente.",
    },
    error: {
      title: "No fue posible obtener tu estado de cuenta",
      description:
        errorMessage ||
        "Verifica tu información e intenta nuevamente en unos momentos.",
    },
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F6F8FA] text-gray-900">
      <Header isSolid={true} />

      <main className="flex-1 flex items-center justify-center">
        <motion.section
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden w-full px-5 pt-28 pb-10 sm:px-8 lg:px-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.05),transparent_28%)]" />

          <div className="relative mx-auto max-w-[1240px]">
            {viewState !== "form" ? (
              <motion.div
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.45 }}
                className="mx-auto max-w-[760px] mt-10"
              >
                <div className="overflow-hidden rounded-[2rem] border border-black/6 bg-white/88 p-8 shadow-[0_22px_48px_rgba(15,23,42,0.06)] sm:p-10 lg:p-12 text-center">
                  <div
                    className={`mx-auto flex h-18 w-18 items-center justify-center rounded-full mb-8 ${
                      viewState === "success"
                        ? "bg-emerald-50 text-emerald-600"
                        : viewState === "error"
                          ? "bg-red-50 text-red-600"
                          : "bg-[#265C9A]/[0.08] text-[#265C9A]"
                    }`}
                  >
                    {viewState === "success" && (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-9 w-9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M20 7 9 18l-5-5" />
                      </svg>
                    )}
                    {viewState === "error" && (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-9 w-9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path d="M12 8v5" />
                        <path d="M12 16h.01" />
                        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                      </svg>
                    )}
                    {viewState === "loading" && (
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#265C9A]/25 border-t-[#265C9A]" />
                    )}
                  </div>

                  <h2 className="font-display text-[2rem] leading-[1] text-gray-900 sm:text-[2.5rem] lg:text-[3rem]">
                    {statusContent[viewState].title}
                  </h2>
                  <p className="mx-auto mt-4 max-w-[560px] text-base leading-8 text-gray-600 sm:text-lg">
                    {statusContent[viewState].description}
                  </p>

                  {viewState !== "loading" && (
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <button
                        onClick={() => setViewState("form")}
                        className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(38,92,154,0.18)] transition duration-300 hover:translate-y-[-1px] hover:opacity-95"
                      >
                        {viewState === "success"
                          ? "Descargar de nuevo"
                          : "Intentar de nuevo"}
                      </button>
                      {viewState === "error" && (
                        <button
                          onClick={resetForm}
                          className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-[#265C9A]/[0.16] bg-white px-6 py-3 text-sm font-medium text-[#265C9A] transition duration-300 hover:bg-[#265C9A]/[0.05]"
                        >
                          Limpiar formulario
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.55, ease: easePremium }}
                viewport={{ once: true, amount: 0.18 }}
                className="mx-auto max-w-[1180px]"
              >
                <div className="overflow-hidden rounded-[2.2rem] border border-white/8 bg-[#0B1C2C] shadow-[0_24px_56px_rgba(11,28,44,0.16)] flex flex-col lg:flex-row">
                  <div className="relative w-full lg:w-5/12 px-7 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14 flex flex-col justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,143,216,0.16),transparent_34%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,28,44,0.98)_0%,rgba(11,28,44,0.95)_56%,rgba(11,28,44,0.92)_100%)]" />

                    <div className="relative z-10 max-w-[460px]">
                      <p className="text-[11px] uppercase tracking-[0.30em] text-white/50">
                        Estado de cuenta
                      </p>
                      <h2 className="mt-5 font-display text-[2.5rem] leading-[0.92] text-white sm:text-[3rem] lg:text-[3.55rem]">
                        Descarga tu estado{" "}
                        <span className="block text-[#4F8FD8]">
                          de cuenta fácilmente.
                        </span>
                      </h2>
                      <p className="mt-6 text-[15px] leading-8 text-white/72 sm:text-base">
                        Ingresa tu clave y fecha de nacimiento para consultar y
                        descargar tu estado de cuenta de forma simple, segura y
                        rápida.
                      </p>

                      <div className="mt-10 rounded-[1.4rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
                          Importante
                        </p>
                        <p className="mt-3 text-sm leading-7 text-white/76">
                          Asegúrate de capturar correctamente la clave del
                          contrato y la fecha de nacimiento del contratante para
                          obtener el archivo.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-7/12 flex items-center justify-center p-5 sm:p-6 lg:p-8">
                    <div className="relative w-full rounded-[2rem] border border-white/30 bg-white p-7 shadow-[0_30px_60px_rgba(0,0,0,0.18)] sm:p-9 lg:p-10 flex flex-col justify-center">
                      <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.6),transparent_55%)]" />

                      <motion.div
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.45 }}
                        viewport={{ once: true }}
                        className="relative z-10 flex flex-col"
                      >
                        <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/70">
                          Consulta
                        </p>
                        <h3 className="mt-4 font-display text-[2rem] leading-[0.96] text-gray-900 sm:text-[2.4rem] lg:text-[2.7rem]">
                          Completa la información
                        </h3>
                        <p className="mt-4 max-w-[560px] text-base leading-8 text-gray-600">
                          Captura los datos para generar tu archivo.
                        </p>

                        <form
                          onSubmit={handleSubmit}
                          className="mt-9 flex flex-col flex-grow"
                        >
                          <div className="grid gap-6">
                            <div>
                              <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                Contrato
                              </label>
                              <input
                                type="text"
                                name="clave"
                                value={formValues.clave}
                                onChange={handleChange}
                                placeholder="Número de contrato o clave"
                                required
                                className="appearance-none w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-400 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                              />
                              {errorMessage && !formValues.clave && (
                                <p className="mt-2 text-xs leading-6 text-red-500">
                                  {errorMessage}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                Fecha de nacimiento del contratante
                              </label>
                              <input
                                type="date"
                                name="fechaNacimiento"
                                value={formValues.fechaNacimiento}
                                onChange={handleChange}
                                required
                                className="appearance-none w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-400 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                              />
                              {errorMessage && !formValues.fechaNacimiento && (
                                <p className="mt-2 text-xs leading-6 text-red-500">
                                  {errorMessage}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-8 flex flex-col gap-4 border-t border-black/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm leading-7 text-gray-600">
                              El archivo se descargará al generarse
                              correctamente.
                            </p>
                            <button
                              type="submit"
                              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#265C9A] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(38,92,154,0.16)] transition duration-300 hover:translate-y-[-1px] hover:opacity-95"
                            >
                              Descargar
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
};

export default EstadoCuenta;
