export function validate({amount, rate, months}) {
  const errors = {}
  const decimal = /^\d+(\.\d{1,2})?$/
  if (!decimal.test(amount) || +amount < 1 || +amount > 1e9)
    errors.amount = 'Enter ₹1 to ₹100 crore, with up to two decimals.'
  if (!decimal.test(rate) || +rate > 100)
    errors.rate = 'Enter 0 to 100%, with up to two decimals.'
  if (!/^\d+$/.test(months) || +months < 1 || +months > 600)
    errors.months = 'Enter a whole number from 1 to 600.'
  return errors
}
export function calculate({amount, rate, months}) {
  const principal = Number(amount)
  const r = Number(rate) / 1200
  const n = Number(months)
  const emi = r === 0 ? principal / n :
    principal * r / -Math.expm1(-n * Math.log1p(r))
  const total = r === 0 ? principal : emi * n
  return { principal, emi, total, interest: total - principal }
}
