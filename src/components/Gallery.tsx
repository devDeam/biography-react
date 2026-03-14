import { galleryImages } from "../data/biographyData"

function Gallery() {

  return (

    <section id="gallery" className="container mt-5">

      <h2>Galeria de imagenes</h2>

      <div className="row">

        {galleryImages.map((image) => (

          <div key={image.id} className="col-md-4 mb-3">

            <img
              src={image.url}
              alt={image.alt}
              className="img-fluid rounded shadow"
            />

          </div>

        ))}

      </div>

    </section>

  )

}

export default Gallery
