import test from 'node:test'
import assert from 'node:assert/strict'
import {calculate,validate} from './loan.js'
const sample = {amount:'500000',rate:'10',months:'60'}
test('five-year example', () => {
  const result = calculate(sample)
  assert.equal(result.emi.toFixed(2),'10623.52')
  assert.equal(result.interest.toFixed(2),'137411.34')
})
test('interest-free loan', () => {
  const result = calculate({...sample,rate:'0'})
  assert.equal(result.interest,0)
  assert.equal(result.emi,500000/60)
})
test('one month', () => {
  assert.equal(calculate({...sample,rate:'12',months:'1'}).emi.toFixed(2),'505000.00')
})
test('input boundaries', () => {
  assert.deepEqual(validate(sample),{})
  assert.deepEqual(validate({amount:'1',rate:'0',months:'600'}),{})
  for (const [key,values] of Object.entries({
    amount:['','0','-12','1000000001'],rate:['','-1','101','abc','1.345'],
    months:['','0','1.2','601']
  })) for (const value of values) assert.ok(validate({...sample,[key]:value})[key])
})
