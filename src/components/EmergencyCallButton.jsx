import { useEffect, useState } from "react";
import PropTypes from "prop-types";

const PHONE_NUMBER = "+526622969924";
const PHONE_DISPLAY = "+52 662 296 9924";

const PhoneIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45-1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
);

PhoneIcon.propTypes = { size: PropTypes.number };

const CloseIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

export const EmergencyCallButton = () => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-[9998] md:bottom-6 md:left-6">
      <div
        className="overflow-hidden rounded-[1.1rem] shadow-[0_20px_60px_rgba(11,28,44,0.28)] md:rounded-[1.3rem]"
        style={{
          animation: "callSlideUp 0.2s ease",
          width: window.innerWidth < 768 ? "248px" : "300px",
          maxWidth: "calc(100vw - 1.5rem)",
        }}
      >
        <style>{`
          @keyframes callSlideUp {
            from { opacity: 0; transform: translateY(8px) scale(0.97); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>

        {isOpen && (
          <div className="bg-white">
            <div className="flex items-center justify-between bg-[#1A3A5C] px-4 py-2.5 md:px-5 md:py-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80 md:text-[11px] md:tracking-[0.18em]">
                Línea de atención
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/60 transition duration-200 hover:bg-white/20 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="px-4 pb-3 pt-3 md:px-5 md:pb-4 md:pt-4">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="block text-[1.15rem] font-bold leading-tight text-[#1A3A5C] transition duration-200 hover:text-[#3B5FA0] md:text-[1.5rem]"
              >
                {PHONE_DISPLAY}
              </a>
              <p className="mt-1 text-[11px] font-medium text-[#1A3A5C]/50 md:mt-1.5 md:text-[12px]">
                Toca el número para marcar
              </p>
            </div>

            <div className="mx-4 h-px bg-[#1A3A5C]/[0.07] md:mx-5" />
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={
            isOpen ? "Cerrar línea de atención" : "Abrir línea de atención"
          }
          className="flex w-full items-center gap-2.5 bg-[#EEF4FC] px-4 py-3 transition duration-200 hover:bg-[#E2ECF8] md:gap-3 md:px-5 md:py-4"
        >
          <div
            className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-white md:h-11 md:w-11"
            style={{ background: "#1A3A5C" }}
          >
            <PhoneIcon size={window.innerWidth < 768 ? 17 : 19} />
            <span
              className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[6.5px] font-bold text-white md:h-4 md:w-4 md:text-[7.5px]"
              style={{ background: "#3B5FA0" }}
            >
              24
            </span>
          </div>

          <div className="flex flex-col gap-0.5 text-left">
            <span className="text-[12.5px] font-bold text-[#1A3A5C] md:text-[13.5px]">
              Reportar fallecimiento
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#3B5FA0] md:text-[10px] md:tracking-[0.18em]">
              Atención 24/7
            </span>
          </div>

          <svg
            className="ml-auto text-[#3B5FA0]/40"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          >
            <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default EmergencyCallButton;
