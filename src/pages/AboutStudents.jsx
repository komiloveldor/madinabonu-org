import React from 'react'
import '../style/AboutStudents.css'

const AboutStudents = () => {
    return (
        <div>
            <div className='aboutStudentsImg'>
                <h2>
                    O’quvchi haqida
                </h2>
                <div className='text'>
                    <div className='About-home'>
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






            <div className='Every'>

                <div className='Every-h'>
                    <h2>
                        Every Question Answered

                    </h2>

                </div>

                <div className='Every-cards'>

                    <div>
                        <h3>
                            So, how exactly does this work?


                        </h3>
                        <p>
                            Lorem ipsum dolor sit amet, adipiscing Aliquam eu sem
                            vitae turpmaximus.posuere in.Contrary popular belief.
                            There are many variations of passages of Lorem Ipsum available, but the majority randomised.
                        </p>
                    </div>


                    <div className='Everyimg'>
                        <img src="public/images/about/Image.png" alt="" />
                    </div>
                </div>


            </div>
        </div>
    )
}

export default AboutStudents
