import './Product.css';
import { Link } from 'react-router-dom';
import Nav1 from '../assets/Images/navpic.png';
import prod1 from '../assets/Images/Rejuve.jpeg'
import prod2 from '../assets/Images/Blissful Massage.jpeg'
import prod3 from '../assets/Images/Manicure.jpeg'
import prod4 from '../assets/Images/Repai.jpg'
import prod5 from '../assets/Images/Hot.jpg'
import prod6 from '../assets/Images/Foot.jpg'
import { NavHashLink } from 'react-router-hash-link';

function Product(){
    return(
     
<>

{/* {NavBar Section} */}

<section className='nav-sec'>
     <div className='nav-img'>
         <img src={Nav1} className='nav-img' alt="wellness" />
     </div>
     <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/"><i class="bi bi-suit-spade-fill"></i>Aura Spa</Link>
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




{/* {ProductSection} */}

<section className='prod-sec py-5'>
    <div className='container'>
       <h2 className='section-title' data-aos="fade-down">Our Signature Therapies</h2>
       <div className='row g-4'>

      <div className='col-md-4 col-12' data-aos="fade-up" data-aos-delay="100">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod1} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Rejuvenation Massage 90 Min</h3>
                  <p className='prod-para'>A Balinese massage that refreshes the body and uplifts the spirit.</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

            <div className='col-md-4 col-12' data-aos="fade-up" data-aos-delay="300">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod2} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Blissful Massage 60 Min</h3>
                  <p className='prod-para'>An aromatic massage that calms the senses and promotes deep relaxation</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

            <div className='col-md-4 col-12' data-aos="fade-up" data-aos-delay="500">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod3} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Manicure</h3>
                  <p className='prod-para'>A treatment that shapes, cleanses, and nourishes nails and cuticles</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

       </div>

        <div className='row g-4 py-5'>

      <div className='col-md-4 col-12' data-aos="fade-up" data-aos-delay="700">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod4} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Repair Toxins</h3>
                  <p className='prod-para'>For problem skin due to pollution and stress. No More Acne</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

            <div className='col-md-4 col-12' data-aos="fade-up" data-aos-delay="900">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod5} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Hot Stone Massage</h3>
                  <p className='prod-para'>Smooth, polished basalt lava stones are heated and placed strategically on areas carrying stress.</p>
                  <button className="book-btn">Reserve Now</button>
              </div>
          </div>
      </div>

            <div className='col-md-4 col-12' data-aos="fade-up" data-aos-delay="1100">
          <div className='product-card'>
              <div className='product-image-wrapper'>
                  <img src={prod6} alt="deeptissue" className='product-image' />
              </div>
              <div className='product-info'>
                  <h3 className='prod-title'>Foot Massage</h3>
                  <p className='prod-para'>Reflexology is a type of therapy that uses gentle pressure on specific points along your feet.
                      Foot massage or Foot Reflexology holds ancient Significance </p>
                  <button className="book-btn">Reserve Now</button>
              </div>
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

export default Product;