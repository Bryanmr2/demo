import { useState } from "react";
import imgMatriz1 from "../assets/images/img_2.jpeg";
import imgMatriz2 from "../assets/images/afn.jpeg";
import imgSucursal1 from "../assets/images/fachada_sucursal.jpg";
import imgParque1 from "../assets/images/img_1.jpeg";
import imgParque2 from "../assets/images/parque2.png";
import imgObregon1 from "../assets/images/funeraria_san_martin_obregon.webp";
import imgObregon2 from "../assets/images/ob_2.jpeg";
import imgObregon3 from "../assets/images/ob_3.jpeg";
import imgObregon4 from "../assets/images/ob_4.jpeg";
import imgObregon5 from "../assets/images/ob_5.jpeg";
import imgObregon6 from "../assets/images/ob_6.jpeg";

const Address = () => {
  const locations = [
    {
      id: "matriz",
      title: "Hermosillo Matriz",
      address: "Blvd. Luis Encinas J. 1, Centro, 83000, Hermosillo, Sonora",
      tel: "6622120500",
      mapUrl:
        "https://maps.google.com/maps?q=Funeraria%20San%20Martin%20Blvd.%20Luis%20Encinas%20Hermosillo&t=&z=15&ie=UTF8&iwloc=&output=embed",
      images: [imgMatriz1, imgMatriz2],
    },
    {
      id: "sucursal",
      title: "Sucursal Hermosillo",
      address: "C. Jose Carmelo 435, 83180, Hermosillo, Sonora",
      tel: "6622166969",
      mapUrl:
        "https://maps.google.com/maps?q=Funeraria%20San%20Martin%20Jose%20Carmelo%20Hermosillo&t=&z=15&ie=UTF8&iwloc=&output=embed",
      images: [imgSucursal1],
    },
    {
      id: "parque",
      title: "Parque San Martín",
      address: "Carretera a Kino Km 13.5, Bahía de La Paz, 83220, Hermosillo",
      tel: "6622601317",
      mapUrl:
        "https://maps.google.com/maps?q=Parque%20Funeral%20San%20Martin%20Carretera%20Kino%20Hermosillo&t=&z=15&ie=UTF8&iwloc=&output=embed",
      images: [imgParque1, imgParque2],
    },
    {
      id: "obregon",
      title: "Cd. Obregón",
      address: "Blvd. Rodolfo Elías Calles 320, Centro, 85000, Obregón",
      tel: "6444173737",
      mapUrl:
        "https://maps.google.com/maps?q=Funeraria%20San%20Martin%20Rodolfo%20Elias%20Calles%20Ciudad%20Obregon&t=&z=15&ie=UTF8&iwloc=&output=embed",
      images: [
        imgObregon1,
        imgObregon2,
        imgObregon3,
        imgObregon4,
        imgObregon5,
        imgObregon6,
      ],
    },
  ];

  const [activeLocation, setActiveLocation] = useState(locations[0]);
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="w-full max-w-7xl mx-auto mt-16 px-4">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-2xl md:text-3xl font-serif text-gray-800 whitespace-nowrap">
          Nuestras Ubicaciones
        </h2>
        <div className="flex-grow h-px bg-gray-200"></div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 bg-white rounded-3xl shadow-sm border border-gray-100 p-4 flex flex-col gap-2">
          {locations.map((loc) => {
            const isActive = activeLocation.id === loc.id;
            return (
              <button
                key={loc.id}
                onClick={() => {
                  setActiveLocation(loc);
                  setShowMap(false);
                }}
                className={`text-left w-full p-4 rounded-2xl flex flex-col transition-all ${
                  isActive ? "bg-[#F9F6F0]" : "bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    <div
                      className={isActive ? "text-[#2C5C96]" : "text-gray-300"}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <h3
                      className={`font-serif text-[17px] ${
                        isActive ? "text-gray-900 font-bold" : "text-gray-600"
                      }`}
                    >
                      {loc.title}
                    </h3>
                  </div>
                  <div className="text-gray-300">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>

                {isActive && (
                  <div className="pl-10 mt-1 pr-4">
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {loc.address}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col">
          <div className="w-full h-[250px] md:h-[400px] rounded-2xl overflow-hidden relative mb-8">
            {showMap ? (
              <iframe
                src={activeLocation.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${activeLocation.title}`}
                className="absolute inset-0 w-full h-full"
              ></iframe>
            ) : (
              <img
                src={activeLocation.images[0]}
                alt={activeLocation.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
          </div>

          <div className="px-2 pb-2">
            <h2 className="text-3xl font-serif text-gray-800 mb-3">
              {activeLocation.title}
            </h2>
            <p className="text-gray-500 mb-8 max-w-xl text-base">
              {activeLocation.address}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setShowMap(!showMap)}
                  className="flex items-center space-x-2 bg-[#E8F0F8] hover:bg-[#D4E0EE] text-[#2C5C96] font-medium py-2.5 px-6 rounded-xl transition-colors text-sm"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{showMap ? "Ver Fotos" : "Cómo llegar"}</span>
                </button>

                <a
                  href={`tel:${activeLocation.tel}`}
                  className="flex items-center space-x-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-medium py-2.5 px-6 rounded-xl transition-colors text-sm"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>Llamar</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;
