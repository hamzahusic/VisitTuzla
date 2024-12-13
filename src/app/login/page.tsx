'use client';
import '@/styles/globals.css'; 
import React from 'react';

import Divider from '@/components/dividerLine';
import Logo from '@/components/logoRegister';
import LoginImage from '@/components/imageLogin';
import TextComponentLogin from '@/components/textOneLogin';
import LoginForm from '@/components/formLogin';
import LoginButton from '@/components/loginButton';
import LoginLink from '@/components/textLinkRegister';


const Login = () => {
  return (
    <div className="flex flex-col h-screen overflow-y: auto"> 
      <div className="md:flex md:flex-row md:h-full overflow-y: auto"> 
        <div className="w-full md:w-full md:h-1/2 flex justify-end overflow-y: auto">
          <LoginImage/>  
        </div>
        <div className="absolute top-0 left-0"> 
          <Logo /> 
        </div>
        <div className="md:w-1/2 top-0 left-0 absolute md:mt-0 hidden md:block"> 
          <TextComponentLogin /> 
        </div>
        {/*za mobitel*/}
        <div className="md:w-1/2 relative block md:hidden"> 
          <TextComponentLogin /> 
        </div>
        <div className="md:w-1/3 lg:w-1/4 absolute md:mt-60 hidden md:block md:ml-5"> 
          <Divider /> 
        </div>
        {/*za mobitel*/}
        <div className="md:w-1/3 md:mt-50 relative block md:hidden px-5"> 
          <Divider /> 
        </div>
        <div className="md:w-1/3 absolute md:mt-80 md:ml-24 lg:ml-52 lg:w-1/4 hidden md:block"> 
          <LoginForm/> 
        </div>
         {/*za mobitel*/}
        <div className="w-full px-5 md:mt-50 relative block md:hidden"> 
          <LoginForm /> 
        </div>
        <div className="md:w-1/3 absolute md:mt-24 md:ml-24 lg:ml-52 lg:w-1/4 hidden md:block"> 
          <LoginButton/> 
        </div>
          {/*za mobitel*/}
        <div className="w-full px-5 md:mt-30 relative block md:hidden"> 
          <LoginButton /> 
        </div>
        <div className="md:w-1/3 absolute md:mt-36 md:ml-24 lg:ml-52 lg:w-1/4 hidden md:block"> 
          <LoginLink/> 
        </div>
           {/*za mobitel*/}
        <div className="w-full px-5 md:mt-50 mt-2 relative block md:hidden"> 
          <LoginLink/> 
        </div>
      </div>
    </div>
  );
}

export default Login;