
import LogoImage from '@/assets/icons/logo.png';
import Image from 'next/image'; // Pretpostavljamo da koristiš Next.js

const Logo = () => {
  return (
    <div className="md:ml-24 md:mt-32 ml-4 mt-2 lg:ml-52">
      <Image
        src={LogoImage}
        alt="Logo"
        width={50}
        height={50}
      />
    </div>
  );
};

export default Logo;