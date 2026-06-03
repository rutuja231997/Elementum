// import WaveBackground from "../WaveBackground";
import AboutRow from "../AboutRow";
import ContentBlock from "../ContentBlock";
import ImageBlock from "../ImageBlock";
import Avatar from "../ui/Avatar";

import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="relative overflow-hidden min-h-screen border-b border-gray-300 bg-background">
      {/* <WaveBackground /> */}

      <div className="relative z-20 max-w-6xl mx-auto py-24 space-y-12">
        {/* Row 1 */}
        <AboutRow className="z-10">
          <ContentBlock
            title={
              <>
                <span className="relative inline-block">Tomorrow</span> should
                <br />
                be better than{" "}
                <span className="bg-highlight-primary px-4 rounded-full">
                  today
                </span>
              </>
            }
          />

          <ImageBlock decoration="square">
            <Avatar
              src="/images/about1.png"
              alt="about first image"
              size={300}
            />
          </ImageBlock>
        </AboutRow>
        {/* wave background */}
        <Image
          src="/images/red-long-wave.svg"
          alt="wave"
          width={1439}
          height={697}
          className="absolute top-[430px] left-[180px] w-[900px] z-0 pointer-events-none"
        />
        {/* Row 2 */}
        <AboutRow reverse className="z-10">
          <ContentBlock
            title={
              <>
                <span className="bg-highlight-primary px-4 rounded-full">
                  See
                </span>{" "}
                how we can
                <br />
                help you <span className="relative inline-block">progress</span>
              </>
            }
          />
          <ImageBlock decoration="triangle">
            <Avatar
              src="/images/about2.png"
              alt="about second image"
              size={300}
            />
          </ImageBlock>
        </AboutRow>
      </div>
    </section>
  );
};

export default AboutSection;

// import Avatar from "../ui/Avatar";

// import { MdKeyboardArrowRight } from "react-icons/md";
// import Link from "next/link";
// import Image from "next/image";

// const AboutSection = () => {
//   return (
//     <div className="relative text-foreground min-h-screen w-full flex items-center justify-center border-b border-gray-300">
//       <div className="absolute w-24 h-24 bg-geo-primary rotate-[32deg] right-28 top-5" />

//       <div className="absolute left-40">
//         <Image
//           src="/images/red-long-wave.svg"
//           alt="red-long-wave"
//           height={697}
//           width={1439}
//           className="left-20"
//         />
//       </div>
//       <div className="absolute top-0 space-y-30">
//         <div className="max-w-6xl bg-amber-200 gap-30 flex flex-row justify-between items-center">
//           <div className="space-y-4">
//             <h1 className="text-balance leading-19 bg-white font-gerbil font-normal text-5xl">
//               <div className="relative inline-block">
//                 Tomorrow
//                 <Image
//                   src="/images/zigzak.svg"
//                   alt="bottom image"
//                   width={371}
//                   height={30}
//                   className="absolute -bottom-3"
//                 />
//               </div>{" "}
//               should <br />
//               be better than{" "}
//               <span className="bg-highlight-primary px-4 rounded-full">
//                 today
//               </span>
//             </h1>
//             <p className="font-satoshi font-normal text-lg leading-6">
//               We are a team of strategists, designers communicators,
//               researchers. Togeather, we belive that progress only happens when
//               you refuse to play things safe.
//             </p>
//             <Link href="#home" className="flex items-center gap-4">
//               <span>Read more</span>{" "}
//               <span className="relative w-32 h-px bg-black">
//                 <span className="absolute -right-2 top-1/2 -translate-y-1/2">
//                   <MdKeyboardArrowRight size={24} />
//                 </span>
//               </span>
//             </Link>
//           </div>

//           <div className="flex-2">
//             <Avatar
//               src="/images/about1.png"
//               alt="about first image"
//               size={300}
//             />
//           </div>
//         </div>
//         <div className="max-w-6xl bg-amber-200 gap-30 flex flex-row justify-between items-center">
//           <div className="flex-2">
//             <Avatar
//               src="/images/about2.png"
//               alt="about first image"
//               size={300}
//             />
//           </div>
//           <div className="space-y-4">
//             <h1 className="text-balance leading-19 bg-white font-gerbil font-normal text-5xl">
//               <span className="bg-highlight-primary px-4 rounded-full">
//                 See
//               </span>{" "}
//               how we can <br />
//               help you{" "}
//               <div className="relative inline-block">
//                 progress
//                 <Image
//                   src="/images/zigzak.svg"
//                   alt="bottom image"
//                   width={371}
//                   height={30}
//                   className="absolute -bottom-3"
//                 />
//               </div>
//             </h1>
//             <p className="font-satoshi font-normal text-lg leading-6">
//               We are a team of strategists, designers communicators,
//               researchers. Togeather, we belive that progress only happens when
//               you refuse to play things safe.
//             </p>
//             <Link href="#home" className="flex items-center gap-4">
//               <span>Read more</span>{" "}
//               <span className="relative w-32 h-px bg-black">
//                 <span className="absolute -right-2 top-1/2 -translate-y-1/2">
//                   <MdKeyboardArrowRight size={24} />
//                 </span>
//               </span>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AboutSection;
