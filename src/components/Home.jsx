import './Home.css';
import { Link } from 'react-router-dom';
import Nav1 from '../assets/Images/navpic.png';
import HeroVideo from '../assets/Videos/homevideo.mp4';
import prod1 from '../assets/Images/Deep Tissue.jpg';
import prod2 from '../assets/Images/Armotherapy.jpg';
import prod3 from '../assets/Images/Rejuevenating facial.jpg';
import { NavHashLink } from 'react-router-hash-link';

function Home(){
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


{/* {HeroSection} */}

<section className='vid-hero py-3'>
    <video src={HeroVideo} controls muted loop autoPlay className='video-hero'></video>
</section>

<section className='hero-sec py-5' data-aos="fade-up">
    <h4 className='hero-sub-title'>Rejuvenate Your Mind, Body & Soul</h4>
    <h1 className='hero-title'>Experience Pure Serenity at Aura Spa</h1>
    <p className='hero-para'>Discover a sanctuary of peace where ancient healing traditions meet modern wellness. Our expert therapists are here to guide you on a journey of complete relaxation and holistic renewal.</p>
     <button className='hero-btn'>Book Your Experience</button>
</section>

{/* {ProductSection} */}

<section className='prod-sec py-5'>
    <div className='container'>
       <h2 className='section-title'>Our Signature Therapies</h2>
       <div className='row g-4'>

      <div className='col-md-4 col-12' data-aos="fade-right">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod1} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Deep Tissue</h3>
                  <p className='prod-para'>Relieve chronic muscle tension and improve flexibility with our specialized deep pressure technique.</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

            <div className='col-md-4 col-12' data-aos="zoom-in">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod2} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Aromatherapy Massage</h3>
                  <p className='prod-para'>A soothing blend of essential oils and gentle massage to balance your mind and body.</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

            <div className='col-md-4 col-12' data-aos="fade-left">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod3} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Rejuvenating Facial</h3>
                  <p className='prod-para'>Restore your natural glow with organic ingredients and expert facial techniques for all skin types.</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

       </div>
    </div>
</section>

{/* {AboutSection} */}

<section className='about-sec' data-aos="fade-up">
     <div className='container text-center'>
         <h2 className='section-title'>Aura Spa</h2>
         <p className='about-para'>
    Aura Spa is a sanctuary dedicated to restoring the harmony between your mind, body, and spirit. 
    Founded on the principles of holistic healing, we offer a curated range of luxury therapies 
    designed to melt away stress and rejuvenate your senses. Our team of expert therapists uses 
    organic ingredients and time-honored techniques to ensure every visit is a journey toward 
    total wellness and inner peace.
         </p>
         <button className='about-btn'>Read More</button>
     </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5'>
    <div className='container'>
        <div className='row'>

           <div className='col-md-3 col-6'data-aos="flip-left" data-aos-delay="100">
               <h2 className='stat-number'>15+</h2>
               <p className='stat-text'>Years Experience</p>
           </div>

            <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="200">
               <h2 className='stat-number'>50+</h2>
               <p className='stat-text'>Expert Specialists</p>
           </div>

           <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="300">
               <h2 className='stat-number'>20+</h2>
               <p className='stat-text'>Happy Clients</p>
           </div>

           <div className='col-md-3 col-6' data-aos="flip-left" data-aos-delay="400">
               <h2 className='stat-number'>100%</h2>
               <p className='stat-text'>Organic Products</p>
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

export default Home;