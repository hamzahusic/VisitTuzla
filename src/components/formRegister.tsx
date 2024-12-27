
const RegisterForm = () => {
  return (
    <form className="space-y-2">
      <div>
        <label htmlFor="name">Username</label>
        <input type="text" id="name" className="border border-gray-300 p-2 w-full rounded-2xl" />
      </div>
      <div>
        <label htmlFor="email">E-mail</label>
        <input type="email" id="email" className="border border-gray-300 p-2 w-full rounded-2xl" />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" className="border border-gray-300 p-2 w-full rounded-2xl" />
      </div>
      <div>
        <label htmlFor="confirmPassword">Re-enter password</label>
        <input type="password" id="confirmPassword" className="border border-gray-300 p-2 w-full rounded-2xl md:mb-0 lg:mb-0" />
      </div>
    </form>
  );
};

export default RegisterForm; 