import { useState, useEffect } from "react";

const Mapa = () => {
  const [activePoi, setActivePoi] = useState(null);
  const [isObregon, setIsObregon] = useState(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const sucursalParam = query.get("sucursal") || "";

    if (sucursalParam.toUpperCase().includes("OBREGON")) {
      setIsObregon(true);
    }
  }, []);

  const mapImageSrc = isObregon
    ? "/images/mapa-obr.jpeg"
    : "/images/mapa-sm.jpeg";
  const gmapsLink = isObregon
    ? "https://www.google.com/maps/place/Funeraria+San+Mart%C3%ADn/@27.4833149,-109.9427265,19.38z/data=!4m10!1m2!2m1!1sFuneraria+San+Martin+Cd.+Obregon!3m6!1s0x86c815fb8bc60081:0xf28c5ec9140c9c44!8m2!3d27.4830511!4d-109.9419404!15sCiBGdW5lcmFyaWEgU2FuIE1hcnRpbiBDZC4gT2JyZWdvbpIBDGZ1bmVyYWxfaG9tZeABAA!16s%2Fg%2F11b6yrb_14?entry=ttu&g_ep=EgoyMDI2MDMyMy4xIKXMDSoASAFQAw%3D%3D"
    : "https://www.google.com/maps/place/Funeraria+San+Martin/@29.0840313,-110.95304,19z/data=!4m10!1m2!2m1!1sFuneraria!3m6!1s0x86ce844adf55b2b1:0xe7d677274a913279!8m2!3d29.0839024!4d-110.9518281!15sCglGdW5lcmFyaWFaCyIJZnVuZXJhcmlhkgEIbW9ydHVhcnmaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVUlNNQzFVUkVkQkVBReABAPoBBAgAEDs!16s%2Fg%2F1tfgk7ss?entry=ttu&g_ep=EgoyMDI2MDMyMy4xIKXMDSoASAFQAw%3D%3D";

  return (
    <section className="mt-12 relative w-full rounded-[2rem] overflow-hidden shadow-sm bg-gray-200 h-[500px] lg:h-[600px]">
      <img
        src={mapImageSrc}
        alt="Mapa de ubicación"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-lg w-[280px] hidden sm:block z-20">
        <ul className="space-y-4">
          <li
            className={`flex items-center gap-4 cursor-pointer p-2 rounded-lg transition ${activePoi === "access" ? "bg-blue-50" : "hover:bg-gray-50"}`}
            onMouseEnter={() => setActivePoi("access")}
            onMouseLeave={() => setActivePoi(null)}
          >
            <div className="w-8 h-8 rounded-full border-[2px] border-gray-400 flex-shrink-0 bg-white"></div>
            <span className="text-sm font-bold text-gray-800">
              Acceso a la funeraria
            </span>
          </li>

          <li
            className={`flex items-center gap-4 cursor-pointer p-2 rounded-lg transition ${activePoi === "parking" ? "bg-blue-50" : "hover:bg-gray-50"}`}
            onMouseEnter={() => setActivePoi("parking")}
            onMouseLeave={() => setActivePoi(null)}
          >
            <div className="w-8 h-8 rounded-lg border-[2px] border-gray-400 flex-shrink-0 flex items-center justify-center bg-white">
              <span className="text-gray-500 font-bold text-xs">P</span>
            </div>
            <span className="text-sm font-bold text-gray-800">
              Estacionamiento
            </span>
          </li>

          {!isObregon && (
            <li
              className={`flex items-center gap-4 cursor-pointer p-2 rounded-lg transition ${activePoi === "flower" ? "bg-blue-50" : "hover:bg-gray-50"}`}
              onMouseEnter={() => setActivePoi("flower")}
              onMouseLeave={() => setActivePoi(null)}
            >
              <div className="w-8 h-8 rounded-full border-[2px] border-gray-400 flex-shrink-0 flex items-center justify-center bg-white">
                <span className="text-gray-500 text-xs">❀</span>
              </div>
              <span className="text-sm font-bold text-gray-800">
                Florería Florea
              </span>
            </li>
          )}
        </ul>
      </div>

      {!isObregon && (
        <>
          <div className="absolute top-[56%] left-[55%] -translate-x-1/2 -translate-y-1/2 z-30">
            <button
              className={`w-11 h-11 rounded-full border-2 transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "access" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-md"}`}
              onMouseEnter={() => setActivePoi("access")}
              onMouseLeave={() => setActivePoi(null)}
            >
              <img src="/images/sm-logo-azul.ico" className="w-6 h-6" alt="" />
            </button>
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "access" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              San Martín
            </div>
          </div>

          <div className="absolute top-[47%] left-[51%] -translate-x-1/2 -translate-y-1/2 z-10">
            <button
              className={`w-8 h-8 rounded-full border-2 transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "flower" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-md"}`}
              onMouseEnter={() => setActivePoi("flower")}
              onMouseLeave={() => setActivePoi(null)}
            >
              <span className="text-gray-600 text-xs">❀</span>
            </button>
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "flower" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              FLORERÍA: FLOREA
            </div>
          </div>

          <div className="absolute top-[18%] left-[72%] -translate-x-1/2 -translate-y-1/2 z-10">
            <button
              className={`w-9 h-9 rounded-md border-2 transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "parking" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-md"}`}
              onMouseEnter={() => setActivePoi("parking")}
              onMouseLeave={() => setActivePoi(null)}
            >
              <span className="text-sm font-bold text-gray-600">P</span>
            </button>
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "parking" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              ESTACIONAMIENTO
            </div>
          </div>

          <div className="absolute top-[69%] left-[51%] -translate-x-1/2 -translate-y-1/2 z-30">
            <button
              className={`w-7 h-7 rounded-full border-[2px] transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "capillaF1" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-sm"}`}
              onMouseEnter={() => setActivePoi("capillaF1")}
              onMouseLeave={() => setActivePoi(null)}
            />
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "capillaF1" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              Capillas: F1, F2, F3
            </div>
          </div>

          <div className="absolute top-[45%] left-[63%] -translate-x-1/2 -translate-y-1/2 z-10">
            <button
              className={`w-7 h-7 rounded-full border-[2px] transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "capillaF2" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-sm"}`}
              onMouseEnter={() => setActivePoi("capillaF2")}
              onMouseLeave={() => setActivePoi(null)}
            />
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "capillaF2" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              Capillas: C1, C2
            </div>
          </div>

          <div className="absolute top-[69%] left-[63%] -translate-x-1/2 -translate-y-1/2 z-10">
            <button
              className={`w-7 h-7 rounded-full border-[2px] transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "capillaF3" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-sm"}`}
              onMouseEnter={() => setActivePoi("capillaF3")}
              onMouseLeave={() => setActivePoi(null)}
            />
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "capillaF3" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              Capillas: A1, A2, A3
            </div>
          </div>
        </>
      )}

      {isObregon && (
        <>
          <div className="absolute top-[40%] left-[52%] -translate-x-1/2 -translate-y-1/2 z-30">
            <button
              className={`w-11 h-11 rounded-full border-2 transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "access" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-md"}`}
              onMouseEnter={() => setActivePoi("access")}
              onMouseLeave={() => setActivePoi(null)}
            >
              <img src="/images/sm-logo-azul.ico" className="w-6 h-6" alt="" />
            </button>
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "access" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              San Martín Obregón
            </div>
          </div>

          <div className="absolute top-[40%] left-[58%] -translate-x-1/2 -translate-y-1/2 z-10">
            <button
              className={`w-9 h-9 rounded-md border-2 transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "parking" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-md"}`}
              onMouseEnter={() => setActivePoi("parking")}
              onMouseLeave={() => setActivePoi(null)}
            >
              <span className="text-sm font-bold text-gray-600">P</span>
            </button>
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "parking" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              ESTACIONAMIENTO
            </div>
          </div>

          <div className="absolute top-[15%] left-[52%] -translate-x-1/2 -translate-y-1/2 z-30">
            <button
              className={`w-7 h-7 rounded-full border-[2px] transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "capillaE" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-sm"}`}
              onMouseEnter={() => setActivePoi("capillaE")}
              onMouseLeave={() => setActivePoi(null)}
            />
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "capillaE" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              Capillas: E1, E2
            </div>
          </div>

          <div className="absolute top-[66%] left-[52%] -translate-x-1/2 -translate-y-1/2 z-30">
            <button
              className={`w-7 h-7 rounded-full border-[2px] transition-all duration-300 flex items-center justify-center bg-white relative ${activePoi === "capillaD" ? "border-blue-800 scale-110 shadow-xl" : "border-gray-400 shadow-sm"}`}
              onMouseEnter={() => setActivePoi("capillaD")}
              onMouseLeave={() => setActivePoi(null)}
            />
            <div
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-blue-900/95 text-white text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap pointer-events-none transition-all duration-200 ${activePoi === "capillaD" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
            >
              Capillas: D1, D2
            </div>
          </div>
        </>
      )}

      <a
        href={gmapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-6 left-6 flex items-center gap-2 bg-white px-5 py-2.5 rounded-full shadow-lg z-20 transition hover:bg-gray-50"
      >
        <span className="text-sm font-bold text-gray-800">
          Abrir en Google Maps
        </span>
        <img
          src="/images/google-maps-icon.svg"
          alt=""
          className="w-5 h-5"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </a>
    </section>
  );
};

export default Mapa;
