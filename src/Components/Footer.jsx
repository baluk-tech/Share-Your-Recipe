import React from 'react'

function Footer() {
  return (
    <>
      <section className='bg-dark '>
        <div className='d-flex  align-items-center'>
          <div className='ms-5 ps-5'>
            <h5 className='text-white mt-3 mb-1'>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="orange" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-soup-icon lucide-soup"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/></svg>
            </span>
              RecipeShare
            </h5>
            <p className='text-light text-opacity-50 '> <small>&copy; 2025 RecipeShare. All rights reserved. </small></p>
          </div>
          <div className='ms-auto me-5 pe-5'>
            <ul className='list-unstyled text-light text-opacity-50 m-0 d-flex gap-4 '>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Sitemap</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default Footer