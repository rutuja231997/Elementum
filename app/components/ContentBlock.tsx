import ReadMoreLink from "./ReadMoreLink";

type ContentBlockProps = {
  title: React.ReactNode;
};

const ContentBlock = ({ title }: ContentBlockProps) => {
  return (
    <div className="max-w-2xl space-y-4 z-10">
      <h1 className="font-gerbil text-5xl leading-tight">{title}</h1>

      <p className="font-satoshi text-lg">
        We are a team of strategists, designers communicators, researchers.
        Together, we believe that progress only happens when you refuse to play
        things safe.
      </p>

      <ReadMoreLink />
    </div>
  );
};

export default ContentBlock;
