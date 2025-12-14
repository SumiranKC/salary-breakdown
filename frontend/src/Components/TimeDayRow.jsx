import React from 'react'


export default function TimeDayRow({ day, value, onChange }) {
// value: { start: 'HH:MM' | '', end: 'HH:MM' | '' }
  return (
    <div className="row">
        <div style={{ width: 120 }}>{day}</div>
      <input
        className="input"
        type="time"
        value={value.start}
        onChange={(e) => onChange(day, 'start', e.target.value)}
      />
      <span>to</span>
      <input
        className="input"
        type="time"
        value={value.end}
        onChange={(e) => onChange(day, 'end', e.target.value)}
      />
      <label style={{ marginLeft: 8 }}>
        <input type="checkbox" checked={value.skip} onChange={(e) => onChange(day, 'skip', e.target.checked)} /> Skip
      </label>
    </div>
  )
}