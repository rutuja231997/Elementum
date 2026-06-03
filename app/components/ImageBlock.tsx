type ImageBlockProps = {
  children: React.ReactNode;
  decoration?: "square" | "triangle";
};

const ImageBlock = ({ children, decoration }: ImageBlockProps) => {
  return (
    <div className="relative w-[420px] h-[420px] flex items-center justify-center">
      {decoration === "square" && (
        <div
          className="
            absolute
            top-6
            right-10
            w-28
            h-28
            bg-geo-primary
            rotate-[12deg]
            -z-10
          "
        />
      )}

      {decoration === "triangle" && (
        <>
          {/* Left triangle */}
          <div
            className="
              absolute
              left-0
              top-20
              w-28
              h-32
              bg-geo-primary
              -z-10
            "
            style={{
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            }}
          />

          {/* Bottom triangle */}
          <div
            className="
              absolute
              right-[30px]
              bottom-[-20px]
              w-36
              h-36
              bg-geo-primary
              -z-10
            "
            style={{
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            }}
          />
        </>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default ImageBlock;
