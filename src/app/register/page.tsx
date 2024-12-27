'use client';
import '@/styles/globals.css'; 
import React from 'react';


import RegisterImage from '@/components/imageRegister';
import Logo from '@/components/logoRegister';
import TextComponent from '@/components/textOneRegister';
import Divider from '@/components/dividerLine';
import RegisterForm from '@/components/formRegister';
import RegisterButton from '@/components/registerButton';
import RegisterLink from '@/components/textLinkLogin';

const Register = () => {
  return (
    <div className="flex flex-col h-screen overflow-y: auto"> 
      <div className="md:flex md:flex-row md:h-full overflow-y: auto"> 
        <div className="space-y-0 md:w-1/3 absolute md:mt-60 md:ml-24 lg:ml-52 lg:w-1/4 z-10 md:mb-0 lg:mb-0 hidden md:block"> 
          <RegisterButton/> 
        </div>
        <div className="w-full md:w-full md:h-1/2 flex justify-end overflow-y: auto">
          <RegisterImage/>  
        </div>
        <div className="absolute top-0 left-0 bottom-50 space-y-0"> 
          <Logo /> 
        </div>
        <div className="md:w-1/2 top-0 left-0 absolute md:mt-0 hidden md:block bottom-0"> 
            <TextComponent /> 
        </div>
        {/*small*/}
        <div className="md:w-1/2 relative block md:hidden"> 
          <TextComponent /> 
        </div>
        <div className="md:w-1/3 lg:w-1/4 absolute md:mt-60 hidden md:block md:ml-5"> 
          <Divider /> 
        </div>
        {/*small*/}
        <div className="md:w-1/3 md:mt-50 relative block md:hidden px-5"> 
          <Divider /> 
        </div>
        <div className="md:w-1/3 absolute md:mt-80 md:ml-24 lg:ml-52 lg:w-1/4 md:mb-0 lg:mb-0 z-10 hidden md:block"> 
          <RegisterForm/> 
        </div>
         {/*small*/}
        <div className="w-full px-5 md:mt-50 relative block md:hidden"> 
          <RegisterForm /> 
        </div>
     
          {/*za mobitel*/}
        <div className="w-full mr-5 px-5 mt-4 relative block md:hidden"> 
          <RegisterButton /> 
        </div>
        <div className="md:w-1/3 absolute md:mt-96 md:ml-24 lg:ml-52 lg:w-1/4 hidden md:block"> 
          <RegisterLink/> 
        </div>
           {/*small*/}
        <div className="w-full px-5 mt-2 relative block md:hidden"> 
          <RegisterLink /> 
        </div>
      </div>
    </div>
  );
}

export default Register;