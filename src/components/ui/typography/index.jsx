import clsx from "clsx";

export function H1({ children, className }) {
  return <h1 className={clsx("font-poppins text-4xl text-white md:text-4xl lg:text-5xl font-bold leading-tight text-balance", className)}>{children}</h1>;
}

export function H2({ children, className }) {
  return <h2 className={clsx("font-poppins text-3xl md:text-4xl font-semibold leading-snug text-primary", className)}>{children}</h2>;
}

export function H3({ children, className }) {
  return <h3 className={clsx("font-poppins text-2xl font-semibold text-primary", className)}>{children}</h3>;
}

export function H4({ children, className }) {
  return <h4 className={clsx("font-poppins text-xl font-semibold text-primary", className)}>{children}</h4>;
}

export function H5({ children, className }) {
  return <h5 className={clsx("font-poppins text-lg font-semibold", className)}>{children}</h5>;
}

export function Body({ children, className }) {
  return <p className={clsx("font-poppins text-base font-normal text-text1", className)}>{children}</p>;
}

export function Body2({ children, className }) {
  return <p className={clsx("font-poppins text-base font-light leading-relaxed text-text1", className)}>{children}</p>;
}

export function Small({ children, className }) {
  return <span className={clsx("font-poppins text-sm font-normal text-text1", className)}>{children}</span>;
}

export function Caption({ children, className }) {
  return <span className={clsx("font-poppins text-xs text-text1", className)}>{children}</span>;
}
