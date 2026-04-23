import "../App.css";
import Header from "../components/Header";
import ImagenSliderFlorea from "../components/ImagenSliderFlorea";
import Footer from "../components/Footer";
import { useInView } from "react-intersection-observer";
import { FaPhone } from "react-icons/fa6";
import { GiTombstone } from "react-icons/gi";

function Tanatologia() {
  const { ref: ele, inView: eleIsVisible } = useInView();
  return (
    <div className="overflow-hidden bg-wite backdrop-blur-lg">
      <Header />

      <div className="container mx-auto py-10">
        <div className="flex w-full flex-col items-center justify-center mt-10">
          <h6 className=" text-3xl font-semibold text-sm-blue">Tanatología</h6>
          <p className="mt-2 mb-4 font-normal text-gray-500 text-lg">
            Grupo San Martín en colaboración con la Asociación Paliativa de
            Tanatología de Sonora (APATS) abren el primer grupo de duelo
            impartiendo desde el año 2014.
          </p>
        </div>
        <div className="w-full flex flex-col md:flex-row-reverse md:p-10 space-x-10">
          <div className="w-full md:w-3/4 flex flex-col items-center justify-center bg-white px-20">
            <p className="mt-2 mb-4 font-semibold text-sm-blue text-lg">
              ¿Que es un Grupo de Ayuda Mutua?
            </p>
            <p className="mt-2 mb-4 font-normal text-gray-500 text-lg">
              Es un Grupo de Ayuda Mutua para personas en duelo, es entonces un
              conjunto de personas que están enfrentando el dolor por la muerte
              de un ser querido y que deciden reunirse de manera voluntaria,
              para curar el dolor de la muerte y elaborar su proceso de duelo.
            </p>
            <p className="mt-2 mb-4 font-normal text-gray-500 text-lg">
              <span className="text-sm-blue font-semibold">
                ¿Qué encuentran los asistentes en el Grupo de Ayuda Mutua para
                Personas en Duelo?
              </span>
              <br />
              1. Compartir sus sentimientos, emociones y experiencias
              <br />
              2. Aprender acerca de su proceso de duelo, ofreciéndole al
              participante la oportunidad de hablar sobre los problemas que le
              afectan o las elecciones que tiene que hacer
              <br />
              3. Escuchar a otros que comparten los mismos sentimientos y
              experiencias
              <br />
              4. Ayudar a otros, compartiendo ideas, información, anécdotas y
              brindando su apoyo
              <br />
              5. Ofrecer al doliente un descanso y una oportunidad de salir de
              casa
              <br />
              6. Fomentar en él el cuidado personal, salvaguardando así su salud
              y bienestar personal
              <br />
              7. Saber que no están solos
            </p>
            <p className="mt-2 mb-4 font-normal text-gray-500 text-lg">
              El grupo esta a cargo de profesionales de la tanatología,
              psicología y psicoterapia con amplia experiencia en acompañar en
              procesos de muerte y duelo.
            </p>
           
          </div>
          <div className="w-full md:w-1/4 flex items-center justify-center">
            <ImagenSliderFlorea />
          </div>
        </div>
        <div className="flex w-full flex-col items-center justify-center">
        <p className="mt-2 mb-4 font-semibold text-gray-500 text-lg">
              Sesiones de Tanatología Sin costo todos los martes en un horario
              de 7:30 pm en CIC-Veracruz #80 esquina con Yáñez Col. San Benito
            </p>
            <div className="my-10">
              <a
                className="w-full my-5 flex items-center justify-center align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-sm-blue text-white shadow-md shadow-gray-900/10 hover:shadow-lg"
                type="button"
                href="tel:+526624760848"
              >
                <FaPhone size={20} className="mr-5" />{" "}
                <span>SOLICITAR INFORMACIÓN</span>
              </a>
            </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Tanatologia;
