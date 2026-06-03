import { MdKeyboardArrowRight } from "react-icons/md";

type ServiceItemProps = {
  category: string;
  title: string;
};

const ServiceItem = ({ category, title }: ServiceItemProps) => {
  return (
    <div
      className="
        grid
        grid-cols-[180px_1fr_60px]
        items-center
        gap-10
        py-8
        border-b
        border-gray-300
        group
      "
    >
      <p className="text-sm font-satoshi text-muted-foreground">{category}</p>

      <h3 className="font-gerbil text-4xl">{title}</h3>

      <button
        className="
          flex
          items-center
          justify-center
          transition-transform
          group-hover:translate-x-2
        "
      >
        <span
          className="
          relative
          w-24
          h-px
          bg-current
          transition-all
          duration-300
          group-hover:w-32
        "
        >
          <span
            className="
            absolute
            -right-2
            top-1/2
            -translate-y-1/2
          "
          >
            <MdKeyboardArrowRight size={20} />
          </span>
        </span>
      </button>
    </div>
  );
};

export default ServiceItem;
