import { useState } from 'react'
import { projects } from '../content'
import { Filters, Icon } from './Ui'
import Modal from './Modal'

const projectIndex = [2, 3, 4, 1, 0]

export default function Projects({ compact = false }) {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const list = compact
    ? projects.slice(0, 2)
    : projects.filter(p => category === 'All' || p.category === category)

  return (
    <>
      {!compact && (
        <Filters
          values={projects.map(p => p.category)}
          active={category}
          change={setCategory}
        />
      )}

      <div className="grid">
        {list.map(p => (
          <article className="project" key={p.id}>
            <div className="projectHead">
              <div className="cardIconWrap">
                <Icon index={projectIndex[projects.indexOf(p)]} />
              </div>
              <small className="catChip">{p.category}</small>
            </div>
            <h3>{p.name}</h3>
            <strong>
              {p.client} · {p.year}
            </strong>
            <p>{p.description}</p>
            <b className="projectMetricPill">{p.metrics}</b>

            <details>
              <summary>Project scope</summary>
              <ul>
                {p.deliverables.map(d => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>

            {!compact && (
              <div className="projectActions">
                <button
                  type="button"
                  className="linkBtn"
                  onClick={() => setSelected(p)}
                >
                  View case study →
                </button>
              </div>
            )}
          </article>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        label={selected?.category}
        title={selected?.name}
      >
        {selected && (
          <div>
            <div className="modalMetaRow">
              <span>
                Client: <strong>{selected.client}</strong>
              </span>
              <span>
                Year: <strong>{selected.year}</strong>
              </span>
            </div>

            {selected.metrics && <span className="modalMetrics">{selected.metrics}</span>}

            <p>{selected.description}</p>

            <div className="label" style={{ marginTop: '16px' }}>
              Key deliverables
            </div>
            <ul>
              {selected.deliverables.map(d => (
                <li key={d}>{d}</li>
              ))}
            </ul>

            <div className="ctaActions">
              <a
                className="btn"
                href={'#contact/' + encodeURIComponent(selected.category)}
                onClick={() => setSelected(null)}
              >
                Discuss a similar project
              </a>
              <button type="button" className="btnSecondary" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
