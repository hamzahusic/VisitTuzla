import React, { useState, useEffect } from 'react'

interface ExchangeRatesResponse {
  rates: Record<string, number>
}

const CurrencyConverter: React.FC = () => {
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [amount, setAmount] = useState('')
  const [convertedValue, setConvertedValue] = useState('')
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({})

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
      alert('Please enter a valid amount and select a currency.')
    }
  }

  return (
    <div>
      <h3 className="mb-4 text-xl font-semibold">Currency Converter</h3>
      <div className="flex items-center rounded border border-black">
        <div
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => {
            const value = (e.target as HTMLDivElement).textContent ?? ''
            if (/^\d*\.?\d*$/.test(value)) {
              setAmount(value)
            }
          }}
          className="flex-grow p-3 text-right"
          style={{
            minWidth: '100px',
            outline: 'none',
          }}
        ></div>
        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
          className="w-1/3 rounded-r p-3 dark:bg-white/30"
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
        placeholder="To"
        value={`${convertedValue} BAM`}
        readOnly
        className="mt-2 w-full rounded border border-black bg-gray-100 p-3 text-right dark:bg-white/20"
      />
      <button
        onClick={handleConvert}
        className="mt-4 w-full rounded bg-black py-3 text-white hover:bg-gray-800"
      >
        Convert
      </button>
    </div>
  )
}

export default CurrencyConverter
