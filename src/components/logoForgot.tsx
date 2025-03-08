import LogoImage from '@/assets/icons/logo_text_black.png'
import Image from 'next/image'

const Logo = () => {
  return (
    <div className="ml-16 md:ml-0">
      <Image src={LogoImage} alt="Logo" width={270} height={50} />
    </div>
  )
}

export default Logo
