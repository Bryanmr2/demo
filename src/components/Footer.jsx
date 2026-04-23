import { Link } from "react-router-dom";
import recoAzulBg from "../assets/images/reco-azul.png";
import smLogoBlanco from "../assets/images/sm-logo-blanco.webp";
import smGrupoFunerarioBlanco from "../assets/images/sm-grupofunerario-blanco.png";
import planSmBlanco from "../assets/images/plan-sm-blanco.png";
import smParqueFuneralBlanco from "../assets/images/sm-parquefuneral-blanco.png";
import pullmanLogoBlanco from "../assets/images/pullman-logo-blanco.png";
import floreaLogoBlanco from "../assets/images/florea-logo-blanco.png";
import recoLogoBlanco from "../assets/images/reco-logo-blanco.png";

const groupBrands = [
  { name: "San Martín Grupo Funerario", logo: smGrupoFunerarioBlanco },
  { name: "Plan SM", logo: planSmBlanco },
  { name: "Parque Funeral San Martín", logo: smParqueFuneralBlanco },
  { name: "Pullman", logo: pullmanLogoBlanco },
  { name: "Florea", logo: floreaLogoBlanco },
  { name: "RECO", logo: recoLogoBlanco },
];

function Footer() {
  return (
    <footer
      id="contacto"
      className="relative overflow-hidden border-t border-white/[0.08] text-white"
      style={{
        backgroundColor: "#04101A",
        backgroundImage: `url(${recoAzulBg})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        backgroundSize: "cover",
      }}
    >
      62
      <div className="absolute inset-0 z-0 bg-[#0B1C2C]/80" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0B1C2C] via-[#0B1C2C]/80 to-transparent" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-14">
          <div className="flex flex-col items-start">
            <img
              src={smLogoBlanco}
              alt="San Martín Grupo Funerario"
              className="h-10 w-auto object-contain sm:h-12"
              loading="lazy"
            />
            <p className="mt-8 max-w-[500px] font-display text-[2.2rem] leading-[1.1] text-white sm:text-[2.6rem] lg:text-[3rem]">
              Honramos la vida que fue, abrazamos el corazón que se queda.
            </p>
            <div className="mt-8">
              <a
                href="tel:+526622969924"
                className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-8 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 hover:bg-[#1f4a7c] outline-none"
              >
                Contáctanos
              </a>
            </div>
          </div>

          <div className="lg:pl-10">
            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/50">
              Navegación
            </p>
            <nav className="flex flex-col gap-4 text-sm text-white/80">
              <Link
                to="/"
                className="w-fit transition duration-300 hover:text-white outline-none"
              >
                Inicio
              </Link>
              <Link
                to="/servicios"
                className="w-fit transition duration-300 hover:text-white outline-none"
              >
                Servicios
              </Link>
              <Link
                to="/contacto"
                className="w-fit transition duration-300 hover:text-white outline-none"
              >
                Contacto
              </Link>
            </nav>
          </div>

          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/50">
              Contacto
            </p>
            <div className="flex flex-col gap-5 text-sm text-white/80">
              <p className="border-b border-white/10 pb-4">
                Hermosillo, Sonora
              </p>
              <a
                href="tel:+526622969924"
                className="border-b border-white/10 pb-4 w-full block transition duration-300 hover:text-white outline-none"
              >
                +52 662 296 9924
              </a>
              <a
                href="mailto:contacto@corporativoreco.com"
                className="border-b border-white/10 pb-4 w-full block transition duration-300 hover:text-white outline-none"
              >
                contacto@corporativoreco.com
              </a>
              <p className="pt-1">Atención humana 24/7</p>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10">
          <p className="mb-8 text-[10px] uppercase tracking-[0.25em] text-white/50">
            Marcas del grupo
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:flex lg:flex-row lg:justify-between lg:items-center">
            {groupBrands.map((brand) => (
              <div
                key={brand.name}
                className="flex justify-center items-center lg:w-auto"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-8 sm:max-h-10 w-auto object-contain opacity-70 transition duration-300 hover:opacity-100 grayscale hover:grayscale-0"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10 bg-[#06111A]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 text-xs text-white/50 sm:px-8 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <p>© 2026 San Martín. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link
              to="/aviso-privacidad"
              className="transition hover:text-white outline-none"
            >
              Aviso de Privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
