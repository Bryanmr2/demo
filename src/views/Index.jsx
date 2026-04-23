import { useEffect, useMemo, useState, useRef, memo } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import heroBackground from "../assets/images/principal-campo.jpg";
import introFuneraria from "../assets/images/funeraria-sucursal.jpeg";
import previsionImage from "../assets/images/planes-futuro-visual.jpg";
import mapaUbicaciones from "../assets/images/mapa-ubicaciones.png";
import floresFlorea from "../assets/images/flores-florea.webp";
import floreaLogo from "../assets/images/florea-logo.png";
import parqueEntrada from "../assets/images/parque-funeral-entrada.png";
import smLogoBlanco from "../assets/images/sm-logo-blanco.webp";
import aguaHmoLogo from "../assets/images/agua-hmo-logo.png";
import anemexLogo from "../assets/images/anemex-logo.png";
import ayuntamientoHmoLogo from "../assets/images/ayuntamiento-hmo-logo.png";
import caffenioLogo from "../assets/images/caffenio-logo.png";
import cemexLogo from "../assets/images/cemex-logo.png";
import cfeLogo from "../assets/images/cfe-logo.png";
import fordLogo from "../assets/images/ford-logo.png";
import imssLogo from "../assets/images/imss-logo.png";
import issstesonLogo from "../assets/images/isssteson-logo.png";
import lalaLogo from "../assets/images/lala-logo.png";
import liverpoolLogo from "../assets/images/liverpool-logo.png";
import mbLogo from "../assets/images/mb-logo.png";
import norsonLogo from "../assets/images/norson-logo.png";
import oxxoLogo from "../assets/images/oxxo-logo.png";
import policiaEstatalLogo from "../assets/images/policia-estatal-logo.png";
import lineatiempo from "../assets/images/linea_de_tiempo.webp";

const brands = [
  aguaHmoLogo,
  anemexLogo,
  ayuntamientoHmoLogo,
  caffenioLogo,
  cemexLogo,
  cfeLogo,
  fordLogo,
  imssLogo,
  issstesonLogo,
  lalaLogo,
  liverpoolLogo,
  mbLogo,
  norsonLogo,
  oxxoLogo,
  policiaEstatalLogo,
];

const highlightClass =
  "text-[#4F8FD8] drop-shadow-[0_0_6px_rgba(79,143,216,0.30)]";

const heroSlides = [
  {
    badge: "Un homenaje que permanece",
    title: (
      <>
        Honramos la vida que fue,{" "}
        <span className={highlightClass}>abrazamos</span> el{" "}
        <span className={highlightClass}>corazón</span> que se queda.
      </>
    ),
    subtitle: (
      <>
        En <span className={highlightClass}>San Martín</span> comprendemos que
        cada despedida es también un acto de amor. Acompañamos con respeto,
        cercanía y una presencia humana en los momentos más significativos.
      </>
    ),
  },
  {
    badge: "Acompañamiento con dignidad y calma",
    title: (
      <>
        Un espacio de <span className={highlightClass}>serenidad</span> para
        honrar la memoria.
      </>
    ),
    subtitle: (
      <>
        En <span className={highlightClass}>San Martín</span> acompañamos cada
        despedida con atención humana, discreción absoluta y una experiencia
        cuidada con respeto en cada detalle.
      </>
    ),
  },
  {
    badge: "Cuidado, respeto y excelencia humana",
    title: (
      <>
        Donde cada despedida merece{" "}
        <span className={highlightClass}>respeto</span> y cuidado.
      </>
    ),
    subtitle: (
      <>
        <span className={highlightClass}>San Martín</span> ofrece un entorno
        sereno para las familias que buscan claridad, cercanía y una atención
        profundamente profesional.
      </>
    ),
  },
  {
    badge: "Una presencia serena en momentos difíciles",
    title: (
      <>
        La forma más <span className={highlightClass}>humana</span> de acompañar
        un adiós.
      </>
    ),
    subtitle: (
      <>
        Creamos una experiencia sobria y cálida donde{" "}
        <span className={highlightClass}>San Martín</span> honra cada historia
        con sensibilidad, orden y dignidad.
      </>
    ),
  },
];

