import LogoImage from '@/assets/icons/logo.png'
import Image from 'next/image'

const Logo = () => {
  return (
    <div className="ml-4 mt-2 md:ml-24 md:mt-32 lg:ml-52">
      <Image src={LogoImage} alt="Logo" width={40} height={40} />
    </div>
  )
}

export default Logo
