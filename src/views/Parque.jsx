import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import smLogoBlanco from "../assets/images/sm-logo-blanco.webp";
import parqueVideo from "../assets/images/parque.mp4";
import privado1 from "../assets/images/privado1.jpeg";
import nicho1 from "../assets/images/nicho1.jpeg";
import gaveta1 from "../assets/images/gaveta1.jpeg";
import nicho2 from "../assets/images/nicho2.jpeg";
import nicho3 from "../assets/images/nicho3.jpeg";
import nicho4 from "../assets/images/nicho4.jpg";
import columbario1 from "../assets/images/columbario1.jpeg";
import columbario2 from "../assets/images/columbario3.webp";
import columbario3 from "../assets/images/columbario2.jpeg";
import gaveta2 from "../assets/images/gaveta2.jpeg";
import gaveta3 from "../assets/images/gaveta3.jpeg";
import gaveta4 from "../assets/images/gaveta4.jpeg";
import privado2 from "../assets/images/privado2.jpeg";
import privado3 from "../assets/images/privado3.jpeg";
import privado4 from "../assets/images/privado4.jpeg";

const easePremium = [0.22, 1, 0.36, 1];

const slides = [
  {
    id: "memory",
    type: "phrase",
    eyebrow: "Parque Funeral",
    text: "Un lugar donde la memoria permanece.",
    accent: "la memoria",
    duration: 3200,
  },
  { id: "pause-1", type: "empty", duration: 1400 },
  {
    id: "serenity",
    type: "phrase",
    eyebrow: "Parque Funeral",
    text: "Un entorno sereno para honrar con dignidad.",
    accent: "sereno",
    duration: 3200,
  },
  { id: "pause-2", type: "empty", duration: 1400 },
  {
    id: "cta",
    type: "cta",
    eyebrow: "Parque Funeral",
    text: "Explora nuestros espacios y conoce su valor patrimonial.",
    accent: "valor patrimonial",
    buttonLabel: "Conocer más",
    buttonHref: "#recorrido-parque",
    duration: 4200,
  },
  { id: "pause-3", type: "empty", duration: 1400 },
];

const spaces = [
  {
    id: "nichos",
    label: "Nichos",
    title: "Nichos con una presencia sobria y ordenada.",
    description:
      "Una alternativa patrimonial pensada para preservar la memoria dentro de un entorno limpio, sereno y visualmente armónico.",
    bullets: [
      "Entorno respetuoso y cuidado",
      "Integración natural al parque",
      "Experiencia clara y serena",
    ],
    note: "Cada espacio forma parte de una experiencia patrimonial diseñada para ofrecer permanencia, serenidad y una presencia digna a través del tiempo.",
    images: [nicho4, nicho1, nicho2, nicho3],
  },
  {
    id: "columbarios",
    label: "Columbarios",
    title: "Un espacio íntimo para recordar con calma.",
    description:
      "Los columbarios ofrecen una solución patrimonial más reservada, pensada para honrar la memoria con serenidad y permanencia.",
    bullets: [
      "Espacio de recogimiento",
      "Alternativa patrimonial discreta",
      "Diseño sobrio y armónico",
    ],
    note: "Un espacio diseñado para el resguardo digno de cenizas, en un entorno de armonía y serenidad que acompaña la memoria a lo largo del tiempo.",
    images: [columbario1, columbario2, columbario3],
  },
  {
    id: "gavetas",
    label: "Gavetas",
    title: "Solución funcional con valor patrimonial.",
    description:
      "Las gavetas ofrecen una alternativa clara, organizada y digna dentro de un entorno pensado para transmitir permanencia y serenidad.",
    bullets: [
      "Estructura organizada y clara",
      "Valor patrimonial",
      "Entorno cuidado y profesional",
    ],
    note: "Una alternativa sobria y funcional de resguardo, diseñada para ofrecer orden, permanencia y tranquilidad en un entorno cuidado.",
    images: [gaveta2, gaveta1, gaveta3, gaveta4],
  },
  {
    id: "privados",
    label: "Privados",
    title: "Espacios familiares para preservar historias compartidas.",
    description:
      "Los privados familiares representan una alternativa de mayor amplitud y permanencia, ideal para acompañar la memoria de toda una familia.",
    bullets: [
      "Mayor amplitud patrimonial",
      "Pensado para familias",
      "Dignidad y permanencia",
    ],
    note: "Un espacio familiar concebido como parte de una propuesta patrimonial, orientada a la permanencia, la serenidad y el legado compartido.",
    images: [privado4, privado1, privado2, privado3],
  },
];

