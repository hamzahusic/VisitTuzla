const SendButton = ({
  content,
  disabled,
}: {
  content: string
  disabled?: boolean
}) => {
  return (
    <button
      className={`mt-5 w-full rounded-2xl px-4 py-2 font-bold text-white ${
        disabled
          ? 'cursor-not-allowed bg-gray-400'
          : 'bg-black hover:bg-gray-800'
      }`}
      disabled={disabled}
    >
      {content}
    </button>
  )
}

export default SendButton
