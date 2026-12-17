import { useState } from 'react'
import { services } from '../services'
import { offers, roiEstimator } from '../content'
import {
  buildPlannerEstimateRecord,
  savePlannerEstimate,
  clearPlannerEstimate
} from '../utils/plannerStorage'

const benchmarks = [
  '25–35% less sourcing time',
  '15–20% lower procurement costs',
  '100% SLA target',
  '2.5× development speed',
  '140%+ lead growth'
]

export default function Planner() {
  const [chosen, choose] = useState([2, 3])
  const [size, setSize] = useState('20–100 people')
  const [months, setMonths] = useState(3)
  const [hours, setHours] = useState(0)
  const [percent, setPercent] = useState(35)

  const total = Math.round((hours * months * percent) / 100)
  const brief =
    chosen.map(i => offers[i].title).join(', ') +
    ' · ' +
    size +
    ' · ' +
    months +
    (months === 1 ? ' month' : ' months')

  function updateServices(next) {
    clearPlannerEstimate()
    choose(next)
  }

  function resetCalculator() {
    clearPlannerEstimate()
    choose([2, 3])
    setSize('20–100 people')
    setMonths(3)
    setHours(0)
    setPercent(35)
  }

  function saveEstimateForProposal() {
    if (!chosen.length) {
      clearPlannerEstimate()
      return
    }
    savePlannerEstimate(
      buildPlannerEstimateRecord({
        brief,
        selectedServices: chosen.map(i => offers[i].title),
        companySize: size,
        durationMonths: months,
        monthlyHours: hours,
        reductionPercent: percent
      })
    )
  }

  return (
    <section className="wrap space split">
      <div>
        <div className="label">Project planner</div>
        <h1>
          Shape your <em>brief.</em>
        </h1>
        <p>
          Select the teams you need and estimate how much time you could save by coordinating them
          together.
        </p>

        {offers.map((s, i) => {
          const bench = roiEstimator.serviceOptions[i]?.estSavings
          const checked = chosen.includes(i)
          return (
            <label key={s.id} className={checked ? 'check checkRow isChecked' : 'check checkRow'}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    updateServices(
                      checked ? chosen.filter(n => n !== i) : [...chosen, i]
                    )
                  }
                />
                {s.title}
              </span>
              {bench && <span className="benchBadge">{bench}</span>}
            </label>
          )
        })}

        <details className="benchmarks">
          <summary>Service benchmarks &amp; governance</summary>
          <small>
            PMK’s indicative targets vary by project. They are separate from the estimate you enter
            here.
          </small>
          <ul>
            {benchmarks.map((text, i) => (
              <li key={text}>
                <strong>{services[i].label}</strong> · {text}
              </li>
            ))}
          </ul>
          <ul className="govList">
            {roiEstimator.highlights.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      </div>

      <div className="panel fields">
        <label>
          Company size
          <select
            value={size}
            onChange={e => {
              clearPlannerEstimate()
              setSize(e.target.value)
            }}
          >
            {['Under 20 people', '20–100 people', 'Over 100 people'].map(x => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>

        <label>
          Duration
          <select
            value={months}
            onChange={e => {
              clearPlannerEstimate()
              setMonths(+e.target.value)
            }}
          >
            {[1, 3, 12].map(n => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'month' : 'months'}
              </option>
            ))}
          </select>
        </label>

        <label>
          Monthly coordination hours across selected teams
          <input
            type="number"
            min="0"
            value={hours || ''}
            placeholder="Enter your estimate"
            onChange={e => {
              clearPlannerEstimate()
              setHours(Math.max(0, +e.target.value))
            }}
          />
        </label>

        <label>
          Assumed reduction · {percent}%
          <input
            type="range"
            min="0"
            max="100"
            value={percent}
            onChange={e => {
              clearPlannerEstimate()
              setPercent(+e.target.value)
            }}
          />
        </label>

        <div className="plannerEstimateBox">
          <strong>
            {chosen.length
              ? chosen.length + ' services · ' + total + ' hours saved over the project'
              : 'Choose at least one service'}
          </strong>
          <small>Illustrative estimate based on your assumptions. Actual savings vary.</small>
        </div>
        <div className="ctaActions">
          {chosen.length > 0 && (
            <a
              className="btn"
              href={'#contact/Proposal/' + encodeURIComponent(brief)}
              onClick={saveEstimateForProposal}
            >
              Request a proposal
            </a>
          )}
          <button type="button" className="shareBtn" onClick={resetCalculator}>
            Reset calculator
          </button>
        </div>
      </div>
    </section>
  )
}
