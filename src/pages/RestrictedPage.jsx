import React from 'react'
import '../style/RestrictedPage.css'


const RestrictedPage = () => {
    return (
        <div>


            <div className='RestrictedPageImg'>
                <h2>
                    RestrictedPage
                </h2>
                <div className='text-3'>
                    <div className='RestrictedPage-home'>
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





            <div className='RestrictedPage-text'>
                <h2>
                    Password Protected


                </h2>
                <p>
                    This page is password protected. If you are the website admin, or have access to this page, please type your password below.

                </p>
                <input type="text" placeholder="Enter Your Password" />

                <button>

                    Submit Now →
                </button>
            </div>










        </div>
    )
}

export default RestrictedPage
