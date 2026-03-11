import React, { useState } from 'react'
import axios from "axios"
import "../assets/css/signin.css"
import PublicHeading from '../components/PublicHeading'
import { RiLockFill } from 'react-icons/ri'
import { HiMiniUser } from 'react-icons/hi2'
import { FaFacebook, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import tapectLogo from "../assets/images/tapect-logo.svg"
import loginImage from "../assets/images/login-image.png"
import toast from 'react-hot-toast'
import LanguageFlag from '../components/LanguageFlag'

const SignIn = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError("All fields are required")
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError("Invalid email format")
      return false
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:5000/api/user/login",
        formData
      )

      if (response.data.success) {
        setError("")
        localStorage.setItem("token", response.data.token)
        toast.success(`Login Successfull, Welcome ${response.data?.user?.name}`)

        setTimeout(() => {
          navigate("/dashboard")
        }, 800)
      }

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong")
      toast.error(err.response?.data?.message || "Something went wrong")

    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='public-bg'>
      <div className="signin-container d-flex flex-md-row flex-column-reverse justify-content-between ">
        <div className='gradient-section'>
          <div className='d-flex flex-column align-items-center gap-5 pb-3 '>
            <img src={tapectLogo} alt="" className='svg-logo' />
            <img src={loginImage} alt="" className='login-image' />
          </div>

          <div className='rotate-shape'></div>
        </div>

        <div className='signin-form-box'>
          <PublicHeading title={"Sign In"} subtitle={"Enter your email and password to login"} />

          <form onSubmit={handleSubmit}>

            <div className='form-field'>
              <label htmlFor="">Email</label>
              <div>
                <input
                  type="text"
                  placeholder='Enter Email'
                  onChange={handleChange}
                  name='email'
                />
                <HiMiniUser />
              </div>
            </div>

            <div className='form-field'>
              <label htmlFor="">Password</label>
              <div>
                <input
                  type="password"
                  placeholder='Enter Password'
                  onChange={handleChange}
                  name='password'
                />
                <RiLockFill />
              </div>
            </div>

            {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

            <div className='d-flex gap-2 align-items-center form-check subscribe-checkbox'>
              <input type="checkbox" className='form-check-input ms-0 mt-0' id='subscribe' />
              <label htmlFor='subscribe'>Subscribe to weekly newsletter</label>
            </div>

            <div className='submit-button'>
              <button type="submit" disabled={loading}>
                {loading ? "SIGNING IN. Please wait..." : "SIGN IN"}
              </button>
            </div>

            <div className="line-separator">
              <div>OR</div>
            </div>

            <div className='social-icons d-flex gap-4 justify-content-center align-items-center'>
              <a href='#'><FaInstagram /></a>
              <a href='#'><FaFacebook /></a>
              <a href='#'><FaTwitter /></a>
              <a href='#'><FaGoogle /></a>
            </div>

            <div className='account-text text-center'>
              Don't have an account ? <Link to={"/sign-up"}>SIGN UP</Link>
            </div>

            <div className='account-text text-center'>
              © 2023. VRISTO All Rights Reserved.
            </div>

          </form>
        </div>

        <LanguageFlag />
      </div>
    </section>
  )
}

export default SignIn