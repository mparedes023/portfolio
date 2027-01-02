import '../styles/module.home.css';
import starImg from '../assets/images/star.png';
import skillsReceipt from '../assets/images/skills.png';
export default function Home(){
    return(
        <div>
        {/* hero section */}
        <section className ="home-hero-section">
            <img className="starImg" src={starImg} alt="star"></img>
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
            <p className="tagline-1">DESIGN-DRIVEN THINKING. DEVELOPER-DRIVEN EXECUTION.</p>
            <p className="tagline-2">Combining visual creativity and technical thinking to build meaningful digital experiences.</p>

        </section>

        {/* skills section */}
        <section className="skills-section">
            <div className="skills-text-container">
                <h1 className ="skills-title">Design & <br></br>Dev Toolkit</h1>
                <p className ="skills-tagline">I bridge the gap between visual storytelling and scalable code—crafting cohesive brand identities and turning them into responsive, high-converting web experiences.</p>
            </div>
            <img className="skills-receipt" src={skillsReceipt}></img>
        </section>
        </div>
    )
}