const testimonials = [
  {
    id: 1,
    quote:
      "Desde que entramos al parque sentimos calma. Todo se percibe cuidado, en orden y con un respeto que realmente se siente.",
    author: "Familia M.",
    role: "Hermosillo, Sonora",
    featured: true,
  },
  {
    id: 2,
    quote:
      "Nos explicaron cada opción con mucha claridad y paciencia. Eso nos dio tranquilidad para tomar una decisión importante.",
    author: "Familia R.",
    role: "Acompañamiento en la elección",
  },
  {
    id: 3,
    quote:
      "El lugar transmite paz. Se nota que cada espacio está pensado para honrar la memoria con dignidad.",
    author: "Familia C.",
    role: "Experiencia en el parque",
  },
];

const fadeSequence = {
  initial: { opacity: 0, y: 18, filter: "blur(10px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: easePremium },
  },
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(10px)",
    transition: { duration: 0.7, ease: easePremium },
  },
};
const revealUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easePremium },
  },
};
const revealImage = {
  hidden: { opacity: 0, y: 26, scale: 1.03, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 1, ease: easePremium },
  },
};
const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};
const textReveal = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: easePremium },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(6px)",
    transition: { duration: 0.32, ease: easePremium },
  },
};

// Función auxiliar simple para textos
function renderHighlightedText(text, accent) {
  if (!accent || !text.includes(accent)) return text;
  const parts = text.split(accent);
  return (
    <>
      {parts[0]}
      <span className="text-[#4F8FD8]">{accent}</span>
      {parts[1]}
    </>
  );
}

