import PropTypes from "prop-types";

function TemplateText({ children, sx = {}, className = "" }) {
  return (
    <p
      className={`whitespace-pre-line break-words text-center max-w-full px-[2%] ${className}`}
      style={sx}
    >
      {children}
    </p>
  );
}

TemplateText.propTypes = {
  children: PropTypes.node,
  sx: PropTypes.object,
  className: PropTypes.string,
};

export default TemplateText;
