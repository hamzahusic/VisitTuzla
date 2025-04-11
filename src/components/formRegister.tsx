import { type Dispatch, type FC } from 'react'

interface RegisterFormProps {
  setUsername: Dispatch<React.SetStateAction<string>>
  setEmail: Dispatch<React.SetStateAction<string>>
  setPassword: Dispatch<React.SetStateAction<string>>
  setConfirmPassword: Dispatch<React.SetStateAction<string>>
}

const RegisterForm: FC<RegisterFormProps> = ({
  setUsername,
  setEmail,
  setPassword,
  setConfirmPassword,
}) => {
  return (
    <form className="space-y-2">
      <div>
        <label htmlFor="name">Username</label>
        <input
          type="text"
          id="name"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="email">E-mail</label>
        <input
          type="email"
          id="email"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="confirmPassword">Re-enter password</label>
        <input
          type="password"
          id="confirmPassword"
          className="w-full rounded-2xl border border-gray-300 bg-white p-2 text-black placeholder:text-gray-400 dark:border-gray-600 dark:bg-white/10 dark:text-white dark:placeholder:text-gray-300"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>
    </form>
  )
}

export default RegisterForm
