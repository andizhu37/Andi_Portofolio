import '../css/About.css';

function About(){
    return (
        <div className="about-content">
            <div className='image-profile'>
                <img src="Profile.jpg" alt="Andi" />
            </div>
            <div className='about-text'>
                <h1>About Me</h1>
                <p>Hi! I'm Andi, a passionate web developer with a knack for creating beautiful and functional websites.
                    <br/>With a strong foundation in HTML, CSS, and JavaScript, I specialize in building responsive and user-friendly web applications.
                    <br/>I love turning ideas into reality through code and design.
                </p>
            </div>
        </div>
    )
}

export default About;