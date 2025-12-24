import clsx from "clsx";

function Container({ children, className }) {
  return <div className={clsx("w-[95%] md:w-[85%] lg:w-[80%] mx-auto", className)}>{children}</div>;
}

export default Container;
