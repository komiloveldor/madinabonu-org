import React from 'react'
import '../styles/Single.css'

const Single = () => {
    return (
        <div className='Single'>

            <div className="Navbar">
                <div className="nav-logo">
                    <img src="./teacherImages/logo.svg" alt="logo" />
                </div>

                <div className="nav-list">

                    <div>Home </div>
                    <div>Pages</div>
                    <div>Services</div>
                    <div>Project</div>
                    <div>Blok</div>
                    <div>Contact</div>

                </div>

                <div className="nav-search">
                    <img src="./teacherImages/search.png" alt="" />
                </div>
            </div>

            <div className='hero'>
                <div className='professional-wrapper'>
                    <div className='professional'>
                        <h3>Professional Single</h3>
                        <p>Home / Team Single</p>
                    </div>
                </div>
            </div>


            <div className='info'>
                <img src="./singleImages/none.png" alt="" />
                <div className='john'>
                    <h2>John Smith</h2>
                    <h1>Designer</h1>
                    <p>Lorem ipsum dolor sit amet, adipiscing Aliquam eu sem <br /> vitae turpmaximus.posuere in.Contrpobelie
                        frandomised <br /> words which don't look even slightly believable.</p>

                    <div className='john-email'>
                        <img src="./singleImages/pochta.png" alt="" />
                        <h6>info@yourdomain.com</h6>
                    </div>
                    <div className='john-email'>
                        <img src="./singleImages/telefon.png" alt="" />
                        <h6>+1 (378) 400-1234 </h6>

                    </div>
                    <div className='john-email'>
                        <img src="./singleImages/arpanet.png" alt="" />
                        <h6>www.yourdomain.com</h6>
                    </div>
                    <div className='single-social-media'>
                        <img src="./teacherImages/facebook.png" alt="" />
                        <img src="./teacherImages/twitter.png" alt="" />
                        <img src="./teacherImages/linkedin.png" alt="" />
                        <img src="./teacherImages/instagram.png" alt="" />
                    </div>
                </div>
            </div>


            <div className='biography'>
                <div className='biography-top'>
                    <h2>Short Biography​</h2>
                    <p>Lorem ipsum dolor sit amet, adipiscing Aliquam eu sem vitae turpmaximus
                        .posuere in.Contrary to popular belief.There are <br /> many variations of passages of Lorem Ipsum available,
                        but the majority have suffered alteration in some form, njecthumour <br />
                        randomised words which don't look even slightly believable.
                        <br />
                        <br />
                        <span style={{}}>

                            Embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined but the <br />
                            majority have suffered alteration in some form chunks as necessary.
                        </span>
                    </p>
                </div>
                <div className='biography-bottom'>
                    <div className='biography-bottom-left'>
                        <h3>Simplicity and Functionality</h3>
                        <p>Lorem ipsum dolor sit amet, adipiscing Aliquam eu sem <br /> vitae turpmaximus.posuere in belief. <br />
                            <br />
                            There are many variations of passages of Lorem
                            Ipsum from <br /> available, but the majority have suffered alteration in some <br /> form, njecthumour</p>
                        <div className='biography-line'>
                            <img className='biography-image' src="./singleImages/project-design.png" alt="" />
                            <img className='biography-image' src="./singleImages/project-line.png" alt="" />
                        </div>
                        <div className='biography-line'>
                            <img className='biography-image' src="./singleImages/team-management.png" alt="" />
                            <img className='biography-image' src="./singleImages/team-line.png" alt="" />
                        </div>
                        <div className='biography-line'>
                            <img className='biography-image' src="./singleImages/client-satisfaction.png" alt="" />
                            <img className='biography-image' src="./singleImages/client-line.png" alt="" />
                        </div>
                    </div>
                    <div className='biography-bottom-right'>

                        <h2>Qustion And Answer</h2>
                        <p>Lorem ipsum dolor sit amet, adipiscing Aliquam eu <br /> sem vitae turpmaximus.posuere in.</p>

                        <div className='biography-right-website'>

                            <div className='website-app'>
                                <h3>Website & Mobile App Design?</h3>
                                <button className='website-app-button'>
                                    -
                                </button>
                            </div>
                            <h4>Lorem ipsum dolor sit amet, adipiscing <br /> fromAliquam eu sem turpmaximus.</h4>
                        </div>

                        <div className='biography-count'>
                            <div>How to Easy Successful Projects?</div>
                            <button>+</button>
                        </div>
                        <div className='biography-count'>
                            <div>International Trade Experience?</div>
                            <button>+</button>
                        </div>

                    </div>
                </div>
            </div>




            <div className='team-Member'>
                <h4>Our Team Members</h4>

                <div className='team-Member-cont'>
                    <img src="./singleImages/person-one.png" alt="" />
                    <img src="./singleImages/person-two.png" alt="" />
                    <div className='singlePage'>
                        <h2>Nattasha Julie</h2>
                        <h1>Design, Australia</h1>
                        <div className='team-Member-social-media'>
                            <img src="./teacherImages/facebook.png" alt="" />
                            <img src="./teacherImages/twitter.png" alt="" />
                            <img src="./teacherImages/linkedin.png" alt="" />
                            <img src="./teacherImages/instagram.png" alt="" />
                        </div>
                        <h5>+1 (378) 400-1234 <br />julie@email.com</h5>
                    </div>
                    <img src="./singleImages/person-three.png" alt="" />
                </div>
            </div>


            <div className='contact-line'>
                <h2>Contact Me</h2>

                <div className='underline-chiziq'>
                    <div>
                        <div className='underline'>Name</div>
                    </div>
                    <div>
                        <div className='underline'>Email</div>
                    </div>
                </div>

                <div className='message-line'>
                    Sent Your Message
                </div>

                <h3>Save my name, email, and website in this browser for the next time I comment.</h3>
                <button className='contact-button'>
                    Send Now
                    <img className='vector-img' src="./singleImages/Vector.png" alt="" />
                </button>
            </div>


        




        </div>
    )
}

export default Single
