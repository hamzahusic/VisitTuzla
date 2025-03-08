const SendButton = ({ content }: { content: string }) => {
  return (
    <button className="mt-5 w-full rounded-2xl bg-black px-4 py-2 font-bold text-white hover:bg-gray-800">
      {content}
    </button>
  )
}

export default SendButton
