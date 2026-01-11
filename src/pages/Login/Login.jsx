import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/Logo_transparent_white.png'
import loading_spinner from '../../assets/loader.gif'
import {signin, signup} from '../../firebase.js'

const Login = () => {

  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const user_auth = async (event) => {
    event.preventDefault();
    setLoading(true);           
    if (signState === "Sign In") {
      await signin(email, password)
    } else {
      await signup(name, email, password)
    }
    setLoading(false);
  }

  return (
    loading ? <div className='login-spinner'>
      <img src={loading_spinner} alt="" />
      </div>: 
    <div className='login'>
      <img src={logo} className="login-logo" alt="" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" ? 
          <input value = {name} onChange={(e) => {setName(e.target.value)}} type="text" placeholder='Name' />:<></>}
          <input value = {email} onChange={(e) => {setEmail(e.target.value)}} type="email" placeholder='Email address' />
          <input value = {password} onChange={(e) => {setPassword(e.target.value)}} type="password" placeholder='Password' />
          <button onClick={user_auth} type="submit" className="login-btn">{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" id='remember-me'/>
              <label htmlFor="remember-me">Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
          </form>
          <div className="form-signup">
            {signState === "Sign In" ?
            <p>New to Movix? <span onClick={()=> {setSignState("Sign Up")}}>Sign Up Now </span></p>:<p>Already have an account? <span onClick={()=> {setSignState("Sign In")}}>Sign In Now </span></p>
            }
          </div>
          <p className="disclaimer">This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className="login-learn">Learn more.</span></p>
        
      </div>
    </div>
  )
}

export default Login
