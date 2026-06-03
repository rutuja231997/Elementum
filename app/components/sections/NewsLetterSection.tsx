import NewsletterArrows from "../NewsLetterArrows";
import Footer from "../layout/Footer";

const NewsletterSection = () => {
  return (
    <section className="bg-highlight-primary">
      {/* Newsletter */}
      <div className="relative max-w-6xl mx-auto pt-30 pb-16">
        <NewsletterArrows />

        {/* Purple Shape */}
        <div
          className="
            absolute
            right-0
            top-32
            w-28
            h-40
            bg-purple-500
            rotate-30
            rounded-l-full
          "
        />

        <div className="flex flex-col items-center text-center">
          <h2 className="font-gerbil text-6xl leading-none">
            Subscribe to
            <br />
            our newsletter
          </h2>

          <p className="mt-4 font-satoshi">
            To make your stay special and even more memorable
          </p>

          <button
            className="
              mt-8
              px-8
              py-3
              rounded-full
              bg-black
              text-white
            "
          >
            Subscribe Now
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto border-t border-black/20" />

      {/* Footer */}
      <Footer />
    </section>
  );
};

export default NewsletterSection;

// const NewsletterSection = () => {
//   return (
//     <div className="relative min-h-screen w-full flex justify-center items-center">
//       <div className="max-w-6xl flex flex-col items-center">
//         <h2 className="font-gerbil text-7xl leading-none">
//           Subscribe to
//           <br />
//           our newsletter
//         </h2>
//         <p className="mt-4 font-satoshi">
//           To make your stay special and even more memorable
//         </p>
//         <button className="mt-8 px-8 py-3 rounded-full bg-black text-white">
//           Subscribe Now
//         </button>
//         {/* Purple shape */}
//         <div className="absolute -right-46 top-36 rotate-45 w-16 h-24 bg-purple-500 rounded-l-full" />
//         {/* Arrow SVG */}
//         <NewsletterArrows />
//         <Footer />
//       </div>
//     </div>
//   );
// };

// export default NewsletterSection;
