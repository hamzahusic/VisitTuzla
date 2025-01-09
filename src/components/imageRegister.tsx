import Image from 'next/image';
import ImageReg from '@/assets/register_image.png';



const RegisterImage= () => {
  return (
    <div className="relative w-full h-[30vh] md:h-screen md:w-1/2 flex justify-begin  mt-12 md:mt-0 overflow-y: auto">
    <div className="absolute top-5 right-5 bottom-5 left-5">
      <Image
        src={ImageReg}
        alt= "Register image"
        layout="fill"  
        objectFit="cover"
        className="rounded-lg"
      />
    </div>
    </div>

  );
};

export default RegisterImage;