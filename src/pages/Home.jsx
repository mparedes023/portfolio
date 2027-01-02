import '../styles/module.home.css';
import starImg from '../assets/images/star.png';
export default function Home(){
    return(
        <section className ="home-hero-section">
            <img className="starImg" src={starImg}></img>
            {/* spray effect on text */}
            <svg className="noise-filter">
                <filter id="spray-noise">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.5"
                        numOctaves="5"
                        seed="8"
                    />
                    <feDisplacementMap
                        in="SourceGraphic"
                        scale="8"
                    />
                </filter>
            </svg>
            <h1>EVERY BRAND HAS TO EARN <br></br>THEIR PLACE.</h1>
        </section>
    )
}