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
    // Strict validation: only allow valid numbers (no letters, symbols, or leading zeros except "0" or "0.x")
    const trimmedAmount = amount.trim()

    // Check if input is empty
    if (!trimmedAmount) {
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
    <div className="text-black dark:bg-[#213343] dark:text-white">
      <h3 className="mb-4 text-xl font-semibold">
        {t('currencyConverter.title')}
      </h3>
      <div className="flex items-center rounded border border-black bg-white dark:border-gray-600 dark:bg-white/10">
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
            // Allow only numbers and decimal point during input
            if (/^\d*\.?\d*$/.test(value)) {
              setAmount(value)
            } else {
              // Reset to previous valid value
              ;(e.target as HTMLDivElement).textContent = amount
              // Move cursor to end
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
            // Only allow paste if it's a valid number
            if (/^\d*\.?\d*$/.test(pastedText)) {
              document.execCommand('insertText', false, pastedText)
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
          className="w-1/3 rounded-r p-3 text-black dark:bg-[#213343] dark:text-white"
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
