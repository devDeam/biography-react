import { useState } from "react"

function Contact() {

  const [name, setName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [message, setMessage] = useState<string>("")

  const handleSubmit = (event: React.FormEvent) => {

    event.preventDefault()

    console.log({
      name,
      email,
      message
    })

    alert("Mensaje enviado con exito!")
  }

  return (

    <section id="contact" className="container mt-5 mb-5">

      <h2>Contacto</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="btn btn-primary">
          Enviar
        </button>

      </form>

    </section>

  )

}

export default Contact
