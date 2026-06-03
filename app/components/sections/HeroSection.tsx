import AvatarGroup from "../ui/AvatarGroup";
import Image from "next/image";

const HeroSection = () => {
  return (
    <div className="border-b border-gray-300 pt-30 relative min-h-screen w-full flex flex-col items-center">
      <div className="max-w-5xl ">
        <div className="p-2 ">
          <h1 className="text-balance font-gerbil font-normal text-6xl leading-24 text-center">
            The{" "}
            <div className="relative inline-block">
              thinkers{" "}
              <Image
                src="/images/zigzak.svg"
                alt="bottom image"
                width={594}
                height={20}
                className="absolute -bottom-0.5"
              />
            </div>{" "}
            and doers were ch
            <span className="bg-[#FFC2EA] rounded-full px-4">anging</span>
            <br />
            the <span className="bg-[#D7EEDD] rounded-full px-4">
              status
            </span>{" "}
            Quo with
          </h1>
          <p className="text-foreground mr-40 ml-40 text-balance text-center font-satoshi text-normal text-lg leading-8">
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only hghappens when you refuse to
            play things safe.
          </p>
        </div>
        <div className="absolute w-19.5 h-39 top-60 right-50 rotate-35 rounded-r-full bg-[#934CEC]" />
        <div className="absolute left-0 top-0 h-full w-full pointer-events-none">
          <Image
            src="/images/red-wave.svg"
            alt=""
            width={76}
            height={347}
            className="absolute top-75 left-0"
          />

          <Image
            src="/images/black-wave.svg"
            alt=""
            width={76}
            height={358}
            className="absolute top-80 left-15"
          />
        </div>
        <AvatarGroup />
      </div>
    </div>
  );
};

export default HeroSection;
