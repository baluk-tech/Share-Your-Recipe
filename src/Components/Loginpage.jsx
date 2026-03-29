import React, { useState } from 'react'
import '../index.css';
import { Link, useNavigate } from 'react-router';

function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setMessage("No registered user found!")
      return
    }

    if (email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("LoggedInUser", email);
      setMessage("Loggedin successful");
      setTimeout(() => {
        navigate("/")
      }, 2000);
    } else {
      setMessage("Invalid password or email")
    }
  }

  return (
    <>
      <section>
        <div className='login-card d-flex align-items-center mt-1' >
          <div className='card d-flex align-items-center shadow col-md-3 m-auto h-auto rounded-4'  >
           <div className='card-body pt-4'>

            <div className='text-center'>
              <i className="bi bi-key fs-1 color-orange rounded-circle icon-size w-min h-min px-3 py-2"></i>
              <h3 className='fw-bolder mt-3'>Welcome Back!</h3>
              <small>Login to your RecipeShare account.</small>
            </div>

                {message && <div className='alert alert-warning'>{message}</div>}

              <form onSubmit={handleLogin}>
                <div className='d-flex flex-column mt-3'>
                  <label className='mb-1'><small>Email or Username</small></label>
                  <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className='form-control border-1 rounded border-secondary p-2 shadow-sm' placeholder="Enter your email or username" required />
                </div>

                <div className='d-flex flex-column mt-3'>
                  <label className='mb-1'><small>Password</small></label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='form-control border-1 rounded border-secondary p-2 shadow-sm' placeholder="Enter your password" required />
                </div>

                <div className='d-flex justify-content-around my-3'>
                  <small>Remember me</small>
                  <small className='color-orange'><Link to="/forgotpassword" className='active-link'>Forgot password?</Link></small>
                </div>

                <div className='text-center'>
                  <button className='btn text-white w-100 mb-4' style={{backgroundColor: "orange"}}>Login</button>
                  <small>Don't have an account?<span className='color-orange'><Link to="/signup" className='active-link'>Sign Up</Link></span></small>
                </div>
                
              </form>

            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default LoginPage