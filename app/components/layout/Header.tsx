import Link from "next/link";
import { TbMenu } from "react-icons/tb";

const navLinks = [
  { id: 1, label: "Home", href: "#home" },
  { id: 2, label: "Studio", href: "#studio" },
  { id: 3, label: "Services", href: "#services" },
  { id: 4, label: "Contact", href: "#contact" },
  { id: 5, label: "FAQ's", href: "#contact" },
];

const Header = () => {
  return (
    <header className="bg-background fixed z-50 h-16 w-full grid grid-cols-3 gap-10 p-1 border-b-2 border-gray-200">
      <div className="col-span-2 lg:col-span-1 p-2">
        <h3 className="font-gerbil text-foreground text-center text-[28px] leading-11.5 font-normal">
          Elementum
        </h3>
      </div>
      <div className="hidden lg:flex lg:items-center lg:justify-center lg:p-1 lg:gap-10">
        <nav>
          <ul className="flex flex-row justify-center items-center gap-10">
            {navLinks.map((item) => (
              <li
                key={item.id}
                className="text-foreground font-satoshi font-medium text-lg leading-6 cursor-pointer"
              >
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="flex justify-center items-center p-2">
        <TbMenu size={24} />
      </div>
    </header>
  );
};

export default Header;
