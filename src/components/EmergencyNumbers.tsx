import Image from 'next/image'

const emergencyNumbers = [
  { number: '122', label: 'Police station' },
  { number: '123', label: 'Fire department' },
  { number: '124', label: 'Ambulance' },
  { number: '1282', label: 'Towing service' },
]

const EmergencyNumbers = () => {
  return (
    <div className="rounded-lg bg-white p-4 lg:w-[60%] dark:bg-[#213343]  dark:text-white ">
      <h2 className="mb-6 whitespace-nowrap text-2xl font-bold">
        Emergency numbers
      </h2>
      {emergencyNumbers.map((item, index) => (
        <div key={item.number}>
          {index > 0 && <hr className="mb-2 border-t border-gray-300 dark:border-gray-600" />}
          <div className="flex items-center space-x-5 py-2">
            <img
              src="/phone.png"
              alt="Phone Icon"
              className="h-6 w-6 block dark:hidden"
            />
            <img
              src="/phone_white.png"
              alt="Phone Icon White"
              className="h-6 w-6 hidden dark:block"
            />
            <span className="text-2xl font-bold">{item.number}</span>
            <span className="whitespace-nowrap text-xl text-gray-700 dark:text-gray-300">
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default EmergencyNumbers
