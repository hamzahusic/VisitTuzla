import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

interface ExchangeRatesResponse {
  rates: Record<string, number>
}

const CurrencyConverter: React.FC = () => {
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [amount, setAmount] = useState('')
  const [convertedValue, setConvertedValue] = useState('')
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({})

  const { t } = useTranslation()


  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        const response = await fetch('https://open.er-api.com/v6/latest/BAM')
        const data = (await response.json()) as ExchangeRatesResponse
        setExchangeRates(data.rates)
      } catch (error) {
        console.error('Error fetching exchange rates:', error)
      }
    }
    void fetchExchangeRates()
  }, [])

  const handleConvert = () => {
    const numericAmount = parseFloat(amount)

    if (!isNaN(numericAmount) && fromCurrency && exchangeRates[fromCurrency]) {
      const converted = (numericAmount / exchangeRates[fromCurrency]).toFixed(2)
      setConvertedValue(converted)
    } else {
      alert(t('currencyConverter.invalidAmount'))
    }
  }

  return (
    <div className="text-black dark:text-white dark:bg-[#213343] ">
      <h3 className="mb-4 text-xl font-semibold">{t('currencyConverter.title')}</h3>
      <div className="flex items-center rounded border border-black dark:border-gray-600 bg-white dark:bg-white/10">
        <div
          contentEditable
          suppressContentEditableWarning
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
            e.preventDefault() // to prevent new row
            }
            }}
          onInput={(e) => {
            const value = (e.target as HTMLDivElement).textContent ?? ''
            if (/^\d*\.?\d*$/.test(value)) {
              setAmount(value)
            }
          }}
          className="flex-grow p-3 text-right text-black dark:text-white"
          style={{
            minWidth: '100px',
            outline: 'none',
          }}
        ></div>
        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
          className="w-1/3 rounded-r p-3  dark:bg-[#213343] p-3 text-black dark:text-white"
        >
          {Object.keys(exchangeRates).map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>

      <input
        type="text"
        placeholder={t('currencyConverter.to')}
        value={`${convertedValue} BAM`}
        readOnly
        className="mt-2 w-full rounded border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-white/10 p-3 text-right text-black dark:text-white"
      />
      <button
        onClick={handleConvert}
        className="mt-4 w-full rounded bg-black py-3 text-white hover:bg-gray-800"
      >
        {t('currencyConverter.convertButton')}
      </button>
    </div>
  )
}

export default CurrencyConverter
