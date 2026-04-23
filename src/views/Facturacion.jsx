import { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

const EMPRESA_OPTIONS = [
  { value: "SFF", label: "FUNERARIA NECESIDAD INMEDIATA" },
  { value: "PSM", label: "PLANES A FUTURO" },
  { value: "PF", label: "PARQUE FUNERAL" },
];

const INITIAL_FORM = {
  Nombre: "",
  Correo: "",
  Tipo: "FACTURACION",
  Empresa: "SFF",
  Mensaje: "",
  RFC: "",
  UsoCFDI: "",
  Regimen: "",
  Direccion: "",
  CP: "",
};

const INFO_ITEMS = ["Atención para clientes", "Seguimiento claro"];
const STEPS = [
  "Completa tus datos de contacto.",
  "Selecciona la empresa correspondiente.",
  "Describe tu solicitud de facturación.",
];
const easePremium = [0.22, 1, 0.36, 1];

async function sendContactRequest(payload) {
  const response = await fetch(
    "https://hmo.corporativoreco.com:8099/Cliente/EnviarCorreo",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  const contentType = response.headers.get("content-type") || "";
  let data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new Error(
      typeof data === "string"
        ? data
        : data?.message || "Error al enviar la solicitud",
    );
  }
  return data;
}

const Facturacion = () => {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [viewState, setViewState] = useState("form");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormValues(INITIAL_FORM);
    setErrorMessage("");
    setViewState("form");
  };

  const validateForm = (values) => {
    if (!values.Nombre.trim()) return "Ingresa tu nombre o razón social.";
    if (!values.Correo.trim()) return "Ingresa tu correo.";
    if (!values.Empresa.trim()) return "Selecciona una empresa.";
    if (!values.RFC.trim()) return "Ingresa tu RFC.";
    if (!values.UsoCFDI.trim()) return "Ingresa el uso de CFDI.";
    if (!values.Regimen.trim()) return "Ingresa tu régimen fiscal.";
    if (!values.Direccion.trim()) return "Ingresa tu dirección.";
    if (!values.CP.trim()) return "Ingresa tu código postal.";
    if (!values.Mensaje.trim()) return "Escribe tu mensaje.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm(formValues);
    if (error) {
      setErrorMessage(error);
      return;
    }

    setErrorMessage("");
    setViewState("loading");

    try {
      await sendContactRequest({
        Nombre: formValues.Nombre.trim(),
        Correo: formValues.Correo.trim(),
        Tipo: formValues.Tipo,
        Empresa: formValues.Empresa,
        Mensaje: formValues.Mensaje.trim(),
      });
      setViewState("success");
    } catch (err) {
      setErrorMessage(err?.message || "Error al enviar.");
      setViewState("error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F6F8FA] text-gray-900">
      <Header isSolid={true} />
      <main className="flex-1 flex items-center justify-center">
        <motion.section
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden w-full px-5 pt-36 pb-20 sm:px-8 lg:px-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.05),transparent_28%)]" />

          <div className="relative mx-auto max-w-[1440px]">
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
                    {viewState === "success"
                      ? "Solicitud enviada correctamente"
                      : viewState === "error"
                        ? "No fue posible enviar la solicitud"
                        : "Enviando tu solicitud"}
                  </h2>
                  <p className="mx-auto mt-4 max-w-[560px] text-base leading-8 text-gray-900/70 sm:text-lg">
                    {viewState === "success"
                      ? "Nuestro equipo dará seguimiento a la brevedad."
                      : viewState === "error"
                        ? errorMessage
                        : "Procesando información..."}
                  </p>

                  {viewState !== "loading" && (
                    <div className="mt-8 flex justify-center">
                      <button
                        onClick={resetForm}
                        className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(38,92,154,0.18)] transition duration-300 hover:translate-y-[-1px] hover:opacity-95"
                      >
                        Intentar de nuevo
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.55, ease: easePremium }}
                viewport={{ once: true }}
              >
                <div className="overflow-hidden rounded-[2.2rem] bg-[#0B1C2C] shadow-[0_24px_56px_rgba(11,28,44,0.16)]">
                  <div className="grid lg:grid-cols-[0.94fr_1.06fr]">
                    <div className="relative px-8 py-12 text-white sm:px-10 sm:py-14 lg:px-12 lg:py-16">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,143,216,0.14),transparent_32%)]" />
                      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,28,44,0.98)_0%,rgba(11,28,44,0.95)_56%,rgba(11,28,44,0.92)_100%)]" />

                      <motion.div
                        initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.5, ease: easePremium }}
                        viewport={{ once: true }}
                        className="relative max-w-[470px]"
                      >
                        <p className="text-[11px] uppercase tracking-[0.30em] text-white/48">
                          Facturación
                        </p>
                        <h2 className="mt-5 font-display text-[2.35rem] leading-[0.92] text-white sm:text-[2.9rem] lg:text-[3.3rem]">
                          Solicita tu factura{" "}
                          <span className="block text-[#4F8FD8]">
                            de forma simple.
                          </span>
                        </h2>
                        <p className="mt-6 text-[15px] leading-8 text-white/74 sm:text-base">
                          Si ya eres cliente, comparte aquí tu solicitud para
                          que nuestro equipo pueda revisarla y darte
                          seguimiento.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                          {INFO_ITEMS.map((item) => (
                            <span
                              key={item}
                              className="inline-flex rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm text-white/82"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="mt-10 rounded-[1.35rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-white/46">
                            Cómo funciona
                          </p>
                          <div className="mt-4 space-y-3">
                            {STEPS.map((step, index) => (
                              <div
                                key={step}
                                className="flex items-start gap-3"
                              >
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.08] text-xs font-medium text-white/82">
                                  {index + 1}
                                </span>
                                <p className="text-sm leading-7 text-white/76">
                                  {step}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.5,
                        delay: 0.06,
                        ease: easePremium,
                      }}
                      viewport={{ once: true }}
                      className="bg-[#FCFAF6] p-7 sm:p-8 lg:p-10"
                    >
                      <div className="relative rounded-[1.7rem] border border-black/6 bg-white/72 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-8">
                        <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/72">
                          Formulario
                        </p>
                        <h3 className="mt-4 font-display text-[1.9rem] leading-[0.96] text-gray-900 sm:text-[2.2rem]">
                          Comparte tu información
                        </h3>
                        <p className="mt-4 max-w-[560px] text-base leading-8 text-gray-900/70">
                          Completa el formulario para enviar tu solicitud de
                          facturación.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-8">
                          <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                            {/* Columna izquierda */}
                            <div className="flex flex-col gap-5">
                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Nombre / Razón Social
                                </label>
                                <input
                                  name="Nombre"
                                  value={formValues.Nombre}
                                  onChange={handleChange}
                                  placeholder="Tu nombre o razón social"
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>

                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Correo
                                </label>
                                <input
                                  name="Correo"
                                  type="email"
                                  value={formValues.Correo}
                                  onChange={handleChange}
                                  placeholder="tu-correo@ejemplo.com"
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>

                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Empresa
                                </label>
                                <select
                                  name="Empresa"
                                  value={formValues.Empresa}
                                  onChange={handleChange}
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                >
                                  {EMPRESA_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>
                                      {o.label}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div className="flex flex-col flex-1">
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Mensaje
                                </label>
                                <textarea
                                  name="Mensaje"
                                  value={formValues.Mensaje}
                                  onChange={handleChange}
                                  rows={5}
                                  placeholder="Escribe aquí tu solicitud de facturación."
                                  className="w-full flex-1 resize-none rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-4 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>
                            </div>

                            {/* Columna derecha */}
                            <div className="flex flex-col gap-5">
                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  RFC
                                </label>
                                <input
                                  name="RFC"
                                  value={formValues.RFC}
                                  onChange={handleChange}
                                  placeholder="RFC del contribuyente"
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>

                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Uso de CFDI
                                </label>
                                <input
                                  name="UsoCFDI"
                                  value={formValues.UsoCFDI}
                                  onChange={handleChange}
                                  placeholder="Ej. G03 - Gastos en general"
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>

                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Régimen Fiscal
                                </label>
                                <input
                                  name="Regimen"
                                  value={formValues.Regimen}
                                  onChange={handleChange}
                                  placeholder="Ej. 601 - General de Ley"
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>

                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Dirección
                                </label>
                                <input
                                  name="Direccion"
                                  value={formValues.Direccion}
                                  onChange={handleChange}
                                  placeholder="Calle, número, colonia"
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>

                              <div>
                                <label className="mb-2.5 block text-sm font-medium text-gray-900">
                                  Código Postal
                                </label>
                                <input
                                  name="CP"
                                  value={formValues.CP}
                                  onChange={handleChange}
                                  placeholder="CP"
                                  maxLength={5}
                                  className="w-full rounded-[1rem] border border-black/8 bg-[#FBF8F2] px-4 py-3.5 text-sm text-gray-900 outline-none transition duration-300 placeholder:text-gray-900/45 focus:border-[#265C9A]/30 focus:bg-white focus:ring-4 focus:ring-[#265C9A]/[0.08]"
                                />
                              </div>
                            </div>
                          </div>

                          {errorMessage && (
                            <p className="mt-4 text-xs leading-6 text-red-500">
                              {errorMessage}
                            </p>
                          )}

                          <div className="mt-6 border-t border-black/[0.06] pt-6">
                            <button
                              type="submit"
                              className="inline-flex w-full items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(38,92,154,0.18)] transition duration-300 hover:translate-y-[-1px] hover:opacity-95"
                            >
                              Enviar solicitud
                            </button>
                          </div>
                        </form>
                      </div>
                    </motion.div>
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

export default Facturacion;
