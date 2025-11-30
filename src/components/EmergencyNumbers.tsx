import { useTranslation } from 'react-i18next'

const EmergencyNumbers = () => {
  const { t } = useTranslation()

  const emergencyNumbers = [
    { number: '122', label: t('emergencyNumbers.police') },
    { number: '123', label: t('emergencyNumbers.fire') },
    { number: '124', label: t('emergencyNumbers.ambulance') },
    { number: '1282', label: t('emergencyNumbers.towing') },
  ]
  return (
    <div className="w-full rounded-lg bg-white p-4 dark:bg-[#213343] dark:text-white">
      <h2 className="mb-4 text-lg font-bold sm:mb-6 sm:text-2xl">
        {t('emergencyNumbers.title')}
      </h2>
      {emergencyNumbers.map((item, index) => (
        <div key={item.number}>
          {index > 0 && (
            <hr className="mb-2 border-t border-gray-300 dark:border-gray-600" />
          )}
          <div className="flex items-center py-2 sm:space-x-5">
            <img
              src="/phone.png"
              alt="Phone Icon"
              className="block h-5 w-5 flex-shrink-0 dark:hidden sm:h-6 sm:w-6"
            />
            <img
              src="/phone_white.png"
              alt="Phone Icon White"
              className="hidden h-5 w-5 flex-shrink-0 dark:block sm:h-6 sm:w-6"
            />
            <span className="!ml-2 flex-shrink-0 text-xl font-bold sm:text-2xl">
              {item.number}
            </span>
            <span className="!ml-2 truncate text-base text-gray-700 dark:text-gray-300 sm:text-lg xl:!ml-5">
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default EmergencyNumbers