const introValues = ["Calidad humana", "Respeto", "Confianza"];

const previsionBenefits = [
  "Planificación anticipada con claridad.",
  "Cobertura transferible para tu familia.",
  "Opciones de inhumación o cremación.",
  "Esquemas personalizados según cada necesidad.",
];

const locations = [
  {
    title: "Funeraria San Martín Hermosillo",
    address: "Blvd. Luis Encinas #1, Centro",
    phone: "6622102500",
  },
  {
    title: "Sucursal Hermosillo",
    address: "C. Jose Carmelo 435",
    phone: "6622666969",
  },
  {
    title: "Parque Funeral Hermosillo",
    address: "Carr. Bahía de Kino Km 13.5",
    phone: "6622601317",
  },
  {
    title: "Ciudad Obregón",
    address: "Blvd. Rodolfo Elías Calles 320",
    phone: "6444377377",
  },
];

const stats = [
  {
    label: "#1 del Noroeste",
    desc: "Liderazgo regional consolidado con presencia y trayectoria.",
  },
  {
    label: "Cobertura",
    desc: "Presencia estratégica en Sonora y Sinaloa con atención cercana y continua.",
  },
  {
    label: "+120 años",
    desc: "Acompañando familias con respeto, experiencia y dedicación..",
  },
  {
    label: "Calidad",
    desc: "Compromiso constante con la excelencia en cada servicio.",
  },
];

const testimonials = [
  {
    quote:
      "Desde que entramos al parque sentimos calma. Todo se percibe cuidado, en orden y con un respeto que realmente se siente.",
    author: "Familia M.",
    role: "Hermosillo, Sonora",
    featured: true,
  },
  {
    quote:
      "Nos explicaron cada opción con mucha claridad y paciencia. Eso nos dio tranquilidad para tomar una decisión importante.",
    author: "Familia R.",
    role: "Acompañamiento en la elección",
  },
  {
    quote:
      "El lugar transmite paz. Se nota que cada espacio está pensado para honrar la memoria con dignidad.",
    author: "Familia C.",
    role: "Experiencia en el parque",
  },
];

const easePremium = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: easePremium },
  },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

function CheckIcon() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#265C9A]/18 bg-white/80">
      <svg
        viewBox="0 0 24 24"
        className="h-3 w-3 text-[#265C9A]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

const HeroBackground = memo(function HeroBackground() {
  return (
    <div className="absolute inset-0">
      <motion.img
        src={heroBackground}
        alt="Campo principal San Martín"
        className="h-full w-full object-cover"
        initial={{ scale: 1.04 }}
        animate={{ scale: 1.08 }}
        transition={{
          duration: 14,
          ease: "linear",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,28,44,0.20)_0%,rgba(11,28,44,0.68)_52%,rgba(11,28,44,0.92)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,28,44,0.85)_0%,rgba(11,28,44,0.35)_38%,rgba(11,28,44,0.15)_100%)]" />
    </div>
  );
});

