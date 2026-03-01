import React from 'react'
import welcomeImage from "../../assets/images/dashboard-welcome-image.png"
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa6'
const WelcomeComp = () => {
    return (
        <div className='welcome-comp'>
            <div>
                <h2>Welcome to Vristo!</h2>
                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                <Link to={'#'} className='button'>View Details <FaArrowRight /> </Link>
            </div>

            <img src={welcomeImage} alt="" className='image' />
        </div>
    )
}

export default WelcomeComp
