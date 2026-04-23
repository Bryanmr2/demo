import PropTypes from "prop-types";
import skyTemplateBackground from "../../../assets/images/esquelas/sky-template-background.jpeg";

function EsquelaTemplateSky({ data, ui, mode = "full" }) {
  const isLayout = mode === "layout";

  const subtitle = data.subtitle || "En memoria de:";
  const description1 =
    data.description1 ||
    "Con cariño y gratitud, honramos la vida de quien dejó huella en nuestros corazones.";
  const message = data.message || "“Su recuerdo vivirá siempre en nosotros.”";
  const dedication = data.dedication || "Con afecto de:";
  const description2 =
    data.description2 ||
    "Familiares y amistades elevan una oración por su eterno descanso y agradecen las muestras de cariño recibidas en este momento.";
  const description3 =
    data.description3 ||
    "Su memoria permanecerá presente en cada enseñanza, en cada recuerdo compartido y en el amor que sembró a lo largo de su vida.";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#2390dc]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${skyTemplateBackground}")`,
        }}
      />

      <div
        className="relative z-[2] h-full w-full text-center text-[#FFFFFF]"
        style={{ fontFamily: ui.sans }}
      >
        {!isLayout ? (
          <>
            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.34] text-white/80"
              style={{
                top: "19.8%",
                width: "54%",
                fontFamily: ui.sans,
                fontSize: "2.18cqw",
              }}
            >
              {description1}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.08] text-white/95"
              style={{
                top: "28.8%",
                width: "42%",
                fontFamily: ui.sans,
                fontSize: "3.45cqw",
              }}
            >
              {subtitle}
            </p>

            <h2
              className="absolute left-1/2 -translate-x-1/2 uppercase leading-[0.96] text-white/90"
              style={{
                top: "33.1%",
                width: "72%",
                fontFamily: ui.serif,
                fontSize: "6.05cqw",
                fontWeight: 400,
                letterSpacing: "0.01em",
              }}
            >
              {data.fullName}
            </h2>

            <p
              className="absolute left-1/2 -translate-x-1/2 leading-[1.08] text-white/70"
              style={{
                top: "44.7%",
                width: "58%",
                fontFamily: ui.serif,
                fontSize: "3.45cqw",
                fontWeight: 400,
                letterSpacing: "0.02em",
              }}
            >
              {String(data.bornAt).replace(/-/g, " ")} -{" "}
              {String(data.diedAt).replace(/-/g, " ")}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 leading-[1.18] text-white/70"
              style={{
                top: "52.8%",
                width: "34%",
                fontFamily: ui.serif,
                fontSize: "2.7cqw",
                fontWeight: 400,
              }}
            >
              {message}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.18] text-white/70"
              style={{
                top: "60.8%",
                width: "34%",
                fontFamily: ui.sans,
                fontSize: "2.28cqw",
              }}
            >
              {dedication}
            </p>

            <div
              className="absolute grid grid-cols-2 items-start"
              style={{
                top: "64.8%",
                left: "15.2%",
                right: "15.2%",
                columnGap: "6.2%",
              }}
            >
              <p
                className="text-center font-bold leading-[1.54] text-[#FFFFFF]"
                style={{
                  fontFamily: ui.sans,
                  fontSize: "2.10cqw",
                }}
              >
                {description2}
              </p>

              <p
                className="text-center font-bold leading-[1.54] text-[#FFFFFF]"
                style={{
                  fontFamily: ui.sans,
                  fontSize: "2.10cqw",
                }}
              >
                {description3}
              </p>
            </div>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-extrabold leading-[1.08] text-[#FFFFFF]"
              style={{
                bottom: "12.8%",
                width: "76%",
                fontFamily: ui.sans,
                fontSize: "3.75cqw",
                letterSpacing: "0.05em",
              }}
            >
              {data.chapel}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-bold leading-[1.05] text-[#FFFFFF]"
              style={{
                bottom: "9.8%",
                width: "28%",
                fontFamily: ui.sans,
                fontSize: "3.4cqw",
              }}
            >
              {data.serviceTime}
            </p>
          </>
        ) : (
          <>
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/20"
              style={{ top: "18.8%", width: "48%", height: "1.1%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/20"
              style={{ top: "28.6%", width: "28%", height: "1.1%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/25"
              style={{ top: "33.1%", width: "54%", height: "2%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/20"
              style={{ top: "36.6%", width: "44%", height: "2%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/10"
              style={{ top: "45.2%", width: "38%", height: "1.1%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/15"
              style={{ top: "53.9%", width: "26%", height: "1%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/10"
              style={{ top: "61.0%", width: "22%", height: "1%" }}
            />

            <div
              className="absolute grid grid-cols-2"
              style={{
                top: "64.8%",
                left: "15.5%",
                right: "15.5%",
                columnGap: "6.2%",
              }}
            >
              <div className="min-h-[18%] rounded-sm bg-white/10" />
              <div className="min-h-[18%] rounded-sm bg-white/10" />
            </div>

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/20"
              style={{ bottom: "17.2%", width: "24%", height: "2.2%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/20"
              style={{ bottom: "13.1%", width: "42%", height: "1.25%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/15"
              style={{ bottom: "10.1%", width: "24%", height: "1%" }}
            />
          </>
        )}
      </div>
    </div>
  );
}

EsquelaTemplateSky.propTypes = {
  data: PropTypes.shape({
    subtitle: PropTypes.string,
    description1: PropTypes.string,
    message: PropTypes.string,
    dedication: PropTypes.string,
    description2: PropTypes.string,
    description3: PropTypes.string,
    fullName: PropTypes.string,
    bornAt: PropTypes.string,
    diedAt: PropTypes.string,
    chapel: PropTypes.string,
    serviceTime: PropTypes.string,
  }).isRequired,
  ui: PropTypes.shape({
    sans: PropTypes.string,
    serif: PropTypes.string,
  }).isRequired,
  mode: PropTypes.string,
};

export default EsquelaTemplateSky;
