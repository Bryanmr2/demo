import { useState, useCallback, useEffect, useRef } from "react";
import { sendMessageToVoiceflow } from "../../services/voiceflowService";

const WHATSAPP_NUMBER = "526621931415";

const extractTexts = (traces) =>
  traces.filter((t) => t.type === "text").map((t) => t.payload.message);

const extractButtons = (traces) =>
  traces.filter((t) => t.type === "choice").flatMap((t) => t.payload.buttons);

const buildAssistantMessages = (texts) =>
  texts.map((text) => ({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    role: "assistant",
    text,
    timestamp: Date.now(),
  }));

const CITIES = ["Hermosillo", "Ciudad Obregón"];

const TOPICS = {
  "Planes de Previsión": "un plan de previsión",
  "Servicios Funerarios": "servicios funerarios",
  Ubicaciones: "sus ubicaciones",
  "Hablar con un asesor": null,
};

const NAVIGATION_NOISE = new Set([
  "Para mí",
  "Para un familiar",
  "No estoy seguro aun",
  "Quiero más detalles",
  "Ver planes",
  "Ver ubicaciones",
  "Otro",
  "Otro servicio",
  "Velación",
  "Cremación",
  "Traslados",
  "Abrir WhatsApp",
  "¿Algo más en que pueda ayudarte?",
]);

const KNOWN_ITEMS = [
  "Clásico",
  "Básico",
  "Intermedio",
  "Superior",
  "Master",
  "Premier",
  "Velación",
  "Cremación",
  "Traslados",
  "Tanatología",
  "Florería",
  "Transporte",
  "Servicios para mascotas",
  "Gaveta Doble",
  "Gaveta Triple",
  "Nicho Interior",
  "Nicho Exterior",
  "Columbario Exterior",
  "Columbario Religioso",
  "Privado Familiar Mediano",
  "Privado Familiar Grande",
  "Funeraria Hermosillo",
  "Funeraria Obregón",
  "Parque Funerario",
];

const KNOWN_ITEMS_NORMALIZED = KNOWN_ITEMS.map((item) => ({
  original: item,
  normalized: item
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""),
}));

const extractKnownItem = (message) => {
  const normalizedMessage = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const match = KNOWN_ITEMS_NORMALIZED.find(({ normalized }) =>
    normalizedMessage.includes(normalized),
  );

  return match?.original ?? null;
};

const isCleanItem = (message) =>
  !Object.hasOwn(TOPICS, message) &&
  !CITIES.includes(message) &&
  !NAVIGATION_NOISE.has(message) &&
  !message.includes("?") &&
  !message.includes("¿");

const buildConversationSummary = (messages) => {
  if (messages.length === 0) {
    return "Hola, me gustaría recibir información sobre los servicios de Funeraria San Martín.";
  }

  const userMessages = messages
    .filter((m) => m.role === "user")
    .map((m) => m.text);

  const topic = userMessages.find((m) => TOPICS[m] !== undefined);
  const topicLabel = topic ? TOPICS[topic] : null;
  const city = userMessages.find((m) => CITIES.includes(m));
  const specificItem = (() => {
    for (const msg of [...userMessages].reverse()) {
      if (isCleanItem(msg)) return msg;
      const extracted = extractKnownItem(msg);
      if (extracted) return extracted;
    }
    return null;
  })();

  const parts = ["Hola, vengo del asistente virtual de San Martín."];

  if (topicLabel && specificItem) {
    parts.push(
      `Me interesa ${topicLabel}, específicamente *${specificItem}*${city ? ` en ${city}` : ""}.`,
    );
  } else if (topicLabel) {
    parts.push(
      `Estuve hablando sobre ${topicLabel}${city ? ` en ${city}` : ""}.`,
    );
  } else if (specificItem) {
    parts.push(
      `Estuve hablando sobre *${specificItem}*${city ? ` en ${city}` : ""}.`,
    );
  }

  parts.push("¿Me pueden dar más información?");

  return parts.join("\n");
};

const MAX_USER_MESSAGES_PER_SESSION = 20;

export const useVoiceflowChat = () => {
  const [messages, setMessages] = useState([]);
  const [buttons, setButtons] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const hasLaunched = useRef(false);

  const processTraces = useCallback((traces) => {
    const texts = extractTexts(traces);
    const newButtons = extractButtons(traces);
    setMessages((prev) => [...prev, ...buildAssistantMessages(texts)]);
    setButtons(newButtons);
  }, []);

  useEffect(() => {
    if (hasLaunched.current) return;
    hasLaunched.current = true;

    const initialize = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const traces = await sendMessageToVoiceflow(null);
        processTraces(traces);
      } catch {
        setError("No se pudo conectar con el asistente.");
      } finally {
        setIsLoading(false);
      }
    };

    initialize();
  }, [processTraces]);

  const userMessageCountRef = useRef(0);

  const sendMessage = useCallback(
    async (text) => {
      if (userMessageCountRef.current >= MAX_USER_MESSAGES_PER_SESSION) {
        setIsSessionExpired(true);
        return;
      }

      userMessageCountRef.current += 1;

      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}_user`, role: "user", text, timestamp: Date.now() },
      ]);
      setButtons([]);
      setIsLoading(true);
      setError(null);
      try {
        const traces = await sendMessageToVoiceflow(text);
        processTraces(traces);
      } catch {
        setError("Hubo un problema al enviar tu mensaje.");
      } finally {
        setIsLoading(false);
      }
    },
    [processTraces],
  );

  const buildWhatsAppUrl = useCallback(() => {
    const summary = buildConversationSummary(messages);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
  }, [messages]);

  return {
    messages,
    buttons,
    isLoading,
    error,
    isSessionExpired,
    sendMessage,
    buildWhatsAppUrl,
  };
};
