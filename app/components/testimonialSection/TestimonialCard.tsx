const TestimonialCard = () => {
  return (
    <div
      className="
        relative
        max-w-xl
        rounded-[32px]
        bg-highlight-primary/20
        px-12
        py-10
      "
    >
      <span
        className="
          absolute
          left-6
          top-4
          text-6xl
          text-gray-300
        "
      >
        ❝
      </span>

      <p
        className="
          text-center
          font-satoshi
          leading-8
        "
      >
        Elementum delivered the site within the timeline as they requested. In
        the end, the client found a 50% increase in traffic within days since
        its launch. They also had an impressive ability to use technologies that
        the company has not used.
      </p>

      <span
        className="
          absolute
          right-6
          bottom-0
          text-6xl
          text-gray-300
        "
      >
        ❞
      </span>
    </div>
  );
};

export default TestimonialCard;
