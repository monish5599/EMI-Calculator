import React, {useState} from 'react'
import {createRoot} from 'react-dom/client'
import {calculate, validate} from './loan.js'
import './style.css'
const defaults = {amount:'500000', rate:'10', months:'60'}
const fields = [
  ['amount', 'Loan amount', '₹'],
  ['rate', 'Annual interest rate', '%'],
  ['months', 'Loan tenure', 'months']
]
const money = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR'}).format
function Breakdown({result}) {
  if (!result) return <p>Check the highlighted fields to see your estimate.</p>
  const {principal, emi, interest, total} = result
  const share = principal / total * 100
  return <>
    <div className="emi">{money(emi)}</div>
    <div className="ring" aria-hidden="true" style={{'--share':share+'%'}}>
      <div><strong>{(100-share).toFixed(1)}%</strong>Interest share</div>
    </div>
    <dl>
      <div><dt>Principal</dt><dd>{money(principal)}</dd></div>
      <div><dt>Total interest</dt><dd>{money(interest)}</dd></div>
      <div><dt>Total repayment</dt><dd>{money(total)}</dd></div>
    </dl>
  </>
}
export function LoanCalculator() {
  const [values, setValues] = useState(defaults)
  const errors = validate(values)
  const result = Object.keys(errors).length ? null : calculate(values)
  return <main>
    <h1>Loan EMI calculator</h1>
    <p>Estimate your monthly payment and see how much goes towards interest.</p>
    <article>
      <section>
        <header><h2>Loan details</h2>
          <button onClick={() => setValues(defaults)}>↺ Reset</button>
        </header>
        {fields.map(([key,label,unit]) => <div className="field" key={key}>
          <label htmlFor={key}>{label}</label>
          <div className="input">
            <input id={key} inputMode={key==='months'?'numeric':'decimal'}
              value={values[key]} aria-invalid={!!errors[key]}
              aria-describedby={key+'-help'}
              onChange={e => setValues({...values,[key]:e.target.value})}/>
            <span>{unit}</span>
          </div>
          <small id={key+'-help'}>{errors[key] || (key==='months'?'12 months = 1 year':'')}</small>
        </div>)}
      </section>
      <section className="summary" aria-live="polite" aria-atomic="true">
        <h2>Monthly EMI</h2>
        <Breakdown result={result}/>
      </section>
    </article>
    <footer>Fixed rate · Monthly reducing balance · Excludes fees and taxes</footer>
  </main>
}
createRoot(document.getElementById('root')).render(<LoanCalculator/>)
