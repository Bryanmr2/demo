const URL = "https://hmo.corporativoreco.com:8099/AFN";
const URLC = "https://hmo.corporativoreco.com:8099/Cliente";

export const getObiturarios = async () => {
  const response = await fetch(`${URL}/ObtenerObituraios`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
  if (!response.ok) throw new Error("Failed to fetch data.");
  const res = await response.json();
  return res?.Obituarios ?? [];
};

export const getDetalleMuro = async (id, folio) => {
  const cleanFolio = String(folio || "").trim();
  const timestamp = new Date().getTime();
  const response = await fetch(
    `${URL}/VerMuroRecuerdo?id=${id}&folio=${cleanFolio}&t=${timestamp}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) throw new Error("Error al obtener detalles del muro");
  return await response.json();
};

export const postLikeRecuerdo = async (id) => {
  const response = await fetch(`${URL}/LikeImagenMuro`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ Id: id }),
  });

  if (!response.ok) throw new Error("Error al dar like");
  return await response.json();
};

export const postNuevoRecuerdo = async (formData) => {
  const response = await fetch(`${URL}/AgregarRecurdoMuro`, {
    method: "POST",
    body: formData,
  });
  return await response.json();
};

export const sendMessage = async (data) => {
  const response = await fetch(`${URLC}/EnviarCorreo`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const res = await response.json();
  return res;
};

export const postComentarioMuro = async (idImagen, texto) => {
  const response = await fetch(`${URL}/AgregarComentarioMuro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      Id: idImagen,
      Comentario: texto,
    }),
  });
  return await response.json();
};
