import Image from "next/image";

export const Logo = () => {
  return (
    <Image
      width={168}
      height={43}
      className="h-auto w-full max-w-[168px]"
      alt="Learnova"
      src="/logo.svg"
    />
  );
};
