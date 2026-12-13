function Label({ key, className, children }) {
  return (
    <span
      className={`font-mono text-red-200 text-[0.5rem] xs:text-[0.6rem] xl:text-[0.7rem] leading-snug border-red-100 border px-1.5 py-0.5 rounded-lg content-center ${className}`}
      key={key}
    >
      {children}
    </span>
  );
}

export default Label;
