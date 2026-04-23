import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import EsquelaTemplateNight from "../../components/esquelas/templates/EsquelaTemplateNight";
import EsquelaTemplateSky from "../../components/esquelas/templates/EsquelaTemplateSky";
import EsquelaTemplateWarm from "../../components/esquelas/templates/EsquelaTemplateWarm";
import EsquelaTemplateRibbon from "../../components/esquelas/templates/EsquelaTemplateRibbon";
import EsquelaTemplateFloral from "../../components/esquelas/templates/EsquelaTemplateFloral";
import {
  ESQUELA_TEMPLATE_FIELDS,
  TEMPLATE_META,
} from "../../components/esquelas/config/esquelaTemplateFields";
import { buildTemplateEditableData } from "../../components/esquelas/utils/buildTemplateEditableData";
import EsquelaEditorDynamicFields from "../../components/esquelas/components/EsquelaEditorDynamicFields";
import EsquelaPhotoCropDialog from "../../components/esquelas/components/EsquelaPhotoCropDialog";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

function matchesVisibilityRule(rule, data) {
  if (!rule) return true;

  const value = data?.[rule.field];

  if (rule.is !== undefined) {
    return value === rule.is;
  }

  if (Array.isArray(rule.in)) {
    return rule.in.includes(value);
  }

  if (rule.not !== undefined) {
    return value !== rule.not;
  }

  return true;
}

