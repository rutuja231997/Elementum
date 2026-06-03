import SectionHeading from "../testimonialSection/SectionHeading";
import FloatingAvatars from "../testimonialSection/FloatingAvatars";
import TestimonialCard from "../testimonialSection/TestimonialCard";

const TestimonialsSection = () => {
  return (
    <div className="border-b border-gray-300 relative overflow-hidden min-h-screen w-full flex justify-center items-center">
      <div className="mx-auto max-w-6xl">
        <SectionHeading />

        <FloatingAvatars />

        <div className="flex justify-center mt-12">
          <TestimonialCard />
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
