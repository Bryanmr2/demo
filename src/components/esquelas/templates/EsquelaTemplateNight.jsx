import PropTypes from "prop-types";
import smLogo from "../../../assets/images/sm-logo-blanco.webp";

function EsquelaTemplateNight({ data, ui, mode = "full" }) {
  const isLayout = mode === "layout";

  const getPreviewValue = (value, fallback) => {
    const text = String(value ?? "").trim();
    return text || fallback;
  };

  const subtitle = getPreviewValue(data.subtitle, "En memoria de:");
  const quote = getPreviewValue(
    data.quote,
    "“Tu alma vuela alto, pero tu recuerdo camina con nosotros.”"
  );
  const farewell = getPreviewValue(data.farewell, "Descansa en paz.");
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        containerType: "inline-size",
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #061321 52%, #001428 100%)",
      }}
    >
      <div
        className="absolute left-0 right-0 top-0 z-[1] bg-top bg-no-repeat"
        style={{
          height: isLayout ? "37%" : "43.3%",
          backgroundImage: data.photo ? `url("${data.photo}")` : "none",
          backgroundSize: "cover",
          filter: isLayout
            ? "grayscale(1) brightness(.88) contrast(1.02)"
            : "grayscale(1) brightness(.95) contrast(1.02)",
        }}
      />

      <div
        className="absolute left-0 right-0 top-0 z-[2]"
        style={{
          height: isLayout ? "37%" : "43.3%",
          background: isLayout
            ? `
              linear-gradient(
                180deg,
                rgba(0,0,0,.08) 0%,
                rgba(0,0,0,.10) 42%,
                rgba(0,0,0,.22) 78%,
                rgba(0,0,0,.34) 100%
              )
            `
            : `
              linear-gradient(
                180deg,
                rgba(0,0,0,.02) 0%,
                rgba(0,0,0,.06) 45%,
                rgba(0,0,0,.18) 100%
              )
            `,
        }}
      />

      <div
        className="absolute left-0 right-0 z-[3]"
        style={{
          top: isLayout ? "24%" : "26%",
          height: isLayout ? "19%" : "20%",
          background: `
            linear-gradient(
              180deg,
              rgba(0,0,0,0) 0%,
              rgba(12,20,30,.18) 24%,
              rgba(8,20,34,.52) 52%,
              rgba(4,22,40,.84) 78%,
              rgba(0,20,40,1) 100%
            )
          `,
        }}
      />

      <div
        className="absolute inset-0 z-[4]"
        style={{
          background: isLayout
            ? `
              linear-gradient(
                180deg,
                rgba(255,255,255,0) 0%,
                rgba(255,255,255,0) 20%,
                rgba(5,15,28,.06) 28%,
                rgba(0,20,38,.36) 42%,
                rgba(0,20,40,.76) 58%,
                rgba(0,20,40,.95) 76%,
                rgba(0,20,40,1) 100%
              )
            `
            : `
              linear-gradient(
                180deg,
                rgba(255,255,255,0) 0%,
                rgba(255,255,255,0) 22%,
                rgba(6,18,34,.06) 33%,
                rgba(0,22,43,.42) 47%,
                rgba(0,22,43,.88) 60%,
                rgba(0,20,40,.98) 74%,
                rgba(0,20,40,1) 100%
              )
            `,
        }}
      />

      <div
        className="absolute inset-0 z-[5]"
        style={{
          background: isLayout
            ? "radial-gradient(circle at center, rgba(255,255,255,0) 48%, rgba(0,0,0,.14) 100%)"
            : "radial-gradient(circle at center, rgba(255,255,255,0) 38%, rgba(0,0,0,.16) 100%)",
        }}
      />

      <div
        className="relative z-[6] flex h-full w-full flex-col items-center text-center text-[#FFFFFF]"
        style={{
          paddingLeft: isLayout ? "11%" : "10.5%",
          paddingRight: isLayout ? "11%" : "10.5%",
          paddingTop: isLayout ? "38.5%" : "40.5%",
          paddingBottom: isLayout ? "8.8%" : "8.2%",
        }}
      >
        {!isLayout ? (
          <>
            <p
              className="w-full whitespace-pre-line break-words px-[2%] font-light leading-[1.12] tracking-[0.01em] text-white/95"
              style={{
                fontFamily: ui.sans,
                fontSize: "3.1cqw",
              }}
            >
              {subtitle}
            </p>

            <h2
              className="mt-[1.8%] w-[82%] max-w-[82%] whitespace-pre-line break-words px-[2%] font-light uppercase leading-[1.03] tracking-[0.02em] text-[#FFFFFF]"
              style={{
                fontFamily: ui.sans,
                fontSize: "5.3cqw",
              }}
            >
              {data.fullName}
            </h2>

            <p
              className="mt-[4.6%] w-[62%] max-w-[62%] whitespace-pre-line break-words px-[2%] font-normal leading-[1.15] tracking-[0.03em] text-white/90"
              style={{
                fontFamily: ui.serif,
                fontSize: "3.3cqw",
              }}
            >
              {String(data.bornAt).replace(/-/g, " ")} -{" "}
              {String(data.diedAt).replace(/-/g, " ")}
            </p>

            <p
              className="mt-[10.8%] w-[76%] max-w-[76%] whitespace-pre-line break-words px-[2%] font-normal leading-[1.42] text-white/95"
              style={{
                fontFamily: ui.sans,
                fontSize: "3.05cqw",
              }}
            >
              {quote}
            </p>

            <p
              className="mt-[8.1%] w-[70%] max-w-[70%] whitespace-pre-line break-words px-[2%] font-normal leading-[1.04] text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
              style={{
                fontFamily: ui.sans,
                fontSize: "5.9cqw",
              }}
            >
              {farewell}
            </p>
          </>
        ) : (
          <>
            <div className="h-[1.05%] w-[28%] rounded-full bg-white/25" />
            <div className="mt-[3.2%] h-[1.8%] w-[54%] rounded-full bg-white/20" />
            <div className="mt-[1.8%] h-[1.8%] w-[44%] rounded-full bg-white/20" />
            <div className="mt-[5.8%] h-[1.2%] w-[40%] rounded-full bg-white/15" />
            <div className="mt-[10.5%] h-[1.1%] w-[62%] rounded-full bg-white/15" />
            <div className="mt-[1.8%] h-[1.1%] w-[50%] rounded-full bg-white/10" />
            <div className="mt-[8.4%] h-[1.5%] w-[34%] rounded-full bg-white/15" />
          </>
        )}

        <div
          className="flex w-[86%] items-center justify-center"
          style={{
            marginTop: isLayout ? "8.6%" : "7.8%",
            gap: "3.4%",
          }}
        >
          <div
            className="-translate-y-[2%] leading-none text-white/80"
            style={{
              width: "8%",
              fontSize: isLayout ? "1.8cqw" : "2.2cqw",
            }}
          >
            ❦
          </div>

          <div className="h-[1px] flex-1 bg-white/60" />

          <div
            className="-scale-x-100 -translate-y-[2%] leading-none text-white/80"
            style={{
              width: "8%",
              fontSize: isLayout ? "1.8cqw" : "2.2cqw",
            }}
          >
            ❦
          </div>
        </div>

        <div
          className="grid w-full justify-items-center"
          style={{
            marginTop: isLayout ? "5.2%" : "1.8%",
          }}
        >
          {!isLayout ? (
            <>
              {/* Capilla */}
              <p
                className="w-[84%] max-w-[84%] whitespace-pre-line break-words px-[2%] font-light leading-[1.2] tracking-[0.10em] text-white/95"
                style={{
                  fontFamily: ui.sans,
                  fontSize: "3.1cqw",
                }}
              >
                {data.chapel}
              </p>

              {/* Hora */}
              <p
                className="mt-[1%] w-[34%] max-w-[34%] whitespace-pre-line break-words px-[2%] font-light leading-[1.14] text-white/90"
                style={{
                  fontFamily: ui.sans,
                  fontSize: "2.9cqw",
                }}
              >
                {data.serviceTime}
              </p>

              {/* Logo FINAL */}
              <img
                src={smLogo}
                alt="San Martín"
                draggable="false"
                className="mt-[6%] w-[44%] max-w-[44%] object-contain opacity-95 self-start ml-[-4%]"
              />
            </>
          ) : (
            <>
              <div className="aspect-square w-[14%] rounded-full border border-white/40 opacity-75" />
              <div className="mt-[4%] h-[1.15%] w-[34%] rounded-full bg-white/15" />
              <div className="mt-[1.8%] h-[1%] w-[22%] rounded-full bg-white/10" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

EsquelaTemplateNight.propTypes = {
  data: PropTypes.shape({
    subtitle: PropTypes.string,
    quote: PropTypes.string,
    farewell: PropTypes.string,
    photo: PropTypes.string,
    fullName: PropTypes.string,
    bornAt: PropTypes.string,
    diedAt: PropTypes.string,
    chapel: PropTypes.string,
    serviceTime: PropTypes.string,
    logo: PropTypes.string,
  }).isRequired,
  ui: PropTypes.shape({
    sans: PropTypes.string,
    serif: PropTypes.string,
  }).isRequired,
  mode: PropTypes.string,
};

export default EsquelaTemplateNight;
