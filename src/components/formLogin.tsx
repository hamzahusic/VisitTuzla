
const LoginForm = () => {
  return (
    <form className="space-y-2">
      <div>
        <label htmlFor="email">E-mail</label>
        <input type="email" id="email" className="border border-gray-300 p-2 w-full rounded-2xl" />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input type="password" id="password" className="border border-gray-300 p-2 w-full rounded-2xl" />
      </div>
    </form>
  );
};

export default LoginForm;