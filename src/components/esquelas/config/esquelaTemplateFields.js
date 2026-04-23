export const TEMPLATE_META = {
  night: {
    label: "Noche",
    description: "Sobria y elegante",
    supportsPhotoUpload: true,
    photoCrop: {
      shape: "rect",
      aspect: 16 / 9,
      helperText: "Sube y ajusta la imagen dentro del recorte rectangular.",
    },
  },

  sky: {
    label: "Cielo",
    description: "Luminosa y simbólica",
    supportsPhotoUpload: false,
  },

  warm: {
    label: "Amanecer",
    description: "Cálida y serena",
    supportsPhotoUpload: true,
    photoCrop: {
      shape: "round",
      aspect: 1,
      helperText: "Sube y ajusta la imagen dentro del recorte circular.",
    },
  },

  ribbon: {
    label: "Lazo",
    description: "Formal y solemne",
    supportsPhotoUpload: true,
    photoCrop: {
      shape: "round",
      aspect: 1,
      helperText: "Sube y ajusta la imagen dentro del recorte circular.",
    },
  },

  floral: {
    label: "Floral",
    description: "Suave y delicada",
    supportsPhotoUpload: true,
    photoCrop: {
      shape: "round",
      aspect: 1,
      helperText: "Sube y ajusta la imagen dentro del recorte circular.",
    },
  },
};

export const ESQUELA_TEMPLATE_FIELDS = {
  night: [
    {
      name: "subtitle",
      label: "Texto superior",
      type: "text",
      defaultValue: "",
      placeholder: "En memoria de:",
      helperText: "",
    },
    {
      name: "quote",
      label: "Mensaje",
      type: "textarea",
      rows: 3,
      defaultValue: "",
      placeholder:
        "“Tu alma vuela alto, pero tu recuerdo camina con nosotros.”",
      helperText: "Mensaje principal de la esquela.",
    },
    {
      name: "farewell",
      label: "Despedida",
      type: "text",
      defaultValue: "",
      placeholder: "Descansa en paz.",
      helperText: "Frase decorativa o despedida final.",
    },
  ],

  sky: [
    {
      name: "description1",
      label: "Descripción 1",
      type: "textarea",
      rows: 3,
      defaultValue: "",
      placeholder:
        "Con cariño y gratitud, honramos la vida de quien dejó huella en nuestros corazones.",
      helperText: "Texto que aparece debajo del logo.",
    },
    {
      name: "subtitle",
      label: "Texto superior",
      type: "text",
      defaultValue: "",
      placeholder: "En memoria de:",
      helperText: "Texto antes del nombre.",
    },
    {
      name: "message",
      label: "Mensaje",
      type: "textarea",
      rows: 2,
      defaultValue: "",
      placeholder: "“Su recuerdo vivirá siempre en nosotros.”",
      helperText: "Mensaje breve debajo de las fechas.",
    },
    {
      name: "dedication",
      label: "Dedicatoria",
      type: "text",
      defaultValue: "",
      placeholder: "Con afecto de:",
      helperText: "Texto antes de las dos columnas.",
    },
    {
      name: "description2",
      label: "Descripción 2",
      type: "textarea",
      rows: 7,
      defaultValue: "",
      placeholder:
        "Familiares y amistades elevan una oración por su eterno descanso y agradecen las muestras de cariño recibidas en este momento.",
      helperText: "Texto de la columna izquierda.",
    },
    {
      name: "description3",
      label: "Descripción 3",
      type: "textarea",
      rows: 7,
      defaultValue: "",
      placeholder:
        "Su memoria permanecerá presente en cada enseñanza, en cada recuerdo compartido y en el amor que sembró a lo largo de su vida.",
      helperText: "Texto de la columna derecha.",
    },
  ],

  warm: [
    {
      name: "layoutVariant",
      label: "Modo de diseño",
      type: "select",
      defaultValue: "single",
      helperText: "Elige la composición de esta plantilla.",
      options: [
        { value: "single", label: "Mensaje único" },
        { value: "columns", label: "Mensaje + dos descripciones" },
      ],
    },
    {
      name: "subtitle",
      label: "Texto superior",
      type: "text",
      defaultValue: "",
      placeholder: "En memoria de:",
      helperText: "Texto antes del nombre.",
    },
    {
      name: "quote",
      label: "Mensaje",
      type: "textarea",
      rows: 3,
      defaultValue: "",
      placeholder:
        "“Tu alma vuela alto, pero tu recuerdo camina con nosotros.”",
      helperText: "Mensaje principal.",
    },
    {
      name: "description2",
      label: "Descripción 2",
      type: "textarea",
      rows: 6,
      defaultValue: "",
      placeholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud.",
      helperText: "Texto de la columna izquierda.",
      showWhen: {
        field: "layoutVariant",
        is: "columns",
      },
    },
    {
      name: "description3",
      label: "Descripción 3",
      type: "textarea",
      rows: 6,
      defaultValue: "",
      placeholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud.",
      helperText: "Texto de la columna derecha.",
      showWhen: {
        field: "layoutVariant",
        is: "columns",
      },
    },
  ],

  ribbon: [
    {
      name: "subtitle",
      label: "Texto superior",
      type: "text",
      defaultValue: "",
      placeholder: "En memoria de:",
      helperText: "Texto antes del nombre.",
    },
    {
      name: "quote",
      label: "Mensaje",
      type: "textarea",
      rows: 3,
      defaultValue: "",
      placeholder:
        "“Tu alma vuela alto, pero tu recuerdo camina con nosotros.”",
      helperText: "Mensaje principal.",
    },
  ],

  floral: [
    {
      name: "layoutVariant",
      label: "Modo de diseño",
      type: "select",
      defaultValue: "single",
      helperText: "Elige la composición de esta plantilla.",
      options: [
        { value: "single", label: "Mensaje único" },
        { value: "columns", label: "Mensaje + dos descripciones" },
      ],
    },
    {
      name: "subtitle",
      label: "Texto superior",
      type: "text",
      defaultValue: "",
      placeholder: "En memoria de:",
      helperText: "Texto antes del nombre.",
    },
    {
      name: "quote",
      label: "Mensaje",
      type: "textarea",
      rows: 3,
      defaultValue: "",
      placeholder:
        "“Tu alma vuela alto, pero tu recuerdo camina con nosotros.”",
      helperText: "Mensaje principal.",
    },
    {
      name: "description2",
      label: "Descripción 2",
      type: "textarea",
      rows: 6,
      defaultValue: "",
      placeholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud.",
      helperText: "Texto de la columna izquierda.",
      showWhen: {
        field: "layoutVariant",
        is: "columns",
      },
    },
    {
      name: "description3",
      label: "Descripción 3",
      type: "textarea",
      rows: 6,
      defaultValue: "",
      placeholder:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud.",
      helperText: "Texto de la columna derecha.",
      showWhen: {
        field: "layoutVariant",
        is: "columns",
      },
    },
  ],
};
