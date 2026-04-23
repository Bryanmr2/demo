import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";

const Services = () => {
  const [element, setElement] = useState(0);
  const { ref: ele1, inView: ele1IsVisible } = useInView();
  const { ref: ele2, inView: ele2IsVisible } = useInView();
  const { ref: ele3, inView: ele3IsVisible } = useInView();

  return (
    <section className="flex relative justify-center md:px-5 md:my-10 pb-10 py-20  bg-white">
      <div className="group grid grid-cols-1 md:grid-cols-2 md:gap-3 w-full mx-2 md:mx-32 bg-white">
        <div className="md:col-span-2 p-10">
          <div className="text-4xl font-bold text-sm-blue">
            Nuestros{" "}
            <span className="font-medium text-sm-bluec">Servicios</span>
          </div>
          <hr className="h-1 mt-2 bg-white" />
        </div>

        <div
          ref={ele1}
          onMouseEnter={() => setElement(1)}
          onMouseLeave={() => setElement(0)}
          className={`group md:h-26 md:group-hover:h-28 hover:!h-64 md:hover:!h-44 w-full lg:flex bg-white rounded shadow-xl my-5 ${
            ele1IsVisible
              ? "duration-1000 delay-100 opacity-100 translate-x-0 backdrop-blur-xl"
              : "opacity-0 translate-x-[-100%] backdrop-blur-none"
          }`}
        >
          <Link
            to="/funeraria"
            className="flex w-full flex-row my-4 justify-center items-center"
          >
            <div className="h-28 lg:h-auto lg:w-40 flex justify-center items-center bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden">
              <img src="./images/icon1.png" className="h-16 w-16" />
            </div>
            <div className="flex flex-col w-full justify-center items-center leading-normal text-sm-blue">
              <div
                className={`mb-2 font-semibold text-2xl ${
                  element == 1
                    ? "duration-300 delay-75"
                    : "duration-300 delay-100"
                }`}
              >
                Funeraria
              </div>
              <div
                className={`font-semibold text-sm mb-2 ${
                  element == 1
                    ? "visible duration-300 delay-200"
                    : "hidden duration-300 delay-200"
                }`}
              >
                Nuestros servicios funerarios cuentan con más de 25 años de
                experiencia localmente.
              </div>
            </div>
          </Link>
        </div>

        <div
          onMouseEnter={() => setElement(2)}
          onMouseLeave={() => setElement(0)}
          className={`group md:h-26 md:group-hover:h-28 hover:!h-64 md:hover:!h-44 w-full lg:flex bg-white rounded shadow-xl my-5 ${
            ele1IsVisible
              ? " duration-1000 delay-100 opacity-100 translate-x-0 backdrop-blur-xl"
              : "opacity-0 translate-x-[100%] backdrop-blur-none"
          }`}
        >
          <Link
            to="/planes-prevision"
            className="flex w-full flex-row my-4 justify-center items-center"
          >
            <div className="h-28 lg:h-auto lg:w-40 flex justify-center items-center bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden">
              <img src="./images/icon2.png" className="h-16 w-16" />
            </div>
            <div className="p-4 flex flex-col w-full justify-center items-center leading-normal text-sm-blue">
              <div
                className={`font-semibold mb-2 text-2xl ${
                  element == 2
                    ? "duration-300 delay-75"
                    : "duration-300 delay-100"
                }`}
              >
                Planes a Futuro
              </div>
              <div
                className={`font-semibold text-sm mb-2 ${
                  element == 2
                    ? "visible duration-300 delay-200"
                    : "hidden duration-300 delay-200"
                }`}
              >
                Dale tranquilidad a tu familia con un plan funerario previsor,
                conóce nuestras opciones.
              </div>
            </div>
          </Link>
        </div>

        <div
          ref={ele2}
          onMouseEnter={() => setElement(3)}
          onMouseLeave={() => setElement(0)}
          className={`group md:h-26 md:group-hover:h-28 hover:!h-64 md:hover:!h-44 w-full lg:flex bg-white rounded shadow-xl my-5 ${
            ele2IsVisible
              ? "duration-1000 delay-100 opacity-100 translate-x-0 backdrop-blur-xl"
              : "opacity-0 translate-x-[-100%] backdrop-blur-none"
          }`}
        >
          <Link to="/parque" className="flex w-full">
            <div className="h-28 lg:h-auto lg:w-40 flex justify-center items-center bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden">
              <img src="./images/icon3.png" className="h-16 w-16" />
            </div>
            <div className="p-4 flex flex-col w-full justify-center items-center leading-normal text-sm-blue">
              <div
                className={`font-semibold mb-2 text-2xl ${
                  element == 3
                    ? "duration-300 delay-75"
                    : "duration-300 delay-100"
                }`}
              >
                Parque Funeral
              </div>
              <div
                className={`font-semibold text-sm mb-2 ${
                  element == 3
                    ? "visible duration-300 delay-200"
                    : "hidden duration-300 delay-200"
                }`}
              >
                Un lugar diferente, tranquilo y solemne. El lugar ideal para tu
                descanso eterno.
              </div>
            </div>
          </Link>
        </div>

        <div
          onMouseEnter={() => setElement(4)}
          onMouseLeave={() => setElement(0)}
          className={`group md:h-26 md:group-hover:h-28 hover:!h-64 md:hover:!h-44 w-full lg:flex bg-white rounded shadow-xl my-5 ${
            ele2IsVisible
              ? " duration-1000 delay-100 opacity-100 translate-x-0 backdrop-blur-xl"
              : "opacity-0 translate-x-[100%] backdrop-blur-none"
          }`}
        >
          <Link to="/tanatologia" className="flex w-full">
            <div className="h-28 lg:h-auto lg:w-40 flex justify-center items-center bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden">
              <img src="./images/icon4.png" className="h-16 w-16" />
            </div>
            <div className="p-4 flex flex-col w-full justify-center items-center leading-normal text-sm-blue">
              <div
                className={`font-bold mb-2 text-2xl ${
                  element == 4
                    ? "duration-300 delay-75"
                    : "duration-300 delay-100"
                }`}
              >
                Tanatología
              </div>
              <div
                className={`font-semibold text-sm mb-2 ${
                  element == 4
                    ? "visible duration-300 delay-200"
                    : "hidden duration-300 delay-200"
                }`}
              >
                Brindamos apoyo en los difíciles tiempos después de haber
                perdido un ser querido.
              </div>
            </div>
          </Link>
        </div>

        <div
          ref={ele3}
          onMouseEnter={() => setElement(5)}
          onMouseLeave={() => setElement(0)}
          className={`group md:h-26 md:group-hover:h-28 hover:!h-64 md:hover:!h-44 w-full lg:flex bg-white rounded shadow-xl my-5 ${
            ele3IsVisible
              ? "duration-1000 delay-100 opacity-100 translate-x-0 backdrop-blur-xl"
              : "opacity-0 translate-x-[-100%] backdrop-blur-none"
          }`}
        >
          <a
            href="https://www.instagram.com/floreafloreria/?hl=es"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full"
          >
            <div className="h-28 lg:h-auto lg:w-40 flex justify-center items-center bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden">
              <img src="./images/icon5.png" className="h-16 w-16" />
            </div>
            <div className="p-4 flex flex-col w-full justify-center items-center leading-normal text-sm-blue">
              <div
                className={`font-bold mb-2 text-2xl ${
                  element == 5
                    ? "duration-300 delay-75"
                    : "duration-300 delay-100"
                }`}
              >
                Floreria
              </div>
              <div
                className={`font-semibold text-sm mb-2 ${
                  element == 5
                    ? "visible duration-300 delay-200"
                    : "hidden duration-300 delay-200"
                }`}
              >
                Arreglos funerarios de la mejor calidad, así como arreglos
                externos para cualquier ocasión.
              </div>
            </div>
          </a>
        </div>

        <div
          onMouseEnter={() => setElement(6)}
          onMouseLeave={() => setElement(0)}
          className={`group md:h-26 md:group-hover:h-28 hover:!h-64 md:hover:!h-44 w-full lg:flex bg-white rounded shadow-xl my-5 ${
            ele3IsVisible
              ? " duration-1000 delay-100 opacity-100 translate-x-0 backdrop-blur-xl"
              : "opacity-0 translate-x-[100%] backdrop-blur-none"
          }`}
        >
          <a
            href="https://www.instagram.com/pullmansonora/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full"
          >
            <div className="h-28 lg:h-auto lg:w-40 flex justify-center items-center bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden">
              <img src="./images/icon7.png" className="h-16 w-16" />
            </div>
            <div className="p-4 flex flex-col w-full justify-center items-center leading-normal text-sm-blue">
              <div
                className={`font-bold mb-2 text-2xl text-center ${
                  element == 6
                    ? "duration-300 delay-75"
                    : "duration-300 delay-100"
                }`}
              >
                Servicio de Transporte
              </div>
              <div
                className={`font-semibold text-sm mb-2 ${
                  element == 6
                    ? "visible duration-300 delay-200"
                    : "hidden duration-300 delay-200"
                }`}
              >
                Pullman de Sonora te brinda servicios de transporte en servicios
                funerarios, viajes y más.
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
