import { services } from "@/app/constants/servces";

import ServiceItem from "../serviceSection/ServiceItem";
import ServicesHeader from "../serviceSection/ServiceHeader";

const ServicesSection = () => {
  return (
    <div className="min-h-screen flex items-center w-full border-b border-gray-300">
      <div className="max-w-6xl mx-auto">
        <ServicesHeader />

        <div className="mt-16 border-t border-gray-300">
          {services.map((service) => (
            <ServiceItem
              key={service.title}
              category={service.category}
              title={service.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
