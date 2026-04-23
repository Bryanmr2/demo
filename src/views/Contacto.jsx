import { useState } from "react";
import Header from "../components/Header";
import Address from "../components/Address";
import Footer from "../components/Footer";
import Cover from "../assets/images/cover.jpeg";
import { sendMessage } from "../services/api";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    mensaje: "",
  });

  const scrollToUbicaciones = () => {
    const section = document.getElementById("ubicaciones");
    const header = document.querySelector("header");
    if (!section) return;

    const headerHeight = header?.getBoundingClientRect().height ?? 0;
    const EXTRA_GAP = 24;
    const top =
      section.getBoundingClientRect().top +
      window.scrollY -
      headerHeight -
      EXTRA_GAP;

    window.scrollTo({ top, behavior: "smooth" });
  };

  const mapLocations = [
    {
      name: "Hermosillo Matriz",
      position: [29.0840441, -110.951822],
    },
    {
      name: "Sucursal Hermosillo",
      position: [29.1004975, -110.9826],
    },
    {
      name: "Parque San Martín",
      position: [29.0740702, -111.0808464],
    },
    {
      name: "Cd. Obregón",
      position: [27.4831337, -109.9420513],
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const pressEnviar = async () => {
    if (!formData.nombre || !formData.telefono || !formData.mensaje) {
      alert("Por favor, completa todos los campos.");
      return;
    }
    await sendMessage(formData);
    setFormData({ nombre: "", telefono: "", mensaje: "" });
    alert("Mensaje enviado con éxito");
  };

  return (
    <div className="bg-[#F9F8F6] min-h-screen font-sans flex flex-col justify-between">
      <Header />

      <div
        className="w-full relative bg-cover bg-center h-[500px] flex items-center pt-12 md:pt-16 lg:pt-20"
        style={{ backgroundImage: `url(${Cover})` }}
      >
        <div className="absolute inset-0 bg-white/20"></div>

        <div className="relative container mx-auto px-4 sm:px-8 lg:px-24">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 leading-tight mb-4">
              Estamos cerca de ti, <br /> cuando más lo necesitas
            </h1>
            <p className="text-gray-800 text-lg mb-8 font-medium">
              Espacios diseñados para acompañarte con calma, cercanía y respeto.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToUbicaciones}
                className="bg-[#2C5C96] hover:bg-blue-800 text-white font-medium py-3 px-8 rounded-full transition-colors shadow-md"
              >
                Ver ubicaciones
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-20 flex-grow">
        <Address />

        <div
          id="ubicaciones"
          className="w-full max-w-7xl mx-auto mt-24 mb-16 scroll-mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-serif text-gray-800 whitespace-nowrap">
              Explorar ubicaciones
            </h2>
            <div className="flex-grow h-px bg-gray-200"></div>
          </div>

          <div className="relative w-full h-auto lg:h-[600px] rounded-[32px] overflow-hidden lg:shadow-sm lg:border lg:border-gray-200 lg:bg-[#EFECE6] bg-transparent">
            <div className="hidden lg:block absolute inset-0 z-0">
              <MapContainer
                center={[28.3, -110.5]}
                zoom={7}
                style={{ width: "100%", height: "100%" }}
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                  url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />
                {mapLocations.map((loc, index) => (
                  <Marker key={index} position={loc.position}>
                    <Popup className="font-sans font-medium">{loc.name}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            <div className="relative mx-auto lg:absolute inset-x-0 lg:inset-x-auto lg:top-1/2 lg:-translate-y-1/2 lg:right-12 bg-white rounded-[24px] p-8 md:p-10 shadow-lg lg:shadow-2xl w-full lg:w-[480px] z-10 border border-gray-100 lg:border-none">
              <h3 className="text-3xl font-serif text-gray-800 mb-2 text-center">
                ¿Cómo podemos ayudarte?
              </h3>
              <p className="text-gray-500 text-base mb-8 text-center">
                Estamos aquí para acompañarte en cada paso
              </p>

              <div className="space-y-4">
                <input
                  name="nombre"
                  type="text"
                  placeholder="Nombre Completo"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2C5C96]/20 focus:border-[#2C5C96] outline-none transition-all bg-[#FCFBFA] text-sm"
                  onChange={handleChange}
                  value={formData.nombre}
                  required
                />

                <input
                  name="telefono"
                  type="tel"
                  placeholder="Teléfono"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2C5C96]/20 focus:border-[#2C5C96] outline-none transition-all bg-[#FCFBFA] text-sm"
                  onChange={handleChange}
                  value={formData.telefono}
                  required
                />

                <textarea
                  name="mensaje"
                  rows="4"
                  placeholder="Mensaje"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#2C5C96]/20 focus:border-[#2C5C96] outline-none transition-all resize-none bg-[#FCFBFA] text-sm"
                  onChange={handleChange}
                  value={formData.mensaje}
                  required
                ></textarea>
              </div>

              <div className="flex items-center space-x-3 mt-6 mb-8">
                <input
                  type="checkbox"
                  id="llamarme"
                  className="w-5 h-5 text-[#2C5C96] border-gray-300 rounded focus:ring-[#2C5C96] cursor-pointer"
                />
                <label
                  htmlFor="llamarme"
                  className="text-sm text-gray-600 cursor-pointer select-none"
                >
                  Prefiero que me llamen
                </label>
              </div>

              <button
                className="w-full bg-[#2C5C96] hover:bg-blue-800 text-white font-medium py-4 rounded-xl transition-colors text-base"
                onClick={pressEnviar}
              >
                Enviar mensaje
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contacto;
