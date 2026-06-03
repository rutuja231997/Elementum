import Avatar from "../ui/Avatar";
import { ServiceAvatars } from "@/app/constants/avatars";

const FloatingAvatars = () => {
  return (
    <>
      {ServiceAvatars.map((avatar) => (
        <div key={avatar.src} className={`absolute ${avatar.className}`}>
          <Avatar src={avatar.src} alt="customer" size={avatar.size} />
        </div>
      ))}
    </>
  );
};

export default FloatingAvatars;
