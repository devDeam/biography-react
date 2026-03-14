import { achievements } from "../data/biographyData"

function Achievements() {

  return (

    <section id="achievements" className="container mt-5">

      <h2>Logros</h2>

      <div className="row">

        {achievements.map((achievement, index) => (

          <div key={index} className="col-md-4 mb-3">

            <div className="card shadow">

              <div className="card-body">

                <h5 className="card-title">
                  {achievement.title}
                </h5>

                <p className="card-text">
                  {achievement.description}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

  )

}

export default Achievements
