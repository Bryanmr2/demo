import React, { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
//import Video from "/videos/tutorial.mp4";
import Image from "/images/bg-funeraria.jpeg";
import Footer from "../components/Footer";
import {
  FaBuilding,
  FaCheck,
  FaEye,
  FaFile,
  FaFileSignature,
  FaHandHolding,
  FaPencil,
  FaPhone,
} from "react-icons/fa6";
import { useLocation } from "react-router-dom";
import Address from "../components/Address";
import { useInView } from "react-intersection-observer";
import Slider from "../components/Slider";

import convenio_1 from "../assets/images/convenio/conv1.png";
import convenio_2 from "../assets/images/convenio/conv2.png";
import convenio_3 from "../assets/images/convenio/conv3.png";
import convenio_4 from "../assets/images/convenio/conv4.png";
import convenio_5 from "../assets/images/convenio/conv5.png";
import convenio_6 from "../assets/images/convenio/conv6.png";
import convenio_7 from "../assets/images/convenio/conv7.png";
import convenio_8 from "../assets/images/convenio/conv8.png";
import convenio_9 from "../assets/images/convenio/conv9.png";
import convenio_10 from "../assets/images/convenio/conv10.png";
import convenio_11 from "../assets/images/convenio/conv11.png";
import convenio_12 from "../assets/images/convenio/conv12.png";
import convenio_13 from "../assets/images/convenio/conv13.png";
import convenio_14 from "../assets/images/convenio/conv14.png";
import convenio_15 from "../assets/images/convenio/conv15.png";
import convenio_16 from "../assets/images/convenio/conv16.png";

import slide_image_1 from "../assets/images/afn.jpeg";
import slide_image_2 from "../assets/images/img_2.jpeg";
import slide_image_3 from "../assets/images/fachada_sucursal.jpg";
//import slide_image_4 from "../assets/images/img_4.jpeg";
//import slide_image_5 from "../assets/images/img_5.jpeg";

const imageSlider = [
  slide_image_1,
  slide_image_2,
  slide_image_3,
  //slide_image_4,
  //slide_image_5,
];

const Funeraria = () => {
  const { ref: ele, inView: eleIsVisible } = useInView();
  const { ref: ele1, inView: ele1IsVisible } = useInView();
  const { ref: ele2, inView: ele2IsVisible } = useInView();
  const [image, setImage] = useState(imageSlider[0]);
  const location = useLocation();
  const lastHash = useRef("");

  const message = [
    "Excelente servicio y atención por parte de toda la personal.  Gracias.",
    "Muy buen servicio excelente trato del personal .",
    "Personal muy amable, instalaciones en muy buen estado .",
    "Gracias por su buen servicio muy agradecido con todo el personal.",
    "La atención del personal desde administrativo, carroza y capilla muy buen servicio que califico excelente. Gracias por su trato muy humano.",
  ];

  const convenios = [
    convenio_1,
    convenio_2,
    convenio_3,
    convenio_4,
    convenio_5,
    convenio_6,
    convenio_7,
    convenio_8,
    convenio_9,
    convenio_10,
    convenio_11,
    convenio_12,
    convenio_13,
    convenio_14,
    convenio_15,
    convenio_16,
  ];

  useEffect(() => {
    let currentIndex = 0;

    const change = () => {
      currentIndex = (currentIndex + 1) % imageSlider.length;
      setImage(imageSlider[currentIndex]);
    };

    const interval = setInterval(change, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      lastHash.current = location.hash.slice(1); // safe hash for further use after navigation
    }

    if (lastHash.current && document.getElementById(lastHash.current)) {
      setTimeout(() => {
        document
          .getElementById(lastHash.current)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        lastHash.current = "";
      }, 100);
    }
  }, [location]);
  return (
    <div className=" overflow-hidden ">
      <Header />
      <div className="container mx-auto">
        <div className="video">
          <img src={Image} className="cover bg-center " />
        </div>
        <div className="pt-24 md:pt-[600px] z-10 h-28 md:h-80 w-full flex flex-col justify-start items-center  bg-opacity-10 visible duration-300 delay-200">
          <span className="font-bold text-sm-blue md:bg-transparent bg-white text-3xl md:text-6xl ml-5 w-full">FUNERARIA</span>
          <span className="text-2xl text-sm-blue bg-white rounded p-2 font-bold ml-5 w-full mt-3">
            SAN MARTÍN
          </span>
        </div>

        <div className=" container z-20 pt-28 md:pt-36">
          <div className="bg-white h-36 mx-5 rounded-t-md flex items-center justify-center border shadow-lg flex-col md:flex-row px-10">
            <span className="md:text-2xl font-bold text-sm-blue md:ml-5 w-full md:w-9/12 text-center md:text-left justify-center md:justify-end items-center">
              ¿QUÉ HACER EN CASO DE ALGUNA DEFUNCIÓN?
            </span>
            <a
              className="md:w-3/12 flex items-center justify-center align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-sm-blue text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
              type="button"
              href="tel:+526622120500"
            >
              <FaPhone size={20} className="mr-5" />{" "}
              <span>SOLICITAR INFORMACIÓN</span>
            </a>
          </div>
        </div>

        <section className="pb-20  bg-white" ref={ele}>
          <div className={`container mx-auto px-4 bg-white `}>
            <div className="flex flex-wrap items-center mt-10 md:pt-20">
              <div
                className={`w-full md:w-5/12 px-4 mr-auto ml-auto flex flex-col justify-center py-5 ${
                  eleIsVisible
                    ? " duration-1000 delay-300 opacity-100 translate-y-0"
                    : "opacity-0 translate-x-[-100%] backdrop-blur-none"
                }`}
              >
                <div className="text-gray-600 p-3 text-center inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg rounded-full bg-sm-blue">
                  <FaBuilding size={20} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-sm-blue">
                  ¿Quiénes somos?
                </h3>
                <p className="leading-relaxed mt-4 mb-4 font-normal text-gray-500 text-lg text-justify">
                  Grupo funerario San Martín es el mas grande del noroeste de
                  México, hemos reunidos un equipo de gran calidad humana,
                  siempre comprometido y en constante capacitación.
                </p>
                <p className="leading-relaxed mt-4 mb-4 font-normal text-gray-500 text-lg text-justify">
                  Esto para poder dar el mejor servicio y brindar a la familia
                  la tranquilidad, privacidad y comodidad que necesitan para la
                  despedida de su ser querido.
                </p>
              </div>

              <div
                className={`w-full md:w-4/12 px-4 mr-auto ml-auto ${
                  eleIsVisible
                    ? " duration-1000 delay-300 opacity-100 translate-y-0"
                    : "opacity-0 translate-x-[100%] backdrop-blur-none"
                }`}
              >
                <div className="relative flex flex-col min-w-0 break-words w-full mb-3 shadow-lg rounded-lg bg-sm-blue">
                  {/* <img
                    alt="..."
                    src={image}
                    className="w-full align-middle rounded-t-lg"
                  /> */}
                  <div
                    className="bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${image})`,
                      transition: "2s",
                      width: "auto",
                      height: "280px",
                    }}
                  ></div>
                  <blockquote className="relative p-1 mb-4">
                    <svg
                      preserveAspectRatio="none"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 583 95"
                      className="absolute left-0 w-full block"
                      style={{
                        height: "95px",
                        top: "-94px",
                      }}
                    >
                      <polygon
                        points="-30,95 583,95 583,65"
                        className="text-sm-blue fill-current"
                      ></polygon>
                    </svg>
                    <h4 className="text-xl font-bold text-white">
                      Funeraria San Martín
                    </h4>
                    <p className="text-xs font-light mt-2 text-white">
                      Grupo funerario San Martín es el mas grande del noroeste
                      de México.
                    </p>
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap mt-10">
            <div className=" pt-6 w-full md:w-6/12 px-4 text-center">
              <div className="relative flex flex-col min-h-[250px] break-words border-2 border-sm-blue text-sm-blue w-full mb-8 shadow-lg rounded-lg duration-300 transform transition-height hover:scale-105">
                <div className="px-4 py-5 flex-auto">
                  <div className="text-sm-blue p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-sm-blue">
                    <FaPencil size={20} className="text-white" />
                  </div>
                  <h6 className=" text-2xl font-semibold text-sm-blue">
                    Misión
                  </h6>
                  <p className="mt-2 mb-4 font-normal text-gray-500 text-lg">
                    Brindar un servicio de la más alta calidad, enfocado en la experiencia del cliente y guiado por nuestros valores, superando sus expectativas en cada momento.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 w-full md:w-6/12 px-4 text-center">
              <div className="relative flex flex-col min-h-[250px] break-words border-2 border-sm-blue text-sm-blue w-full mb-8 shadow-lg rounded-lg duration-300 transform transition-height hover:scale-105">
                <div className="px-4 py-5 flex-auto">
                  <div className="text-sm-blue p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-sm-blue">
                    <FaEye size={20} className="text-white" />
                  </div>
                  <h6 className=" text-2xl font-semibold text-sm-blue">
                    Visión
                  </h6>
                  <p className="mt-2 mb-4 font-normal text-gray-500 text-lg">
                    Ser la empresa líder en el norte de México en nuestro sector, reconocida por la calidad de nuestros servicios y el talento humano que, con calidez y trato amable, genera experiencias excepcionales para nuestros cliente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="flex h-auto py-5 container"
          id="que-hacer-en-caso-de-una-defuncion"
        >
          <div className="flex flex-col justify-center md:justify-start items-center w-full mt-5 md:mt-32 md:px-40">
            <div className="text-4xl font-bold text-sm-blue text-center md:text-left">
              Servicio de necesidad de emergencia funeraria
            </div>
            <p className="text-xl font-normal text-gray-500 w-full text-center py-5">
              Para estos momentos difíciles y de una partida inesperada en casa,
              te compartimos las siguientes recomendaciones:
            </p>
            <hr className="h-1 mt-2 bg-white" />
            <ol
              ref={ele1}
              className={`relative border-s border-gray-200 w-full`}
            >
              <li
                className={`ms-6 mt-10 ${
                  ele1IsVisible
                    ? "duration-1000 delay-200 opacity-100 translate-x-0"
                    : "opacity-0 translate-x-[-100%] backdrop-blur-none"
                }`}
              >
                <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white">
                  <FaHandHolding className="text-sm-blue" size={20} />
                </span>
                <h3 className="ml-5 mb-1 text-2xl font-semibold text-sm-blue">
                  Mantén la calma
                </h3>
                <p className="px-2 md:px-0 md:ml-5 text-lg font-normal text-gray-500 w-full text-justify">
                  Si la muerte fue por causas naturales, no es necesario dar
                  aviso a la policía .
                </p>
              </li>
              <li
                className={`ms-6 mt-10 ${
                  ele1IsVisible
                    ? "duration-1000 delay-100 opacity-100 translate-x-0"
                    : "opacity-0 translate-x-[-100%] backdrop-blur-none"
                }`}
              >
                <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white">
                  <FaFileSignature className="text-sm-blue" size={20} />
                </span>
                <h3 className="ml-5 mb-1 text-2xl font-semibold text-sm-blue ">
                  Certitificado Medico:
                </h3>
                <p className="px-2 md:px-0 md:ml-5 text-lg font-normal text-gray-500 w-full text-justify">
                El primer paso y más importante es llamar a funeraria para facilitar el contacto de algún doctor para que realice el certificado médico de defunción.
                </p>
              </li>

              <li
                className={`ms-6 mt-10 ${
                  ele1IsVisible
                    ? "duration-1000 delay-300 opacity-100 translate-x-0"
                    : "opacity-0 translate-x-[-100%] backdrop-blur-none"
                }`}
              >
                <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white">
                  <FaCheck className="text-sm-blue" size={20} />
                </span>
                <h3 className="ml-5 mb-1 text-2xl font-semibold text-sm-blue ">
                  Verifica datos
                </h3>
                <p className="px-2 md:px-0 md:ml-5 text-lg font-normal text-gray-500 w-full text-justify">
                  Revisa que el certificado de defunción que te entreguen cuente
                  con la identidad del médico que expide el documento y
                  especifique las circunstancias del deceso, así como la
                  correcta identidad de la persona que falleció (que no haya
                  errores en los nombres ni apellidos).
                </p>
              </li>
              <li
                className={`ms-6 mt-10 ${
                  ele1IsVisible
                    ? "duration-1000 delay-500 opacity-100 translate-x-0"
                    : "opacity-0 translate-x-[-100%] backdrop-blur-none"
                }`}
              >
                <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -start-3 ring-8 ring-white">
                  <FaFile className="text-sm-blue" size={20} />
                </span>
                <h3 className="ml-5 mb-1 text-2xl font-semibold text-sm-blue ">
                  Tramite de acta de defunción
                </h3>
                <p className="px-2 md:px-0 md:ml-5 text-lg font-normal text-gray-500 w-full text-justify">
                  Te ayudamos en gestionar el acta de defunción o puedes ir
                  directamente en registro civil (para este paso te van a
                  solicitar el certificado médico de defunción).
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="flex h-auto py-5 pb-10" id="red-funeraria">
          <div className="grid md:grid-cols-2 gap-2">
            <div>
              <Address />
            </div>

            <div className="h-full w-full flex">
              <img src="/images/mapa.png" />
            </div>
          </div>
        </section>

        <section className="bg-sm-blue">
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-5">
            <div className="w-full">
              <Slider options={{ align: "center" }}>
                {message.map((item, i) => (
                  // 2. flex-[0_0_50%] set the width of each card to 50% of the viewport
                  // for mobile devices we use 90% width
                  <div key={i} className="flex-[0_0_90%] md:flex-[0_0_30%]">
                    <blockquote
                      className="flex h-full flex-col justify-between bg-white p-6 shadow-sm sm:p-8"
                      key={i}
                    >
                      <div>
                        <div className="flex gap-0.5 text-sm-blue">
                          <svg
                            className="h-5 w-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>

                          <svg
                            className="h-5 w-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>

                          <svg
                            className="h-5 w-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>

                          <svg
                            className="h-5 w-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>

                          <svg
                            className="h-5 w-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>

                        <div className="mt-4">
                          <p className="mt-4 leading-relaxed text-gray-700">
                            {item}
                          </p>
                        </div>
                      </div>
                    </blockquote>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </section>

        <section className="bg-white" id="convenios">
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-5">
            <div className="w-full">
              <Slider options={{ align: "center" }} auto={false}>
                {convenios.map((item, i) => (
                  // 2. flex-[0_0_50%] set the width of each card to 50% of the viewport
                  // for mobile devices we use 90% width
                  <div
                    key={i}
                    className="flex-[0_0_90%] md:flex-[0_0_20%] justify-center items-center"
                  >
                    <img
                      src={item}
                      className="max-h-[150px] max-w-[150px] bg-center"
                    />
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Funeraria;
