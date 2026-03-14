import { person } from "../data/biographyData"

function Home() {

  return (

    <section id="home" className="container text-center mt-5">

      <h1>{person.name}</h1>

      <p className="lead">
        {person.description}
      </p>

    </section>

  )

}

export default Home
