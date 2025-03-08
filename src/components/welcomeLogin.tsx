import React from 'react';
import Link from 'next/link';


interface LoginButtonProps {
  onClick?: () => void; 
}

const LoginButtonWel: React.FC<LoginButtonProps> = ({ onClick }) => {
  return (
    <Link href="/login">
        <button 
          className="bg-white hover:bg-gray-800 text-black font-bold py-2 px-14 rounded-2xl" 
          onClick={onClick}
        >
          Login
        </button>
    </Link>

  );
};

export default LoginButtonWel;