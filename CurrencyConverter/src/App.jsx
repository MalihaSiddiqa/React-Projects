import React, { useState } from 'react'
import useCurrency from './hooks/useCurrency.js'
import { Copy } from 'lucide-react'
const App = () => {

  const [fromCurrency, setFromCurrency] = useState('usd')
  const [toCurrency, setToCurrency] = useState('inr')

  const rates = useCurrency(fromCurrency)
  // console.log(rates)

  const currencyOptions = Object.keys(rates)

  const [amount, setAmount] = useState(1)
  const [copied,setCopied]=useState(false)
  const rate = rates[toCurrency]
  const result = `${(amount*rate).toFixed(2)} ${toCurrency.toUpperCase()}`
  const resultText=`${amount}  ${fromCurrency.toUpperCase()} = ${result}`

  const handleCopy = () => {
  navigator.clipboard.writeText(`${resultText}`);
  setCopied(true);
  setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main className='min-h-screen flex items-center justify-around p-6'>
      <div className='w-full max-w-md rounded-lg border border-gray-200 shadow-md bg-white p-6'>
        <h1 className='text-3xl font-bold font-gray-900'>Currency <span className='text-orange-400'>converter</span></h1>

        <label className='mt-6 mb-4 block font-semibold text-gray-800'>
          Amount
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} min={0} className='w-full rounded-lg border border-gray-200 bg-white px-3 py-2 mt-2 outline-none focus:border-orange-400'/>
        </label>
        <div className='grid grid-cols-2 gap-2'>
          <label className='mt-3 mb-3 font-semibold text-gray-800'>
            from
            <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} className='w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none focus:border-orange-400 font-normal'>
              {currencyOptions.map(opt => (
                <option key={opt} value={opt}>{opt.toUpperCase()}</option>
              ))

              }
            </select>
          </label>
          <label className='mt-3 mb-3 font-semibold text-gray-800'>
            to
            <select value={toCurrency} onChange={e => setToCurrency(e.target.value)} className='w-full rounded-lg border border-gray-200 bg-white px-3 py-2 outline-none focus:border-orangee-400 font-normal'>
              {currencyOptions.map(opt => (
                <option key={opt} value={opt}>{opt.toUpperCase()}</option>
              ))

              }
            </select>
          </label>
        </div>

        <div className='group relative bg-orange-50 p-3 mt-3 rounded '>
          <h1 className='text-4xl font-bold text-orange-500'>
            {result}
          </h1>
          <p className='text-gray-500'>{resultText}</p>
          <button type='button'
           onClick={handleCopy}
           className='absolute top-3 right-3 p-2 rounded-full text-gray-600 md-opacity-0 lg-opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-orange-100 cursor-pointer'
          >
           <Copy size={18}/>
          </button>
          <p className={`absolute top-1 right-1 px-2 py-1 rounded text-sm text-white bg-gray-600 
         ${ copied ? 'opacity-100' : 'opacity-0'}`}
          >
            {copied ? 'copied' : ''}</p>
        </div>


      </div>
    </main>
  )
}

export default App