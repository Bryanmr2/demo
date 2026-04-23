export const CITY_OPTIONS = [
  { value: "HERMOSILLO", label: "HERMOSILLO" },
  { value: "OBREGON", label: "OBREGON" },
];

export const CAPILLA_OPTIONS = [
  { value: "SUCURSAL", label: "SUCURSAL" },
  { value: "BASICO", label: "BASICO" },
  { value: "PLATINO", label: "PLATINO" },
  { value: "ORO", label: "ORO" },
];

export const PLAN_NAMES_BY_CAPILLA = {
  SUCURSAL: ["ECONOMICO", "CLASICO"],
  BASICO: [
    "BASICO",
    "INTERMEDIO",
    "SUPERIOR",
    "SUPERIOR JUMBO",
    "MASTER",
    "PREMIER",
  ],
  PLATINO: [
    "BASICO PLATINO",
    "INTERMEDIO PLATINO",
    "SUPERIOR PLATINO",
    "MASTER PLATINO",
    "PREMIER PLATINO",
  ],
  ORO: [
    "BASICO ORO",
    "INTERMEDIO ORO",
    "SUPERIOR ORO",
    "MASTER ORO",
    "PREMIER ORO",
  ],
};

export const PLAN_QTY_OPTIONS = ["1", "2", "3", "4", "5"].map((value) => ({
  value,
  label: value,
}));

export const PERIODO_OPTIONS = [
  { value: "SEMANAL", label: "Semanal" },
  { value: "QUINCENAL", label: "Quincenal" },
  { value: "MENSUAL", label: "Mensual" },
  { value: "CONTADO", label: "Contado" },
];

export const PLAZO_OPTIONS = [
  { value: "12", label: "12 meses" },
  { value: "24", label: "24 meses" },
  { value: "36", label: "36 meses" },
];

export const PAYMENT_METHOD_OPTIONS = [
  { value: "TARJETA_DEBITO", label: "Tarjeta débito" },
  { value: "TARJETA_CREDITO", label: "Tarjeta crédito" },
];

export const DEFAULT_QUOTE_VALUES = {
  city: "HERMOSILLO",
  capilla: "SUCURSAL",
  planId: "",
  planQty: "1",
  parqueId: "",
  periodo: "",
  plazo: "",
  anticipo: "",

  totalVenta: "",
  descuentos: "",
  total: "",
  totalPago: "",
  numeroPagos: "",

  paymentMethod: "",
  cardHolder: "",
  cardNumber: "",
  cardMonth: "",
  cardYear: "",
  cardCvv: "",
  wantsPromos: "SI",
  acceptsTerms: false,
};
