import Image from "next/image";

const SectionHeading = () => {
  return (
    <div className="text-center">
      <h2 className="font-gerbil text-6xl leading-tight">
        What our customer
        <br />
        says{" "}
        <span className="relative inline-block">
          About Us
          <Image
            src="/images/zigzak.svg"
            alt="underline"
            width={180}
            height={20}
            className="absolute -bottom-3"
          />
        </span>
      </h2>
    </div>
  );
};

export default SectionHeading;
