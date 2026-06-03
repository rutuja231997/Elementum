import Link from "next/link";
import { MdKeyboardArrowRight } from "react-icons/md";

type ReadMoreLinkProps = {
  href?: string;
};

const ReadMoreLink = ({ href = "#home" }: ReadMoreLinkProps) => {
  return (
    <Link href={href} className="inline-flex items-center gap-4 group">
      <span className="font-satoshi text-sm">Read more</span>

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
    </Link>
  );
};

export default ReadMoreLink;
