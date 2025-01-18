import React from 'react'

interface LoginFormProps {
  setEmail: React.Dispatch<React.SetStateAction<string>>
  setPassword: React.Dispatch<React.SetStateAction<string>>
}

const LoginForm: React.FC<LoginFormProps> = ({ setEmail, setPassword }) => {
  return (
    <form className="space-y-2">
      <div>
        <label htmlFor="email">E-mail</label>
        <input
          type="email"
          id="email"
          className="w-full rounded-2xl border border-gray-300 p-2"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          className="w-full rounded-2xl border border-gray-300 p-2"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
    </form>
  )
}

export default LoginForm
