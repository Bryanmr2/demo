import PropTypes from "prop-types";
import ribbonTemplateBackground from "../../../assets/images/esquelas/ribbon-template-background.jpg";

function EsquelaTemplateRibbon({ data, ui, mode = "full" }) {
  const isLayout = mode === "layout";

  const subtitle = data.subtitle || "En memoria de:";
  const quote =
    data.quote || "“Tu ama vuela alto, pero tu recuerdo camina con nosotros.”";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#8e8e93]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${ribbonTemplateBackground}")`,
        }}
      />

      <div
        className="relative z-[2] h-full w-full text-center text-[#111111]"
        style={{ fontFamily: ui.sans }}
      >
        {!isLayout ? (
          <>
            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.08] text-black/90"
              style={{
                top: "21.5%",
                width: "44%",
                fontFamily: ui.sans,
                fontSize: "3.2cqw",
              }}
            >
              {subtitle}
            </p>

            <div
              className="absolute left-1/2 -translate-x-1/2 aspect-square w-[18.5%] overflow-hidden rounded-full bg-[#d6d6d6] bg-cover bg-center bg-no-repeat"
              style={{
                top: "26.4%",
                backgroundImage: data.photo ? `url("${data.photo}")` : "none",
              }}
            />

            <h2
              className="absolute left-1/2 -translate-x-1/2 uppercase leading-[0.98] text-[#111111]"
              style={{
                top: "41.9%",
                width: "58%",
                fontFamily: ui.serif,
                fontSize: "5.95cqw",
                fontWeight: 400,
                letterSpacing: "0.01em",
              }}
            >
              {data.fullName}
            </h2>

            <p
              className="absolute left-1/2 -translate-x-1/2 leading-[1.08] text-black/54"
              style={{
                top: "53.4%",
                width: "60%",
                fontFamily: ui.serif,
                fontSize: "3.55cqw",
                fontWeight: 400,
                letterSpacing: "0.02em",
              }}
            >
              {String(data.bornAt).replace(/-/g, " ")} -{" "}
              {String(data.diedAt).replace(/-/g, " ")}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 text-black/90"
              style={{
                top: "60.6%",
                width: "58%",
                maxWidth: "58%",
                fontFamily: ui.sans,
                fontSize: "3.35cqw",
                lineHeight: 1.28,
                fontWeight: 400,
              }}
            >
              {quote}
            </p>

            <img
              src="/images/sm-logo-negro.webp"
              alt="San Martín"
              draggable="false"
              className="pointer-events-none absolute left-[49%] block h-auto -translate-x-1/2 select-none object-contain"
              style={{
                bottom: "18.8%",
                width: "34.5%",
              }}
            />

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.08] text-black/58"
              style={{
                bottom: "12.8%",
                width: "76%",
                fontFamily: ui.sans,
                fontSize: "3.5cqw",
                letterSpacing: "0.08em",
              }}
            >
              {data.chapel}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.05] text-black/54"
              style={{
                bottom: "9.4%",
                width: "28%",
                fontFamily: ui.sans,
                fontSize: "3.25cqw",
              }}
            >
              {data.serviceTime}
            </p>
          </>
        ) : (
          <>
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "17.8%", width: "30%", height: "1.05%" }}
            />

            <div
              className="absolute left-1/2 aspect-square w-[17%] -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "24.4%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/15"
              style={{ top: "39.2%", width: "49%", height: "1.9%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "42.6%", width: "42%", height: "1.9%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "51.6%", width: "40%", height: "1.05%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "60.9%", width: "50%", height: "1.15%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "63.5%", width: "42%", height: "1.15%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ bottom: "19.1%", width: "24%", height: "2.4%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ bottom: "13.1%", width: "42%", height: "1.15%" }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ bottom: "9.8%", width: "22%", height: "1%" }}
            />
          </>
        )}
      </div>
    </div>
  );
}

EsquelaTemplateRibbon.propTypes = {
  data: PropTypes.shape({
    subtitle: PropTypes.string,
    quote: PropTypes.string,
    photo: PropTypes.string,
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

export default EsquelaTemplateRibbon;