const Index = () => {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const activeHeroSlide = useMemo(
    () => heroSlides[activeHeroIndex],
    [activeHeroIndex],
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, []);

  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  testimonials.find((item) => item.featured) || testimonials[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const flowersRef = useRef(null);
  const { scrollYProgress: flowersScrollY } = useScroll({
    target: flowersRef,
    offset: ["start end", "end start"],
  });
  const flowersImageY = useTransform(flowersScrollY, [0, 1], [12, -12]);
  const flowersImageScale = useTransform(flowersScrollY, [0, 1], [1.03, 1.06]);

  const parqueRef = useRef(null);
  const { scrollYProgress: parqueScrollY } = useScroll({
    target: parqueRef,
    offset: ["start end", "end start"],
  });
  const parqueImageY = useTransform(parqueScrollY, [0, 1], [28, -28]);
  const parqueImageScale = useTransform(parqueScrollY, [0, 1], [1.06, 1.12]);
  const parqueOverlayOpacity = useTransform(parqueScrollY, [0, 1], [0.78, 0.9]);

  return (
    <div className="bg-[#F6F8FA] text-gray-900 overflow-x-hidden">
      <Header />

      <main>
        <section
          id="inicio"
          className="relative flex min-h-screen items-center overflow-hidden bg-[#0B1C2C] pt-28"
        >
          <HeroBackground />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="max-w-4xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHeroIndex}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={{
                    animate: {
                      transition: {
                        staggerChildren: 0.12,
                        delayChildren: 0.06,
                      },
                    },
                    exit: {
                      transition: {
                        staggerChildren: 0.04,
                        staggerDirection: -1,
                      },
                    },
                  }}
                >
                  <motion.span
                    variants={{
                      initial: { opacity: 0, y: 22, filter: "blur(6px)" },
                      animate: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: { duration: 0.75, ease: easePremium },
                      },
                      exit: {
                        opacity: 0,
                        y: -10,
                        filter: "blur(4px)",
                        transition: { duration: 0.28, ease: easePremium },
                      },
                    }}
                    className="inline-flex rounded-full border border-white/[0.14] bg-white/[0.06] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/[0.72] backdrop-blur"
                  >
                    {activeHeroSlide.badge}
                  </motion.span>
                  <motion.h1
                    variants={{
                      initial: { opacity: 0, y: 36, filter: "blur(10px)" },
                      animate: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: { duration: 1, ease: easePremium },
                      },
                      exit: {
                        opacity: 0,
                        y: -20,
                        filter: "blur(6px)",
                        transition: { duration: 0.34, ease: easePremium },
                      },
                    }}
                    className="mt-8 max-w-4xl font-display text-balance text-5xl leading-[0.96] text-white sm:text-6xl md:text-7xl lg:text-[6.2rem]"
                  >
                    {activeHeroSlide.title}
                  </motion.h1>
                  <motion.p
                    variants={{
                      initial: { opacity: 0, y: 24, filter: "blur(8px)" },
                      animate: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: { duration: 0.9, ease: easePremium },
                      },
                      exit: {
                        opacity: 0,
                        y: -14,
                        filter: "blur(4px)",
                        transition: { duration: 0.3, ease: easePremium },
                      },
                    }}
                    className="mt-6 max-w-2xl text-pretty text-base leading-8 text-white/[0.76] sm:text-lg"
                  >
                    {activeHeroSlide.subtitle}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              <motion.div
                variants={{
                  initial: { opacity: 0, y: 24 },
                  animate: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.95,
                      delay: 0.28,
                      ease: easePremium,
                    },
                  },
                }}
                initial="initial"
                animate="animate"
                className="mt-10 flex flex-col gap-4 sm:flex-row"
              >
                <a
                  href="tel:+526624760848"
                  className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:opacity-95"
                >
                  Atención inmediata
                </a>
                <Link
                  to="/servicios"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/20"
                >
                  Conocer servicios
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block">
            <motion.a
              href="#servicios"
              variants={{
                initial: { opacity: 0, y: 16 },
                animate: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.95,
                    delay: 0.48,
                    ease: easePremium,
                  },
                },
              }}
              initial="initial"
              animate="animate"
              className="focus-ring inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/[0.58]"
            >
              <span className="h-px w-10 bg-white/[0.24]" /> Descubrir{" "}
              <span className="h-px w-10 bg-white/[0.24]" />
            </motion.a>
          </div>
        </section>

        <motion.section
          id="empresa"
          className="relative overflow-hidden bg-[#F6F8FA] py-20 sm:py-24 lg:py-28"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, ease: easePremium }}
            viewport={{ once: true, amount: 0.1 }}
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(246,248,250,0.72)_0%,rgba(246,248,250,0.22)_48%,rgba(246,248,250,0)_100%)]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.05),transparent_26%)]" />

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-[1180px]">
              <motion.div variants={fadeUp} className="text-center">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#265C9A]/[0.72]">
                  Grupo funerario
                </p>
                <h2 className="mt-4 font-display text-[3.4rem] leading-[0.88] text-gray-900 sm:text-[4.8rem] lg:text-[7rem]">
                  San Martín
                </h2>
                <p className="mx-auto mt-5 max-w-[780px] font-display text-[1.45rem] leading-[1.12] text-[#265C9A] sm:text-[1.9rem] lg:text-[2.35rem]">
                  El grupo funerario más grande del noroeste de México.
                </p>
              </motion.div>

              <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
                <motion.div
                  variants={{
                    hidden: { opacity: 0, x: -32, filter: "blur(8px)" },
                    show: {
                      opacity: 1,
                      x: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.9, ease: easePremium },
                    },
                  }}
                  className="max-w-[520px]"
                >
                  <div className="mb-6 h-px w-16 bg-[#265C9A]/[0.18]" />
                  <h3 className="font-display text-[2rem] leading-none text-gray-900 sm:text-[2.35rem]">
                    ¿Quiénes somos?
                  </h3>
                  <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                    En Grupo Funerario San Martín acompañamos a las familias del
                    noroeste de México en los momentos más difíciles de su vida,
                    con un servicio profesional, cercano y profundamente
                    respetuoso.
                  </p>
                  <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                    Nuestro compromiso es brindar tranquilidad, apoyo y
                    confianza a cada familia, a través de una atención humana y
                    cuidadosa que prioriza sus necesidades y las acompaña con
                    sensibilidad en cada momento.
                  </p>
                  <motion.div
                    variants={fadeUp}
                    className="mt-8 flex flex-col gap-3 sm:flex-row"
                  >
                    <Link
                      to="/contacto"
                      className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:opacity-95"
                    >
                      Solicitar información
                    </Link>
                    <Link
                      to="/servicios"
                      className="inline-flex items-center justify-center rounded-full border border-[#265C9A]/[0.18] bg-white/[0.70] px-6 py-3 text-sm font-medium text-[#265C9A] transition duration-300 hover:bg-white"
                    >
                      Conocer servicios
                    </Link>
                  </motion.div>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 26,
                      scale: 1.03,
                      filter: "blur(10px)",
                    },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      filter: "blur(0px)",
                      transition: { duration: 1, ease: easePremium },
                    },
                  }}
                  className="relative"
                >
                  <div className="relative overflow-hidden rounded-[2rem] border border-black/[0.06] shadow-[0_24px_54px_rgba(15,23,42,0.07)]">
                    <img
                      src={introFuneraria}
                      alt="San Martín"
                      className="h-[320px] w-full object-cover object-center sm:h-[410px] lg:h-[500px]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_38%,rgba(38,38,38,0.18)_62%,rgba(28,28,28,0.62)_100%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_34%)]" />
                    <motion.div
                      variants={fadeUp}
                      className="absolute bottom-6 left-6 max-w-[320px] sm:bottom-8 sm:left-8"
                    >
                      <div className="mb-3 h-px w-12 bg-white/[0.50]" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-white/[0.80]">
                        San Martín
                      </p>
                      <p className="mt-3 font-display text-[1.7rem] leading-[1.05] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-[2rem]">
                        Acompañamos con respeto en cada despedida.
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                variants={staggerContainer}
                className="mt-16 border-t border-black/[0.08] pt-7"
              >
                <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-center">
                  {introValues.map((value, index) => (
                    <motion.div
                      key={value}
                      variants={{
                        hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                        show: {
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                          transition: { duration: 0.65, ease: easePremium },
                        },
                      }}
                      className="flex items-center gap-10"
                    >
                      <span className="font-display text-[1.6rem] leading-none text-[#265C9A] sm:text-[1.95rem]">
                        {value}
                      </span>
                      {index < introValues.length - 1 && (
                        <span className="hidden h-6 w-px bg-gray-900/[0.10] sm:block" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="trayectoria"
          className="py-24 sm:py-28 lg:py-32"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <motion.h2
              variants={fadeUp}
              className="text-center font-display text-3xl leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              Evolución de{" "}
              <span className="text-[#265C9A]">Grupo Funerario San Martín</span>
            </motion.h2>

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: 26,
                  scale: 1.02,
                  filter: "blur(10px)",
                },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: { duration: 1, ease: easePremium },
                },
              }}
              className="mt-14 flex justify-center px-0 sm:px-4 lg:px-0"
            >
              <div className="relative w-full overflow-hidden rounded-[2rem] border border-gray-900/[0.10] bg-white shadow-sm">
                <img
                  src={lineatiempo}
                  alt="Línea del tiempo San Martín"
                  className="h-auto w-full object-contain"
                  loading="lazy"
                />
                <motion.div
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        duration: 1.1,
                        delay: 0.12,
                        ease: easePremium,
                      },
                    },
                  }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.04] via-transparent to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="prevision"
          className="relative w-full overflow-hidden"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="relative w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[560px]">
            <img
              src={previsionImage}
              alt="Planes a Futuro San Martín"
              className="absolute inset-0 h-full w-full object-cover object-[center_40%] -scale-x-100"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,28,44,0.48)_0%,rgba(11,28,44,0.72)_100%)]" />

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] min-h-[420px] items-center px-6 py-14 sm:min-h-[470px] sm:px-10 lg:min-h-[560px] lg:px-14">
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -28, filter: "blur(8px)" },
                  show: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.9, ease: easePremium },
                  },
                }}
                className="max-w-[460px] text-white"
              >
                <motion.div variants={staggerContainer}>
                  <motion.div variants={fadeUp}>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-white/70">
                      Previsión funeraria
                    </p>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <h2 className="mt-4 font-display text-4xl leading-[0.96] sm:text-5xl lg:text-[3.2rem]">
                      Planes a Futuro
                    </h2>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <p className="mt-5 text-base leading-8 text-white/75 sm:text-lg">
                      Un acto de previsión y cuidado para proteger a tu familia
                      con una decisión serena, clara y bien acompañada.
                    </p>
                  </motion.div>

                  <motion.div
                    variants={staggerContainer}
                    className="mt-7 space-y-3"
                  >
                    {previsionBenefits.map((benefit) => (
                      <motion.div
                        key={benefit}
                        variants={{
                          hidden: { opacity: 0, x: -16, filter: "blur(6px)" },
                          show: {
                            opacity: 1,
                            x: 0,
                            filter: "blur(0px)",
                            transition: { duration: 0.65, ease: easePremium },
                          },
                        }}
                        className="flex items-start gap-3"
                      >
                        <CheckIcon />
                        <p className="text-sm leading-7 text-white/85">
                          {benefit}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.75,
                          delay: 0.12,
                          ease: easePremium,
                        },
                      },
                    }}
                    className="mt-8 flex flex-col gap-3 sm:flex-row"
                  >
                    <Link
                      to="/planes-prevision"
                      className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:opacity-95"
                    >
                      Conocer opciones
                    </Link>
                    <Link
                      to="/servicios"
                      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/20"
                    >
                      Ver servicios
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="ubicaciones"
          className="relative overflow-hidden bg-[#F6F8FA] py-20 sm:py-24 lg:py-28"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.05),transparent_28%)]" />

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <motion.div
              variants={fadeUp}
              className="mx-auto max-w-[860px] text-center"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#265C9A]/[0.70]">
                Estamos cerca de ti
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[0.96] text-gray-900 sm:text-5xl lg:text-[4rem]">
                Nuestras ubicaciones
              </h2>
              <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                Espacios creados para acompañar a cada familia con cercanía,
                calma y respeto, brindando un entorno seguro donde puedan
                despedirse y compartir recuerdos en un ambiente cálido y digno.
              </p>
            </motion.div>

            <div className="mt-16 grid items-start gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
              <motion.div
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 24,
                    scale: 1.02,
                    filter: "blur(10px)",
                  },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: "blur(0px)",
                    transition: { duration: 0.95, ease: easePremium },
                  },
                }}
                className="relative"
              >
                <div className="pointer-events-none absolute -left-8 top-10 h-40 w-40 rounded-full bg-[#265C9A]/[0.05] blur-3xl" />
                <img
                  src={mapaUbicaciones}
                  alt="Mapa de ubicaciones"
                  className="relative z-10 w-full object-contain"
                  loading="lazy"
                />
              </motion.div>

              <motion.div variants={staggerContainer}>
                <div className="space-y-1">
                  {locations.map((loc) => (
                    <motion.div
                      key={loc.title}
                      variants={{
                        hidden: { opacity: 0, x: 28, filter: "blur(8px)" },
                        show: {
                          opacity: 1,
                          x: 0,
                          filter: "blur(0px)",
                          transition: { duration: 0.6, ease: easePremium },
                        },
                      }}
                      className="border-b border-black/[0.06] py-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#265C9A]/[0.70]" />
                        <div className="min-w-0">
                          <h3 className="font-display text-[1.65rem] leading-none text-gray-900 sm:text-[1.8rem]">
                            {loc.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-[0.96rem]">
                            {loc.address}
                          </p>
                          <p className="text-sm leading-7 text-gray-600 sm:text-[0.96rem]">
                            Tel: {loc.phone}
                          </p>
                          <Link
                            to="/contacto"
                            className="mt-1 inline-block text-sm font-medium text-[#265C9A] underline-offset-2 hover:underline"
                          >
                            Ver ubicación →
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={staggerContainer}
              className="mt-20 grid grid-cols-2 gap-y-10 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-14"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={{
                    hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                    show: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.6, ease: easePremium },
                    },
                  }}
                  className="text-center"
                >
                  <div className="mx-auto mb-4 h-px w-16 bg-[#265C9A]/[0.18]" />
                  <p className="font-display text-3xl leading-none text-[#265C9A] sm:text-[2.5rem] lg:text-[2.8rem]">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          ref={flowersRef}
          id="flores"
          className="bg-[#F6F8FA] pb-20 pt-13 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-18"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="relative overflow-hidden rounded-[1.8rem]">
              <div className="relative h-[200px] sm:h-[220px] lg:h-[240px]">
                <motion.img
                  src={floresFlorea}
                  alt="Flores"
                  style={{ y: flowersImageY, scale: flowersImageScale }}
                  className="absolute inset-0 h-full w-full scale-[1.02] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(246,248,250,0.10)_0%,rgba(246,248,250,0.04)_26%,rgba(11,28,44,0.08)_100%)]" />
                <div className="absolute inset-x-0 bottom-[-20px] h-40 bg-[linear-gradient(180deg,rgba(246,248,250,0)_0%,rgba(246,248,250,0.12)_45%,rgba(246,248,250,0.45)_75%,#F6F8FA_100%)]" />
              </div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
                  show: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.8, ease: easePremium },
                  },
                }}
                className="relative z-10 mx-auto -mt-6 max-w-[660px] sm:-mt-7"
              >
                <div className="rounded-[1.35rem] border border-black/[0.06] bg-white/[0.96] px-4 py-5 text-center shadow-[0_12px_26px_rgba(15,23,42,0.05)] backdrop-blur-sm sm:px-6 sm:py-6 lg:px-8 lg:py-6">
                  <div className="mb-3 flex items-center justify-center gap-3">
                    <div className="h-px w-10 bg-[#265C9A]/[0.20]" />
                    <img
                      src={floreaLogo}
                      alt="Florea"
                      className="h-7 w-auto object-contain opacity-95 sm:h-12"
                      loading="lazy"
                    />
                    <div className="h-px w-10 bg-[#265C9A]/[0.20]" />
                  </div>
                  <h2 className="mt-2 font-display text-[1.55rem] leading-[1] text-gray-900 sm:text-[1.9rem] lg:text-[2.2rem]">
                    Flores que acompañan con{" "}
                    <span className="block text-[#265C9A]">
                      sensibilidad y presencia.
                    </span>
                  </h2>
                  <p className="mx-auto mt-3 max-w-[520px] text-sm leading-6 text-gray-600">
                    Arreglos florales creados para expresar respeto y cercanía,
                    con una presencia sobria y elegante que acompaña cada
                    despedida.
                  </p>
                  <div className="mt-4 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
                    <a
                      href="https://wa.link/5vqbw9"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-w-[155px] items-center justify-center rounded-full bg-[#265C9A] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-95"
                    >
                      Envía flores
                    </a>
                    <Link
                      to="/obituarios"
                      className="inline-flex min-w-[155px] items-center justify-center rounded-full border border-[#265C9A]/[0.18] bg-white/[0.60] px-4 py-2.5 text-sm font-medium text-[#265C9A] transition hover:bg-white/[0.82]"
                    >
                      Ver obituarios
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          ref={parqueRef}
          id="parque-funeral"
          className="relative w-full overflow-hidden"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="relative w-full min-h-[420px] sm:min-h-[470px] lg:min-h-[560px]">
            <motion.img
              src={parqueEntrada}
              alt="Parque Funeral San Martín"
              style={{ y: parqueImageY, scale: parqueImageScale }}
              className="absolute inset-0 h-full w-full object-cover object-[50%_73%]"
              loading="lazy"
            />
            <motion.div
              style={{ opacity: parqueOverlayOpacity }}
              className="absolute inset-0 bg-[linear-gradient(270deg,rgba(8,8,8,0.84)_0%,rgba(8,8,8,0.64)_24%,rgba(8,8,8,0.34)_48%,rgba(8,8,8,0.18)_65%,transparent_78%)]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.14)_0%,rgba(0,0,0,0.28)_100%)]" />
            <div className="absolute inset-0 bg-black/[0.10]" />

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] min-h-[420px] items-center px-6 py-14 sm:min-h-[470px] sm:px-10 lg:min-h-[560px] lg:px-14">
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 30, filter: "blur(8px)" },
                  show: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.9, ease: easePremium },
                  },
                }}
                className="ml-auto max-w-[480px]"
              >
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/[0.70]">
                  Parque Funeral San Martín
                </p>
                <h2 className="mt-5 font-display text-[2.7rem] leading-[1.08] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-[3.2rem] lg:text-[3.6rem]">
                  Un lugar que
                  <br />
                  trasciende en el tiempo.
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-white/[0.85] drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)] sm:text-[16px]">
                  Un espacio diseñado para honrar la memoria con respeto,
                  serenidad y permanencia, en un entorno cuidado y digno.
                </p>
                <div className="mt-7 space-y-2">
                  <p className="text-[13px] text-white/[0.85]">
                    • Entorno natural y cuidado
                  </p>
                  <p className="text-[13px] text-white/[0.85]">
                    • Acompañamiento cercano
                  </p>
                  <p className="text-[13px] text-white/[0.85]">
                    • Permanencia y dignidad
                  </p>
                </div>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/contacto"
                    className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:opacity-95"
                  >
                    Solicitar información
                  </Link>
                  <Link
                    to="/parque"
                    className="inline-flex items-center justify-center rounded-full border border-white/[0.30] bg-white/[0.15] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/[0.25]"
                  >
                    Explorar parque
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="testimonios"
          className="bg-[#F6F8FA] py-20 sm:py-24 lg:py-28"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.18 }}
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -24, filter: "blur(8px)" },
                  show: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.85, ease: easePremium },
                  },
                }}
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#265C9A]/[0.72] mb-3">
                  Testimonios
                </p>
                <h2 className="font-display text-[2.4rem] leading-[1.05] text-gray-900 sm:text-[3rem] lg:text-[3.5rem] mb-4">
                  Palabras que reflejan confianza.
                </h2>
                <p className="text-base leading-8 text-gray-600 sm:text-lg">
                  La forma en la que cada familia recuerda nuestro
                  acompañamiento sigue siendo la medida más honesta de nuestro
                  trabajo.
                </p>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 24, filter: "blur(8px)" },
                  show: {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.9, ease: easePremium },
                  },
                }}
              >
                <div className="mb-6 h-px w-16 bg-[#265C9A]/18" />
                <div className="relative min-h-[180px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTestimonialIndex}
                      className="absolute inset-0"
                    >
                      <motion.div
                        variants={{
                          initial: { opacity: 0, y: 18, filter: "blur(8px)" },
                          animate: {
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                            transition: { duration: 0.7, ease: easePremium },
                          },
                          exit: {
                            opacity: 0,
                            y: -14,
                            filter: "blur(6px)",
                            transition: { duration: 0.35, ease: easePremium },
                          },
                        }}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <p className="font-display text-[2rem] leading-[1.08] text-gray-900 sm:text-[2.4rem] lg:text-[2.8rem]">
                          “{testimonials[activeTestimonialIndex].quote}”
                        </p>
                      </motion.div>
                      <motion.div
                        variants={{
                          initial: { opacity: 0, y: 10 },
                          animate: {
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.55,
                              delay: 0.08,
                              ease: easePremium,
                            },
                          },
                          exit: {
                            opacity: 0,
                            y: -8,
                            transition: { duration: 0.25, ease: easePremium },
                          },
                        }}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <p className="mt-8 text-sm uppercase tracking-[0.18em] text-[#265C9A]/78">
                          {testimonials[activeTestimonialIndex].author}
                        </p>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.18, ease: easePremium }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="mt-10 flex items-center gap-3"
                >
                  {testimonials.map((item, index) => {
                    const isActive = index === activeTestimonialIndex;
                    return (
                      <button
                        key={index}
                        onClick={() => setActiveTestimonialIndex(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-10 bg-[#265C9A]"
                            : "w-2 bg-[#265C9A]/20 hover:bg-[#265C9A]/40"
                        }`}
                      />
                    );
                  })}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="w-full overflow-hidden py-10 mb-16 sm:mb-20 lg:mb-28"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-14 text-center pt-10 sm:pt-14 lg:pt-20"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#265C9A]/[0.70]">
              Alianzas y convenios
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.96] text-gray-900 sm:text-5xl lg:text-[4rem]">
              Empresas que confían en nosotros
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-[#265C9A]/[0.18]" />
            <p className="mx-auto mt-5 max-w-[600px] text-base leading-8 text-gray-600 sm:text-lg">
              Empresas que nos eligen para brindar a sus colaboradores y
              familias el respaldo de un servicio funerario cercano, humano y
              confiable cuando más se necesita.
            </p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.85, ease: easePremium },
              },
            }}
            className="relative w-full overflow-hidden"
          >
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-white/40 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-white/40 to-transparent" />
            <div className="mx-auto max-w-[1300px] overflow-hidden">
              <motion.div
                className="flex w-max items-center"
                initial={{ x: "0%" }}
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 28, ease: "linear", repeat: Infinity }}
              >
                {[...brands, ...brands].map((logo, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center px-8 sm:px-10"
                  >
                    <img
                      src={logo}
                      alt="logo"
                      draggable="false"
                      className="h-14 sm:h-16 lg:h-20 w-auto object-contain"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          className="pb-24 sm:pb-28 lg:pb-32"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
                show: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.9, ease: easePremium },
                },
              }}
              className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-[#0B1C2C] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.06),transparent_40%)]" />
              <motion.div
                variants={staggerContainer}
                className="relative mx-auto max-w-[820px] text-center"
              >
                <motion.div variants={fadeUp}>
                  <img
                    src={smLogoBlanco}
                    alt="San Martín"
                    className="mx-auto h-9 w-auto opacity-90 sm:h-10"
                  />
                </motion.div>
                <motion.div variants={fadeUp}>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-white/55">
                    Atención inmediata 24/7
                  </p>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <h2 className="mt-3 font-display text-[2rem] leading-[1.05] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
                    Estamos aquí para acompañarte{" "}
                    <span className="block text-white/80">
                      con claridad y cercanía.
                    </span>
                  </h2>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-7 text-white/65 sm:text-[15px]">
                    Orientación inmediata y acompañamiento humano cuando más se
                    necesita.
                  </p>
                </motion.div>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.75,
                        delay: 0.1,
                        ease: easePremium,
                      },
                    },
                  }}
                  className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5"
                >
                  <a
                    href="tel:+526622969924"
                    className="inline-flex min-w-[170px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1C2C] transition duration-300 hover:opacity-90"
                  >
                    Llamar ahora
                  </a>
                  <a
                    href="https://wa.me/526622969924"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-w-[170px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
                  >
                    WhatsApp
                  </a>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <div className="mx-auto mt-6 h-px w-full max-w-[600px] bg-white/10" />
                </motion.div>
                <motion.div variants={fadeUp}>
                  <div className="mt-4 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-5">
                    <p className="text-xs text-white/55">Atención inmediata</p>
                    <span className="hidden h-3 w-px bg-white/10 sm:block" />
                    <p className="text-xs text-white/55">
                      Acompañamiento humano
                    </p>
                    <span className="hidden h-3 w-px bg-white/10 sm:block" />
                    <p className="text-xs text-white/55">
                      Servicio profesional
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
