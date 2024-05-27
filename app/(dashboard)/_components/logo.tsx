import Image from "next/image"


export const Logo = () => {
  return (
    <Image
      height={130}
      width={130}
      // style={{width: "130px", height:"130px"}}
      alt="Logo"
      src={"/logo.svg"}
    />
  )
}
