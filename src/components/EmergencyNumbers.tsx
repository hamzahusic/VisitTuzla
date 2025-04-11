import Image from 'next/image'

const emergencyNumbers = [
  { number: '122', label: 'Police station' },
  { number: '123', label: 'Fire department' },
  { number: '124', label: 'Ambulance' },
  { number: '1282', label: 'Towing service' },
]

const EmergencyNumbers = () => {
  return (
    <div className="rounded-lg p-4 lg:w-[60%]">
      <h2 className="mb-6 text-2xl font-bold">Emergency numbers</h2>
      {emergencyNumbers.map((item, index) => (
        <div key={item.number}>
          {index > 0 && <hr className="mb-2 border-t border-gray-300" />}
          <div className="flex items-center space-x-4 py-2">
            {/* Light mode icon */}
            <Image
              src="/phone.png"
              alt="Phone Icon"
              className="block h-6 w-6 dark:hidden"
              width={24}
              height={24}
            />
            {/* Dark mode icon */}
            <Image
              src="/phone_white.png"
              alt="Phone Icon"
              className="hidden h-6 w-6 dark:block"
              width={24}
              height={24}
            />
            <span className="text-2xl font-bold">{item.number}</span>
            <span className="text-xl text-gray-700 dark:text-white/50">
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default EmergencyNumbers
