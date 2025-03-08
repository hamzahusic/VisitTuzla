const ForgotForm = () => {
  return (
    <form className="w-full space-y-2">
      <div>
        <label htmlFor="email">E-mail</label>
        <input
          type="email"
          id="email"
          className="w-full rounded-2xl border border-gray-300 p-2"
        />
      </div>
    </form>
  )
}

export default ForgotForm
