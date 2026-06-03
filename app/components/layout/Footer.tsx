import FooterColumn from "../FooterColumn";
import { footerColumns } from "@/app/constants/footer";

const Footer = () => {
  return (
    <footer className="border-t border-black/20 max-w-6xl mx-auto py-16">
      <div className="grid grid-cols-4 gap-10 p-4">
        {footerColumns.map((f) => (
          <FooterColumn key={f.id} title={f.title} links={f.links} />
        ))}
      </div>

      <p className="text-center mt-20 text-sm">
        ©2023 Elementum. All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
