import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaMagnifyingGlass, FaShareNodes } from "react-icons/fa6";
import { getObiturarios } from "../services/api";

const FALLBACK_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
  <circle cx="120" cy="120" r="118" fill="#e2e8f0"/>
  <circle cx="120" cy="95" r="34" fill="#cbd5e1"/>
  <path d="M58 190c12-34 44-52 62-52s50 18 62 52" fill="#cbd5e1"/>
</svg>
`)}`;

const normalize = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const Obituarios = () => {
  const [origin, setOrigin] = useState([]);
  const [place, setPlace] = useState("HERMOSILLO");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toastOn, setToastOn] = useState(false);

  useEffect(() => {
    const api = async () => {
      try {
        const res = await getObiturarios();
        setOrigin(Array.isArray(res) ? res : []);
      } catch (e) {
        console.error(e);
        setError(e?.message || "No se pudieron cargar los obituarios.");
      } finally {
        setLoading(false);
      }
    };

    api();
  }, []);

  const filtered = useMemo(() => {
    return origin
      .filter((x) => String(x?.Sucursal || "").toUpperCase() === place)
      .filter((x) =>
        search ? normalize(x?.Finado).includes(normalize(search)) : true,
      )
      .map((x) => {
        const years = String(x?.FechaDefuncion || "").match(/(\d{4})/g);

        return {
          ...x,
          name: String(x?.Finado || "").trim(),
          folio: String(x?.Folio || "").trim(),
          yearsText:
            years && years.length >= 2
              ? `${years[0]} – ${years[years.length - 1]}`
              : String(x?.FechaDefuncion || "").trim(),
          photoUrl: String(x?.ImagenFinado || "").trim(),
        };
      });
  }, [origin, place, search]);

  const handleShare = async (o) => {
    const url = `${window.location.origin}/obituario-mapa?folio=${encodeURIComponent(
      o.folio,
    )}&sucursal=${encodeURIComponent(o.Sucursal || "")}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: o.name, url });
        return;
      } catch (err) {
        if (err?.name !== "AbortError") {
          console.warn("navigator.share falló:", err);
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setToastOn(true);
      window.setTimeout(() => setToastOn(false), 1200);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header isSolid={true} />
      <main className="px-3 pt-32 pb-12 lg:mx-auto lg:max-w-[1180px]">
        <div className="grid gap-6">
          <div className="grid gap-4 lg:mx-auto lg:max-w-[920px] lg:grid-cols-[240px_1fr] lg:items-center">
            <div className="flex flex-col gap-2">
              {[
                { key: "HERMOSILLO", label: "Hermosillo" },
                { key: "CIUDAD OBREGON", label: "Cd. Obregón" },
              ].map((c) => {
                const active = place === c.key;

                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setPlace(c.key)}
                    className={[
                      "h-10 rounded-full px-4 text-sm font-bold transition",
                      active
                        ? "bg-blue-800 text-white"
                        : "bg-blue-100 text-blue-900",
                    ].join(" ")}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <h1 className="text-lg font-semibold text-blue-900 lg:text-2xl">
              Encuentra tu ser querido eligiendo tu ciudad.
            </h1>
          </div>

          <div className="relative mx-auto w-full max-w-[760px]">
            <FaMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre"
              className="h-11 w-full rounded-xl border border-slate-300 pl-12 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {error ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center text-sm font-medium text-slate-600">
            {error}
          </div>
        ) : null}

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="animate-pulse text-center">
                  <div className="mx-auto h-20 w-20 rounded-full bg-gray-200" />
                  <div className="mx-auto mt-3 h-3 w-3/4 rounded bg-gray-200" />
                  <div className="mx-auto mt-2 h-3 w-1/2 rounded bg-gray-200" />
                  <div className="mx-auto mt-3 h-7 w-20 rounded-full bg-gray-200" />
                </div>
              ))
            : filtered.map((o) => (
                <Link
                  key={o.folio}
                  to={`/obituario-mapa?folio=${encodeURIComponent(o.folio)}&sucursal=${encodeURIComponent(o.Sucursal || "")}`}
                  className="group flex flex-col items-center px-2 py-3 text-center transition-transform hover:-translate-y-1"
                >
                  <img
                    src={o.photoUrl || FALLBACK_AVATAR}
                    alt=""
                    className="h-24 w-24 rounded-full object-cover shadow-sm group-hover:shadow-md"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_AVATAR;
                    }}
                  />

                  <p className="mt-3 h-8 overflow-hidden text-xs font-bold leading-4 text-blue-900 uppercase">
                    {o.name}
                  </p>

                  <p className="mt-1 text-xs font-medium text-blue-700">
                    {o.yearsText}
                  </p>

                  <div className="mt-3 flex flex-col items-center gap-2">
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800 transition group-hover:bg-blue-100">
                      Ver más
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleShare(o);
                      }}
                      className="grid h-8 w-8 place-items-center rounded-full border border-slate-300 bg-white text-slate-500 transition hover:bg-slate-100"
                      aria-label="Compartir"
                    >
                      <FaShareNodes size={12} />
                    </button>
                  </div>
                </Link>
              ))}
        </div>
      </main>

      <div
        className={[
          "fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white transition",
          toastOn ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        Copiado
      </div>

      <Footer />
    </div>
  );
};

export default Obituarios;
