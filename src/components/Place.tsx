import Image, { type StaticImageData } from 'next/image'

type PlaceProps = {
  icon: StaticImageData
  description: string
  active: boolean
}

const Place = ({ icon, description, active }: PlaceProps) => {
  return (
    <div
      className={` flex flex-col items-center justify-center max-w-[146px] rounded-[20px] ${active ? 'border-[3px] border-black' : 'border border-black/50'} cursor-pointer px-[30px] pb-[14px] pt-5 text-center dark:border-white/50 dark:bg-white/10`}
    >
      <Image src={icon} width={85} height={85} alt="Place icon" />
      <p>{description}</p>
    </div>
  )
}

export default Place
