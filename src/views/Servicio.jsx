import { useEffect } from "react";
import { motion } from "framer-motion";
import { BsPeopleFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import Header from "../components/Header";
import Footer from "../components/Footer";
import smLogoBlanco from "../assets/images/sm-logo-blanco.webp";
import smGrupoFunerarioBlanco from "../assets/images/sm-grupofunerario-blanco.png";
import smGrupoFunerarioAzul from "../assets/images/sm-grupofunerario-azul.png";
import planSmBlanco from "../assets/images/plan-sm-blanco.png";
import planSmAzul from "../assets/images/plan-sm-azul.png";
import smParqueFuneralBlanco from "../assets/images/sm-parquefuneral-blanco.png";
import smParqueFuneralAzul from "../assets/images/sm-parquefuneral-azul.png";
import introFuneraria from "../assets/images/funerary-service.jpg";
import planesFuturoService from "../assets/images/planes-futuro-service.jpg";
import parqueEntrada from "../assets/images/parque-funeral-entrada.png";
import floresFlorea from "../assets/images/corona-florea.png";
import pullmanSprinter from "../assets/images/pullman-sprinter.png";
import tanatologiaImg from "../assets/images/tanatologia-service.jpg";
import funepetImg from "../assets/images/funepet-service.jpg";
import floreaFlorLogoBlanco from "../assets/images/florea-flor-logo-blanco.png";
import floreaFlorLogoAzul from "../assets/images/florea-flor-logo-azul.png";
import pullmanIconoBlanco from "../assets/images/pullman-icono-logo-blanco.png";
import pullmanIconoAzul from "../assets/images/pullman-icono-logo-azul.png";
import funepetIconoBlanco from "../assets/images/funepet-icono-logo-blanco.png";
import funepetIconoAzul from "../assets/images/funepet-icono-logo-azul.png";

const services = [
  {
    id: "funeraria",
    title: "Funeraria",
    eyebrow: "Acompañamiento integral",
    accent: "Cercanía, respeto y guía en cada momento",
    description:
      "Brindamos un acompañamiento profesional y profundamente humano para ayudar a cada familia a transitar la despedida con serenidad, orden y respaldo en cada detalle del servicio.",
    highlights: [
      "Atención inmediata",
      "Coordinación integral",
      "Espacios dignos de despedida",
    ],
    bullets: [
      "Orientación clara desde el primer contacto",
      "Apoyo sensible y profesional durante todo el servicio",
      "Atención pensada para dar tranquilidad a la familia",
    ],
    image: introFuneraria,
    imagePosition: "object-center",
    phone: "6622120500",
    whatsapp: null,
    iconMenu: (
      <img
        src={smGrupoFunerarioBlanco}
        alt="Funeraria San Martín"
        className="h-7 w-auto object-contain"
      />
    ),
    iconSection: (
      <img
        src={smGrupoFunerarioAzul}
        alt="Funeraria San Martín"
        className="h-10 w-auto object-contain"
      />
    ),
  },
  {
    id: "planes-futuro",
    title: "Planes a Futuro",
    eyebrow: "Previsión funeraria",
    accent: "Tranquilidad hoy para proteger mañana",
    description:
      "Nuestros planes de previsión están pensados para brindar certeza, aliviar decisiones futuras y ofrecer a la familia un respaldo sereno, claro y financieramente responsable.",
    highlights: [
      "Planeación anticipada",
      "Respaldo transferible",
      "Mayor tranquilidad familiar",
    ],
    bullets: [
      "Opciones flexibles de acuerdo con cada necesidad",
      "Cobertura pensada para acompañar a largo plazo",
      "Prevención que da claridad en momentos sensibles",
    ],
    image: planesFuturoService,
    imagePosition: "object-center",
    phone: "6624332965",
    whatsapp: "526624332965",
    iconMenu: (
      <img
        src={planSmBlanco}
        alt="Planes a Futuro"
        className="h-7 w-auto object-contain"
      />
    ),
    iconSection: (
      <img
        src={planSmAzul}
        alt="Planes a Futuro"
        className="h-10 w-auto object-contain"
      />
    ),
  },
  {
    id: "parque-funeral",
    title: "Parque Funeral",
    eyebrow: "Espacios de permanencia",
    accent: "Un entorno sereno para honrar la memoria",
    description:
      "Creamos espacios de paz y permanencia donde la memoria puede ser honrada con respeto, calma y dignidad, en un entorno cuidado para acompañar el recuerdo a través del tiempo.",
    highlights: [
      "Entorno natural",
      "Espacios de homenaje",
      "Memoria con dignidad",
    ],
    bullets: [
      "Áreas pensadas para la contemplación y la visita",
      "Acompañamiento cercano en decisiones importantes",
      "Un espacio que transmite paz, orden y permanencia",
    ],
    image: parqueEntrada,
    imagePosition: "object-[50%_73%]",
    phone: "6622601318",
    whatsapp: null,
    iconMenu: (
      <img
        src={smParqueFuneralBlanco}
        alt="Parque Funeral"
        className="h-7 w-auto object-contain"
      />
    ),
    iconSection: (
      <img
        src={smParqueFuneralAzul}
        alt="Parque Funeral"
        className="h-10 w-auto object-contain"
      />
    ),
  },
  {
    id: "tanatologia",
    title: "Tanatología",
    eyebrow: "Apoyo humano",
    accent: "Escucha, contención y acompañamiento emocional",
    description:
      "Ofrecemos apoyo tanatológico para ayudar a las familias a transitar el duelo con contención, escucha profesional y un acompañamiento humano que aporta claridad en momentos difíciles.",
    highlights: [
      "Escucha profesional",
      "Contención emocional",
      "Acompañamiento sensible",
    ],
    bullets: [
      "Apoyo cercano para procesos de pérdida y duelo",
      "Atención humana desde una mirada profesional",
      "Orientación emocional para la familia",
    ],
    image: tanatologiaImg,
    imagePosition: "object-center",
    phone: "6622601318",
    whatsapp: null,
    iconMenu: <BsPeopleFill className="h-8 w-8" />,
    iconSection: <BsPeopleFill className="h-10 w-10 text-[#265C9A]" />,
  },
  {
    id: "floreria",
    title: "Florería",
    eyebrow: "Detalles de acompañamiento",
    accent: "Arreglos que expresan presencia y respeto",
    description:
      "Nuestra florería acompaña cada homenaje con arreglos sobrios y elegantes que ayudan a expresar cariño, respeto y cercanía cuando las palabras no son suficientes.",
    highlights: [
      "Arreglos sobrios",
      "Presencia elegante",
      "Acompañamiento sensible",
    ],
    bullets: [
      "Diseños apropiados para homenaje y despedida",
      "Atención al contexto y deseo de cada familia",
      "Opciones que transmiten respeto y cercanía",
    ],
    image: floresFlorea,
    imagePosition: "object-center",
    phone: "6624299720",
    whatsapp: "526624299720",
    iconMenu: (
      <img
        src={floreaFlorLogoBlanco}
        alt="Florea"
        className="h-7 w-auto object-contain"
      />
    ),
    iconSection: (
      <img
        src={floreaFlorLogoAzul}
        alt="Florea"
        className="h-12 w-auto object-contain"
      />
    ),
  },
  {
    id: "transporte",
    title: "Servicio de Transporte",
    eyebrow: "Coordinación y traslado",
    accent: "Respaldo logístico con respeto y puntualidad",
    description:
      "Nuestro servicio de transporte brinda apoyo logístico con puntualidad, coordinación y sensibilidad, asegurando que cada traslado se realice con el cuidado que la situación merece.",
    highlights: [
      "Traslados oportunos",
      "Coordinación precisa",
      "Logística con respeto",
    ],
    bullets: [
      "Respaldo confiable en momentos que requieren precisión",
      "Atención profesional durante cada traslado",
      "Apoyo logístico pensado para dar tranquilidad",
    ],
    image: pullmanSprinter,
    imagePosition: "object-center",
    phone: "6622992373",
    whatsapp: "526622992373",
    iconMenu: (
      <img
        src={pullmanIconoBlanco}
        alt="Pullman"
        className="h-7 w-auto object-contain"
      />
    ),
    iconSection: (
      <img
        src={pullmanIconoAzul}
        alt="Pullman"
        className="h-12 w-auto object-contain"
      />
    ),
  },
  {
    id: "mascotas",
    title: "Servicios Funerarios para Mascotas",
    eyebrow: "Acompañamiento con sensibilidad",
    accent: "Una despedida digna para quienes también son familia",
    description:
      "Acompañamos la despedida de mascotas con sensibilidad, respeto y cuidado, reconociendo el lugar profundo que ocupan en la vida y en el corazón de cada familia.",
    highlights: [
      "Despedida digna",
      "Atención cercana",
      "Cuidado para la familia",
    ],
    bullets: [
      "Opciones de homenaje con sensibilidad y respeto",
      "Acompañamiento humano para toda la familia",
      "Un servicio pensado para honrar un vínculo importante",
    ],
    image: funepetImg,
    imagePosition: "object-center",
    phone: "6624305672",
    whatsapp: "526624305672",
    iconMenu: (
      <img
        src={funepetIconoBlanco}
        alt="Funepet"
        className="h-7 w-auto object-contain"
      />
    ),
    iconSection: (
      <img
        src={funepetIconoAzul}
        alt="Funepet"
        className="h-12 w-auto object-contain"
      />
    ),
  },
];

const process = [
  {
    title: "Escuchamos",
    text: "Partimos de lo más importante: comprender el momento, la necesidad y el contexto de cada familia con sensibilidad y atención.",
  },
  {
    title: "Orientamos",
    text: "Presentamos alternativas claras, humanas y bien estructuradas para que cada decisión pueda tomarse con mayor tranquilidad.",
  },
  {
    title: "Acompañamos",
    text: "Coordinamos cada etapa del servicio con profesionalismo, cercanía y cuidado constante en los detalles que más importan.",
  },
];

const easePremium = [0.22, 1, 0.36, 1];

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: easePremium },
  },
};

const revealUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: easePremium },
  },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: easePremium },
  },
};

const ctaReveal = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, delay: 0.1, ease: easePremium },
  },
};
ServiceNavRow.propTypes = {
  service: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    accent: PropTypes.string.isRequired,
    iconMenu: PropTypes.node.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};
function ServiceNavRow({ service, index }) {
  return (
    <a
      href={`#${service.id}`}
      className="group flex items-center gap-4 rounded-[1.2rem] border border-white/12 bg-white/5 px-4 py-4 transition duration-300 hover:border-white/22 hover:bg-white/10"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
        {service.iconMenu}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.25em] text-white/45">
          {String(index + 1).padStart(2, "0")}
        </p>
        <p className="text-sm font-medium leading-tight text-white">
          {service.title}
        </p>
        <p className="text-xs text-white/55">{service.accent}</p>
      </div>
      <span className="ml-auto text-white/40 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
        →
      </span>
    </a>
  );
}

function ServiceShowcase({ service, index }) {
  const reverse = index % 2 !== 0;

  return (
    <motion.article
      id={service.id}
      variants={revealUp}
      className="scroll-mt-32 overflow-hidden rounded-[2.2rem] border border-black/6 bg-white/80 shadow-[0_18px_40px_rgba(15,23,42,0.06)]"
    >
      <div
        className={`grid items-stretch lg:grid-cols-[1.02fr_0.98fr] ${
          reverse
            ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
            : ""
        }`}
      >
        <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-[560px]">
          <motion.img
            src={service.image}
            alt={service.title}
            className={`absolute inset-0 h-full w-full object-cover ${service.imagePosition}`}
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.25, ease: easePremium }}
            viewport={{ once: true, amount: 0.18 }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,28,44,0.10)_0%,rgba(11,28,44,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,143,216,0.16),transparent_35%)]" />

          <div className="absolute left-6 top-6 rounded-full border border-white/14 bg-[#0B1C2C]/62 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white backdrop-blur-sm">
            {service.eyebrow}
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="rounded-[1.35rem] border border-white/14 bg-[#0B1C2C]/65 px-5 py-5 text-white backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.26em] text-white">
                Enfoque
              </p>
              <p className="mt-2 font-display text-[1.6rem] leading-[1.02] sm:text-[1.9rem] text-white">
                {service.accent}
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <motion.div variants={staggerContainer} className="h-full">
            <motion.div
              variants={staggerItem}
              className="flex items-start gap-4"
            >
              <div className="flex shrink-0 items-center justify-center mt-7 text-[#265C9A]">
                {service.iconSection}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#265C9A]/70">
                  Servicio {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-display text-[2.15rem] leading-[0.94] text-gray-900 sm:text-[2.9rem] lg:text-[3.25rem]">
                  {service.title}
                </h2>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {service.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full border border-[#265C9A]/[0.14] bg-[#265C9A]/[0.06] px-3.5 py-2 text-[12px] font-medium text-[#265C9A]"
                >
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div variants={staggerItem}>
              <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-[1rem]">
                {service.description}
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} className="mt-8 grid gap-3">
              {service.bullets.map((item) => (
                <motion.div
                  key={item}
                  variants={staggerItem}
                  className="rounded-[1.05rem] border border-black/6 bg-[#F8F5EE] px-4 py-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#265C9A]/75" />
                    <p className="text-sm leading-7 text-gray-900">{item}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              {service.whatsapp ? (
                <>
                  <a
                    href={`https://wa.me/${service.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white text-center leading-none transition duration-300 hover:shadow-lg"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`tel:+52${service.phone}`}
                    className="inline-flex items-center justify-center rounded-full border border-[#265C9A]/[0.18] bg-white/70 px-6 py-3 text-sm font-medium text-[#265C9A] transition duration-300 hover:bg-white"
                  >
                    Llamar ahora
                  </a>
                </>
              ) : (
                <>
                  <Link
                    to="/contacto"
                    className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white text-center leading-none transition duration-300 hover:shadow-lg"
                  >
                    Solicitar información
                  </Link>
                  <a
                    href={`tel:+52${service.phone}`}
                    className="inline-flex items-center justify-center rounded-full border border-[#265C9A]/[0.18] bg-white/70 px-6 py-3 text-sm font-medium text-[#265C9A] transition duration-300 hover:bg-white"
                  >
                    Llamar ahora
                  </a>
                </>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
ServiceShowcase.propTypes = {
  service: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    accent: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    bullets: PropTypes.arrayOf(PropTypes.string).isRequired,
    image: PropTypes.string.isRequired,
    imagePosition: PropTypes.string.isRequired,
    iconSection: PropTypes.node.isRequired,
    phone: PropTypes.string.isRequired,
    whatsapp: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

function ServicesFinalCtaSection() {
  return (
    <motion.section
      id="contacto-servicios"
      className="section-shell pt-0 pb-24 sm:pb-28 lg:pb-32"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={sectionReveal}
          className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-[#0B1C2C] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.06),transparent_40%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(79,143,216,0.10),transparent_34%)]" />

          <motion.div
            variants={staggerContainer}
            className="relative mx-auto max-w-[820px] text-center"
          >
            <motion.div variants={staggerItem}>
              <motion.img
                src={smLogoBlanco}
                alt="San Martín"
                className="mx-auto h-9 w-auto opacity-90 sm:h-10"
              />
            </motion.div>

            <motion.div variants={staggerItem}>
              <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-white/55">
                Servicios San Martín
              </p>
            </motion.div>

            <motion.div variants={staggerItem}>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.05] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
                Estamos aquí para acompañarte{" "}
                <span className="block text-white/80">
                  con claridad, sensibilidad y respaldo profesional.
                </span>
              </h2>
            </motion.div>

            <motion.div variants={staggerItem}>
              <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-7 text-white/65 sm:text-[15px]">
                Recibe orientación cercana para conocer el servicio más adecuado
                según las necesidades de tu familia y el momento que estás
                viviendo.
              </p>
            </motion.div>

            <motion.div
              variants={ctaReveal}
              className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5"
            >
              <a
                href="tel:+526624760848"
                className="inline-flex min-w-[170px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1C2C] transition duration-300 hover:opacity-90"
              >
                Llamar ahora
              </a>
              <a
                href="https://wa.me/526624760848"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-w-[170px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
              >
                WhatsApp
              </a>
            </motion.div>

            <motion.div variants={staggerItem}>
              <div className="mx-auto mt-6 h-px w-full max-w-[600px] bg-white/10" />
            </motion.div>

            <motion.div variants={staggerItem}>
              <div className="mt-4 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-5">
                <p className="text-xs text-white/55">Orientación clara</p>
                <span className="hidden h-3 w-px bg-white/10 sm:block" />
                <p className="text-xs text-white/55">Acompañamiento humano</p>
                <span className="hidden h-3 w-px bg-white/10 sm:block" />
                <p className="text-xs text-white/55">Atención profesional</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function Services() {
  useEffect(() => {
    const prevHtmlOverscroll =
      document.documentElement.style.overscrollBehaviorY;
    const prevBodyOverscroll = document.body.style.overscrollBehaviorY;

    document.documentElement.style.overscrollBehaviorY = "none";
    document.body.style.overscrollBehaviorY = "none";

    return () => {
      document.documentElement.style.overscrollBehaviorY = prevHtmlOverscroll;
      document.body.style.overscrollBehaviorY = prevBodyOverscroll;
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F8FA] text-gray-900">
      <Header />

      <main>
        <motion.section
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="relative flex min-h-screen items-center overflow-hidden bg-[#0B1C2C] pt-28 text-white"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(79,143,216,0.28),transparent_36%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_58%,rgba(79,143,216,0.12),transparent_48%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,28,44,0.98)_0%,rgba(11,28,44,0.94)_42%,rgba(11,28,44,0.88)_100%)]" />

          <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12">
            <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
              <motion.div variants={staggerItem} className="max-w-[720px]">
                <p className="text-[11px] uppercase tracking-[0.32em] text-white/50">
                  Servicios
                </p>
                <h1 className="mt-4 font-display text-[2.8rem] leading-[0.9] sm:text-[4.2rem] lg:text-[5.5rem]">
                  Servicios que{" "}
                  <span className="block text-[#4F8FD8]">
                    acompañan con dignidad.
                  </span>
                </h1>
                <p className="mt-6 max-w-[560px] text-sm leading-7 text-white/70 sm:text-base">
                  Soluciones diseñadas para brindar respaldo, claridad y
                  tranquilidad en los momentos más importantes.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#explorar-servicios"
                    className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-[#1f4a7c]"
                  >
                    Ver servicios
                  </a>
                  <a
                    href="#contacto-servicios"
                    className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/6 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
                  >
                    Hablar con un asesor
                  </a>
                </div>
              </motion.div>

              <motion.div variants={staggerContainer} className="relative">
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_24px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:p-6">
                  <motion.div
                    variants={staggerContainer}
                    className="flex flex-col gap-3"
                  >
                    {services.map((service, index) => (
                      <motion.div key={service.id} variants={staggerItem}>
                        <ServiceNavRow service={service} index={index} />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <section
          id="explorar-servicios"
          className="sticky top-[78px] z-30 border-y border-black/6 bg-[#F6F8FA]/88 py-4 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="flex gap-3 overflow-x-auto pb-1">
              {services.map((service, index) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="whitespace-nowrap rounded-full border border-black/8 bg-white/72 px-4 py-3 text-sm text-gray-900 transition duration-300 hover:border-[#265C9A]/[0.18] hover:text-[#265C9A]"
                >
                  {String(index + 1).padStart(2, "0")} · {service.title}
                </a>
              ))}
            </div>
          </div>
        </section>
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          variants={staggerContainer}
          className="py-10 sm:py-12 lg:py-14"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="space-y-6">
              {services.map((service, index) => (
                <ServiceShowcase
                  key={service.id}
                  service={service}
                  index={index}
                />
              ))}
            </div>
          </div>
        </motion.section>
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.16 }}
          variants={staggerContainer}
          className="pb-20 sm:pb-24 lg:pb-28"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="rounded-[2.1rem] border border-black/6 bg-white/76 p-6 shadow-[0_16px_30px_rgba(15,23,42,0.04)] sm:p-8 lg:p-10">
              <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                <motion.div variants={staggerItem}>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#265C9A]/70">
                    Cómo acompañamos
                  </p>
                  <h2 className="mt-4 font-display text-[2.2rem] leading-[0.96] text-gray-900 sm:text-[2.8rem] lg:text-[3.3rem]">
                    Un acompañamiento claro, humano y organizado.
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-[0.98rem]">
                    Cuidamos la experiencia completa de cada familia con
                    cercanía, respeto y sensibilidad.
                  </p>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  className="grid gap-5 md:grid-cols-3"
                >
                  {process.map((step, index) => (
                    <motion.article
                      key={step.title}
                      variants={staggerItem}
                      className="rounded-[1.4rem] border border-black/6 bg-[#F8F5EE] p-5"
                    >
                      <p className="text-[11px] uppercase tracking-[0.26em] text-[#265C9A]/64">
                        Paso {index + 1}
                      </p>
                      <h3 className="mt-3 font-display text-[1.5rem] leading-none text-gray-900">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-gray-600">
                        {step.text}
                      </p>
                    </motion.article>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>
        <ServicesFinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}

export default Services;
