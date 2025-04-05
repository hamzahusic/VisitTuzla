import React from 'react';
import Link from 'next/link';


interface RegisterButtonProps {
  onClick?: () => void; 
}

const RegisterButtonWel: React.FC<RegisterButtonProps> = ({ onClick }) => {
  return (
    <Link href="/register">
        <button 
          className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-12 rounded-2xl mt-96" 
          onClick={onClick}
        >
          Register
        </button>
    </Link>

  );
};

export default RegisterButtonWel;