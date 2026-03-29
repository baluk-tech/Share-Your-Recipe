import React, { useState } from 'react'
import '../index.css';
import { Link } from 'react-router';

function Signup() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const handleSignup = (e) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      setMessage("Invalid email format!")
      return
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return
    }

    if (password !== (e.target.confirmpassword.value)) {
      setMessage("Please enter right confirmpasswor")
      return
    }

    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));

    setMessage("Register Successfull")
  }

  return (
    <>
      <section>
        <div className='login-card d-flex align-items-center mt-1'>
          <div className='card d-flex align-items-center shadow col-xxl-3 m-auto rounded-4'>
            <div className='card-body pt-4'>
              <div className='text-center pt-1'>
                <i className="bi bi-person-add color-orange rounded-circle icon-size w-min h-min px-3 py-2"></i>
                <h3 className='mt-3 fw-bolder'>Join RecipeShare!</h3>
                <small>Create your account to get started.</small>
              </div>

              {message && <div className='alert alert-warning'>{message}</div>}

              <form onSubmit={handleSignup}>
                <div className='my-3'>
                    <label className='mb-2'><small>Email or Username</small></label>
                    <input type="email" id="userName" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email or username" required />
                </div>

                <div className='mb-3'>
                    <label className='mb-2'><small>Password</small></label>
                    <input type="password" id="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
                </div>

                <div>
                    <label className='mb-2'><small>Confirm Password</small></label>
                    <input type="password" name="confirmpassword" id="confirmPassword" className="form-control" placeholder="Confirm password" required />
                </div>

                <div className='mt-3 text-center'>
                  <button className='btn btn-warning text-light w-100 mb-3'>Sign Up</button>
                  <small>Already have an account?<Link to="/login" className="active-link">Login</Link></small>
                </div>
              </form>
                
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Signup