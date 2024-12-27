import React from 'react';

interface RegisterButtonProps {
  onClick?: () => void; 
}

const RegisterButton: React.FC<RegisterButtonProps> = ({ onClick }) => {
  return (
    <button 
      className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-2xl w-full md:mt-96" 
      onClick={onClick}
    >
      Register
    </button>
  );
};

export default RegisterButton;