import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Plan from "../components/Plan";

import storyImage from "../assets/images/abrazo-prevision.jpg";
import statementImage from "../assets/images/cielo-azul.jpg";
import processImage from "../assets/images/apoyo-mayores.jpg";
import planLogo from "../assets/images/plan-sm-blanco.png";
import smLogoBlanco from "../assets/images/sm-logo-blanco.webp";

const easePremium = [0.22, 1, 0.36, 1];

const revealUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easePremium },
  },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const valuePoints = [
  { title: "Cotización inmediata", text: "Configura tu plan en minutos." },
  { title: "Pagos flexibles", text: "Opciones adaptadas a tu situación." },
  { title: "Decisión informada", text: "Visualiza todo antes de avanzar." },
];

const highlights = [
  "Decisiones con más claridad",
  "Menos carga emocional",
  "Tranquilidad para tu familia",
];

const benefits = [
  {
    title: "Precios definidos desde hoy",
    desc: "Evita incrementos futuros y toma decisiones con mayor claridad.",
  },
  {
    title: "Facilidad de pago",
    desc: "Opciones accesibles que se adaptan a tu situación.",
  },
  {
    title: "Plan transferible",
    desc: "Una solución flexible pensada para tu familia.",
  },
  {
    title: "Póliza vitalicia",
    desc: "Respaldo continuo con seguridad a largo plazo.",
  },
  {
    title: "Asesoría profesional",
    desc: "Acompañamiento claro en cada trámite necesario.",
  },
  {
    title: "Respaldo humano",
    desc: "Un equipo que entiende el momento y actúa con respeto.",
  },
];

const steps = [
  {
    number: "01",
    title: "Recibe asesoría",
    description: "Te guiamos para identificar la mejor opción para ti.",
  },
  {
    number: "02",
    title: "Elige tu plan",
    description:
      "Selecciona una alternativa clara, accesible y bien acompañada.",
  },
  {
    number: "03",
    title: "Comienza hoy",
    description: "Avanza con tranquilidad y protege a tu familia desde ahora.",
  },
];

const faqItems = [
  {
    question: "¿Qué es un plan de previsión funeraria?",
    answer:
      "Es una forma de anticipar decisiones importantes con mayor claridad, tranquilidad y respaldo, protegiendo a la familia en momentos sensibles.",
  },
  {
    question: "¿Puedo recibir asesoría antes de contratar?",
    answer:
      "Sí. Nuestro equipo puede orientarte para ayudarte a identificar la opción más adecuada según tus necesidades y tu familia.",
  },
  {
    question: "¿El plan se puede pagar de forma accesible?",
    answer:
      "Contamos con alternativas pensadas para facilitar el proceso y hacerlo más accesible, sin perder claridad ni acompañamiento.",
  },
  {
    question: "¿El plan puede transferirse?",
    answer:
      "Sí, algunos planes consideran transferibilidad. Durante la asesoría te explicamos con claridad el alcance de cada opción.",
  },
  {
    question: "¿Qué pasa si todavía tengo dudas?",
    answer:
      "Puedes hablar con un asesor para recibir una explicación más clara, humana y personalizada antes de tomar cualquier decisión.",
  },
];

