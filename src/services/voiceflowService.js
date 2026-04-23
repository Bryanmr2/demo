const VOICEFLOW_RUNTIME_URL = "https://general-runtime.voiceflow.com";
const SESSION_STORAGE_KEY = "vf_session_id";
const WHATSAPP_ADVISOR_URL = "https://wa.me/526621931415";
const BRAND_COLOR = "#3B5FA0";

const getOrCreateSessionId = () => {
  const existing = sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (existing) return existing;
  const newId = `sm_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  sessionStorage.setItem(SESSION_STORAGE_KEY, newId);
  return newId;
};

export const sendMessageToVoiceflow = async (userMessage) => {
  const sessionId = getOrCreateSessionId();
  const projectId = import.meta.env.VITE_VF_PROJECT_ID;
  const apiKey = import.meta.env.VITE_VF_API_KEY;

  const body =
    userMessage === null
      ? { action: { type: "launch" } }
      : { action: { type: "text", payload: userMessage } };

  const response = await fetch(
    `${VOICEFLOW_RUNTIME_URL}/state/user/${sessionId}/interact`,
    {
      method: "POST",
      headers: {
        Authorization: apiKey,
        projectID: projectId,
        versionID: "production",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  );

  if (!response.ok) throw new Error(`Voiceflow error: ${response.status}`);
  return response.json();
};

export { WHATSAPP_ADVISOR_URL, BRAND_COLOR };
