import React, { useState } from 'react'
import axios from "axios"
import "../assets/css/signup.css"
import PublicHeading from '../components/PublicHeading'
import { RiAccountBoxLine, RiLockFill } from 'react-icons/ri'
import { HiMiniUser } from 'react-icons/hi2'
import { FaFacebook, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import LanguageFlag from '../components/LanguageFlag'

const SignUp = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password) {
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

  // sign up process
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!validateForm()) return

    try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:5000/api/user/register",
        formData
      )

      if (response.data.success) {
        toast.success('Registration Successfull!')
        setTimeout(() => {
          navigate("/sign-in")
        }, 1000)
      }

    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong"
      )
      toast.error(err.response?.data?.message || "Something went wrong")

    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='public-bg'>
      <div className="signup-container">
        <div className='form-box'>
          <PublicHeading title={"Sign Up"} subtitle={"Enter your email and password to register"} />

          <form onSubmit={handleSubmit}>
            <div className='form-field'>
              <label htmlFor="">Name</label>
              <div>
                <input
                  type="text"
                  placeholder='Enter Name'
                  onChange={handleChange}
                  name='name'
                />
                <RiAccountBoxLine />
              </div>
            </div>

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
                {loading ? "SIGNING UP. Please wait..." : "SIGN UP"}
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
              Already have an account ? <Link to={"/sign-in"}>SIGN IN</Link>
            </div>
          </form>

          <LanguageFlag />

        </div>
      </div>
    </section>
  )
}

export default SignUp