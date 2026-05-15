import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import SalaryForm from './components/SalaryForm'
import Under26Checkbox from './components/Under26Checkbox'
import './App.css'
import { taxcalculator } from './helpers/taxcalculator'



function App() {
  const [grossAmount, setGrossAmount] = useState('')
  const [taxType, setTaxType] = useState('general')
  const [isUnder26, setIsUnder26] = useState(false)
const result = taxcalculator({
  brutto: Number(grossAmount),
  taxType,
  isUnder26,
})
  return (
    <>
      <div>
        <h1>Kalkulator wynagrodzeń</h1>
            <SalaryForm
        grossAmount={grossAmount}
        onBruttoChange={setGrossAmount}
        taxType={taxType}
        setTaxType={setTaxType}
        isUnder26={isUnder26}
        setisUnder26={setIsUnder26}
      />
        <h2>Wyniki</h2>
      <p>Netto: {result.toFixed(2)} zł</p>
      </div>
    </>
  )
}

export default App
