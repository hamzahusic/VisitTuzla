import React from 'react';

interface LoginButtonProps {
  onClick?: () => void; 
}

const LoginButton: React.FC<LoginButtonProps> = ({ onClick }) => {
  return (
    <button 
      className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-2xl w-full h-1/3 md:mt-96 mt-5 " 
      onClick={onClick}
    >
      Login
    </button>
  );
};

export default LoginButton;