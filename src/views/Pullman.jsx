import "../App.css";
import Header from "../components/Header";
import ImagenSliderPullman from "../components/ImagenSliderPullman";
import Footer from "../components/Footer";
import { useInView } from "react-intersection-observer";
import { FaPhone } from "react-icons/fa6";

function Pullman() {
  const { ref: ele, inView: eleIsVisible } = useInView();
  return (
    <div className="overflow-hidden bg-wite backdrop-blur-lg">
      <Header />

      <div className="container mx-auto ">
        <div className="w-full flex flex-col md:p-10">
          <div className="w-full flex flex-col items-center justify-center ">
            <img src="./images/4.png" className="md:w-[150px] bg-sm-blue" />
            <div>
            <a
              className="w-full my-5 flex items-center justify-center align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-sm-blue text-white shadow-md shadow-gray-900/10 hover:shadow-lg"
              type="button"
              href="tel:+526622120500"
            >
              <FaPhone size={20} className="mr-5" />{" "}
              <span>SOLICITAR INFORMACIÓN</span>
            </a>
            </div>
          </div>
          <div className="w-full flex items-center justify-center md:h-[500px]">
            <ImagenSliderPullman />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Pullman;
