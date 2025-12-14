import React, { useState } from 'react'
import TimeDayRow from './components/TimeDayRow'
import { calculate } from './services/api'

const initialDays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

function makeInitial() {
  const obj = {}
  initialDays.forEach(d => obj[d] = { start: '', end: '', skip: false })
  return obj
}



export default function App() {
  const [days, setDays] = useState(makeInitial())
  const [hourlyRate, setHourlyRate] = useState(30)
  const [overtimeMultiplier, setOvertimeMultiplier] = useState(1.33)
  const [taxRate, setTaxRate] = useState(0.227)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)


  function handleChange(day, field, value) {
    setDays(prev => ({ ...prev, [day]: { ...prev[day], [field]: value } }))
  }


  async function onCalculate() {
    setLoading(true)
    try {
      const payload = {
        times: Object.entries(days).map(([day, v]) => ({ day, start: v.start, end: v.end, skip: v.skip })),
        hourly_rate: Number(hourlyRate),
        overtime_multiplier: Number(overtimeMultiplier),
        tax_rate: Number(taxRate)
      }
      const data = await calculate(payload)
      setResult(data)
    } 
    catch (err) {
      alert('Error calculating. Is the backend running?')
    } 
    finally { setLoading(false) }
  }

  return (
    <div className="container">
      <h1>Salary & Weekly Pay Calculator</h1>


      <div className="card">
        <h3>Enter daily times</h3>
        {initialDays.map(d => (
          <TimeDayRow key={d} day={d} value={days[d]} onChange={handleChange} />
        ))}
      </div>


      <div className="card">
        <h3>Rates</h3>
        <div className="row">
          <label style={{ width: 160 }}>Hourly rate ($):</label>
          <input className="input" type="number" value={hourlyRate} onChange={(e)=>setHourlyRate(e.target.value)} />
        </div>
        <div className="row">
          <label style={{ width: 160 }}>Overtime multiplier:</label>
          <input className="input" type="number" step="0.01" value={overtimeMultiplier} onChange={(e)=>setOvertimeMultiplier(e.target.value)} />
        </div>
        <div className="row">
          <label style={{ width: 160 }}>Tax rate (e.g. 0.227):</label>
          <input className="input" type="number" step="0.001" value={taxRate} onChange={(e)=>setTaxRate(e.target.value)} />
        </div>
        <div style={{ marginTop: 12 }}>
          <button onClick={onCalculate} disabled={loading}>{loading ? 'Calculating...' : 'Calculate'}</button>
        </div>
      </div>


      {result && (
        <div className="card">
          <h3>Results</h3>
          <div>Normal Hours: {result.weekly_normal.toFixed(2)}</div>
          <div>Overtime Hours: {result.weekly_overtime.toFixed(2)}</div>
          <div>Normal Pay: ${result.normal_pay.toFixed(2)}</div>
          <div>Overtime Pay: ${result.overtime_pay.toFixed(2)}</div>
          <div>Gross Pay: ${result.gross_pay.toFixed(2)}</div>
          <div>Tax: -${result.tax_amount.toFixed(2)}</div>
          <div>Net Pay: ${result.net_pay.toFixed(2)}</div>
        </div>
      )}
    </div>
  )
}