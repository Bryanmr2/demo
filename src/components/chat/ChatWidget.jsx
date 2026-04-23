import { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import { useVoiceflowChat } from "./useVoiceflowChat";
import smLogoBlanco from "../../assets/images/sm-logo-blanco.png";
import smLogoAzul from "../../assets/images/sm-logo-azul.ico";
import imgColumbario1 from "../../assets/images/columbario1.jpeg";
import imgColumbario2 from "../../assets/images/columbario2.jpeg";
import imgColumbario3 from "../../assets/images/columbario3.webp";
import imgFuneraria from "../../assets/images/funeraria-sucursal.jpeg";
import imgSmInterior from "../../assets/images/sm-interior.jpg";
import imgObregon from "../../assets/images/funeraria_san_martin_obregon.webp";
import imgOb6 from "../../assets/images/ob_6.jpeg";
import imgOb5 from "../../assets/images/ob_5.jpeg";
import imgParque1 from "../../assets/images/parque-funeral-entrada.png";
import imgParque2 from "../../assets/images/parque2.png";
import imgGavetaDoble from "../../assets/images/gaveta-doble.jpg";
import imgGavetaTriple from "../../assets/images/gaveta-triple.jpg";
import imgNicho4 from "../../assets/images/nicho4.jpg";
import imgNicho2 from "../../assets/images/nicho2.jpeg";
import imgNicho1 from "../../assets/images/nicho1.jpeg";
import imgNicho3 from "../../assets/images/nicho3.jpeg";
import imgPrivado4 from "../../assets/images/privado4.jpeg";
import imgPrivado1 from "../../assets/images/privado1.jpeg";

// ─── Constantes ───────────────────────────────────────────────────────────────

const WHATSAPP_BUTTON_LABEL = "Abrir WhatsApp";

const PHONE_MAP = {
  "Llamar al Parque Funerario": "6622601318",
  "Llamar a Planes de Previsión": "6624332965",
  "Llamar a Ciudad Obregón": "6444133330",
  "Llamar a Funeraria": "6622120500",
  "Llamar a Pullman": "6622992373",
  "Llamar a Florea": "6624299720",
  "Llamar a Funepet": "6624305672",
  "Llamar ahora": "6622969924",
  Llamar: "6622601318",
};

const IMAGE_MAP = {
  "Columbario Exterior": {
    title: "Columbario Exterior",
    images: [imgColumbario2],
  },
  "Columbario Religioso": {
    title: "Columbario Religioso",
    images: [imgColumbario1, imgColumbario3],
  },
  Velación: {
    title: "Funeraria Hermosillo",
    images: [imgFuneraria, imgSmInterior],
  },
  Cremación: {
    title: "Funeraria Hermosillo",
    images: [imgFuneraria, imgSmInterior],
  },
  "Parque Funerario": {
    title: "Parque Funerario",
    images: [imgParque1, imgParque2],
  },
  "Gaveta Doble": { title: "Gaveta Doble", images: [imgGavetaDoble] },
  "Gaveta Triple": { title: "Gaveta Triple", images: [imgGavetaTriple] },
  "Nicho Interior": { title: "Nicho Interior", images: [imgNicho4, imgNicho2] },
  "Nicho Exterior": { title: "Nicho Exterior", images: [imgNicho1, imgNicho3] },
  "Privado Familiar Grande": {
    title: "Privado Familiar Grande",
    images: [imgPrivado4],
  },
  "Privado Familiar Mediano": {
    title: "Privado Familiar Mediano",
    images: [imgPrivado1],
  },
  "Funeraria Hermosillo": {
    title: "Funeraria Hermosillo",
    images: [imgFuneraria, imgSmInterior],
  },
  "Funeraria Obregón": {
    title: "Funeraria San Martín Obregón",
    images: [imgObregon, imgOb6, imgOb5],
  },
};

const CHAT_ANIMATIONS = `
  @keyframes chatSlideUp {
    from { opacity: 0; transform: translateY(12px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes typingBounce {
    0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
    30% { transform: translateY(-5px); opacity: 1; }
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
`;

// ─── Utilidades ───────────────────────────────────────────────────────────────

const parseCallButton = (name) => {
  const number = PHONE_MAP[name];
  if (!number) return null;
  return { number, label: name };
};

// ─── ImageGallery ─────────────────────────────────────────────────────────────

const ImageGallery = ({ images, title, startIndex = 0, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")
        setCurrentIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight")
        setCurrentIndex((i) => (i + 1) % images.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [images.length, onClose]);

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      style={{ animation: "fadeIn 0.18s ease" }}
      onClick={onClose}
    >
      <div
        className="relative mx-3 w-full max-w-[min(92vw,420px)] overflow-hidden rounded-2xl shadow-2xl sm:mx-6"
        style={{ animation: "scaleIn 0.2s ease" }}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} ${currentIndex + 1}`}
          className="block h-72 w-full object-cover sm:h-96"
          style={{ animation: "fadeIn 0.15s ease" }}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 to-transparent px-4 pb-10 pt-4">
          <div>
            <p className="text-[13px] font-semibold text-white drop-shadow">
              {title}
            </p>
            {images.length > 1 && (
              <p className="mt-0.5 text-[11px] text-white/60">
                {currentIndex + 1} / {images.length}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((i) => (i - 1 + images.length) % images.length)
              }
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => (i + 1) % images.length)}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${i === currentIndex ? "w-4 bg-white" : "w-1.5 bg-white/40"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

ImageGallery.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
  startIndex: PropTypes.number,
  onClose: PropTypes.func.isRequired,
};

// ─── ImageCards ───────────────────────────────────────────────────────────────

const ImageCards = ({ images, title, onOpenGallery, isMobile }) => (
  <div className="flex gap-2 self-start">
    {images.map((src, i) => (
      <button
        key={i}
        type="button"
        onClick={() => onOpenGallery(i)}
        aria-label={`Ver ${title}`}
        className="group relative overflow-hidden rounded-xl shadow-sm"
        style={{
          width:
            images.length === 1
              ? isMobile
                ? "56vw"
                : "200px"
              : isMobile
                ? "30vw"
                : "120px",
          height: isMobile ? "80px" : "88px",
        }}
      >
        <img
          src={src}
          alt={`${title} ${i + 1}`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition duration-200 group-hover:bg-black/10" />
        {i === 0 && images.length > 1 && (
          <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 rounded-full bg-black/50 px-1.5 py-0.5 text-[9px] font-medium text-white backdrop-blur-sm">
            <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
            </svg>
            {images.length}
          </div>
        )}
      </button>
    ))}
  </div>
);

ImageCards.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired,
  onOpenGallery: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

// ─── TypingDots ───────────────────────────────────────────────────────────────

const TypingDots = () => (
  <div className="flex items-end gap-[5px] self-start rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="h-[7px] w-[7px] rounded-full bg-[#3B5FA0]/40"
        style={{ animation: `typingBounce 1.2s ease infinite ${i * 0.2}s` }}
      />
    ))}
  </div>
);

// ─── AssistantBubble ──────────────────────────────────────────────────────────

const AssistantBubble = ({ text, onSelectItem, isMobile }) => {
  const lines = text.split("\n").filter((line) => !line.startsWith("tel:"));

  return (
    <div
      className={`
    self-start rounded-2xl rounded-bl-sm bg-white text-[#1a1a2e] shadow-sm
    ${
      isMobile
        ? "max-w-[90%] px-3.5 py-2.5 text-[13px]"
        : "max-w-[85%] px-4 py-3 text-[13.5px]"
    }
  `}
    >
      {lines.map((line, i) => {
        const isListItem = line.startsWith("- ");
        const content = isListItem ? line.slice(2) : line;

        if (isListItem) {
          const [name, detail] = content.split(" — ");
          const isClickable = typeof onSelectItem === "function";
          return (
            <div
              key={i}
              role={isClickable ? "button" : undefined}
              tabIndex={isClickable ? 0 : undefined}
              onClick={isClickable ? () => onSelectItem(name) : undefined}
              onKeyDown={
                isClickable
                  ? (e) => e.key === "Enter" && onSelectItem(name)
                  : undefined
              }
              className={`mt-2 flex flex-col rounded-xl bg-[#3B5FA0]/[0.06] px-3 py-2 ${
                isClickable
                  ? "cursor-pointer transition duration-200 hover:bg-[#3B5FA0]/[0.12] active:scale-[0.98]"
                  : ""
              }`}
            >
              <span className="text-[13px] font-semibold text-[#3B5FA0]">
                {name}
              </span>
              {detail && (
                <span className="text-[12px] text-[#1a1a2e]/60">{detail}</span>
              )}
            </div>
          );
        }

        return (
          <p key={i} className={i > 0 ? "mt-2" : ""}>
            {content}
          </p>
        );
      })}
    </div>
  );
};

AssistantBubble.propTypes = {
  text: PropTypes.string.isRequired,
  onSelectItem: PropTypes.func,
  isMobile: PropTypes.bool.isRequired,
};

// ─── UserBubble ───────────────────────────────────────────────────────────────

const UserBubble = ({ text, isMobile }) => (
  <div
    className={`
    self-end rounded-2xl rounded-br-sm bg-[#3B5FA0] leading-relaxed text-white
    ${
      isMobile
        ? "max-w-[84%] px-3.5 py-2.5 text-[13px]"
        : "max-w-[75%] px-4 py-3 text-[13.5px]"
    }
  `}
  >
    {text}
  </div>
);

UserBubble.propTypes = {
  text: PropTypes.string.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

// ─── Botones de acción ────────────────────────────────────────────────────────

const CallButton = ({ number, label }) => (
  <a
    href={`tel:${number}`}
    onClick={(e) => e.stopPropagation()}
    className="inline-flex items-center gap-2 rounded-full border border-[#3B5FA0]/30 bg-white px-4 py-[7px] text-[12.5px] font-medium text-[#3B5FA0] transition duration-200 hover:bg-[#3B5FA0] hover:text-white"
  >
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
    {label}
  </a>
);

CallButton.propTypes = {
  number: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

const WhatsAppActionButton = ({ href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-[12.5px] font-semibold text-white transition duration-200 hover:bg-[#1da851]"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.858L0 24l6.335-1.514A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-4.964-1.35l-.357-.21-3.76.898.936-3.668-.232-.376A9.774 9.774 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
    </svg>
    Hablar con un asesor
  </a>
);

WhatsAppActionButton.propTypes = { href: PropTypes.string.isRequired };

const QuickReplyButton = ({ label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-full border border-[#3B5FA0]/30 bg-white px-4 py-[7px] text-[12.5px] font-medium text-[#3B5FA0] transition duration-200 hover:bg-[#3B5FA0] hover:text-white"
  >
    {label}
  </button>
);

QuickReplyButton.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
};

const ChatHeader = ({ onClose, isMobile }) => (
  <div
    className={`
      flex shrink-0 items-center bg-[#3B5FA0]
      ${isMobile ? "gap-2.5 px-4 py-3.5" : "gap-3 px-5 py-4"}
    `}
  >
    <div
      className={`
        flex shrink-0 items-center justify-center rounded-full bg-white/20
        ${isMobile ? "h-9 w-9" : "h-10 w-10"}
      `}
    >
      <img
        src={smLogoBlanco}
        alt="San Martín"
        className={
          isMobile ? "h-5 w-5 object-contain" : "h-6 w-6 object-contain"
        }
      />
    </div>

    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span
        className={`
          truncate font-semibold leading-tight text-white
          ${isMobile ? "text-[13.5px]" : "text-[14px]"}
        `}
      >
        Martín
      </span>

      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
        <span
          className={`
            truncate text-white/70
            ${isMobile ? "text-[10px]" : "text-[11px]"}
          `}
        >
          Asistente virtual IA · San Martín
        </span>
      </div>
    </div>
    <button
      type="button"
      onClick={onClose}
      aria-label="Cerrar chat"
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition duration-200 hover:bg-white/20 hover:text-white"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
      </svg>
    </button>
  </div>
);

ChatHeader.propTypes = {
  onClose: PropTypes.func.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

const ChatInputArea = ({
  value,
  onChange,
  onKeyDown,
  onSend,
  disabled,
  isMobile,
}) => (
  <div
    className={`
      flex shrink-0 items-center gap-2 border-t border-black/[0.06] bg-white
      ${isMobile ? "px-3 py-2.5" : "px-4 py-3"}
    `}
  >
    <input
      type="text"
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      disabled={disabled}
      maxLength={500}
      placeholder="Escribe tu mensaje..."
      className={`
        flex-1 rounded-full border border-black/[0.08] bg-[#f7f8fa]
        text-[#1a1a2e] outline-none transition duration-200
        placeholder:text-[#1a1a2e]/30 focus:border-[#3B5FA0]/40
        focus:bg-white disabled:opacity-50
        ${isMobile ? "px-3.5 py-2.5 text-[13px]" : "px-4 py-2.5 text-[13.5px]"}
      `}
    />
    <button
      type="button"
      onClick={onSend}
      disabled={disabled || !value.trim()}
      aria-label="Enviar mensaje"
      className={`
        flex shrink-0 items-center justify-center rounded-full bg-[#3B5FA0]
        text-white shadow-sm transition duration-200 hover:bg-[#2d4f8a]
        disabled:cursor-not-allowed disabled:opacity-40
        ${isMobile ? "h-10 w-10" : "h-10 w-10"}
      `}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
      </svg>
    </button>
  </div>
);

ChatInputArea.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onKeyDown: PropTypes.func.isRequired,
  onSend: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  isMobile: PropTypes.bool.isRequired,
};

// ─── ChatWidget ───────────────────────────────────────────────────────────────

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [gallery, setGallery] = useState(null);
  const [lastSelectedItem, setLastSelectedItem] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const syncViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);

    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const {
    messages,
    buttons,
    isLoading,
    error,
    isSessionExpired,
    sendMessage,
    buildWhatsAppUrl,
  } = useVoiceflowChat();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const SEND_COOLDOWN_MS = 1000;
  const lastSentAt = useRef(0);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isLoading) return;
    const now = Date.now();
    if (now - lastSentAt.current < SEND_COOLDOWN_MS) return;
    lastSentAt.current = now;
    setLastSelectedItem(null);
    sendMessage(trimmed);
    setInputValue("");
  };

  const handleSelectItem = (name) => {
    if (IMAGE_MAP[name]) setLastSelectedItem(name);
    sendMessage(name);
  };

  const handleButtonClick = (buttonName) => {
    if (buttonName === WHATSAPP_BUTTON_LABEL) {
      const anchor = document.createElement("a");
      anchor.href = buildWhatsAppUrl();
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.click();
      return;
    }
    const callData = parseCallButton(buttonName);
    if (callData) {
      window.location.href = `tel:${callData.number}`;
      return;
    }
    if (IMAGE_MAP[buttonName]) setLastSelectedItem(buttonName);
    sendMessage(buttonName);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const lastAssistantMessage = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");
  const lastMessageHasList = lastAssistantMessage?.text
    .split("\n")
    .some((l) => l.startsWith("- "));
  const visibleButtons = lastMessageHasList
    ? buttons.filter(
        (btn) =>
          btn.name === WHATSAPP_BUTTON_LABEL ||
          parseCallButton(btn.name) !== null,
      )
    : buttons;

  const lastImageData = lastSelectedItem ? IMAGE_MAP[lastSelectedItem] : null;

  return (
    <>
      {/* Animaciones globales — fuera del chat para no ser hijo del wrapper */}
      <style>{CHAT_ANIMATIONS}</style>

      {/* Gallery — fuera del wrapper del chat para no interferir con el stacking */}
      {gallery && (
        <ImageGallery
          images={gallery.images}
          title={gallery.title}
          startIndex={gallery.startIndex ?? 0}
          onClose={() => setGallery(null)}
        />
      )}

      <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
        {isOpen && (
          <div
            className={`
        flex flex-col overflow-hidden bg-white
        shadow-[0_12px_50px_rgba(11,28,44,0.20)]
        ${
          isMobile
            ? "h-[min(78vh,680px)] w-[calc(100vw-2rem)] max-w-none rounded-[1.25rem]"
            : "h-[560px] w-[370px] rounded-[1.4rem]"
        }
      `}
            style={{ animation: "chatSlideUp 0.22s ease" }}
          >
            <ChatHeader onClose={() => setIsOpen(false)} isMobile={isMobile} />

            <div
              className={`
                flex flex-1 flex-col gap-3 overflow-y-auto bg-[#f7f8fa]
                ${isMobile ? "px-3 py-3" : "px-4 py-4"}
        `}
              style={{ minHeight: 0 }}
            >
              {messages.map((msg, idx) => {
                const isLast = idx === messages.length - 1;
                const showImages =
                  isLast && msg.role === "assistant" && lastImageData;

                return (
                  <div key={msg.id} className="flex flex-col gap-2">
                    {msg.role === "assistant" ? (
                      <AssistantBubble
                        text={msg.text}
                        onSelectItem={handleSelectItem}
                        isMobile={isMobile}
                      />
                    ) : (
                      <UserBubble text={msg.text} isMobile={isMobile} />
                    )}
                    {showImages && (
                      <ImageCards
                        images={lastImageData.images}
                        title={lastImageData.title}
                        isMobile={isMobile}
                        onOpenGallery={(startIndex) =>
                          setGallery({ ...lastImageData, startIndex })
                        }
                      />
                    )}
                  </div>
                );
              })}

              {visibleButtons.length > 0 && (
                <div className="flex flex-wrap gap-2 self-start">
                  {visibleButtons.map((btn) => {
                    if (btn.name === WHATSAPP_BUTTON_LABEL) {
                      return (
                        <WhatsAppActionButton
                          key={btn.name}
                          href={buildWhatsAppUrl()}
                        />
                      );
                    }
                    const callData = parseCallButton(btn.name);
                    if (callData) {
                      return (
                        <CallButton
                          key={btn.name}
                          number={callData.number}
                          label={callData.label}
                        />
                      );
                    }
                    return (
                      <QuickReplyButton
                        key={btn.name}
                        label={btn.name}
                        onClick={() => handleButtonClick(btn.name)}
                      />
                    );
                  })}
                </div>
              )}

              {isLoading && <TypingDots />}

              {error && (
                <p className="self-center rounded-xl bg-red-50 px-4 py-2 text-[12.5px] text-red-600">
                  {error}
                </p>
              )}

              <div ref={messagesEndRef} />
            </div>

            {isSessionExpired ? (
              <div
                className={`flex shrink-0 flex-col items-center gap-2 border-t border-black/[0.06] bg-white px-4 py-3 text-center ${isMobile ? "px-3 py-2.5" : "px-4 py-3"}`}
              >
                <p className="text-[12.5px] text-[#1a1a2e]/50">
                  Has alcanzado el límite de esta sesión.
                </p>
                <WhatsAppActionButton href={buildWhatsAppUrl()} />
              </div>
            ) : (
              <ChatInputArea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onSend={handleSend}
                disabled={isLoading}
                isMobile={isMobile}
              />
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente"}
          className={`
    flex items-center justify-center rounded-full bg-[#3B5FA0]
    shadow-[0_4px_18px_rgba(59,95,160,0.40)] transition duration-200
    hover:scale-105 hover:shadow-[0_6px_24px_rgba(59,95,160,0.50)]
    ${isMobile ? "h-14 w-14" : "h-14 w-14"}
  `}
        >
          {isOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          ) : (
            <img
              src={smLogoAzul}
              alt=""
              className={`
        object-contain brightness-0 invert
        ${isMobile ? "h-9 w-9" : "h-8 w-8"}
      `}
            />
          )}
        </button>
      </div>
    </>
  );
};

export default ChatWidget;
