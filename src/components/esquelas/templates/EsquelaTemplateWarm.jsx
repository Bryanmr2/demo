import PropTypes from "prop-types";
import warmTemplateBackrgound from "../../../assets/images/esquelas/warm-template-background.jpg";

function EsquelaTemplateWarm({ data, ui, mode = "full" }) {
  const isLayout = mode === "layout";
  const layoutVariant = data.layoutVariant || "single";
  const isColumns = layoutVariant === "columns";

  const subtitle = data.subtitle || "En memoria de:";
  const quote =
    data.quote || "“Tu ama vuela alto, pero tu recuerdo camina con nosotros.”";
  const description2 =
    data.description2 ||
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud.";
  const description3 =
    data.description3 ||
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud.";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#cc7a34]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${warmTemplateBackrgound}")`,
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
                top: isColumns ? "12.6%" : "16.1%",
                width: "44%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "3.15cqw" : "3.2cqw",
              }}
            >
              {subtitle}
            </p>

            <div
              className="absolute left-1/2 -translate-x-1/2 aspect-square overflow-hidden rounded-full bg-[#d6d6d6] bg-cover bg-center bg-no-repeat"
              style={{
                top: isColumns ? "18.4%" : "22.2%",
                width: isColumns ? "16.6%" : "18.2%",
                backgroundImage: data.photo ? `url("${data.photo}")` : "none",
              }}
            />

            <h2
              className="absolute left-1/2 -translate-x-1/2 uppercase leading-[0.98] text-[#111111]"
              style={{
                top: isColumns ? "31.4%" : "39.1%",
                width: isColumns ? "60%" : "56%",
                fontFamily: ui.serif,
                fontSize: isColumns ? "5.4cqw" : "5.95cqw",
                fontWeight: 400,
                letterSpacing: "0.01em",
              }}
            >
              {data.fullName}
            </h2>

            <p
              className="absolute left-1/2 -translate-x-1/2 leading-[1.08] text-black/54"
              style={{
                top: isColumns ? "42.2%" : "50.9%",
                width: "60%",
                fontFamily: ui.serif,
                fontSize: isColumns ? "3.15cqw" : "3.55cqw",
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
                top: isColumns ? "47.3%" : "60.5%",
                width: isColumns ? "60%" : "66%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "3.15cqw" : "3.65cqw",
                lineHeight: 1.34,
                fontWeight: 400,
              }}
            >
              {quote}
            </p>

            {isColumns ? (
              <div
                className="absolute grid grid-cols-2 items-start"
                style={{
                  top: "55%",
                  left: "16.2%",
                  right: "16.2%",
                  columnGap: "6.8%",
                }}
              >
                <p
                  className="text-center font-bold leading-[1.47] text-[#111111]"
                  style={{
                    fontFamily: ui.sans,
                    fontSize: "2.2cqw",
                  }}
                >
                  {description2}
                </p>

                <p
                  className="text-center font-bold leading-[1.47] text-[#111111]"
                  style={{
                    fontFamily: ui.sans,
                    fontSize: "2.2cqw",
                  }}
                >
                  {description3}
                </p>
              </div>
            ) : null}

            <img
              src="/images/sm-logo-negro.webp"
              alt="San Martín"
              draggable="false"
              className="pointer-events-none absolute left-[49%] block h-auto -translate-x-1/2 select-none object-contain"
              style={{
                bottom: isColumns ? "15.8%" : "16.1%",
                width: isColumns ? "34.5%" : "35.5%",
              }}
            />

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.08] text-black/58"
              style={{
                bottom: isColumns ? "13%" : "12.5%",
                width: "76%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "3.15cqw" : "3.55cqw",
                letterSpacing: "0.08em",
              }}
            >
              {data.chapel}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.05] text-black/54"
              style={{
                bottom: isColumns ? "9.8%" : "9.2%",
                width: "28%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "3.0cqw" : "3.35cqw",
              }}
            >
              {data.serviceTime}
            </p>
          </>
        ) : (
          <>
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "15%", width: "30%", height: "1.05%" }}
            />

            <div
              className="absolute left-1/2 aspect-square -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "18.8%" : "22.6%",
                width: isColumns ? "15.8%" : "17%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/15"
              style={{
                top: isColumns ? "31.8%" : "39.5%",
                width: "48%",
                height: "1.9%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "35.1%" : "42.9%",
                width: "40%",
                height: "1.9%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "44.8%" : "51.4%",
                width: "40%",
                height: "1.05%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "51.8%" : "61%",
                width: "48%",
                height: "1.15%",
              }}
            />

            {isColumns ? (
              <div
                className="absolute grid grid-cols-2"
                style={{
                  top: "64%",
                  left: "16.2%",
                  right: "16.2%",
                  columnGap: "6.8%",
                }}
              >
                <div className="min-h-[15%] rounded-sm bg-black/10" />
                <div className="min-h-[15%] rounded-sm bg-black/10" />
              </div>
            ) : null}

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                bottom: isColumns ? "18.2%" : "18.6%",
                width: "24%",
                height: "2.4%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                bottom: isColumns ? "10.6%" : "12.8%",
                width: "42%",
                height: "1.15%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                bottom: isColumns ? "7.5%" : "9.5%",
                width: "22%",
                height: "1%",
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}

EsquelaTemplateWarm.propTypes = {
  data: PropTypes.shape({
    layoutVariant: PropTypes.string,
    subtitle: PropTypes.string,
    quote: PropTypes.string,
    description2: PropTypes.string,
    description3: PropTypes.string,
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

export default EsquelaTemplateWarm;
