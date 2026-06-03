import Image from "next/image";
import { CSSProperties } from "react";

interface AvatarProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

const Avatar = ({ src, alt, size, className = "", style }: AvatarProps) => {
  return (
    <div
      style={{ width: `${size}px`, height: `${size}px`, ...style }}
      className={`relative overflow-hidden rounded-full ${className}`}
    >
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
};

export default Avatar;
