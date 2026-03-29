import React from 'react'

function Forgotpassword() {
  return (
    <>
      <section>
        <div className='login-card d-flex align-items-center mt-1'>
          <div className='card d-flex align-items-center shadow col-md-3 m-auto h-50 rounded-4'>
            <div className='card-body pt-4'>
              <div className='text-center pt-3'>
                <i className="bi bi-lock fs-1 color-orange rounded-circle icon-size w-min h-min px-3 py-2"></i>
                <h3 className='text-center mt-4'>Forgot Password</h3>
              </div>

              <form>
                <div className='mt-3'>
                    <label className='mb-3'><small>Email</small></label>
                    <input type="email" className="form-control" placeholder='Enter your email' required />
                </div>

                <div className='mt-4'>
                    <button className='btn text-white w-100' style={{backgroundColor: "orange"}}>Send verification mail</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
    
  )
}

export default Forgotpassword