import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getObiturarios } from "../services/api";
import Mapa from "../components/obituarios/Mapa";
import Muro from "../components/obituarios/Muro";

const FALLBACK_AVATAR = "/images/interior-capilla.jpg";
const safe = (v) => String(v ?? "").trim();

const Folio = () => {
  const navigate = useNavigate();
  const [folio, setFolio] = useState("");
  const [ob, setOb] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("map");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFolio(params.get("folio") || "");

    if (params.get("mod") === "muro") {
      setView("wall");
    }
  }, []);

  useEffect(() => {
    if (!folio) return;
    const load = async () => {
      try {
        const data = await getObiturarios();
        const found = data.find((x) => safe(x.Folio) === safe(folio));
        setOb(found || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [folio]);

  if (loading) return null;

  const getSucursalId = () => {
    if (ob?.Sucursal?.toLowerCase().includes("obregon")) return 2;
    return 1;
  };

  const handleEnviarDetalle = () => {
    const telefonoFlorea = "5216624299720";
    const mensaje = "¡Hola! , me gustaría enviar un arreglo floral.";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${telefonoFlorea}&text=${encodeURIComponent(
      mensaje
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleIrGeneradorEsquelas = () => {
    const fechaParts = ob?.FechaDefuncion?.split(" - ") ?? [];
    const esquelaData = {
      fullName: ob?.Finado || "",
      bornAt:
        ob?.FechaNacimiento ||
        (fechaParts.length > 1 ? fechaParts[0] : "") ||
        "",
      diedAt:
        fechaParts.length > 1
          ? fechaParts[fechaParts.length - 1]
          : ob?.FechaDefuncion || "",
      chapel: ob?.Capilla || "",
      serviceTime: ob?.HoraServicio || "",
      photo: ob?.ImagenFinado || FALLBACK_AVATAR,
      folio: ob?.Folio || "",
      sucursal: ob?.Sucursal || "",
      sucursalId: getSucursalId(),
    };

    navigate("/esquelas", { state: { obituaryData: esquelaData } });
  };

  return (
    <div className="bg-[#eef1f6] min-h-screen flex flex-col font-sans">
      <Header isSolid={true} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-40 sm:pt-48 pb-12">
        <article className="bg-white rounded-[2rem] shadow-sm relative px-6 pb-10 pt-4 text-center mx-auto max-w-3xl">
          <div className="w-[280px] h-[180px] sm:w-[340px] sm:h-[220px] mx-auto rounded-2xl overflow-hidden shadow-md -mt-24 relative z-10 bg-gray-200">
            <img
              src={ob?.ImagenFinado || FALLBACK_AVATAR}
              alt={ob?.Finado}
              className="w-full h-full object-cover"
              onError={(e) => (e.currentTarget.src = FALLBACK_AVATAR)}
            />
          </div>
          <h1 className="mt-8 text-3xl sm:text-4xl font-bold text-[#1f3c88]">
            {ob?.Finado || "Nombre"}
          </h1>
          <div className="mt-4 flex justify-center items-center gap-4 text-xs font-medium text-gray-500">
            <span>
              {ob?.FechaNacimiento || ob?.FechaDefuncion?.split(" - ")[0] || ""}
            </span>

            <img
              src="/images/sm-logo-azul.ico"
              alt=""
              className="w-5 h-5 opacity-60"
            />

            <span>{ob?.FechaDefuncion?.split(" - ").pop() || ""}</span>
          </div>
          <p className="mt-5 text-sm font-semibold tracking-widest text-gray-500 uppercase">
            {ob?.Capilla || "CAPILLA"}
          </p>

          <div className="mt-6 flex flex-col items-center text-xs text-gray-500">
            <h3 className="text-[#1f3c88] font-bold mb-2 uppercase tracking-wider">
              Servicio Religioso
            </h3>
            <p>
              <span className="font-semibold">Servicio religioso:</span>{" "}
              {ob?.Iglesia?.trim() ? ob.Iglesia : "Por confirmar"}
            </p>
            <p className="mt-1">
              <span className="font-semibold">Colocación de cenizas:</span>{" "}
              {ob?.Panteon?.trim() ? ob.Panteon : "Por confirmar"}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <button
              onClick={() => setView("wall")}
              className={`w-full px-4 py-2.5 rounded-full border text-xs font-bold transition uppercase ${
                view === "wall"
                  ? "bg-[#1f3c88] text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              Muro del recuerdo
            </button>
            <button
              onClick={handleEnviarDetalle}
              className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition uppercase"
            >
              Enviar un detalle
            </button>
            <button
              onClick={() => setView("map")}
              className={`w-full px-4 py-2.5 rounded-full border text-xs font-bold transition uppercase ${
                view === "map"
                  ? "bg-[#1f3c88] text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              Cómo llegar
            </button>
            <button
              onClick={handleIrGeneradorEsquelas}
              className="w-full px-4 py-2.5 rounded-full border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition uppercase"
            >
              Generador de esquelas
            </button>
          </div>
        </article>

        {view === "wall" ? (
          <Muro
            onVolver={() => setView("map")}
            obituario={ob}
            sucursalId={getSucursalId()}
          />
        ) : (
          <Mapa />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Folio;
