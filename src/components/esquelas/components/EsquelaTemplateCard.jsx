import PropTypes from "prop-types";

function EsquelaTemplateCard({
  active,
  label,
  description,
  onClick,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="grid w-full max-w-[190px] cursor-pointer justify-items-center gap-2.5 rounded-xl bg-transparent p-0 outline-none focus-visible:ring-4 focus-visible:ring-[#1f3c88]/20"
    >
      <div
        className={[
          "aspect-[768/1086] w-[146px] overflow-hidden rounded-xl bg-white transition-all duration-200 ease-in-out md:w-[154px]",
          active
            ? "-translate-y-0.5 border-2 border-[#1f3c88] shadow-[0_18px_34px_rgba(31,60,136,0.16)]"
            : "border border-slate-900/10 shadow-[0_12px_24px_rgba(15,23,42,0.08)]",
        ].join(" ")}
      >
        {children}
      </div>

      <div className="text-center">
        <h3
          className={[
            "text-[14px] font-black leading-[1.2]",
            active ? "text-[#1f3c88]" : "text-slate-800",
          ].join(" ")}
        >
          {label}
        </h3>

        <p className="mt-1 text-[11.5px] font-bold leading-[1.25] text-slate-500">
          {description}
        </p>
      </div>
    </button>
  );
}

EsquelaTemplateCard.propTypes = {
  active: PropTypes.bool.isRequired,
  label: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node,
};

export default EsquelaTemplateCard;
