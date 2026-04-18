import './Spe.css';
import { Link } from 'react-router-dom';
import Nav1 from '../assets/Images/navpic.png';
import AboutImg from '../assets/Images/About.jpg';
import Spec1 from '../assets/Images/Specialist.jpg';
import Spec2 from '../assets/Images/Specialist2.jpg';
import Spec3 from '../assets/Images/Specialist 3.jpg';
import Vid1 from '../assets/Videos/spa-video1.mp4';
import Vid2 from '../assets/Videos/spa-video2.mp4';
import { NavHashLink } from 'react-router-hash-link';


function Spe(){
    return(
     
<>

{/* {NavBar Section} */}

<section className='nav-sec'>
     <div className='nav-img'>
         <img src={Nav1} className='nav-img' alt="wellness" />
     </div>
     <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/home"><i className="bi bi-suit-spade-fill"></i>Aura Spa</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav ms-auto">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/product">Therapies</Link>
        <NavHashLink smooth className="nav-link" to="/spe#galleryy">Gallery</NavHashLink>
        <NavHashLink smooth className="nav-link" to="/spe#special">Specialists</NavHashLink>
         <Link className="nav-link" to="/spe">About</Link>
         <NavHashLink smooth className="nav-link" to="/spe#cont">Support</NavHashLink>
        <Link className="nav-link" to="/login">Membership</Link>
        <Link className="nav-link" to="/login">Cart</Link>
      </div>
    </div>
  </div>
</nav>
</section>


{/* {AboutSection} */}

<section className="about-page">
            <div className="container py-5">
            
                <h2 className="section-title" data-aos="fade-down">Who We Are</h2>
                <div className="row align-items-center mb-5">
                    <div className="col-md-6" data-aos="fade-right">
                        <p className="about-para">
                            Aura Spa is a sanctuary dedicated to restoring the harmony between your mind, body, and spirit. 
                            Founded on the principles of holistic healing, we offer a curated range of luxury therapies 
                            designed to melt away stress and rejuvenate your senses. Our team of expert therapists uses 
                            organic ingredients and time-honored techniques to ensure every visit is a journey toward 
                            total wellness and inner peace.
                        </p>
                    </div>
                    <div className="col-md-6" data-aos="fade-left">
                        <img src={AboutImg} alt="About Aura Spa" className="img-fluid about-img" />
                    </div>
                </div>


    {/* {Contact Section} */}

                <div className="row g-4 mb-5" id='cont'>
                    <div className="col-md-6" data-aos="flip-left">
                        <div className="contact-card">
                            <h2 className="section-title" data-aos="fade-down">Get In Touch</h2>
                            <form className="mt-3">
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Name" required />
                                </div>
                                <div className="mb-3">
                                    <input type="email" className="form-control" placeholder="Email" required />
                                </div>
                                <div className="mb-3">
                                    <textarea className="form-control" rows="4" placeholder="Message" required></textarea>
                                </div>
                                <button className="send-btn">Send Message</button>
                            </form>
                        </div>
                    </div>
                    <div className="col-md-6" data-aos="flip-right">
                        <div className="map">
                            <iframe 
                                title="map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.984763133642!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1713360000000!5m2!1sen!2sin" 
                                width="100%" height="100%" style={{ border: 0, minHeight: "350px" }} allowFullScreen="" loading="lazy">
                            </iframe>
                        </div>
                    </div>
                </div>

                {/* Gallery Section */}

                <h2 className="section-title" data-aos="fade-up">Gallery</h2>
                <div className="row g-4 mb-5" id='galleryy'>
                    <div className="col-12 col-md-6" data-aos="zoom-in">
                        <video controls className='vid-gal' muted autoPlay loop>
                            <source src={Vid1} type="video/mp4" />
                        </video>
                    </div>
                    <div className="col-12 col-md-6" data-aos="zoom-in">
                        <video controls className='vid-gal' muted autoPlay loop>
                            <source src={Vid2} type="video/mp4" />
                        </video>
                    </div>
                </div>

                {/* Specialists Section */}

                <h2 className="section-title" >Specialists</h2>
                <div className="row g-4" id='special'>
                        <div className="col-md-4" data-aos="fade-up">
                            <div className="specialist-card">
                                <img src={Spec1} alt="specialist" className="spec-img" />
                            </div>
                        </div>

                        <div className="col-md-4" data-aos="fade-up">
                            <div className="specialist-card">
                                <img src={Spec2} alt="specialist" className="spec-img" />
                            </div>
                        </div>

                        <div className="col-md-4" data-aos="fade-up">
                            <div className="specialist-card">
                                <img src={Spec3} alt="specialist" className="spec-img" />
                            </div>
                        </div>

                </div>
            </div>
        </section>


{/* {FooterSection} */}

<footer className='footer-sec'>
    <div className='container'>
        <div className='row py-5 g-4'>

            <div className='col-md-4'>
                <h3 className='footer-brand'><i className="bi bi-suit-spade-fill"></i> Aura Spa</h3>
                <p className='footer-about'>
                    Your ultimate sanctuary for relaxation and holistic wellness. Experience the perfect blend of tradition and luxury.
                </p>
                <div className='social-links'>
                    <Link to="/"><i className="bi bi-facebook"></i></Link>
                    <Link to="/"><i className="bi bi-instagram"></i></Link>
                    <Link to="/"><i className="bi bi-twitter-x"></i></Link>
                </div>
            </div>

            <div className='col-md-4 text-md-center'>
                <h5 className='footer-title'>Quick Links</h5>
                <ul className='footer-links list-unstyled'>
                    <li><Link to="/product">Therapies</Link></li>
                    <li><NavHashLink smooth className="nav-link" to="/spe#special">Specialists</NavHashLink></li>
                    <li><Link to="/login">Membership</Link></li>
                    <li><NavHashLink smooth className="nav-link" to="/spe#cont">Support</NavHashLink></li>
                </ul>
            </div>

            <div className='col-md-4'>
                <h5 className='footer-title'>Contact Us</h5>
                <ul className='footer-contact list-unstyled'>
                    <li><i className="bi bi-geo-alt"></i> Aura Street, Bangalore.</li>
                    <li>
        <i className="bi bi-telephone"></i> 
        <a href="tel:0000000000" className="contact-link">00000 00000</a>
    </li>
    <li>
        <i className="bi bi-envelope"></i> 
        <a href="mailto:auraspa@gmail.com" className="contact-link">auraspa@gmail.com</a>
    </li>
                </ul>
            </div>
        </div>
        
        <hr className='footer-line' />
        <div className='footer-bottom text-center py-3'>
            <p>&copy; 2026 Aura Spa. All Rights Reserved.</p>
        </div>
    </div>
</footer>

</>

    )
}

export default Spe;