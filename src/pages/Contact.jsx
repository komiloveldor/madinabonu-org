import React from 'react'
import '../style/Contact.css'

const Contact = () => {
  function Contact() {
  return <h2>Contact page</h2>;
}

  return (
    
    <div className="contact-page">

    
            <div className='ContactImg'>
                <h2>
                    Contact
                </h2>
                <div className='text-2'>
                    <div className='Contact-home'>
                        <a href="">
                            Home
                        </a>

                        <h3>
                            /
                        </h3>

                        <a href="">
                            Services
                        </a>
                    </div>

                </div>

            </div>

    
      <h2 className="contact-title">
        We love meeting new people <br /> and helping them.
      </h2>

      <div className="Contact-container">

      
        <div className="Contact-info">

          <div className="info-item">
            <img src="/images/Contac/Icon.png" />
            <p>info@yourdomain.com</p>
          </div>

          <div className="info-item">
            <img src="/images/Contac/Iconb.png" />
            <p>+1 (378) 400-1234</p>
          </div>

          <div className="info-item">
            <img src="/images/Contac/Icona.png" />
            <p>www.yourdomain.com</p>
          </div>

          <div className="social">
            <img src="/images/Contac/.png" />
            <img src="/images/Contac/.png" />
            <img src="/images/Contac/.png" />
            <img src="/images/Contac/.png" />
          </div>

        </div>

     
        <div className="Contact-form">
          <form>
            <input type="text" placeholder="Name" />
            <input type="text" placeholder="Email" />
            <input type="text" placeholder="Subject" />
            <input type="text" placeholder="Phone" />
            <input className="full" type="text" placeholder="Hello I am interested in.." />
          </form>

          <button>Send Now →</button>
        </div>

      </div>

    
      <div className="Contact-map">
        <img src="/images/Contac/Map.png" />
      </div>

    </div>
  )
}

export default Contact