const LoginLink = () => {
  return (
    <div className="text-center text-sm text-black md:mt-96 md:mb-5 lg:mb-5 mb-5">
      Do not have an account? 
      <a href="/register" className="font-bold text-black hover:text-blue-500 md:ml-1 ml-1">
          Register
      </a>
    </div>
  );
};

export default LoginLink;