import { social } from '../content'
import { Intro, Process } from '../components/Ui'
import Projects from '../components/Projects'

export default function Work() {
  return (
    <>
      <Intro
        label="Our work"
        title={
          <>
            Behind the <em>results.</em>
          </>
        }
        scene={1}
      >
        <p>
          From coordinating a summit for 2,500 attendees to building a supplier platform, explore
          what our teams delivered and how the work was measured.
        </p>
        <a href="#planner" className="btn">
          Plan your project
        </a>
      </Intro>

      <section className="wrap space">
        <h2>Projects and outcomes</h2>
        <Projects />
      </section>

      <Process />

      <section className="wrap space">
        <div className="panel ctaBanner">
          <div>
            <div className="label">Start a project</div>
            <h2 className="panelTitle">Ready to initiate your next project with PMK Nexa?</h2>
            <p>
              Connect directly with our operations team to structure the right vendor and technical
              solution.
            </p>
          </div>
          <div className="ctaActions">
            <a
              className="btnSecondary"
              href={social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp 8688007523
            </a>
            <a className="btn" href="#contact">
              Submit requirement →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
