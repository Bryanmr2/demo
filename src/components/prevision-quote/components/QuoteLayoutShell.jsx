import PropTypes from "prop-types";

function QuoteLayoutShell({ children }) {
  return (
    <section className="overflow-hidden rounded-[2.2rem] bg-brand-deep px-4 py-4 shadow-[0_24px_56px_rgba(11,28,44,0.18)] sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="rounded-[1.8rem] bg-transparent p-1 sm:p-2 lg:p-2">
        {children}
      </div>
    </section>
  );
}

QuoteLayoutShell.propTypes = {
  children: PropTypes.node.isRequired,
};

export default QuoteLayoutShell;