function EsquelaEditorPage() {
  const { templateId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const fileInputRef = useRef(null);
  const photoObjectUrlRef = useRef(null);
  const tempUploadUrlRef = useRef(null);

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
      radiusXl: 24,
      radiusLg: 18,
      radiusMd: 12,
    }),
    []
  );

  const baseData = useMemo(() => state?.obituaryData ?? null, [state]);

  const templateComponents = useMemo(
    () => ({
      night: EsquelaTemplateNight,
      sky: EsquelaTemplateSky,
      warm: EsquelaTemplateWarm,
      ribbon: EsquelaTemplateRibbon,
      floral: EsquelaTemplateFloral,
    }),
    []
  );

  const safeTemplateId =
    templateId && templateComponents[templateId] ? templateId : "night";

  const TemplateComponent =
    templateComponents[safeTemplateId] || EsquelaTemplateNight;

  const templateMeta = TEMPLATE_META[safeTemplateId] || TEMPLATE_META.night;
  const templateFields = ESQUELA_TEMPLATE_FIELDS[safeTemplateId] || [];

  const photoCropConfig = useMemo(
    () =>
      templateMeta.photoCrop || {
        shape: "round",
        aspect: 1,
        helperText: "Sube y ajusta la imagen dentro del recorte circular.",
      },
    [templateMeta]
  );

  const [editableData, setEditableData] = useState(() =>
    buildTemplateEditableData(safeTemplateId, {
      ...(baseData || {}),
      photoFile: null,
    })
  );

  const [isSaving, setIsSaving] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [photoThumbError, setPhotoThumbError] = useState(false);

  const [cropDialogOpen, setCropDialogOpen] = useState(false);
  const [tempImageSrc, setTempImageSrc] = useState("");
  const [pendingPhotoFile, setPendingPhotoFile] = useState(null);

  const showPhotoUpload =
    templateMeta.supportsPhotoUpload !== false &&
    matchesVisibilityRule(templateMeta.photoUploadVisibleWhen, editableData);

  useEffect(() => {
    setEditableData((prev) =>
      buildTemplateEditableData(safeTemplateId, {
        ...baseData,
        photoFile: prev?.photoFile ?? null,
        photo: prev?.photo ?? baseData.photo,
      })
    );
  }, [safeTemplateId, baseData]);

  useEffect(() => {
    setPhotoThumbError(false);
  }, [editableData.photo]);

  useEffect(() => {
    return () => {
      if (photoObjectUrlRef.current) {
        URL.revokeObjectURL(photoObjectUrlRef.current);
      }

      if (tempUploadUrlRef.current) {
        URL.revokeObjectURL(tempUploadUrlRef.current);
      }
    };
  }, []);

  const handleChange = (field) => (event) => {
    setEditableData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleVariantChange = (variant) => {
    setEditableData((prev) => ({
      ...prev,
      layoutVariant: variant,
    }));
  };

  const handleOpenFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError("");

    if (!file.type.startsWith("image/")) {
      setPhotoError("Selecciona un archivo de imagen válido.");
      event.target.value = "";
      return;
    }

    const maxSizeMb = 10;
    const fileSizeMb = file.size / (1024 * 1024);

    if (fileSizeMb > maxSizeMb) {
      setPhotoError(`La imagen supera ${maxSizeMb} MB.`);
      event.target.value = "";
      return;
    }

    if (tempUploadUrlRef.current) {
      URL.revokeObjectURL(tempUploadUrlRef.current);
      tempUploadUrlRef.current = null;
    }

    const previewUrl = URL.createObjectURL(file);
    tempUploadUrlRef.current = previewUrl;

    setPendingPhotoFile(file);
    setTempImageSrc(previewUrl);
    setCropDialogOpen(true);

    event.target.value = "";
  };

  const handleCropCancel = () => {
    setCropDialogOpen(false);
    setPendingPhotoFile(null);

    if (tempUploadUrlRef.current) {
      URL.revokeObjectURL(tempUploadUrlRef.current);
      tempUploadUrlRef.current = null;
    }

    setTempImageSrc("");
  };

  const handleCropConfirm = ({ file, dataUrl }) => {
    if (photoObjectUrlRef.current) {
      URL.revokeObjectURL(photoObjectUrlRef.current);
      photoObjectUrlRef.current = null;
    }

    setPhotoThumbError(false);
    setEditableData((prev) => ({
      ...prev,
      photo: dataUrl,
      photoFile: file,
      originalPhotoFile: pendingPhotoFile,
    }));

    setCropDialogOpen(false);
    setPendingPhotoFile(null);

    if (tempUploadUrlRef.current) {
      URL.revokeObjectURL(tempUploadUrlRef.current);
      tempUploadUrlRef.current = null;
    }

    setTempImageSrc("");
  };

  const handleRemovePhoto = () => {
    if (photoObjectUrlRef.current) {
      URL.revokeObjectURL(photoObjectUrlRef.current);
      photoObjectUrlRef.current = null;
    }

    if (tempUploadUrlRef.current) {
      URL.revokeObjectURL(tempUploadUrlRef.current);
      tempUploadUrlRef.current = null;
    }

    setPhotoError("");
    setPhotoThumbError(false);
    setCropDialogOpen(false);
    setPendingPhotoFile(null);
    setTempImageSrc("");

    setEditableData((prev) => ({
      ...prev,
      photo: baseData.photo,
      photoFile: null,
      originalPhotoFile: null,
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);

      const editorialContent = templateFields.reduce((acc, field) => {
        acc[field.name] = editableData[field.name];
        return acc;
      }, {});

      const payload = {
        templateId: safeTemplateId,
        base: {
          fullName: editableData.fullName,
          bornAt: editableData.bornAt,
          diedAt: editableData.diedAt,
          chapel: editableData.chapel,
          serviceTime: editableData.serviceTime,
          photo: editableData.photo,
        },
        content: editorialContent,
      };

      console.log("Payload de guardado:", payload);

      await new Promise((resolve) => {
        window.setTimeout(resolve, 700);
      });

      navigate(`/esquelas/preview/${safeTemplateId}`, {
        state: {
          esquelaData: {
            ...editableData,
            templateId: safeTemplateId,
          },
        },
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fb] font-sans">
      <Header isSolid={true} />

      <main className="flex-grow px-3 pb-24 pt-32 sm:pt-40 md:px-6 md:pb-16 xl:mx-auto xl:w-full xl:max-w-7xl">
        <div className="grid items-start gap-4 md:gap-5 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-6">
          <aside className="order-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:sticky lg:top-[140px] lg:order-1">
            <div className="border-b border-slate-100 bg-gradient-to-b from-[#1f3c88]/5 to-transparent px-4 py-4 md:px-5">
              <h2 className="text-xl font-black leading-tight text-[#1f3c88] md:text-2xl">
                Edición
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Ajusta la fotografía y el contenido visible de la esquela.
              </p>
            </div>

            <div className="flex flex-col gap-4 p-4 md:p-5">
              {["warm", "floral"].includes(safeTemplateId) && (
                <div className="rounded-2xl border border-slate-100 bg-[#fbfcfe] p-4">
                  <h3 className="mb-3 text-[11.5px] font-black uppercase tracking-wider text-slate-800">
                    Diseño de la plantilla
                  </h3>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleVariantChange("single")}
                      className={`h-10 flex-1 rounded-xl text-sm font-extrabold transition-colors ${
                        editableData.layoutVariant === "single"
                          ? "bg-[#1f3c88] text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Solo mensaje
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVariantChange("columns")}
                      className={`h-10 flex-1 rounded-xl text-sm font-extrabold transition-colors ${
                        editableData.layoutVariant === "columns"
                          ? "bg-[#1f3c88] text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Más contenido
                    </button>
                  </div>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500">
                    Elige si esta esquela mostrará solo un mensaje o una versión
                    con contenido adicional en dos columnas.
                  </p>
                </div>
              )}
              {showPhotoUpload && (
                <div className="rounded-2xl border border-slate-100 bg-[#fbfcfe] p-4">
                  <h3 className="mb-3 text-[11.5px] font-black uppercase tracking-wider text-slate-800">
                    Fotografía
                  </h3>

                  <div className="flex items-center gap-3">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-slate-100 to-slate-200">
                      {!editableData.photo || photoThumbError ? (
                        <div className="h-full w-full bg-gradient-to-b from-slate-200 to-slate-300" />
                      ) : (
                        <img
                          src={editableData.photo}
                          alt="Homenajeado"
                          draggable="false"
                          onError={() => setPhotoThumbError(true)}
                          className="block h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-extrabold leading-snug text-slate-800">
                        Imagen del homenajeado
                      </p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
                        {photoCropConfig.helperText}
                      </p>
                      {photoError && (
                        <p className="mt-1.5 text-[11.5px] font-bold text-red-600">
                          {photoError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={handleOpenFilePicker}
                      className="h-10 flex-1 rounded-xl border border-slate-300 bg-white text-sm font-extrabold text-slate-700 transition hover:bg-slate-50"
                    >
                      Subir imagen
                    </button>
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="h-10 flex-1 rounded-xl text-sm font-extrabold text-slate-500 transition hover:text-slate-700"
                    >
                      Quitar
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    hidden
                    accept="image/*"
                    type="file"
                    onChange={handlePhotoChange}
                  />
                </div>
              )}

              <div className="rounded-2xl border border-slate-100 bg-[#fbfcfe] p-4">
                <h3 className="mb-3 text-[11.5px] font-black uppercase tracking-wider text-slate-800">
                  Datos del servicio
                </h3>

                <div className="flex flex-col gap-2.5">
                  <div>
                    <p className="text-[11px] font-bold text-slate-500">
                      Nombre
                    </p>
                    <p className="break-words text-[15px] font-black leading-snug text-slate-800">
                      {editableData.fullName}
                    </p>
                  </div>
                  <hr className="border-slate-200" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-500">
                      Fechas
                    </p>
                    <p className="break-words text-[13.5px] leading-snug text-slate-800">
                      {String(editableData.bornAt).replace(/-/g, " ")} —{" "}
                      {String(editableData.diedAt).replace(/-/g, " ")}
                    </p>
                  </div>
                  <hr className="border-slate-200" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-500">
                      Capilla
                    </p>
                    <p className="break-words text-[13.5px] leading-snug text-slate-800">
                      {editableData.chapel}
                    </p>
                  </div>
                  <hr className="border-slate-200" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-500">Hora</p>
                    <p className="break-words text-[13.5px] leading-snug text-slate-800">
                      {editableData.serviceTime}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-[#fbfcfe] p-4">
                <h3 className="mb-3 text-[11.5px] font-black uppercase tracking-wider text-slate-800">
                  Contenido editorial
                </h3>

                <EsquelaEditorDynamicFields
                  fields={templateFields}
                  editableData={editableData}
                  onChange={handleChange}
                />
              </div>

              <div className="hidden gap-2 pt-2 md:flex">
                <button
                  type="button"
                  onClick={() =>
                    navigate("/esquelas", {
                      state: { obituaryData: baseData },
                    })
                  }
                  className="h-11 flex-1 rounded-xl border border-slate-300 bg-white text-sm font-extrabold text-slate-700 active:bg-slate-50"
                >
                  Regresar
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="h-11 flex-1 rounded-xl bg-[#1f3c88] text-sm font-extrabold text-white shadow-lg shadow-[#1f3c88]/20 transition hover:bg-blue-900 disabled:opacity-60"
                >
                  {isSaving ? "Guardando..." : "Guardar cambios"}
                </button>
              </div>
            </div>
          </aside>

          <section className="order-1 flex min-h-[calc(100vh-200px)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:order-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-gradient-to-b from-[#1f3c88]/5 to-transparent px-4 py-3 md:px-5">
              <div className="min-w-0">
                <h2 className="text-lg font-black leading-tight text-slate-800 md:text-xl">
                  Vista previa
                </h2>
                <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500">
                  Resultado editorial de la esquela.
                </p>
              </div>

              <span className="rounded-full bg-[#1f3c88]/10 px-2.5 py-1 text-[10.5px] font-extrabold text-[#1f3c88]">
                Tiempo real
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#1f3c88]/5 to-transparent p-3 sm:p-4 md:p-6">
              <div className="grid w-full place-items-center">
                <div className="aspect-[768/1086] w-full max-w-[310px] overflow-hidden rounded-xl border-[8px] border-white/95 bg-white shadow-2xl sm:max-w-[360px] md:max-w-[430px] xl:max-w-[520px]">
                  <TemplateComponent data={editableData} ui={ui} mode="full" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-40 block border-t border-slate-200 bg-white/95 p-2 backdrop-blur-md md:hidden">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              navigate("/esquelas", {
                state: { obituaryData: baseData },
              })
            }
            className="h-11 flex-1 rounded-xl border border-slate-300 bg-white text-sm font-extrabold text-slate-700 transition hover:bg-slate-50"
          >
            Regresar
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="h-11 flex-1 rounded-xl bg-[#1f3c88] text-sm font-extrabold text-white active:bg-blue-900 disabled:opacity-60"
          >
            {isSaving ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>

      <EsquelaPhotoCropDialog
        open={cropDialogOpen}
        imageSrc={tempImageSrc}
        onClose={handleCropCancel}
        onConfirm={handleCropConfirm}
        ui={ui}
        cropShape={photoCropConfig.shape}
        aspect={photoCropConfig.aspect}
      />
      <Footer />
    </div>
  );
}

export default EsquelaEditorPage;
