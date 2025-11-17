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
    const trimmedAmount = amount.trim()

    // Check if input is empty
    if (!trimmedAmount) {
      return
    }

    // Check for invalid leading zeros (e.g., "0123", "00.5")
    // Valid: "0", "0.5", "123"
    // Invalid: "0123", "00.5", "01"
    if (/^0\d/.test(trimmedAmount)) {
      alert('Invalid number format. Please remove leading zeros.')
      return
    }

    const numericAmount = parseFloat(trimmedAmount)

    // Check if conversion is valid
    if (
      isNaN(numericAmount) ||
      numericAmount <= 0 ||
      !fromCurrency ||
      !exchangeRates[fromCurrency]
    ) {
      alert('Please enter a valid amount and select a currency.')
      return
    }

    const converted = (numericAmount / exchangeRates[fromCurrency]).toFixed(2)
    setConvertedValue(converted)
  }

  return (
    <div className="w-full text-black dark:bg-[#213343] dark:text-white">
      <h3 className="mb-4 text-lg font-semibold sm:text-xl">
        {t('currencyConverter.title')}
      </h3>
      <div className="flex flex-col items-stretch overflow-hidden rounded border border-black bg-white dark:border-gray-600 dark:bg-white/10 sm:flex-row sm:items-center">
        <div
          contentEditable
          suppressContentEditableWarning
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
            }
          }}
          onInput={(e) => {
            const value = (e.target as HTMLDivElement).textContent ?? ''
            if (/^\d*\.?\d*$/.test(value)) {
              setAmount(value)
            } else {
              ;(e.target as HTMLDivElement).textContent = amount
              const selection = window.getSelection()
              const range = document.createRange()
              range.selectNodeContents(e.target as HTMLDivElement)
              range.collapse(false)
              selection?.removeAllRanges()
              selection?.addRange(range)
            }
          }}
          onPaste={(e) => {
            e.preventDefault()
            const pastedText = e.clipboardData.getData('text/plain')
            if (/^\d*\.?\d*$/.test(pastedText)) {
              document.execCommand('insertText', false, pastedText)
            }
          }}
          className="min-h-[48px] flex-grow p-3 text-right text-black dark:text-white"
          style={{
            minWidth: '80px',
            outline: 'none',
          }}
        ></div>
        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
          className="w-full rounded-r border-t border-black p-3 text-black dark:border-gray-600 dark:bg-[#213343] dark:text-white sm:w-auto sm:min-w-[80px] sm:border-l sm:border-t-0"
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
        className="mt-2 w-full rounded border border-gray-300 bg-gray-100 p-3 text-right text-black dark:border-gray-600 dark:bg-white/10 dark:text-white"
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
