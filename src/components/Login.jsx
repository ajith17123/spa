import './Login.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import Nav1 from '../assets/Images/navpic.png';
import { NavHashLink } from 'react-router-hash-link';


function Login(){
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

{/* {Login Section} */}

<section className="login-sec py-5">
            <div className="container">
                <div className="row g-5 justify-content-center">
                    
                    <div className="col-md-5" data-aos="fade-right">
                        <div className="auth-card">
                            <h2 className="auth-title">Welcome Back</h2>
                            <p className="auth-subtitle">Login</p>
                            <form className="auth-form">
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Full Name" required />
                                </div>
                                <div className="mb-3">
                                    <input type="email" className="form-control" placeholder="Email Address" required />
                                </div>
                                <div className="mb-3">
                                    <input type="password" className="form-control" placeholder="Password" required />
                                </div>
                                <button className="auth-btn">Login</button>
                            </form>
                            <p className="auth-switch">Don't have an account? <Link to="#">Sign In</Link></p>
                        </div>
                    </div>

                    <div className="col-md-5" data-aos="fade-left">
                        <div className="auth-card">
                            <h2 className="auth-title">New Journey</h2>
                            <p className="auth-subtitle">Create your account</p>
                            <form className="auth-form">
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Full Name" required />
                                </div>
                                <div className="mb-3">
                                    <input type="email" className="form-control" placeholder="Email Address" required />
                                </div>
                                <div className="mb-3">
                                    <input type="password" className="form-control" placeholder="Create Password" required />
                                </div>
                                <div className="mb-3">
                                    <input type="password" className="form-control" placeholder="Confirm Password" required />
                                </div>
                                <button className="auth-btn">Sign Up</button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-5">
                    <Link className="back-home" to="/"><i className="bi bi-arrow-left"></i> Back to Home</Link>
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

export default Login;