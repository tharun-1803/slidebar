import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import "./index.css"

const PlanetsSlidebar=(props)=>{
    const {planetsList}=props
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    }
    return (
        <div className="slider-container">
            <h1 className="ps-heading">Planets</h1>
        <Slider {...settings}>
            {planetsList.map(eachPlanet=>(
                <div key={eachPlanet.id} className="planet-slide">
                    <div className="planet-image-container">
                        <img src={eachPlanet.imageUrl} alt={eachPlanet.name} className="planet-image"/>
                    </div>
                    <div className="planet-details-container">
                        <h1 className="planet-name">{eachPlanet.name}</h1>
                        <p className="planet-description">{eachPlanet.description}</p>
                    </div>
                </div>
            ))}
        </Slider>
        </div>
    )
}

export default PlanetsSlidebar