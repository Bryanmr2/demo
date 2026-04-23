import PropTypes from "prop-types";
import floralTemplateBackground from "../../../assets/images/esquelas/floral-template-background.jpeg";

function EsquelaTemplateFloral({ data, ui, mode = "full" }) {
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
      className="relative h-full w-full overflow-hidden bg-[#efefef]"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="absolute inset-0 z-[1] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${floralTemplateBackground}")`,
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
                top: isColumns ? "12.8%" : "15.9%",
                width: "44%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "3.1cqw" : "3.2cqw",
              }}
            >
              {subtitle}
            </p>

            <div
              className="absolute left-1/2 -translate-x-1/2 aspect-square overflow-hidden rounded-full bg-[#d6d6d6] bg-cover bg-center bg-no-repeat"
              style={{
                top: isColumns ? "18.6%" : "22.4%",
                width: isColumns ? "16.7%" : "18.2%",
                backgroundImage: data.photo ? `url("${data.photo}")` : "none",
              }}
            />

            <h2
              className="absolute left-1/2 -translate-x-1/2 uppercase leading-[0.98] text-[#111111]"
              style={{
                top: isColumns ? "32.2%" : "39.1%",
                width: isColumns ? "58%" : "56%",
                fontFamily: ui.serif,
                fontSize: isColumns ? "5.35cqw" : "5.95cqw",
                fontWeight: 400,
                letterSpacing: "0.01em",
              }}
            >
              {data.fullName}
            </h2>

            <p
              className="absolute left-1/2 -translate-x-1/2 leading-[1.08] text-black/50"
              style={{
                top: isColumns ? "41.8%" : "50.9%",
                width: "60%",
                fontFamily: ui.serif,
                fontSize: isColumns ? "3.1cqw" : "3.55cqw",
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
                top: isColumns ? "47.8%" : "60.4%",
                width: isColumns ? "62%" : "66%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "2.9cqw" : "3.55cqw",
                lineHeight: isColumns ? 1.28 : 1.34,
                fontWeight: 400,
              }}
            >
              {quote}
            </p>

            {isColumns ? (
              <div
                className="absolute grid grid-cols-2 items-start"
                style={{
                  top: "56.2%",
                  left: "17.3%",
                  right: "17.3%",
                  columnGap: "7.2%",
                }}
              >
                <p
                  className="text-center font-bold leading-[1.42] text-[#111111]"
                  style={{
                    fontFamily: ui.sans,
                    fontSize: "2.08cqw",
                  }}
                >
                  {description2}
                </p>

                <p
                  className="text-center font-bold leading-[1.42] text-[#111111]"
                  style={{
                    fontFamily: ui.sans,
                    fontSize: "2.08cqw",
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
                bottom: isColumns ? "15.2%" : "16.6%",
                width: isColumns ? "34%" : "35.5%",
              }}
            />

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.08] text-black/60"
              style={{
                bottom: isColumns ? "12.5%" : "12.7%",
                width: "76%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "3.1cqw" : "3.5cqw",
                letterSpacing: "0.08em",
              }}
            >
              {data.chapel}
            </p>

            <p
              className="absolute left-1/2 -translate-x-1/2 font-light leading-[1.05] text-black/50"
              style={{
                bottom: isColumns ? "9.2%" : "9.4%",
                width: "28%",
                fontFamily: ui.sans,
                fontSize: isColumns ? "2.95cqw" : "3.25cqw",
              }}
            >
              {data.serviceTime}
            </p>
          </>
        ) : (
          <>
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{ top: "15.2%", width: "30%", height: "1.05%" }}
            />

            <div
              className="absolute left-1/2 aspect-square -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "19%" : "22.8%",
                width: isColumns ? "15.9%" : "17%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/15"
              style={{
                top: isColumns ? "31.6%" : "39.4%",
                width: "49%",
                height: "1.9%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "34.9%" : "42.8%",
                width: "42%",
                height: "1.9%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "42.4%" : "51.4%",
                width: "40%",
                height: "1.05%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "48.4%" : "61%",
                width: "48%",
                height: "1.15%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                top: isColumns ? "50.8%" : "63.6%",
                width: "40%",
                height: "1.15%",
              }}
            />

            {isColumns ? (
              <div
                className="absolute grid grid-cols-2"
                style={{
                  top: "57%",
                  left: "15.9%",
                  right: "15.9%",
                  columnGap: "7.2%",
                }}
              >
                <div className="min-h-[13%] rounded-sm bg-black/10" />
                <div className="min-h-[13%] rounded-sm bg-black/10" />
              </div>
            ) : null}

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                bottom: isColumns ? "18.6%" : "19%",
                width: isColumns ? "22%" : "24%",
                height: "2.4%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                bottom: isColumns ? "12.5%" : "13%",
                width: "42%",
                height: "1.15%",
              }}
            />

            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10"
              style={{
                bottom: isColumns ? "9.2%" : "9.8%",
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

EsquelaTemplateFloral.propTypes = {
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

export default EsquelaTemplateFloral;
