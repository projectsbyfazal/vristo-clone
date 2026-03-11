import React from 'react'
import enFlag from "../assets/images/en-flag.png"
import inFlag from "../assets/images/in-flag.png"
import { GoChevronDown } from 'react-icons/go'

const LanguageFlag = () => {
    return (
        <div className='lang-flag'>
            <img src={enFlag} alt="" />
            <span>EN</span>
            <span><GoChevronDown /></span>
        </div>
    )
}

export default LanguageFlag
