import { Link,NavLink } from "react-router"

function Navbar() {
  return (
    <div>
        <nav className='nav d-flex justify-content-around align-items-center p-2 shadow'>
            <div className='d-flex justify-content-center align-items-center'>
              <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="orange" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-soup-icon lucide-soup"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/></svg>              </span>
              <h5 className='m-auto'>RecipeShare</h5>
            </div>
            <ul className='list-unstyled  d-flex justify-content-center text-dark text-opacity-50 my-2 gap-3'>
                <li><NavLink to="/" className={({isActive}) => isActive ? "active-link" : "inactive-link"} ><small>Home</small></NavLink></li>
                <li><NavLink to="/explorerecipe" className={({isActive}) => isActive ? "active-link" : "inactive-link"} ><small>Recipes</small></NavLink></li>
                <li><NavLink to="/about" className={({isActive}) => isActive ? "active-link" : "inactive-link"} ><small>About Us</small></NavLink></li>
                <li><NavLink to="/contact" className={({isActive}) => isActive ? "active-link" : "inactive-link"} ><small>Contact</small></NavLink></li>
            </ul>
            <div className='d-flex gap-3'>
                <NavLink to="/login" className={({isActive}) => isActive ? "active-link" : "inactive-login"}><button className='btn btn-outline-warning p-0' style={{width: 70, height: 30}}><small>Login</small></button></NavLink>
                <NavLink to="/signup" className={({isActive}) => isActive ? "active-link text-white" : "inactive-link text-white"}><button className='btn text-white p-0' style={{width: 90, height: 30, background: "orange"}}><small>Sign Up</small></button></NavLink>
            </div>
        </nav>
    </div>
  )
}

export default Navbar