const Planes = () => {
  const [viewPlan, setViewPlan] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="overflow-hidden bg-[#F6F8FA]">
      <Header />

      {viewPlan ? (
        <div className="pt-24 min-h-screen">
          <div className="w-full flex flex-row col-span-4 py-5">
            <button
              className="flex flex-row space-x-2 items-center text-[#265C9A] hover:text-[#1f4a7c] font-semibold ml-5"
              onClick={() => setViewPlan(false)}
            >
              <FaArrowLeft /> <span>Regresar a la página principal</span>
            </button>
          </div>
          <div className="w-full h-full py-10">
            <Plan />
          </div>
        </div>
      ) : (
        <main>
          <motion.section
            className="relative flex min-h-screen items-center overflow-hidden bg-[#0B1C2C] pt-28 text-white"
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(79,143,216,0.20),transparent_32%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_60%,rgba(79,143,216,0.10),transparent_40%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(11,28,44,0.99)_0%,rgba(11,28,44,0.96)_48%,rgba(11,28,44,0.92)_100%)]" />

            <div className="relative mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
              <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr]">
                <motion.div variants={revealUp} className="max-w-[750px]">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-white/44">
                    Planes a Futuro
                  </p>
                  <h1 className="mt-6 font-display text-[3rem] leading-[0.88] sm:text-[4.4rem] lg:text-[5.8rem]">
                    Decide hoy{" "}
                    <span className="block text-[#4F8FD8]">
                      con tranquilidad.
                    </span>
                  </h1>
                  <p className="mt-6 max-w-[560px] text-base leading-8 text-white/70 sm:text-lg">
                    Un proceso claro para cotizar, comparar y elegir el plan
                    adecuado para tu familia, con respaldo profesional.
                  </p>

                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="tel:+526624332965"
                      className="inline-flex items-center justify-center rounded-full border border-white/16 bg-white/[0.05] px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/[0.08]"
                    >
                      Hablar con un asesor
                    </a>
                  </div>

                  <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/55">
                    <span>Sin compromiso</span>
                    <span>Respuesta inmediata</span>
                    <span>Atención personalizada</span>
                  </div>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  className="relative flex flex-col gap-12 lg:pl-16"
                >
                  <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-[#265C9A]/50 to-transparent lg:block" />
                  {valuePoints.map((item, index) => (
                    <motion.div
                      key={index}
                      variants={revealUp}
                      className="group flex items-start gap-6"
                    >
                      <div className="mt-2.5 h-3 w-3 rounded-full bg-[#265C9A]" />
                      <div>
                        <h3 className="text-[1.25rem] font-semibold text-white transition group-hover:text-[#4F8FD8] sm:text-[1.35rem]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[0.98rem] leading-7 text-white/60">
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  <motion.div variants={revealUp} className="pt-4">
                    <p className="text-sm text-white/50">
                      Empieza hoy. En menos de 3 minutos puedes tener una idea
                      clara de tu plan.
                    </p>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="prevision-historia"
            className="relative bg-[#F6F8FA] pt-18 pb-20 sm:pt-22 sm:pb-24 lg:pt-24 lg:pb-28"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.18 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,92,154,0.04),transparent_30%)]" />
            <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
                <motion.div
                  variants={revealUp}
                  className="order-2 max-w-[560px] lg:order-1"
                >
                  <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/[0.70]">
                    Qué significa prever
                  </p>
                  <h2 className="mt-4 font-display text-[2.25rem] leading-[0.94] text-gray-900 sm:text-[2.9rem] lg:text-[3.8rem]">
                    Cuidar hoy lo que{" "}
                    <span className="block text-[#265C9A]">
                      importa mañana.
                    </span>
                  </h2>
                  <p className="mt-6 max-w-[500px] text-base leading-8 text-gray-600 sm:text-lg">
                    Una manera más clara y serena de tomar decisiones
                    importantes, evitando presión para tu familia en momentos
                    difíciles.
                  </p>
                  <motion.div
                    variants={staggerContainer}
                    className="mt-9 space-y-4"
                  >
                    {highlights.map((item) => (
                      <motion.div
                        key={item}
                        variants={{
                          hidden: { opacity: 0, y: 16 },
                          show: { opacity: 1, y: 0 },
                        }}
                        className="flex items-center gap-4"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#265C9A]/[0.12] bg-[#265C9A]/[0.05] text-[#265C9A]">
                          <svg
                            viewBox="0 0 20 20"
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M4.5 10.5 8 14l7.5-8" />
                          </svg>
                        </span>
                        <p className="text-sm leading-7 text-gray-900 sm:text-[0.98rem]">
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>

                <motion.div variants={revealUp} className="order-1 lg:order-2">
                  <div className="relative overflow-hidden rounded-[2.2rem] shadow-[0_24px_56px_rgba(15,23,42,0.10)]">
                    <motion.img
                      src={storyImage}
                      alt="Previsión con acompañamiento"
                      className="h-[340px] w-full object-cover sm:h-[460px] lg:h-[620px]"
                      initial={{ scale: 1.035 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 1.05 }}
                      viewport={{ once: true, amount: 0.25 }}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,28,44,0.04)_0%,rgba(11,28,44,0.14)_42%,rgba(11,28,44,0.48)_100%)]" />
                    <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                      <div className="max-w-[430px]">
                        <div className="mb-3 h-px w-12 bg-white/[0.50]" />
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/[0.78]">
                          Planes a Futuro
                        </p>
                        <p className="mt-3 font-display text-[1.8rem] leading-[1.02] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)] sm:text-[2.2rem]">
                          Prever también es una forma de acompañar.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          <motion.section
            className="relative w-full overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[520px]">
              <motion.img
                src={statementImage}
                alt="Previsión"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ scale: 1.04 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.2 }}
                viewport={{ once: true }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,26,0.15)_0%,rgba(4,16,26,0.35)_40%,rgba(4,16,26,0.75)_100%)]" />
              <div className="absolute inset-0 flex items-end">
                <div className="w-full px-6 pb-6 sm:px-10 sm:pb-8 lg:px-16 lg:pb-10">
                  <div className="max-w-[720px]">
                    <div className="mb-4 h-px w-16 bg-white/40" />
                    <img
                      src={planLogo}
                      alt="Plan SM"
                      className="mb-6 h-16 sm:h-18 lg:h-22 w-auto opacity-95"
                    />
                    <h3 className="font-display text-[1.8rem] leading-[1] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)] sm:text-[2.3rem] lg:text-[3rem]">
                      Estamos contigo antes,{" "}
                      <span className="block">durante y despues.</span>
                    </h3>
                    <p className="mt-3 max-w-[520px] text-xs leading-6 text-white/80 sm:text-sm">
                      Una decisión que brinda claridad hoy y tranquilidad
                      mañana.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="beneficios-prevision"
            className="bg-[#F6F8FA] py-20 sm:py-24 lg:py-32"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
              <motion.div variants={revealUp} className="text-center">
                <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/70">
                  Beneficios
                </p>
                <h2 className="mt-4 font-display text-[2.4rem] leading-[0.95] text-gray-900 sm:text-[3rem] lg:text-[3.6rem]">
                  Una decisión que{" "}
                  <span className="block text-[#265C9A]">
                    aporta tranquilidad.
                  </span>
                </h2>
              </motion.div>
              <motion.div
                variants={staggerContainer}
                className="mt-16 grid gap-y-12 gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
              >
                {benefits.map((item, index) => (
                  <motion.div
                    key={item.title}
                    variants={revealUp}
                    className="group"
                  >
                    <span className="font-display text-[2.2rem] text-[#265C9A]/40 transition duration-300 group-hover:text-[#265C9A]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-[1.4rem] leading-[1.05] text-gray-900 sm:text-[1.55rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-[0.95rem]">
                      {item.desc}
                    </p>
                    <div className="mt-6 h-px w-full bg-black/[0.06] transition duration-300 group-hover:bg-[#265C9A]/40" />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.section>

          <motion.section
            className="relative w-full overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-[480px] sm:h-[540px] lg:h-[620px]">
              <motion.img
                src={processImage}
                alt="Asesoría"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ scale: 1.04 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.2 }}
                viewport={{ once: true }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,26,0.15)_0%,rgba(4,16,26,0.45)_40%,rgba(4,16,26,0.80)_100%)]" />

              <div className="absolute inset-0 flex items-center">
                <div className="w-full px-10 sm:px-16 lg:px-24">
                  <div className="max-w-[620px]">
                    <div className="mb-4 h-px w-16 bg-white/40" />
                    <p className="text-[11px] uppercase tracking-[0.30em] text-white/60">
                      Empieza hoy
                    </p>
                    <h2 className="mt-4 font-display text-[2.25rem] leading-[0.94] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)] sm:text-[2.8rem] lg:text-[3.35rem]">
                      Contratar tu plan es{" "}
                      <span className="block text-[#4F8FD8]">
                        más simple de lo que imaginas.
                      </span>
                    </h2>
                    <p className="mt-4 max-w-[500px] text-sm leading-7 text-white/75 sm:text-base">
                      Da el primer paso con una experiencia clara, cercana y
                      pensada para ayudarte a decidir con tranquilidad.
                    </p>
                    <div className="mt-8 space-y-5">
                      {steps.map((step) => (
                        <div
                          key={step.number}
                          className="flex items-start gap-5"
                        >
                          <span className="font-display text-[1.6rem] leading-none text-[#4F8FD8]/70">
                            {step.number}
                          </span>
                          <div>
                            <h3 className="font-display text-[1.25rem] leading-none text-white">
                              {step.title}
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-white/65">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <a
                        href="tel:+526624332965"
                        className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/20"
                      >
                        Hablar con un asesor
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="faq-prevision"
            className="relative bg-[#F6F8FA] pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.12 }}
          >
            <div className="relative mx-auto max-w-[1130px] px-5 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-[900px] text-center">
                <p className="text-[11px] uppercase tracking-[0.30em] text-[#265C9A]/[0.70]">
                  Preguntas frecuentes
                </p>
                <h2 className="mt-4 font-display text-[2.25rem] leading-[0.95] text-gray-900 sm:text-[2.9rem] lg:text-[3.5rem]">
                  Resolvemos lo esencial{" "}
                  <span className="block text-[#265C9A]">
                    para ayudarte a decidir con calma.
                  </span>
                </h2>
              </div>

              <div className="mx-auto mt-14 max-w-[920px]">
                <div className="space-y-4">
                  {faqItems.map((item, index) => {
                    const isOpen = openFaqIndex === index;
                    return (
                      <motion.div
                        key={item.question}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: index * 0.04 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="overflow-hidden rounded-[1.35rem] border border-black/[0.06] bg-white/[0.78] shadow-[0_10px_26px_rgba(15,23,42,0.04)] backdrop-blur-sm"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(index)}
                          className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6 sm:py-6"
                          aria-expanded={isOpen}
                        >
                          <span className="font-display text-[1.35rem] leading-[1.05] text-gray-900 sm:text-[1.55rem]">
                            {item.question}
                          </span>
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#265C9A]/[0.12] bg-[#265C9A]/[0.05] text-[#265C9A] transition duration-300 ${
                              isOpen ? "rotate-45" : "rotate-0"
                            }`}
                          >
                            <svg
                              viewBox="0 0 20 20"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M10 4v12M4 10h12" />
                            </svg>
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.32 }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                                <div className="mb-4 h-px w-full bg-black/[0.06]" />
                                <p className="max-w-[760px] text-sm leading-7 text-gray-600 sm:text-[0.98rem]">
                                  {item.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            className="section-shell pt-0 pb-20"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
              <motion.div
                variants={revealUp}
                className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-[#0B1C2C] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.06),transparent_40%)]" />
                <motion.div
                  variants={staggerContainer}
                  className="relative mx-auto max-w-[820px] text-center"
                >
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: { opacity: 1, y: 0 },
                    }}
                  >
                    <motion.img
                      src={smLogoBlanco}
                      alt="San Martín"
                      className="mx-auto h-9 w-auto opacity-90 sm:h-10"
                    />
                  </motion.div>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: { opacity: 1, y: 0 },
                    }}
                  >
                    <h2 className="mt-3 font-display text-[2rem] leading-[1.05] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
                      Una decisión anticipada puede{" "}
                      <span className="block text-white/80">
                        convertirse en paz para tu familia.
                      </span>
                    </h2>
                  </motion.div>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5"
                  >
                    <a
                      href="tel:+526624332965"
                      className="inline-flex min-w-[170px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1C2C] transition duration-300 hover:opacity-90"
                    >
                      Hablar con un asesor
                    </a>
                    <a
                      href="https://wa.me/526624332965"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-w-[170px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
                    >
                      WhatsApp
                    </a>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>
        </main>
      )}

      <Footer />
    </div>
  );
};

export default Planes;
