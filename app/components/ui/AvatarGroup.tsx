import { avatars } from "@/app/constants/servces";
import Avatar from "./Avatar";

const AvatarGroup = () => {
  return (
    <div className="relative h-75 w-full flex flex-row items-center">
      {avatars.map((a) => (
        <Avatar
          key={a.id}
          src={a.src}
          alt={a.alt}
          size={a.size}
          className="absolute z-10"
          style={{ left: a.left, top: a.top }}
        />
      ))}
    </div>
  );
};

export default AvatarGroup;
