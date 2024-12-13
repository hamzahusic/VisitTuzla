import React from 'react';

interface RegisterButtonProps {
  onClick?: () => void; 
}

const RegisterButton: React.FC<RegisterButtonProps> = ({ onClick }) => {
  return (
    <button 
      className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-2xl w-full h-1/3 md:mt-96 mt-5 " 
      onClick={onClick}
    >
      Register
    </button>
  );
};

export default RegisterButton;