import { useState, useRef, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import {
  getDetalleMuro,
  postLikeRecuerdo,
  postNuevoRecuerdo,
  postComentarioMuro,
} from "../../services/api";

const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.981 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const HeartIcon = ({ liked, onClick }) => (
  <svg
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    viewBox="0 0 24 24"
    fill={liked ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    className={`w-6 h-6 transition cursor-pointer ${liked ? "text-red-500" : "text-gray-400 hover:text-red-500"}`}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
    />
  </svg>
);

HeartIcon.propTypes = {
  liked: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

const Muro = ({ onVolver, obituario, sucursalId }) => {
  const [posts, setPosts] = useState([]);
  const [infoFinado, setInfoFinado] = useState(null);
  const [mode, setMode] = useState("gallery");
  const [activePost, setActivePost] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newDesc, setNewDesc] = useState("");
  const [newFile, setNewFile] = useState(null);
  const [commentText, setCommentText] = useState("");
  const fileInputRef = useRef(null);
  const activePostId = activePost?.Id;

  const handleShare = (platform) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?folio=${obituario?.Folio || obituario?.folio}&post=${activePost?.Id}`;
    const text = `Mira este recuerdo en el muro de ${obituario?.Nombre || infoFinado?.Finado || "nuestro ser querido"}`;

    if (platform === "instagram") {
      window.open(
        "https://www.instagram.com/sanmartinhmo",
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(text + " " + shareUrl)}`,
    };

    window.open(urls[platform], "_blank", "noopener,noreferrer");
  };

  const loadMuro = useCallback(async () => {
    const folioReal = obituario?.Folio || obituario?.folio;
    if (!folioReal) return;
    try {
      setLoading(true);
      const res = await getDetalleMuro(sucursalId, folioReal);
      setInfoFinado(res);

      const imagenes =
        res?.ImagenesPantalla || res?.Datos?.ImagenesPantalla || [];
      setPosts(imagenes);

      if (activePostId) {
        const updated = imagenes.find((p) => p.Id === activePostId);
        if (updated) setActivePost(updated);
      }
    } catch (err) {
      console.error("Error al cargar el muro:", err);
    } finally {
      setLoading(false);
    }
  }, [obituario?.Folio, obituario?.folio, sucursalId, activePostId]);

  useEffect(() => {
    loadMuro();
  }, [loadMuro]);

  const handleOpenPost = (post) => {
    setActivePost(post);
    setMode("post");
  };

  const handleBack = () => {
    if (mode === "post") {
      setMode("gallery");
      setActivePost(null);
    } else {
      onVolver();
    }
  };

  const handleLike = async (id) => {
    try {
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.Id === id ? { ...post, Like: (post.Like || 0) + 1 } : post,
        ),
      );
      if (activePost && activePost.Id === id) {
        setActivePost((prev) => ({ ...prev, Like: (prev.Like || 0) + 1 }));
      }
      await postLikeRecuerdo(id);
      setTimeout(() => {
        loadMuro();
      }, 500);
    } catch (err) {
      console.error("Error al dar like:", err);
      loadMuro();
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await postComentarioMuro(activePost.Id, commentText);
      setCommentText("");
      loadMuro();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newFile) return alert("Por favor selecciona una imagen");
    const folioReal = obituario?.Folio || obituario?.folio;
    const formData = new FormData();
    formData.append("Sucursal", String(obituario?.Sucursal || ""));
    formData.append("Folio", String(folioReal || "").trim());
    formData.append("Descripcion", newDesc);
    formData.append("Imagen", newFile);

    try {
      const res = await postNuevoRecuerdo(formData);
      if (res.Error) alert(res.Error);
      else {
        setIsCreateOpen(false);
        setNewDesc("");
        setNewFile(null);
        loadMuro();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="mt-12 w-full rounded-[2rem] bg-[#d3dee8] p-6 lg:p-10 min-h-[500px]">
      <div className="flex items-center justify-between mb-8 relative">
        <button
          onClick={handleBack}
          className="bg-white px-5 py-2.5 rounded-full text-xs font-bold text-gray-700 shadow-sm hover:bg-gray-50 flex items-center gap-2 z-10"
        >
          <span>←</span> {mode === "post" ? "Volver al muro" : "Volver al mapa"}
        </button>

        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold tracking-widest text-gray-600 uppercase pointer-events-none">
          {infoFinado?.ImagenFinado && (
            <img
              src={infoFinado.ImagenFinado}
              alt="Difunto"
              className="w-8 h-8 rounded-full object-cover mr-3 border border-gray-300"
            />
          )}
          <span>
            Muro del recuerdo{" "}
            {infoFinado?.Finado ? `- ${infoFinado.Finado}` : ""}
          </span>
        </div>

        {mode === "gallery" && (
          <button
            onClick={() => setIsCreateOpen(true)}
            className="bg-[#1f3c88] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-md hover:bg-[#162a60] transition z-10"
          >
            Crear recuerdo +
          </button>
        )}
      </div>

      {loading && posts.length === 0 ? (
        <div className="flex justify-center py-20 text-gray-500 font-bold uppercase tracking-widest text-xs">
          Cargando...
        </div>
      ) : mode === "gallery" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <div
              key={idx}
              onClick={() => handleOpenPost(post)}
              className="relative w-full rounded-2xl overflow-hidden aspect-video group cursor-pointer shadow-sm bg-gray-200"
            >
              <img
                src={post.Imagen || post.Images || post.imagen}
                alt=""
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <span className="text-white font-bold text-sm truncate pr-4">
                  {post.Descripcion}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-white text-xs font-bold">
                    {post.Like || 0}
                  </span>
                  <HeartIcon
                    liked={false}
                    onClick={() => handleLike(post.Id)}
                  />
                </div>
              </div>
            </div>
          ))}
          {posts.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500 font-medium">
              No hay recuerdos compartidos aún.
            </div>
          )}
        </div>
      ) : (
        <article className="mt-10 bg-white rounded-[2rem] overflow-hidden flex flex-col md:flex-row shadow-xl w-full">
          <div className="w-full md:w-1/2 min-h-[400px] bg-gray-100">
            <img
              src={
                activePost?.Imagen || activePost?.Images || activePost?.imagen
              }
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-[28px] font-bold text-[#1f3c88]">Recuerdo</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => handleShare("facebook")}
                  className="p-2 bg-[#1877F2] text-white rounded-full hover:opacity-90 transition"
                  title="Facebook"
                >
                  <FacebookIcon />
                </button>
                <button
                  onClick={() => handleShare("whatsapp")}
                  className="p-2 bg-[#25D366] text-white rounded-full hover:opacity-90 transition"
                  title="WhatsApp"
                >
                  <WhatsAppIcon />
                </button>
                <button
                  onClick={() => handleShare("instagram")}
                  className="p-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-full hover:opacity-90 transition"
                  title="Instagram"
                >
                  <InstagramIcon />
                </button>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed italic mb-6">
              {activePost?.Descripcion}
            </p>

            <div className="flex items-center gap-2 font-bold text-gray-500 mb-8 border-b pb-4">
              <HeartIcon
                liked={false}
                onClick={() => handleLike(activePost.Id)}
              />
              <span>{activePost?.Like || 0} personas dieron amor</span>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[250px] mb-6 space-y-3">
              <h4 className="text-xs font-bold uppercase text-gray-400 tracking-widest">
                Comentarios
              </h4>
              {activePost?.Comentarios?.length > 0 ? (
                activePost.Comentarios.map((c, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 p-3 rounded-xl text-sm text-gray-600 border border-gray-100"
                  >
                    {c}
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-400">Sin comentarios aún.</p>
              )}
            </div>

            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escribe un comentario..."
                className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm outline-none focus:ring-2 ring-blue-500"
              />
              <button
                type="submit"
                className="bg-[#1f3c88] text-white px-4 py-2 rounded-full text-xs font-bold uppercase"
              >
                Enviar
              </button>
            </form>
          </div>
        </article>
      )}
      {isCreateOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl">
            <form onSubmit={handleSubmit} className="p-8">
              <h3 className="text-xl font-bold text-[#1f3c88] mb-6 text-center">
                Compartir un recuerdo
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">
                    Descripción
                  </label>
                  <textarea
                    required
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full border border-gray-200 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition resize-none h-32"
                    placeholder="Escribe algo..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">
                    Foto
                  </label>
                  <div
                    onClick={() => fileInputRef.current.click()}
                    className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center cursor-pointer hover:bg-gray-50 transition"
                  >
                    {newFile ? (
                      <p className="text-sm font-bold text-green-600">
                        ✓ {newFile.name}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-400">
                        Seleccionar imagen
                      </p>
                    )}
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => setNewFile(e.target.files[0])}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="flex-1 py-4 text-xs font-bold text-gray-500 uppercase rounded-xl transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-[#1f3c88] text-white text-xs font-bold uppercase rounded-xl shadow-lg hover:bg-[#162a60] transition"
                >
                  Publicar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

Muro.propTypes = {
  onVolver: PropTypes.func.isRequired,
  obituario: PropTypes.object,
  sucursalId: PropTypes.number,
};

export default Muro;
