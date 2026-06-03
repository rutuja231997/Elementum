import Image from "next/image";

const NewsletterArrows = () => {
  return (
    <>
      <Image
        src="/images/newsLetter-arrow.svg"
        alt=""
        width={164}
        height={122}
        className="
          absolute
          top-0
          left-[34%]
        "
      />

      <Image
        src="/images/newsLetter-arrow.svg"
        alt=""
        width={164}
        height={122}
        className="
          absolute
          top-0
          left-[40%]
        "
      />
    </>
  );
};

export default NewsletterArrows;
