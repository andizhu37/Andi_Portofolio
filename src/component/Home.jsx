import '../css/Home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';

function Home(){
    return (
        <div className="home-content">
            <div className='home-text'>
                <h3>Hello, It's Me</h3>
                <h1>Andi</h1>
                <h3>And I'm a </h3>
                <p>Web Developer, My Goal is to make a wonderful Website
                    <br/>for you and your Businesss
                </p>
                <div className='social-icons'>
                    <a href="#">
                        <FontAwesomeIcon icon={faInstagram} />
                    </a>
                    <a href="#">
                        <FontAwesomeIcon icon={faLinkedin} />
                    </a>
                    <a href="#">
                        <FontAwesomeIcon icon={faGithub} />
                    </a>
                </div>
            </div>
            <div className='image-profile'>
                <img src="Profile.jpg" alt="Andi" />
            </div>
        </div>
    )
}

export default Home;