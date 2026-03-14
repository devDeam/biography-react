function Navbar() {

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <a className="navbar-brand" href="#">Mi Biografia</a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link" href="#home">Inicio</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#timeline">Biografia</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#achievements">Logros</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#gallery">Galeria</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contact">Contacto</a>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  )

}

export default Navbar
