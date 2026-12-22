"use client"

import { useState } from "react"
import { estimateSavings, calculatorFields } from "@/lib/calculator"

const format = (number: number) => Math.round(number).toLocaleString("en-GB")
const defaults = { starters: 30, hours: 12, admin: 15, rate: 16, percent: 30 }

export function Calculator() {
  const [values, setValues] = useState(defaults)
  const { training, admin, total, weeks, value } = estimateSavings(values)

  return (
    <>
      <div className="ops-calculator">
        <div className="ops-sliders">
          {calculatorFields.map(({ id, label, min, max, step, unit }) => (
            <div key={id} className="ops-slider">
              <label htmlFor={id}>{label}<span>{id === "rate" && "£"}{values[id]}{unit}</span></label>
              <input id={id} type="range" min={min} max={max} step={step} value={values[id]}
                aria-valuetext={id === "rate" ? `£${values[id]}` : `${values[id]}${unit}`}
                onChange={(event) => setValues({ ...values, [id]: event.target.valueAsNumber })} />
            </div>
          ))}
        </div>
        <div className="ops-results ops-dark">
          <div className="ops-figures" aria-live="polite" aria-atomic="true">
            <div>
              <p className="ops-kicker">Time released each year</p>
              <strong>{format(total)} h</strong>
              <p>About {format(weeks)} working weeks</p>
            </div>
            <div>
              <p className="ops-kicker">Value of that time</p>
              <strong>£{format(value)}</strong>
              <p>Training {format(training)} h + admin {format(admin)} h</p>
            </div>
          </div>
          <a className="ops-button ops-button-light" href="#review">Check these figures in a free review <span aria-hidden>→</span></a>
        </div>
      </div>
      <p className="ops-note">A rough estimate based only on the figures you enter. It isn’t a promise of results — the free review is where we look at your actual processes.</p>
    </>
  )
}
