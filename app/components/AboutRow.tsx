import clsx from "clsx";

type AboutRowProps = {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
};

const AboutRow = ({ children, reverse = false, className }: AboutRowProps) => {
  return (
    <div
      className={`${className} ${clsx(
        "flex items-center justify-between gap-24",
        reverse && "flex-row-reverse",
      )}`}
    >
      {children}
    </div>
  );
};

export default AboutRow;
