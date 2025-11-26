import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

interface ExchangeRatesResponse {
  rates: Record<string, number>
}

const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState('')
  const [convertedValue, setConvertedValue] = useState('')
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({})

  const [fromCurrency, setFromCurrency] = useState('USD') 
  const [toCurrency, setToCurrency] = useState('BAM') 

  const [isBAMTop, setIsBAMTop] = useState(false) 
  const { t } = useTranslation()
  const amountRef = useRef<HTMLDivElement>(null)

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
    const trimmedAmount = amountRef.current?.textContent?.trim() ?? ''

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

  let result = 0
  if (isBAMTop) {
    const rate = exchangeRates[toCurrency]
    if (!rate) return
    result = numericAmount * rate
  } else {
    const rate = exchangeRates[fromCurrency]
    if (!rate) return
    result = numericAmount / rate
  }

       setConvertedValue(result.toFixed(2))
  }

   const handleSwap = () => {
    setIsBAMTop(!isBAMTop)
    setAmount('')
    setConvertedValue('')

  }

  const currencies = Object.keys(exchangeRates).filter((c) => c !== 'BAM')

  return (
    <div className="w-full text-black dark:bg-[#213343] dark:text-white">
      <h3 className="mb-4 text-lg font-semibold sm:text-xl">
        {t('currencyConverter.title')}
      </h3>
      <div className="flex flex-row items-stretch overflow-hidden rounded border border-black bg-white dark:border-gray-600 dark:bg-white/10  sm:items-center">
        <div
          ref={amountRef}
          contentEditable
          suppressContentEditableWarning
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
            }
          }}
          onInput={(e) => {
            const value = (e.target as HTMLDivElement).textContent ?? ''
            setAmount(value) 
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
          className="min-h-[48px] flex-grow p-3 text-right text-black dark:text-white dark:bg-[#384856]"
          style={{
            minWidth: '80px',
            outline: 'none',
          }}
        ></div>
        {isBAMTop ? (
          <div className="min-w-[80px] p-3 text-right border-l border-t border-black dark:border-gray-600 dark:text-white dark:bg-[#213343] ">
            BAM
          </div>
        ) : (
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-auto min-w-[74px] rounded-r border-t border-black p-3 text-black dark:border-gray-600 dark:bg-[#213343] dark:text-white sm:w-auto sm:min-w-[80px] sm:border-l sm:border-t-0"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* SWAP BUTTON */}
      <button
        onClick={handleSwap}
        className="mt-3 w-full text-black dark:text-white text-xl"
      >
        ⇄
      </button>

      <div className="flex flex-row items-stretch overflow-hidden rounded border border-black bg-white dark:border-gray-600 dark:bg-[#213343] sm:flex-row sm:items-center mt-2">
        <input
          type="text"
          readOnly
          value={convertedValue ? `${convertedValue} ${isBAMTop ? toCurrency : 'BAM'}` : ''}
          className="min-h-[48px] flex-grow p-3 text-right text-black bg-gray-100 dark:text-white dark:bg-[#384856]"
          style={{ minWidth: '80px' }}
        />
        {isBAMTop ? (
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-auto min-w-[74px] rounded-r border-t border-black p-3 text-black dark:border-gray-600 dark:bg-[#213343]  dark:text-white sm:w-auto sm:min-w-[80px] sm:border-l sm:border-t-0"
          >
            {currencies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        ) : (
          <div className="min-w-[80px] p-3 text-right border-l border-t border-black dark:border-gray-600 dark:text-white dark:bg-[#213343]">
            BAM
          </div>
        )}
      </div>

      {/* KONVERT BUTTON */}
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
