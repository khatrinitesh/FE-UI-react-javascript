const HeadTitle = ({ className, children }) => {
  return (
    <h2
      className={`${className} headTitle text-headTitle font-montserrat-bold text-[var(--color1)]`}
    >
      {children}
    </h2>
  );
};

export default HeadTitle;
