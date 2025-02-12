import Image, { type StaticImageData } from 'next/image'

type PlaceProps = {
  icon: StaticImageData
  description: string
  active: boolean
}

const Place = ({ icon, description, active }: PlaceProps) => {
  return (
    <div
      className={`max-w-[146px] rounded-[20px] ${active ? 'border-[2px] border-black' : 'border border-black/50'} cursor-pointer px-[30px] pb-[14px] pt-5 text-center`}
    >
      <Image src={icon} width={85} height={85} alt="Place icon" />
      <p>{description}</p>
    </div>
  )
}

export default Place
