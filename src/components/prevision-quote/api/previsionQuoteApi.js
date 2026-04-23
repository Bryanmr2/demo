const CITY_BRANCH_MAP = {
  HERMOSILLO: 4,
  OBREGON: 5,
};

export async function getPlansByCity(city, signal) {
  const branchId = CITY_BRANCH_MAP[city];

  if (!branchId) {
    throw new Error("Ciudad no válida");
  }

  const response = await fetch(
    `https://hmo.corporativoreco.com:8099/Ventas/InformacionPlanes?_id_Sucursal=${branchId}`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(`Error al cargar planes: ${response.status}`);
  }

  const data = await response.json();

  if (!data || data.id_Estado !== 1 || !Array.isArray(data.Planes)) {
    throw new Error(data?.Error || "La API no devolvió datos válidos");
  }

  return data.Planes;
}
