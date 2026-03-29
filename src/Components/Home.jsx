import React from 'react';
import Food from '../assets/Food.jpg';
import '../index.css';
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from 'react-router';

function Home() {

  const items = [
    {icon: "bi bi-search", title: "Discover New Flavour", text: "Explore thousands of recipes from around the world, curated by our passionate community."},
    {icon: "bi bi-share", title: "Share Your Creations", text: "Easily upload your own recipes, photos and cooking tips to inspire others"},
    {icon: "bi bi-people", title: "Connect with Foodies", text: "Join groups, comment on recipes, and build connections with fellow food enthusiasts."},
    {icon: "bi bi-bag-heart", title: "Personalized Experience", text: "Save your favorite recipes, create meal plans, and get recommendations tailored to your tastes."},
    {icon: "bi bi-book", title: "Easy to Use", text: "Intuitive interface designed for seamless resipe browsing and sharing."},
    {icon: "bi bi-star", title: "Top-Ratded Content", text: "Access recipes loved and reviewed by thousands of users"}

  ]

  return (
    <>
    <section>
      <div className='intro'>
        <div className='d-flex justify-content-around align-items-center'>
          <div>
            <h1 className='fw-bolder' style={{fontSize: "3rem"}}>
               Discover & Share Your<br /><span className='color-orange'>Favorite Recipes</span>
            </h1>
            <p className='mt-3'>Join a vibrant community of food lovers. Find<br />
             new dishes, share your culinary creations, and<br />
             connect with fellow enthusiasts.</p>
            <Link to="/explorerecipe"><button className='btn btn-warning text-light mt-3'>Explore Recipes</button></Link>
        </div>
        <div>
            <img src={Food} alt="foodlogo" style={{height: 300,}} />
        </div>
        </div>
      </div>
    </section>

    <section>
      <div className='text-center mt-5 mb-5'>
        <h2 className='fw-bolder'>Why Choose<span className='color-orange'>RecipeShare</span>?</h2>
      </div>
      <div className='card-padding'>
        <div className='d-grid grid-template'>
          {items.map((item) => (
            <div key={item.title} >
              <div className='card m-4 shadow text-center card-size'>
                <i className={`${item.icon} fs-3 color-orange rounded-5 icon-size w-min h-min px-3 py-2 mx-auto`}></i>
                <h5 className='card-title my-3 fw-bolder'>{item.title}</h5>
                <small className='card-text'>{item.text}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className='text-center mt-5 text-white p-5' style={{backgroundColor: "orange"}}>
        <h1 className='mb-3 fw-bolder'>Ready to Start Cooking?</h1>
        <p>Join RecipeShare today and unlock a world of culinary inspiration. It's <br />free, fun, and delicious!</p>
        <button className='mt-3 btn btn-light rounded-pill px-4 py-2'><Link to="/signup" className="active-link">Sign Up for Free</Link></button>
      </div>
    </section>
  </>
  )
}

export default Home