const ParqueFuneral = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    const currentSlide = slides[activeSlideIndex];
    const timeout = setTimeout(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, currentSlide.duration);
    return () => clearTimeout(timeout);
  }, [activeSlideIndex]);

  const activeSlide = slides[activeSlideIndex];

  const [activeSpaceId, setActiveSpaceId] = useState("nichos");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeSpace = useMemo(
    () => spaces.find((item) => item.id === activeSpaceId) || spaces[0],
    [activeSpaceId],
  );
  const activeImage =
    activeSpace.images[activeImageIndex] || activeSpace.images[0];

  const handleChangeSpace = (id) => {
    setActiveSpaceId(id);
    setActiveImageIndex(0);
  };

  const featuredTestimonial = testimonials.find((item) => item.featured);
  const secondaryTestimonials = testimonials.filter((item) => !item.featured);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F8FA] text-gray-900">
      <Header />

      <main>
        <motion.section
          className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B1C2C] pt-28 text-white"
          initial={false}
        >
          <div className="absolute inset-0">
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src={parqueVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,28,44,0.10)_0%,rgba(11,28,44,0.30)_38%,rgba(11,28,44,0.74)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,28,44,0.54)_0%,rgba(11,28,44,0.24)_42%,rgba(11,28,44,0.18)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,143,216,0.10),transparent_38%)]" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-center px-5 sm:px-8 lg:px-12">
            <div className="flex min-h-[58vh] w-full items-center justify-center text-center px-5 sm:px-10">
              <AnimatePresence mode="wait">
                {activeSlide.type === "phrase" && (
                  <motion.div
                    key={activeSlide.id}
                    variants={fadeSequence}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="max-w-[980px]"
                  >
                    <p className="mb-5 text-[11px] uppercase tracking-[0.32em] text-white/50">
                      {activeSlide.eyebrow}
                    </p>
                    <h1 className="font-display text-[3rem] leading-[0.9] text-white sm:text-[4.4rem] lg:text-[6.1rem]">
                      {renderHighlightedText(
                        activeSlide.text,
                        activeSlide.accent,
                      )}
                    </h1>
                  </motion.div>
                )}
                {activeSlide.type === "empty" && (
                  <motion.div
                    key={activeSlide.id}
                    variants={fadeSequence}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="h-[120px] w-full"
                  />
                )}
                {activeSlide.type === "cta" && (
                  <motion.div
                    key={activeSlide.id}
                    variants={fadeSequence}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="max-w-[980px]"
                  >
                    <p className="mb-5 text-[11px] uppercase tracking-[0.32em] text-white/50">
                      {activeSlide.eyebrow}
                    </p>
                    <h2 className="font-display text-[2.7rem] leading-[0.92] text-white sm:text-[4.1rem] lg:text-[5.3rem]">
                      {renderHighlightedText(
                        activeSlide.text,
                        activeSlide.accent,
                      )}
                    </h2>
                    <div className="mt-8 flex justify-center">
                      <a
                        href={activeSlide.buttonHref}
                        className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-7 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.24)] transition duration-300 hover:bg-[#1f4a7c]"
                      >
                        {activeSlide.buttonLabel}
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="relative overflow-hidden bg-[#F6F8FA] py-20 sm:py-24 lg:py-32"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.14 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.06),transparent_26%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_22%)]" />

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
              <motion.div
                variants={staggerContainer}
                className="order-1 max-w-[620px] lg:order-2 lg:pl-4"
              >
                <motion.div variants={revealUp}>
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[#265C9A]/[0.72]">
                    Parque funeral
                  </p>
                </motion.div>
                <motion.div variants={revealUp}>
                  <h2 className="mt-4 font-display text-[2.2rem] leading-[0.92] text-gray-900 sm:text-[3rem] lg:mt-5 lg:text-[4.15rem] lg:leading-[0.9]">
                    Un espacio pensado{" "}
                    <span className="block text-[#265C9A]">
                      para permanecer.
                    </span>
                  </h2>
                </motion.div>

                <motion.div variants={revealImage} className="mt-7 lg:hidden">
                  <div className="overflow-hidden rounded-[1.6rem] border border-black/6 bg-white shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
                    <motion.img
                      src={privado1}
                      alt="Parque Funeral"
                      className="h-[240px] w-full object-cover"
                      initial={{ scale: 1.05 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 1.15 }}
                      viewport={{ once: true, amount: 0.18 }}
                    />
                  </div>
                </motion.div>

                <motion.div variants={revealUp}>
                  <div className="mt-6 h-px w-16 bg-[#265C9A]/[0.18] lg:mt-7 lg:w-18" />
                </motion.div>

                <motion.div variants={revealUp}>
                  <p className="mt-6 text-[15px] leading-8 text-gray-600 sm:text-base lg:mt-7 lg:text-lg">
                    Parque Funeral San Martín no es solo un lugar físico. Es un
                    entorno diseñado para transmitir serenidad, orden y
                    permanencia en cada visita, con una atmósfera que honra la
                    memoria con respeto y paz.
                  </p>
                </motion.div>

                <motion.div variants={revealUp}>
                  <p className="mt-4 text-[15px] leading-8 text-gray-600 sm:text-base lg:mt-5 lg:text-lg">
                    Cada espacio ha sido concebido para ofrecer una experiencia
                    patrimonial más humana, cuidada y armónica, acompañando a
                    las familias en un lugar que preserva historias a través del
                    tiempo.
                  </p>
                </motion.div>

                <motion.div variants={revealUp} className="mt-8 lg:mt-9">
                  <a
                    href="#recorrido-parque"
                    className="inline-flex items-center justify-center rounded-full bg-[#265C9A] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(38,92,154,0.18)] transition duration-300 hover:translate-y-[-1px] hover:opacity-95"
                  >
                    Explorar el recorrido
                  </a>
                </motion.div>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                className="order-2 relative lg:order-1"
              >
                <div className="pointer-events-none absolute -left-8 top-12 hidden h-44 w-44 rounded-full bg-[#265C9A]/[0.06] blur-3xl lg:block" />

                <div className="hidden gap-4 sm:grid-cols-[1.08fr_0.92fr] lg:grid">
                  <motion.div variants={revealImage} className="sm:row-span-2">
                    <div className="overflow-hidden rounded-[2rem] border border-black/6 bg-white shadow-[0_24px_52px_rgba(15,23,42,0.08)]">
                      <motion.img
                        src={privado1}
                        alt="Vista"
                        className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[600px]"
                        initial={{ scale: 1.05 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.15 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                  <motion.div variants={revealImage}>
                    <div className="overflow-hidden rounded-[1.5rem] border border-black/6 bg-white shadow-[0_20px_40px_rgba(15,23,42,0.06)]">
                      <motion.img
                        src={nicho1}
                        alt="Espacios"
                        className="h-[205px] w-full object-cover sm:h-[250px] lg:h-[290px]"
                        initial={{ scale: 1.05 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.15 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                  <motion.div variants={revealImage}>
                    <div className="overflow-hidden rounded-[1.5rem] border border-black/6 bg-white shadow-[0_20px_40px_rgba(15,23,42,0.06)]">
                      <motion.img
                        src={gaveta1}
                        alt="Detalle"
                        className="h-[205px] w-full object-cover sm:h-[250px] lg:h-[290px]"
                        initial={{ scale: 1.05 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.15 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 lg:hidden">
                  <motion.div variants={revealImage}>
                    <div className="overflow-hidden rounded-[1.2rem] border border-black/6 bg-white shadow-[0_18px_34px_rgba(15,23,42,0.06)]">
                      <motion.img
                        src={nicho1}
                        alt="Espacios"
                        className="h-[150px] w-full object-cover"
                        initial={{ scale: 1.05 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.05 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                  <motion.div variants={revealImage}>
                    <div className="overflow-hidden rounded-[1.2rem] border border-black/6 bg-white shadow-[0_18px_34px_rgba(15,23,42,0.06)]">
                      <motion.img
                        src={gaveta1}
                        alt="Detalle"
                        className="h-[150px] w-full object-cover"
                        initial={{ scale: 1.05 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.05 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="recorrido-parque"
          className="relative overflow-hidden bg-[#F6F8FA] pb-24 sm:pb-28 lg:pb-32"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(38,92,154,0.05),transparent_28%)]" />

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-[980px] text-center">
              <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/[0.72]">
                Recorrido interactivo
              </p>
              <h2 className="mt-4 font-display text-[2.5rem] leading-[0.92] text-gray-900 sm:text-[3.2rem] lg:text-[4rem]">
                Explora cada espacio{" "}
                <span className="block text-[#265C9A]">
                  del parque con claridad.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-[760px] text-base leading-8 text-gray-600 sm:text-lg">
                Descubre las diferentes alternativas patrimoniales a través de
                un recorrido visual más ordenado, sobrio y fácil de explorar.
              </p>
            </div>

            <div className="mt-10 flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-[1rem] border border-black/8 bg-white/76 p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.04)]">
                {spaces.map((space) => {
                  const isActive = space.id === activeSpaceId;
                  return (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => handleChangeSpace(space.id)}
                      className={`rounded-[0.85rem] px-5 py-3 text-sm font-semibold transition duration-300 ${
                        isActive
                          ? "bg-[#265C9A] text-white shadow-[0_8px_18px_rgba(38,92,154,0.18)]"
                          : "text-gray-900 hover:bg-black/[0.03]"
                      }`}
                    >
                      {space.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpace.id}
                  variants={textReveal}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="rounded-[1.8rem] border border-black/6 bg-white/80 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:p-8 lg:p-9"
                >
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#265C9A]/[0.72]">
                    {activeSpace.label}
                  </p>
                  <h3 className="mt-4 font-display text-[2.1rem] leading-[0.94] text-gray-900 sm:text-[2.7rem] lg:text-[3.2rem]">
                    {activeSpace.title}
                  </h3>
                  <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                    {activeSpace.description}
                  </p>
                  <div className="mt-8 grid gap-3">
                    {activeSpace.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="rounded-[1rem] border border-black/6 bg-[#F8F5EE] px-4 py-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#265C9A]/[0.75]" />
                          <p className="text-sm leading-7 text-gray-900">
                            {bullet}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 rounded-[1.2rem] border border-[#265C9A]/10 bg-[#265C9A]/[0.05] px-5 py-5">
                    <p className="text-sm leading-7 text-gray-900">
                      {activeSpace.note}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeSpace.id}-${activeImageIndex}`}
                    variants={revealImage}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="overflow-hidden rounded-[1.9rem] border border-black/6 bg-white shadow-[0_22px_48px_rgba(15,23,42,0.06)]"
                  >
                    <motion.img
                      src={activeImage}
                      alt={`${activeSpace.label}`}
                      className="h-[320px] w-full object-cover sm:h-[430px] lg:h-[560px]"
                      initial={{ scale: 1.04 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1, ease: easePremium }}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {activeSpace.images.map((imgUrl, idx) => {
                    const isActive = idx === activeImageIndex;
                    return (
                      <button
                        key={`${activeSpace.id}-thumb-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`overflow-hidden rounded-[1rem] border bg-white shadow-[0_10px_22px_rgba(15,23,42,0.04)] transition duration-300 ${
                          isActive
                            ? "border-[#265C9A] shadow-[0_10px_24px_rgba(38,92,154,0.14)]"
                            : "border-black/6 hover:border-[#265C9A]/30"
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`Miniatura`}
                          className="h-[110px] w-full object-cover sm:h-[120px] lg:h-[130px]"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="relative overflow-hidden bg-[#F6F8FA] pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.14 }}
          variants={staggerContainer}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.06),transparent_24%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(38,92,154,0.05),transparent_28%)]" />

          <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <motion.div
              variants={revealUp}
              className="mx-auto max-w-[860px] text-center"
            >
              <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/[0.72]">
                Lo que se percibe
              </p>
              <h2 className="mt-4 font-display text-[2.45rem] leading-[0.92] tracking-[-0.03em] text-gray-900 sm:text-[3rem] lg:text-[3.8rem] [font-kerning:normal]">
                Explora cada espacio{" "}
                <span className="block text-[#265C9A]">
                  del parque con claridad.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-[760px] text-base leading-8 text-gray-600 sm:text-lg">
                Más allá de sus espacios, el parque funeral deja una sensación
                clara: serenidad, cuidado y una presencia digna para acompañar a
                las familias en un momento importante.
              </p>
            </motion.div>

            <div className="mt-14 grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
              <motion.article
                variants={revealUp}
                className="relative overflow-hidden rounded-[2rem] border border-[#265C9A]/[0.10] bg-white px-7 py-8 shadow-[0_24px_52px_rgba(15,23,42,0.07)] sm:px-9 sm:py-10 lg:px-10 lg:py-11"
              >
                <div className="absolute inset-y-0 left-0 w-1.5 bg-[#265C9A]" />
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#265C9A]/[0.05] blur-3xl" />
                <div className="relative">
                  <div className="inline-flex rounded-full border border-[#265C9A]/[0.10] bg-[#265C9A]/[0.05] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[#265C9A]">
                    Testimonio destacado
                  </div>
                  <blockquote className="mt-7 font-display text-[2rem] leading-[1.05] text-gray-900 sm:text-[2.4rem] lg:text-[2.95rem]">
                    “{featuredTestimonial.quote}”
                  </blockquote>
                  <div className="mt-8 h-px w-16 bg-[#265C9A]/[0.18]" />
                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#265C9A]/[0.08] text-sm font-semibold text-[#265C9A]">
                      M
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {featuredTestimonial.author}
                      </p>
                      <p className="text-sm text-gray-600">
                        {featuredTestimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>

              <div className="grid gap-6">
                {secondaryTestimonials.map((item, index) => (
                  <motion.article
                    key={item.id}
                    variants={revealUp}
                    className={`relative overflow-hidden rounded-[1.7rem] border p-6 shadow-[0_16px_34px_rgba(15,23,42,0.05)] sm:p-7 ${
                      index === 0
                        ? "border-black/6 bg-[#FBF8F2]"
                        : "border-[#265C9A]/[0.08] bg-white"
                    }`}
                  >
                    {index === 1 && (
                      <div className="absolute inset-x-0 top-0 h-1 bg-[#265C9A]/[0.82]" />
                    )}
                    <blockquote className="relative text-[1.04rem] leading-8 text-gray-900">
                      “{item.quote}”
                    </blockquote>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#265C9A]/[0.08] text-xs font-semibold text-[#265C9A]">
                        {item.author.replace("Familia ", "").replace(".", "")}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {item.author}
                        </p>
                        <p className="text-sm text-gray-600">{item.role}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="cta-parque"
          className="section-shell pt-0 pb-24 sm:pb-28 lg:pb-32"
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
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(79,143,216,0.10),transparent_34%)]" />

              <motion.div
                variants={staggerContainer}
                className="relative mx-auto max-w-[820px] text-center"
              >
                <motion.div variants={revealUp}>
                  <motion.img
                    src={smLogoBlanco}
                    alt="San Martín"
                    className="mx-auto h-9 w-auto opacity-90 sm:h-10"
                  />
                </motion.div>
                <motion.div variants={revealUp}>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-white/55">
                    Parque Funeral San Martín
                  </p>
                </motion.div>
                <motion.div variants={revealUp}>
                  <h2 className="mt-3 font-display text-[2rem] leading-[1.05] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
                    Encuentra un espacio que preserve{" "}
                    <span className="block text-white/80">
                      la memoria con dignidad y serenidad.
                    </span>
                  </h2>
                </motion.div>
                <motion.div variants={revealUp}>
                  <p className="mx-auto mt-4 max-w-[620px] text-[14px] leading-7 text-white/65 sm:text-[15px]">
                    Conoce las alternativas de parque y recibe orientación
                    clara, cercana y profesional para elegir la opción más
                    adecuada para tu familia.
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
                    href="tel:+526622601318"
                    className="inline-flex min-w-[170px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1C2C] transition duration-300 hover:opacity-90"
                  >
                    Llamar ahora
                  </a>
                </motion.div>
                <motion.div variants={revealUp}>
                  <div className="mx-auto mt-6 h-px w-full max-w-[600px] bg-white/10" />
                </motion.div>
                <motion.div variants={revealUp}>
                  <div className="mt-4 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-5">
                    <p className="text-xs text-white/55">Orientación clara</p>
                    <span className="hidden h-3 w-px bg-white/10 sm:block" />
                    <p className="text-xs text-white/55">
                      Acompañamiento humano
                    </p>
                    <span className="hidden h-3 w-px bg-white/10 sm:block" />
                    <p className="text-xs text-white/55">
                      Espacios patrimoniales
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

export default ParqueFuneral;
