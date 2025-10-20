import { useRef } from 'react'
import './App.css'
import { CgMenuRight } from "react-icons/cg";
import { FaDumbbell } from "react-icons/fa";
import { VscServerEnvironment } from "react-icons/vsc";
import { TbPointFilled } from "react-icons/tb";
import { MdPersonalInjury } from "react-icons/md";
import { GrUserExpert } from "react-icons/gr";
import { CgQuote } from "react-icons/cg";
import { CgProfile } from "react-icons/cg";

import { MdEmail } from "react-icons/md";
import {  FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";


import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaClock } from "react-icons/fa";



import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import { PiLineVerticalBold } from "react-icons/pi";

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


function App() {
  const showRef = useRef(null)

  const showNav = () => {
    showRef.current.classList.toggle('responsive')
  }

  const closeNav = () => {
        showRef.current.classList.remove('responsive')

  }

  return (
    <>

    <section id='home'>
    <nav>
      <label className='logo' htmlFor=""><a href="">King</a></label>
      <ul ref={showRef}>
        <li><a onClick={closeNav} href="#home">Home</a></li>
        <li><a onClick={closeNav} href="#services">Services</a></li>
        <li><a onClick={closeNav} href="#about">About</a></li>
        <li><a onClick={closeNav} href="#pricing">Pricing</a></li>
        <li><a onClick={closeNav} href="#testimonial">Testimonial</a></li>
        <li><a onClick={closeNav} href="#contact">Contact</a></li>
             <a onClick={closeNav} href="#contact"><button>Contact Us</button></a>
              

      </ul>
      <CgMenuRight onClick={showNav} className='menu' />
    </nav>

    <div className='home-intro'>
      <h5>Sweat Today, Shine Tomorrow</h5>
      <h1>PUSH YOUR <span>LIMITS. UNLEASH</span> YOUR POWER.</h1>
      <p>At our gym, we don’t just build bodies — we build strength, confidence, and discipline. Step into a space designed to push your limits, challenge your mindset, and help you achieve results you never thought possible.</p>

      <div className='home-button'>
        <a href="#pricing"><button className='price'>Our Pricing</button>
</a>
<a href="#contact"><button className='contact-btn'>Contact Us</button>
</a>

      </div>

      <div className='experience'>
        <div>
          <h3>1200+</h3>
          <p>Members</p>
        </div>

                <div>
          <h3>10+</h3>
          <p>Trainers</p>
        </div>

                <div>
          <h3>20+</h3>
          <p>Year Services</p>
        </div>



      </div>

    </div>

    </section>

    <section id='services'>
      <div className='services-intro'>
      <h5>Our Feature</h5>
      <h3>TRAIN <span>HARD. STAY</span> STRONG.</h3>
      </div>

      <div className='services-carousel'>
<Swiper
  modules={[Scrollbar, Pagination, Autoplay]}
  spaceBetween={50}
  slidesPerView={3}
  loop={true}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  pagination={{
    // type: 'progressbar',
  }}
  scrollbar={{ hide: true }}
  className="mySwiper"
>
  <SwiperSlide>
    <div className='services-card'>
      <img className='service-img' src="personal-trainer.jpg" alt="" />
      <h4 className='services-subhead'><PiLineVerticalBold className='dash' />Personal Trainer</h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className='services-card'>
      <img className='service-img' src="cardio-hiit.jpg" alt="" />
      <h4 className='services-subhead'><PiLineVerticalBold className='dash' />Cardio /HIIT</h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className='services-card'>
      <img className='service-img' src="strength.jpg" alt="" />
      <h4 className='services-subhead'><PiLineVerticalBold className='dash' />Strength Training</h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className='services-card'>
      <img className='service-img' src="flexibility.jpg" alt="" />
      <h4 className='services-subhead'><PiLineVerticalBold className='dash' />Flexibility Training</h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className='services-card'>
      <img className='service-img' src="boxing.jpg" alt="" />
      <h4 className='services-subhead'><PiLineVerticalBold className='dash' />Boxing Classes</h4>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className='services-card'>
      <img className='service-img' src="group.jpg" alt="" />
      <h4 className='services-subhead'><PiLineVerticalBold className='dash' />Group Classes</h4>
    </div>
  </SwiperSlide>
</Swiper>
      </div>

    </section>

    <section id='about'>
      <div className='about-grid'>
        <div className='about-hd'>
          <h5>Who we are</h5>
          <h3><span>BUILT TO</span> INSPIRE STRENGTH.</h3>
        </div>

        <div className='about-text'>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem obcaecati eius qui animi incidunt. Eius, nobis numquam voluptate, harum accusamus excepturi aspernatur omnis mollitia impedit cumque corporis officiis tenetur totam. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, explicabo fugiat! Dolores quidem, quo quae maiores soluta exercitationem tenetur id eius voluptatibus, ut earum doloribus fuga, repellat nam eaque. Optio!</p>

        </div>



      </div>

      <div className='about-img'>
        <img src="about-img.jpg" alt="" />

      </div>


      <div className='why'>
        <div className="why-intro">
        <h5>Why Choose Us</h5>
        <h3>RESULTS THAT <span>SPEAK LOUDER</span> THAN WORDS.</h3>
        </div>

        <div className='why-grid'>
          <div className='why-card'>
            <div className="icon-div">
              <div className='icon'>
              <GrUserExpert className='why-icon' />

              </div>
            </div>
            <div className='why-card-content'>
              <h3>Expert Trainers</h3>
              <p>Train with certified professionals who guide, motivate, and help you hit your goals faster — safely and effectively.</p>
            </div>

          </div>
                    <div className='why-card'>
            <div className="icon-div">
              <FaDumbbell className='why-icon' />
            </div>
            <div className='why-card-content'>
              <h3>Modern Equipments</h3>
              <p>Lift, run, and train with top-tier machines designed to maximize your performance and comfort.</p>
            </div>

          </div>

          <div className='why-card'>
            <div className="icon-div">
              <MdPersonalInjury className='why-icon' />
            </div>
            <div className='why-card-content'>
              <h3>Personalized Programs</h3>
              <p>No generic routines here — every workout is built around your body, your goals, and your progress.</p>
            </div>

          </div>

          <div className='why-card'>
            <div className="icon-div">
              <VscServerEnvironment className='why-icon' />
            </div>
            <div className='why-card-content'>
              <h3>Motivating Environment</h3>
              <p>Surround yourself with energy, music, and people who push you to be your best — every single day.</p>
            </div>

          </div>



        </div>

      </div>
    </section>

    <section id="pricing">
      <div className='pricing-intro'>
        <h5>Pricing</h5>
        <h3>CHOOSE YOUR <span>PERFECT PLAN</span></h3>

      </div>

      <div className="pricing-grid">
        <div className='pricing-card'>
          <h2>#2000</h2>
          <h3>Daily Package</h3>
          <p>Perfect for visitors or anyone who wants to get a quick session in.</p>
          <ul>
            <li><TbPointFilled className='dot' /> Full gym access for 24 hours</li>
            <li><TbPointFilled className='dot' /> Locker and shower use</li>
            <li><TbPointFilled className='dot' /> Access to cardio & weight zones</li>
            <li><TbPointFilled className='dot' /> Ideal for travelers or busy schedules</li>
          </ul>

        </div>
                <div className='pricing-card'>
          <h2>#20000</h2>
          <h3>Monthly Package</h3>
          <p>Stay consistent, stay committed.</p>
          <ul>
            <li><TbPointFilled className='dot' /> Unlimited gym access</li>
            <li><TbPointFilled className='dot' /> One free fitness assessment</li>
            <li><TbPointFilled className='dot' /> Access to all group classes</li>
            <li><TbPointFilled className='dot' /> Member discounts on merch & supplements</li>
          </ul>

        </div>

                <div className='pricing-card'>
          <h2>#150000</h2>
          <h3>Yearly Package</h3>
          <p>Go all in — transform your body and mindset.</p>
          <ul>
            <li><TbPointFilled className='dot' /> Unlimited access all year</li>
            <li><TbPointFilled className='dot' /> Personalized workout guidance</li>
            <li><TbPointFilled className='dot' /> Free branded gym T-shirt</li>
            <li><TbPointFilled className='dot' /> Priority trainer booking</li>
          </ul>

        </div>

      </div>
    </section>
        <section id="testimonial">
      <div className='testimonial-intro'>
        <h5>Our Reviews</h5>
        <h3 data-aos = "fade-up"><span>Rating From</span> Visitors</h3>
      </div>

      <div className='testimonial-grid'>
        <div data-aos = "fade-up" className="testimonial-card">
          <CgQuote className='quote' />

          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, iusto tempora porro, quia odio nostrum obcaecati molestiae placeat aliquam ratione laborum vel non magni sunt quas reprehenderit cum incidunt eum.</p>

          <p className='star'>⭐⭐⭐⭐⭐</p>

          <div className='profile'>
            <CgProfile className='photo' />
          </div>
          <div className="testmonial-content">
            <p>Mr. Johnson</p>
            <p>3 months ago</p>
          </div> 
      </div>
              <div data-aos = "fade-up" className="testimonial-card">
          <CgQuote className='quote' />

          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, iusto tempora porro, quia odio nostrum obcaecati molestiae placeat aliquam ratione laborum vel non magni sunt quas reprehenderit cum incidunt eum.</p>

          <p className='star'>⭐⭐⭐⭐⭐</p>

          <div className='profile'>
            <CgProfile className='photo' />
          </div>
          <div className="testmonial-content">
            <p>Mr. Johnson</p>
            <p>3 months ago</p>
          </div> 
      </div>
        <div data-aos = "fade-up" className="testimonial-card">
          <CgQuote className='quote' />

          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, iusto tempora porro, quia odio nostrum obcaecati molestiae placeat aliquam ratione laborum vel non magni sunt quas reprehenderit cum incidunt eum.</p>

          <p className='star'>⭐⭐⭐⭐⭐</p>

          <div className='profile'>
            <CgProfile className='photo' />
          </div>
          <div className="testmonial-content">
            <p>Mr. Johnson</p>
            <p>3 months ago</p>
          </div> 
      </div>


      </div>

    </section>

    <section id="contact">
      <div className='contact-grid'>
        <div className='contact-info'>
          <h5>Contact details</h5>
          <h3>Contact Us</h3>

          <div className='contact'>
            <div className='div-icon'>
            <FaLocationDot className='fa-icon'/>
            </div>
            <div className='contact-icon-info'>
              <i>Address</i>
              <p>61,abiimbola awoliyi estate</p>
            </div>
          </div>
                    <div className='contact'>
            <div className='div-icon'>
            <FaPhoneAlt className='fa-icon'/>
            </div>
            <div className='contact-icon-info'>
              <i>Phone Number</i>
              <p>09113097228</p>
            </div>
          </div>
          <div className='contact'>
            <div className='div-icon'>
            <MdEmail className='fa-icon'/>
            </div>
            <div className='contact-icon-info'>
              <i>Email</i>
              <p>chukwuwetaluprayet@gmail.com</p>
            </div>
          </div>

          <div className="social-media">
            <p><FaFacebook className='social-media-icons'/></p>
            <p><FaInstagram className='social-media-icons' /></p>
            <p><FaLinkedin className='social-media-icons' /></p>
          </div>


        </div>

        <div className='opening-hours'>
          <div>
            <table>
              <tr>
                <td>Mon</td>
                <td>Closed</td>
              </tr>
                            <tr>
                <td>Tues</td>
                <td>10 am - 8 pm</td>
              </tr>
              <tr>
                <td>Wed</td>
                <td>10 am - 8 pm</td>
              </tr>
              <tr>
                <td>Thurs</td>
                <td>10 am - 8 pm</td>
              </tr>
              <tr>
                <td>Fri</td>
                <td>10 am - 8 pm</td>
              </tr>
              <tr>
                <td>Sat</td>
                <td>10 am - 8 pm</td>
              </tr>
              <tr>
                <td>Sun</td>
                <td>10 am - 8 pm</td>
              </tr>


            </table>
          </div>

        </div>

        <div className="map">
          <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.906508736715!2d7.495097174999704!3d6.310047726942235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1044a364dc6e741f%3A0x715cc39b7361df7e!2sRome%20Fitness%20Gym!5e0!3m2!1sen!2sng!4v1697488356794!5m2!1sen!2sng"
  width="100%"
  height="400"
  
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade">
</iframe>

        </div>

      </div>
      <hr />
      <div className='contact-form'>

      <h3>Get <span>In Touch</span></h3>
      <div data-aos = "fade-up" className="form">
      <div className='name'>
     <label htmlFor="">Name</label>
      <input type="text" />
      </div>

      <div className='email-phone'>
      <div className='email'>
        <label htmlFor="">E-mail</label>
        <input type="email" />
      </div>

      <div className='phone'>
        <label htmlFor="">Phone</label>
        <input type="text" />
      </div>

      </div>


      <div className='message'>
        <label htmlFor="">Message</label>
        <textarea name="" id="" rows = "10" cols="30"></textarea>

      </div>
      <button className='submit'>Submit</button>

      </div>


    </div>


    </section>

    <section id='newsletter'>
      <div className='news-intro'>
        <h3>Lets Join Our Community</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea eum quasi vel, alias facilis voluptas quod corrupti dolore odi?</p>
      </div>

      <div className='news-input'>
        <input placeholder='Enter Your Email' type="text" />
        <button>Submit</button>
      </div>

    </section>


    <footer class="footer">
  <div class="footer-container">
    <div class="footer-logo">
      <h2>King</h2>
      <p>Where style meets precision.</p>
    </div>

    <div class="footer-links">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>

    <div class="footer-contact">
      <h3>Contact</h3>
      <p>📍 45 Main Street, Lagos</p>
      <p>📞 +234 812 345 6789</p>
      <p>✉️ info@barberzone.com</p>
    </div>
  </div>

  <div class="footer-bottom">
    <p>&copy; 2025 BarberZone. All rights reserved.</p>
  </div>
</footer>


    </>
  )
}

export default App
