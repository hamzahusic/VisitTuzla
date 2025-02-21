'use client'
import Image from 'next/image';
import WelcomeLogo from '../assets/icons/welcome_logo.png'; 



const RoundedLogoBox = () => {
  return (
    <div className="absolute top-0 left-0 flex items-center justify-center md:py-6 px-4 md:px-6 p-3 md:space-x-7 transform scale-90">
        <div className="bg-white bg-opacity-20 rounded-full py-0 px-5 md:w-full w-[190px]">
            <Image
                src={WelcomeLogo}
                alt="welcome logo"
                width={250}
                height={30}    
            />
        </div>
    </div>

  );
};

export default RoundedLogoBox;