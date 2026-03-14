import { timeline } from "../data/biographyData"
import "../styles/timeline.css"

function Timeline() {

  return (

    <section id="timeline" className="container mt-5">

      <h2 className="text-center mb-4">
        Linea de tiempo
      </h2>

      <div className="timeline-container">

        {timeline.map((item) => (

          <div key={item.year} className="timeline-item">

            <div className="timeline-circle"></div>

            <div className="timeline-year">
              {item.year}
            </div>

            <div className="timeline-event">
              {item.event}
            </div>

          </div>

        ))}

      </div>

    </section>

  )

}

export default Timeline
