import Image from "next/image";

const ServicesHeader = () => {
  return (
    <div className="relative">
      <h2 className="font-gerbil text-6xl leading-none">
        What we{" "}
        <span className="bg-highlight-primary px-5 rounded-full">can</span>
        <br />
        <span className="relative inline-block">
          offer
          <Image
            src="/images/zigzak.svg"
            alt=""
            width={180}
            height={20}
            className="absolute -bottom-3"
          />
        </span>{" "}
        you!
      </h2>

      <Image
        src="/images/red-long-wave.svg"
        alt=""
        width={400}
        height={120}
        className="absolute top-0 right-0"
      />
    </div>
  );
};

export default ServicesHeader;
